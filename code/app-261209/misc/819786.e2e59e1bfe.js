export const __rspack_esm_ids = [819786]
export const __webpack_modules__ = {
  y07E: function (e, t, n) {
    var l = n("uDIw")
    function a(e, t, n) {
      let l = { ...e }
      return (
        t.top + e.y <= n.top
          ? (l.y = n.top - t.top)
          : t.bottom + e.y >= n.top + n.height && (l.y = n.top + n.height - t.bottom),
        t.left + e.x <= n.left
          ? (l.x = n.left - t.left)
          : t.right + e.x >= n.left + n.width && (l.x = n.left + n.width - t.right),
        l
      )
    }
    n.d(
      t,
      {},
      {
        FN: (e) => {
          let { transform: t } = e
          return { ...t, x: 0 }
        },
        Mk: (e) => {
          let { draggingNodeRect: t, transform: n, scrollableAncestorRects: l } = e,
            r = l[0]
          return t && r ? a(n, t, r) : n
        },
        dU: (e) => {
          let { transform: t } = e
          return { ...t, y: 0 }
        },
        gj: (e) => {
          let { containerNodeRect: t, draggingNodeRect: n, transform: l } = e
          return n && t ? a(l, n, t) : l
        },
        jw: (e) => {
          let { activatorEvent: t, draggingNodeRect: n, transform: a } = e
          if (n && t) {
            let e = (0, l.e_)(t)
            if (!e) return a
            let r = e.x - n.left,
              i = e.y - n.top
            return { ...a, x: a.x + r - n.width / 2, y: a.y + i - n.height / 2 }
          }
          return a
        },
      },
    )
  },
  Kyn2: function (e, t, n) {
    var l = n("alUj"),
      a = n("Uokk"),
      r = n("SGsN")
    n.d(
      t,
      {},
      {
        q: async function (e, t) {
          ;(await t.catch(() => "not-moved")) === "not-moved" &&
            e
              .get(r.Id)
              .info(
                (0, l.jsx)(a.A, {
                  id: "appShell.tabs.windowMoveFailed",
                  defaultMessage: "Couldn\u2019t open this tab in a new window",
                }),
              )
        },
      },
    )
  },
  K3jS: function (e, t, n) {
    let l
    var a = n("Be82"),
      r = n("aPIw"),
      i = n("WSqI"),
      o = n("iRMi"),
      s = n("ZG9f"),
      d = n("fo2r"),
      c = n("meUz"),
      u = n("E8Sp"),
      h = n("Biv6"),
      p = n("i8Zd"),
      f = n("rwk8"),
      m = n("svjy"),
      b = n("yC2B"),
      g = n("nlNF"),
      v = n("yGJW"),
      x = n("GaA7"),
      w = n("tSEg"),
      y = n("nf3G"),
      I = n("V3rO"),
      S = n("XXJV"),
      j = n("Exwq"),
      T = n("giVD"),
      C = n("Vhua"),
      k = n("EpL9"),
      P = n("PdQI"),
      E = n("nnol")
    l = (0, a._)(Symbol.dispose)
    class A extends s.TF {
      scope
      controller
      tab
      prepared
      #e = "source"
      #t = null
      #n = null
      #l
      #a
      #r
      #i = null
      #o
      #s = !1
      constructor(e, t, n, l) {
        ;(super(),
          (this.scope = e),
          (this.controller = t),
          (this.tab = n),
          (this.prepared = l),
          (this.#a = e.get(y.threadHostId$)),
          (this.#r = e.get(T.AT)),
          (this.#l = {
            tabId: n.tabId,
            sourceThreadId: e.value.clientThreadId,
            phase: "detached",
            annotationModeEnabled: "browser" === l.content.kind && e.get(f.i),
            ...("browser" === l.content.kind
              ? {
                  annotationImageAttachmentsEnabled: e.get(f.K),
                  browserTabId: l.content.data.browserTabId,
                  conversationId: l.content.data.conversationId,
                  commentAttachmentConversationId: (0, w.n1)(e.value) ?? l.content.data.conversationId,
                  annotationFlow: l.content.data.snapshot.annotationFlow,
                  browserSnapshot: l.content.data.snapshot,
                }
              : {}),
          }),
          (this.#o = l.createToolbarContribution({
            tabId: n.tabId,
            getLifecycle: () => ({
              state: this.#e,
              hostId: this.#a,
              ownsTab: this.scope.get(this.controller.tabById$, this.tab.tabId)?.dndId === this.tab.dndId,
            }),
            onStateChanged: () => {
              "detached" === this.#e && this.#d()
            },
          })))
      }
      get toolbar() {
        return this.#o.toolbar
      }
      getToolbarState() {
        return { kind: this.prepared.content.kind, data: this.#o.getState(this.scope.get, this.#a) }
      }
      moved() {
        "source" === this.#e &&
          ((this.#e = "detached"),
          this.#d(),
          (0, d.Y)(this.scope, () => {
            this.controller.pinTab(this.scope, this.tab.tabId)
            let e = this.scope.get(this.controller.tabById$, this.tab.tabId),
              t = null == e ? null : (0, k.GL)(this.scope, e)
            ;(this.controller.updateTab(this.scope, this.tab.tabId, { durableRoute: t ?? void 0 }),
              this.scope.set(E.Zw, (e) => [...e, this.#l]),
              (0, P.FS)(this.scope, this.tab.tabId, e?.title ?? this.tab.title))
          }),
          requestAnimationFrame(() => {
            "detached" === this.#e && this.prepared.release()
          }))
      }
      #d() {
        ;(this.#i?.(),
          (this.#i = this.scope.watch(({ get: e }) => {
            let t = e(I.dY)
            ;(null != t && (this.#a = (0, h.Cg)(e, t) ?? e(h.sb, t) ?? this.#a),
              (this.#r = e(h.HX, null == t ? null : { hostId: this.#a, threadId: t }) ?? e(T.AT) ?? this.#r),
              x.appServices.detachedWindows
                ?.setChrome(this.scope.value.clientThreadId, this.tab.tabId, N(this.#r, e(m.g), e(p.cZ)), {
                  kind: this.prepared.content.kind,
                  data: this.#o.getState(e, this.#a),
                })
                .catch(() => {}))
          })))
      }
      async focus() {
        if ("detached" !== this.#e) return !1
        let e = this.#c()
        return null != e && (await e(), !0)
      }
      #c() {
        let e = this.scope.value,
          t =
            this.scope.get(I.dY) ??
            ((0, c.L$F)(e.clientThreadId) &&
            ("home" !== e.routeKind ||
              null != this.scope.get(I.Pt, e.clientThreadId) ||
              null != this.scope.get(C.e7, e.clientThreadId))
              ? e.clientThreadId
              : null)
        if ("home" === e.routeKind && null == t) {
          let t = this.scope.get(g.x2)
          if (t?.pathname === e.pathname && t.search === (e.search ?? "")) return () => {}
        }
        let n =
            null == e.persistentWorkspace &&
            null != t &&
            "remote-thread" !== e.routeKind &&
            "chatgpt-thread" !== e.routeKind,
          l = n && "local-thread" !== e.routeKind ? (0, c._RT)(t) : e.pathname,
          a = new URLSearchParams(e.search)
        return (
          n && a.set("hostId", this.#a),
          this.scope.get(u.gM).prepareNavigation({ pathname: l, search: a.toString() })
        )
      }
      [l]() {
        this.#s || ((this.#s = !0), this.#i?.(), (this.#i = null), this.#o[Symbol.dispose]())
      }
      requestClose() {
        "detached" === this.#e &&
          this.scope.get(this.controller.tabById$, this.tab.tabId)?.dndId === this.tab.dndId &&
          this.controller.closeTab(this.scope, this.tab.tabId)
      }
      closed() {
        if ("closed" === this.#e || "restored" === this.#e) return
        ;(this.moved(),
          (this.#e = "closed"),
          this[Symbol.dispose](),
          this.#n?.release(),
          (this.#n = null),
          this.prepared.closed(),
          this.scope.set(E.Zw, (e) => e.filter((e) => e !== this.#l)),
          this.controller.detachTabForTransfer(this.scope, this.tab.tabId, this.tab.dndId))
        let e = this.scope.get(I.dY)
        null != e && this.scope.get(j.zd) && (0, j.V1)((0, I.r2)(this.scope, e), e, [this.tab.tabId])
      }
      async updateTab(e, t) {
        let [{ captureThreadTabRouteCheckpoint: l }, { getThreadBrowserConversationId: a }] = await Promise.all([
            Promise.resolve().then(() => n("pdXN")),
            Promise.resolve().then(() => n("nKJ6")),
          ]),
          r = this.scope.get(this.controller.tabById$, this.tab.tabId),
          i = r?.renameValue ?? e
        if ("detached" !== this.#e) return
        this.controller.updateTab(this.scope, this.tab.tabId, {
          title: i,
          renamePlaceholder: e,
          durableRoute: t ?? void 0,
        })
        let o = this.scope.get(I.dY)
        null != o && this.scope.get(j.zd) && this.scope.set(j.x0, o, l(this.scope, a(this.scope)))
      }
      async prepareRestore(e) {
        let t = this.tab.tabType.windowTransfer
        if (
          "detached" !== this.#e ||
          null != this.#t ||
          null == t ||
          P.bv.has(this.tab.dndId) ||
          this.scope.get(this.controller.tabById$, this.tab.tabId)?.dndId !== this.tab.dndId
        )
          return null
        let n = { closeSource: null, cancel: () => (0, P.K8)(this.scope, this.tab.tabId) }
        ;((this.#t = n), P.bv.set(this.tab.dndId, n), this.#u("preparing"))
        try {
          let l = this.#c()
          if (null == l) return (this.restoreFinished("not-moved"), null)
          if ((await l(), this.#t !== n)) return null
          ;(0, S.Xr)(this.scope, this.tab.tabId)
          let a = await (async function (e, t, n) {
            return t.kind !== n.kind ? null : t.prepareDestination(e, n.data)
          })(this.scope, t, e)
          if (null == a) return (this.restoreFinished("not-moved"), null)
          if (this.#t !== n || this.scope.get(this.controller.tabById$, this.tab.tabId)?.dndId !== this.tab.dndId)
            return (a.release(), null)
          return ((this.#n = a), this.#u("restoring"), a.receiver)
        } catch {
          return (this.restoreFinished("not-moved"), null)
        }
      }
      restoreFinished(e) {
        let t = this.#t
        if (null != t) {
          switch (
            ((0, v.yy)(this.scope, o.CodexTabWindowTransferResult, {
              action: "reattach",
              tabType: this.prepared.content.kind,
              result: e,
            }),
            (this.#t = null),
            P.bv.get(this.tab.dndId) === t && P.bv.delete(this.tab.dndId),
            e)
          ) {
            case "moved":
              ;((this.#e = "restored"),
                this[Symbol.dispose](),
                this.scope.set(E.Zw, (e) => e.filter((e) => e !== this.#l)))
              break
            case "closed":
              this.closed()
              break
            case "not-moved":
              ;(this.#n?.release(), "closed" !== this.#e && this.#u("detached"))
          }
          ;((this.#n = null), t.closeSource?.())
        }
      }
      recordTitleBarAction(e) {
        "detached" === this.#e && (0, v.yy)(this.scope, o.CodexDetachedWindowTitleBarAction, { action: e })
      }
      #u(e) {
        let t = this.#l
        ;((this.#l = { ...t, phase: e }), this.scope.set(E.Zw, (e) => e.map((e) => (e === t ? this.#l : e))))
      }
    }
    function N(e, t, n) {
      return {
        sourceTitle: e ?? t.formatMessage({ id: "codex.taskRow.title", defaultMessage: "New chat" }),
        focusSourceLabel: t.formatMessage({ id: "appShell.detachedWindow.focusSource", defaultMessage: "Focus chat" }),
        focusSourceFailedLabel: t.formatMessage({
          id: "appShell.detachedWindow.focusSourceFailed",
          defaultMessage: "Couldn\u2019t show chat",
        }),
        pinLabel: t.formatMessage({ id: "appShell.detachedWindow.pin", defaultMessage: "Keep window on top" }),
        unpinLabel: t.formatMessage({
          id: "appShell.detachedWindow.unpin",
          defaultMessage: "Stop keeping window on top",
        }),
        pinFailedLabel: t.formatMessage({
          id: "appShell.detachedWindow.pinFailed",
          defaultMessage: "Couldn\u2019t change window order",
        }),
        restoreLabel: t.formatMessage({
          id: "appShell.detachedWindow.restore",
          defaultMessage: "Restore to main window",
        }),
        restoreFailedLabel: t.formatMessage({
          id: "appShell.detachedWindow.restoreFailed",
          defaultMessage: "Couldn\u2019t return this tab to the main window",
        }),
        direction: (0, b.b)(t.locale),
        locale: t.locale,
        appearance: n,
      }
    }
    n.d(
      t,
      {},
      {
        moveTabToNewWindow: async function (e, t, n, l) {
          let a = x.appServices.detachedWindows,
            d = n.tabType.windowTransfer,
            c = {
              closeSource: null,
              cancel: () => {
                a?.close(e.value.clientThreadId, n.tabId).catch(() => {})
              },
            },
            u = "not-moved"
          try {
            let l = { stack: [], error: void 0, hasError: !1 }
            try {
              if (
                e.get(C.aY) ||
                n.isWorkspaceHome ||
                null == a ||
                null == d ||
                P.bv.has(n.dndId) ||
                !d.canTransfer(e, n.props)
              )
                return u
              P.bv.set(n.dndId, c)
              let i = await d.prepareSource(e, n.props)
              if (null == i || null != c.closeSource || e.get(t.tabById$, n.tabId)?.dndId !== n.dndId) return u
              let h = new A(e, t, n, i),
                f = (0, r._)(l, new s.AX(h), !1),
                b = e.get(m.g)
              if (
                e.get(C.aY) ||
                null != c.closeSource ||
                e.get(t.tabById$, n.tabId)?.dndId !== n.dndId ||
                !d.canTransfer(e, n.props)
              )
                return u
              switch (
                ((u = await a.open(
                  {
                    tabId: n.tabId,
                    sourceThreadId: e.value.clientThreadId,
                    sourceConversationId:
                      "remote-thread" === e.value.routeKind || "chatgpt-thread" === e.value.routeKind
                        ? void 0
                        : e.get(I.dY),
                    title: n.title,
                    chrome: N(e.get(T.AT), b, e.get(p.cZ)),
                    toolbarState: h.getToolbarState(),
                    content: i.content,
                    durableRoute: (0, k.GL)(e, n) ?? null,
                  },
                  f,
                )),
                (0, v.yy)(e, o.CodexTabWindowTransferResult, { action: "detach", tabType: d.kind, result: u }),
                u)
              ) {
                case "moved":
                  h.moved()
                  break
                case "closed":
                  h.closed()
              }
              return u
            } catch (e) {
              ;((l.error = e), (l.hasError = !0))
            } finally {
              ;(0, i._)(l)
            }
          } finally {
            ;(l?.[Symbol.dispose](),
              P.bv.get(n.dndId) === c && (P.bv.delete(n.dndId), "moved" !== u && c.closeSource?.()))
          }
        },
      },
    )
  },
  qRqa: function (e, t, n) {
    var l = n("alUj"),
      a = n("niyd"),
      r = n("JyQW"),
      i = n("on57"),
      o = n("nucZ"),
      s = n("fo2r"),
      d = n("AApV"),
      c = n("gbrq"),
      u = n("ygO2"),
      h = n("bVeK"),
      p = n("RNul"),
      f = n("tSEg"),
      m = n("I7bK"),
      b = n("Wz6P")
    function g(e) {
      let t,
        n,
        o,
        s,
        d,
        c,
        p,
        f = (0, a.c)(29),
        {
          actions: m,
          children: b,
          footer: g,
          shellHeaderControlsSpacer: x,
          leading: w,
          navigation: y,
          renderSlots: I,
          placement: S,
          showHeader: j,
          variant: T,
          onKeyDown: C,
        } = e,
        k = void 0 === S ? "shell" : S,
        P = void 0 === j || j,
        E = void 0 === T ? "default" : T
      f[0] !== e.closeLabel || f[1] !== e.onClose || f[2] !== e.showCloseButton
        ? ((t =
            !1 === e.showCloseButton
              ? null
              : (0, l.jsx)(r.m, {
                  content: e.closeLabel,
                  openDelay: 250,
                  children: (0, l.jsx)(u.$, {
                    "aria-label": e.closeLabel,
                    color: "ghost",
                    size: "toolbar",
                    uniform: !0,
                    onClick: e.onClose,
                    children: (0, l.jsx)(h.pgK, {}),
                  }),
                })),
          (f[0] = e.closeLabel),
          (f[1] = e.onClose),
          (f[2] = e.showCloseButton),
          (f[3] = t))
        : (t = f[3])
      let A = t
      f[4] !== m || f[5] !== A || f[6] !== w || f[7] !== y || f[8] !== k || f[9] !== x || f[10] !== P || f[11] !== E
        ? ((n = P
            ? (0, l.jsx)(v, {
                actions: m,
                closeAction: A,
                shellHeaderControlsSpacer: x,
                leading: w,
                navigation: y,
                placement: k,
                variant: E,
              })
            : null),
          (f[4] = m),
          (f[5] = A),
          (f[6] = w),
          (f[7] = y),
          (f[8] = k),
          (f[9] = x),
          (f[10] = P),
          (f[11] = E),
          (f[12] = n))
        : (n = f[12])
      let N = n
      f[13] !== b
        ? ((o = (0, l.jsx)("div", { className: "flex min-h-0 flex-1 flex-col", children: b })),
          (f[13] = b),
          (f[14] = o))
        : (o = f[14])
      let W = o
      f[15] !== g || f[16] !== E
        ? ((s =
            null == g
              ? null
              : (0, l.jsx)("div", {
                  className:
                    "summary" === E
                      ? "pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-surface from-50% via-surface/50 via-75% to-transparent p-6"
                      : "shrink-0 border-t border-default p-panel",
                  children: "summary" === E ? (0, l.jsx)("div", { className: "pointer-events-auto", children: g }) : g,
                })),
          (f[15] = g),
          (f[16] = E),
          (f[17] = s))
        : (s = f[17])
      let L = s,
        _ = "summary" === E && "relative"
      return (
        f[18] !== _
          ? ((d = (0, i.A)("@container/app-shell-detail-panel flex h-full min-h-0 flex-col bg-surface", _)),
            (f[18] = _),
            (f[19] = d))
          : (d = f[19]),
        f[20] !== W || f[21] !== L || f[22] !== N || f[23] !== I
          ? ((c =
              null == I
                ? (0, l.jsxs)(l.Fragment, { children: [N, W, L] })
                : I({
                    headerRows: null == N ? [] : [{ id: "detail-panel-header", height: "content", content: N }],
                    content: (0, l.jsxs)("div", {
                      className: "relative flex h-full min-h-0 flex-col",
                      children: [W, L],
                    }),
                  })),
            (f[20] = W),
            (f[21] = L),
            (f[22] = N),
            (f[23] = I),
            (f[24] = c))
          : (c = f[24]),
        f[25] !== C || f[26] !== d || f[27] !== c
          ? ((p = (0, l.jsx)("div", { className: d, role: "presentation", onKeyDown: C, children: c })),
            (f[25] = C),
            (f[26] = d),
            (f[27] = c),
            (f[28] = p))
          : (p = f[28]),
        p
      )
    }
    function v(e) {
      let t,
        n,
        r,
        o,
        s,
        c,
        u,
        h = (0, a.c)(36),
        {
          actions: p,
          closeAction: f,
          shellHeaderControlsSpacer: b,
          leading: g,
          navigation: v,
          placement: w,
          variant: y,
        } = e,
        I = (0, d.useContext)(m.f$),
        S = "shell" === w ? I : null
      ;(h[0] !== S ? ((t = null == S ? null : (0, l.jsx)(x, {})), (h[0] = S), (h[1] = t)) : (t = h[1]),
        h[2] !== g || h[3] !== t
          ? ((n = (0, l.jsxs)(l.Fragment, { children: [t, g] })), (h[2] = g), (h[3] = t), (h[4] = n))
          : (n = h[4]))
      let j = n,
        T = "shell" === w && "draggable"
      if (null == v) {
        let e,
          t,
          n,
          a,
          r,
          o = "summary" === y ? "min-h-toolbar border-b border-default px-6 py-3" : "h-toolbar px-toolbar"
        h[5] !== T || h[6] !== o
          ? ((e = (0, i.A)("flex min-w-0 shrink-0 items-center gap-2", T, o)), (h[5] = T), (h[6] = o), (h[7] = e))
          : (e = h[7])
        let s = "summary" === y && "flex-1"
        return (
          h[8] !== s ? ((t = (0, i.A)("flex min-w-0 items-center", s)), (h[8] = s), (h[9] = t)) : (t = h[9]),
          h[10] !== j || h[11] !== t
            ? ((n = (0, l.jsx)("div", { className: t, children: j })), (h[10] = j), (h[11] = t), (h[12] = n))
            : (n = h[12]),
          h[13] !== p || h[14] !== f || h[15] !== b
            ? ((a = (0, l.jsxs)("div", {
                className: "ms-auto flex min-w-0 shrink-0 items-center gap-1.5",
                children: [p, f, b],
              })),
              (h[13] = p),
              (h[14] = f),
              (h[15] = b),
              (h[16] = a))
            : (a = h[16]),
          h[17] !== e || h[18] !== n || h[19] !== a
            ? ((r = (0, l.jsxs)("div", { className: e, children: [n, a] })),
              (h[17] = e),
              (h[18] = n),
              (h[19] = a),
              (h[20] = r))
            : (r = h[20]),
          r
        )
      }
      return (
        h[21] !== T
          ? ((r = (0, i.A)(
              "grid h-toolbar min-w-0 shrink-0 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 px-toolbar [@container_app-shell-detail-panel_(max-width:899px)]:grid-cols-[auto_minmax(0,1fr)_auto] [@container_app-shell-detail-panel_(max-width:899px)]:gap-1",
              T,
            )),
            (h[21] = T),
            (h[22] = r))
          : (r = h[22]),
        h[23] !== j
          ? ((o = (0, l.jsx)("div", { className: "flex min-w-0 items-center gap-2 justify-self-start", children: j })),
            (h[23] = j),
            (h[24] = o))
          : (o = h[24]),
        h[25] !== v
          ? ((s = (0, l.jsx)("div", {
              className:
                "min-w-0 justify-self-center [@container_app-shell-detail-panel_(max-width:899px)]:w-full [@container_app-shell-detail-panel_(max-width:899px)]:justify-self-stretch",
              children: v,
            })),
            (h[25] = v),
            (h[26] = s))
          : (s = h[26]),
        h[27] !== p || h[28] !== f || h[29] !== b
          ? ((c = (0, l.jsxs)("div", {
              className: "flex min-w-0 shrink-0 items-center justify-end gap-1 justify-self-end",
              children: [p, f, b],
            })),
            (h[27] = p),
            (h[28] = f),
            (h[29] = b),
            (h[30] = c))
          : (c = h[30]),
        h[31] !== r || h[32] !== o || h[33] !== s || h[34] !== c
          ? ((u = (0, l.jsxs)("div", { className: r, children: [o, s, c] })),
            (h[31] = r),
            (h[32] = o),
            (h[33] = s),
            (h[34] = c),
            (h[35] = u))
          : (u = h[35]),
        u
      )
    }
    function x() {
      let e,
        t = (0, a.c)(2),
        { titleBarLeftInset: n, isContentFullWidth: r } = (0, m.Fd)()
      return r
        ? (t[0] !== n
            ? ((e = (0, l.jsx)(o.P.div, {
                "aria-hidden": !0,
                className: "pointer-events-none h-full shrink-0",
                style: { width: n },
              })),
              (t[0] = n),
              (t[1] = e))
            : (e = t[1]),
          e)
        : null
    }
    n.d(
      t,
      {},
      {
        JR: g,
        Sn: function (e) {
          let t,
            n,
            r,
            i,
            o = (0, a.c)(16),
            { behavior: u, children: h, isOpen: p, onClose: m, paneWidth: g, presentation: v } = e,
            x = void 0 === u ? "controlled" : u,
            w = void 0 === p || p,
            y = (0, s.gh)(f.GD)
          o[0] !== m ? ((t = () => m?.()), (o[0] = m), (o[1] = t)) : (t = o[1])
          let I = (0, d.useEffectEvent)(t)
          return (
            o[2] !== x || o[3] !== I || o[4] !== w || o[5] !== y
              ? ((n = () => ("persistent" === x ? (0, c.BX)(y) : (0, c._S)(y, w, I))),
                (o[2] = x),
                (o[3] = I),
                (o[4] = w),
                (o[5] = y),
                (o[6] = n))
              : (n = o[6]),
            o[7] !== x || o[8] !== w || o[9] !== y
              ? ((r = [x, w, y]), (o[7] = x), (o[8] = w), (o[9] = y), (o[10] = r))
              : (r = o[10]),
            (0, d.useLayoutEffect)(n, r),
            o[11] !== h || o[12] !== w || o[13] !== g || o[14] !== v
              ? ((i = w
                  ? (0, l.jsx)(b.D, {
                      paneWidth: g,
                      presentation: v,
                      children: (0, l.jsx)("div", { className: "h-full", children: h }),
                    })
                  : null),
                (o[11] = h),
                (o[12] = w),
                (o[13] = g),
                (o[14] = v),
                (o[15] = i))
              : (i = o[15]),
            i
          )
        },
        vr: function (e) {
          let t,
            n,
            r,
            i,
            o,
            s = (0, a.c)(9)
          return (
            s[0] !== e
              ? (({ loadingLabel: t, ...n } = e), (s[0] = e), (s[1] = t), (s[2] = n))
              : ((t = s[1]), (n = s[2])),
            s[3] === Symbol.for("react.memo_cache_sentinel")
              ? ((r = (0, l.jsx)(p.y, { className: "icon-lg" })), (s[3] = r))
              : (r = s[3]),
            s[4] !== t
              ? ((i = (0, l.jsxs)("div", {
                  className: "flex h-full items-center justify-center",
                  role: "status",
                  children: [r, (0, l.jsx)("span", { className: "sr-only", children: t })],
                })),
                (s[4] = t),
                (s[5] = i))
              : (i = s[5]),
            s[6] !== n || s[7] !== i
              ? ((o = (0, l.jsx)(g, { ...n, children: i })), (s[6] = n), (s[7] = i), (s[8] = o))
              : (o = s[8]),
            o
          )
        },
      },
    )
  },
  OHD8k: function (e, t, n) {
    let l
    n.d(t, { G: () => ni })
    var a = n("AApV"),
      r = n("alUj"),
      i = n("niyd"),
      o = n("fo2r"),
      s = n("Aof8"),
      d = n("tSEg"),
      c = n("QcW8"),
      u = n("tVrA"),
      h = n("dNkn")
    function p(e) {
      let t,
        n = (0, i.c)(2),
        { hidden: l } = e
      return (
        n[0] !== l
          ? ((t = (0, r.jsx)("div", {
              "aria-hidden": !0,
              hidden: l,
              "data-app-shell-fade": !0,
              className:
                "pointer-events-none absolute inset-x-0 top-0 z-20 h-(--app-shell-content-fade-height) bg-[image:var(--app-shell-content-fade)] text-surface transition-opacity duration-basic",
            })),
            (n[0] = l),
            (n[1] = t))
          : (t = n[1]),
        t
      )
    }
    var f = n("qRqa"),
      m = n("MCtJ"),
      b = n("Wz6P"),
      g = n("on57"),
      v = n("kCJ5"),
      x = n("rxNx"),
      w = n("nucZ"),
      y = n("ho10"),
      I = n("VsZQ"),
      S = n("Uokk"),
      j = n("Pxmh"),
      T = n("wD9O"),
      C = n("xnCS"),
      k = n("ygO2"),
      P = n("XYHU"),
      E = n("nlNF"),
      A = n("zm5q"),
      N = n("f4Vb"),
      W = n("nsuH"),
      L = n("Zb8o"),
      _ = n("jZDY"),
      M = n("bIvi"),
      $ = n("gbrq"),
      R = n("RqCy"),
      D = n("PGrW"),
      U = n("rmk3"),
      F = n("khOd"),
      B = n("JCJj"),
      O = n("I7bK"),
      G = n("A3MQ"),
      K = n("lixQ")
    let z =
        "[&_a]:pointer-events-auto [&_button]:pointer-events-auto [&_input]:pointer-events-auto [&_select]:pointer-events-auto [&_textarea]:pointer-events-auto",
      H = (0, o.un)(d.GD, ({ get: e }) => e(B.$n)?.isFullWidth === !0)
    function V(e) {
      let t,
        n,
        l,
        a,
        s,
        h,
        p,
        f,
        m,
        b,
        I,
        S,
        j,
        T,
        C,
        k,
        P,
        E,
        A,
        L,
        $,
        B,
        V,
        eo,
        ed,
        ec,
        eu,
        eh,
        ep,
        ef,
        em,
        eb,
        eg,
        ev,
        ex,
        ew,
        ey,
        eI,
        eS,
        ej,
        eT = (0, i.c)(210),
        {
          panePlacement: eC,
          contentPaneWidth: ek,
          navigation: eP,
          layout: eE,
          hasMainToolbarTrailingSlot: eA,
          hasMainContentBorder: eN,
          panelExpanded: eW,
        } = e,
        { direction: eL, isContentPaneAtStart: e_ } = eC,
        eM = (0, o.gh)(d.GD),
        {
          hasLeadingSidebar: e$,
          leadingSidebarWidth: eR,
          sidebarMotion: eD,
          hasFullHeightPageSurface: eU,
          hasPageSurface: eF,
          isApplicationMenuBarEnabled: eB,
          isExpandedLeftPanelVisible: eO,
        } = eP,
        {
          headerLeftWidth: eG,
          headerRightWidth: eK,
          leftPanelAnimatedWidth: ez,
          titleBarLeftInset: eH,
          rightPanelVisibleWidth: eV,
          isContentFullWidth: eq,
          titlebarSlots: eX,
        } = (0, O.Fd)(),
        {
          hasTitlebarHeader: eY,
          isApplicationMenuPageHeader: eZ,
          hasPageHeader: eJ,
          page: eQ,
          divider: e0,
          headerOverlapsContent: e1,
          tabsFillPageHeader: e2,
        } = eE,
        {
          options: e5,
          panelOpen: e3,
          dockedSummary: e4,
          contentSurface: e6,
          toolbar: e7,
          showHeaderSeparator: e8,
        } = eQ,
        e9 = (0, v.d)(0),
        te = (0, v.d)(0),
        tt = (0, v.d)("0px")
      eT[0] !== tt
        ? ((t = (e) => {
            tt.set(`${(0, N.q)(e).width}px`)
          }),
          (eT[0] = tt),
          (eT[1] = t))
        : (t = eT[1])
      let tn = (0, W.wY)(t)
      eT[2] !== tt || eT[3] !== tn
        ? ((n = (e) => {
            ;(tn(e), null == e && tt.set("0px"))
          }),
          (eT[2] = tt),
          (eT[3] = tn),
          (eT[4] = n))
        : (n = eT[4])
      let tl = (0, M.K)(n)
      eT[5] !== ez ? ((l = () => `${ez.get()}px`), (eT[5] = ez), (eT[6] = l)) : (l = eT[6])
      let ta = (0, x.G)(l),
        tr = (0, o.Ul)(c.Wg),
        ti = (0, o.Ul)(c.P1),
        to = (0, o.Ul)(c.I7),
        ts = (0, o.Ul)(c.nm),
        td = (0, D.L7)((0, R.yv)(c.fT)),
        tc = !eO && !eB,
        tu = eF && !eB,
        th = eF && !eY,
        tp = null != td || th
      eT[7] !== ts || eT[8] !== tp
        ? ((a = tp ? ts.filter(er) : []), (eT[7] = ts), (eT[8] = tp), (eT[9] = a))
        : (a = eT[9])
      let tf = a
      eT[10] !== ts || eT[11] !== tp
        ? ((s = tp ? ts.filter(ea) : ts), (eT[10] = ts), (eT[11] = tp), (eT[12] = s))
        : (s = eT[12])
      let tm = s,
        tb = th ? te : eK,
        tg = (0, x.G)(tb, el),
        tv = (0, o.Ul)(!eF && H),
        tx = (0, o.Ul)(c.bW),
        tw = null != tx
      eT[13] !== tx ? ((h = tx ?? {}), (eT[13] = tx), (eT[14] = h)) : (h = eT[14])
      let { mode: ty, isVisible: tI, sideTabStrip: tS } = h,
        tj = "full" === ty,
        tT = tj && tI,
        tC = tj || e_,
        tk = (0, o.Ul)(F.GB),
        tP = (0, _.I)()
      eT[15] !== tT || eT[16] !== eG || eT[17] !== tP || eT[18] !== ez || eT[19] !== eD
        ? ((p = () => {
            if (!tP) return "var(--app-shell-left-panel-width)"
            if (!tT || null == eD) return `${ez.get()}px`
            let e = eG.get(),
              t = Math.max(e, eD.closedWidth),
              n = Math.max(e, eD.visibleWidth.get())
            return `${t + (n - t) * eD.progress.get()}px`
          }),
          (eT[15] = tT),
          (eT[16] = eG),
          (eT[17] = tP),
          (eT[18] = ez),
          (eT[19] = eD),
          (eT[20] = p))
        : (p = eT[20])
      let tE = (0, x.G)(p),
        tA = eY && "split" === ty,
        tN = null != tS && !e_,
        tW = e5?.divider === "window",
        tL = !tW && (e2 || (eZ && e4?.headerWidth === 0)),
        t_ = eZ && e_,
        tM = tA && e_ && !eZ,
        t$ = tM && tI,
        tR = eq || tM ? "navigation" : "pane",
        tD = eZ
          ? "pe-[calc((var(--sidebar-navigation-header-height)-var(--spacing-token-button-composer))/2-var(--spacing))]"
          : void 0
      eT[21] !== e$ || eT[22] !== eY || eT[23] !== eB || eT[24] !== eR
        ? ((f = () => {
            let e = `${eR.get()}px`
            return e$ && (eB || !eY) ? `max(${e}, var(--sidebar-navigation-header-height,var(--height-toolbar)))` : e
          }),
          (eT[21] = e$),
          (eT[22] = eY),
          (eT[23] = eB),
          (eT[24] = eR),
          (eT[25] = f))
        : (f = eT[25])
      let tU = (0, x.G)(f)
      eT[26] !== tU || eT[27] !== tE
        ? ((m = () => `calc(${tE.get()} + ${tU.get()})`), (eT[26] = tU), (eT[27] = tE), (eT[28] = m))
        : (m = eT[28])
      let tF = (0, x.G)(m),
        tB = eB ? tU : tF
      eT[29] !== tU || eT[30] !== eR
        ? ((b = () => `max(0px, calc(${tU.get()} - ${eR.get()}px))`), (eT[29] = tU), (eT[30] = eR), (eT[31] = b))
        : (b = eT[31])
      let tO = (0, x.G)(b)
      eT[32] !== eB || eT[33] !== eR || eT[34] !== ez
        ? ((I = () => (eB ? 0 : ez.get()) + eR.get()), (eT[32] = eB), (eT[33] = eR), (eT[34] = ez), (eT[35] = I))
        : (I = eT[35])
      let tG = (0, x.G)(I)
      eT[36] !== tF ||
      eT[37] !== eL ||
      eT[38] !== e$ ||
      eT[39] !== eG ||
      eT[40] !== eB ||
      eT[41] !== tU ||
      eT[42] !== tb
        ? ((S = () => {
            let e = `${eG.get()}px`,
              t = tb.get(),
              n = e
            return (
              e$ && (n = eB ? `calc(${e} + ${tU.get()})` : `max(${e}, ${tF.get()})`),
              "rtl" === eL ? `inset(-32px ${n} -32px ${t}px)` : `inset(-32px ${t}px -32px ${n})`
            )
          }),
          (eT[36] = tF),
          (eT[37] = eL),
          (eT[38] = e$),
          (eT[39] = eG),
          (eT[40] = eB),
          (eT[41] = tU),
          (eT[42] = tb),
          (eT[43] = S))
        : (S = eT[43])
      let tK = (0, x.G)(S),
        tz = tu || ((!eF || tw) && (!tA || e_)) ? "0px" : "var(--app-shell-page-inline-end-inset, 0px)"
      eT[44] !== e_ || eT[45] !== tA || eT[46] !== tO || eT[47] !== eV || eT[48] !== tB
        ? ((j = () => (tA ? (e_ ? `calc(${tB.get()} + ${eV.get()}px - ${tO.get()})` : tB.get()) : "auto")),
          (eT[44] = e_),
          (eT[45] = tA),
          (eT[46] = tO),
          (eT[47] = eV),
          (eT[48] = tB),
          (eT[49] = j))
        : (j = eT[49])
      let tH = (0, x.G)(j)
      eT[50] !== tz || eT[51] !== e_ || eT[52] !== tA
        ? ((T = (e) => (tA ? (e_ ? "0px" : `calc(${e}px + ${tz})`) : "auto")),
          (eT[50] = tz),
          (eT[51] = e_),
          (eT[52] = tA),
          (eT[53] = T))
        : (T = eT[53])
      let tV = (0, x.G)(eV, T)
      eT[54] !== eV || eT[55] !== eH
        ? ((C = () => Math.max(0, eH.get() - eV.get())), (eT[54] = eV), (eT[55] = eH), (eT[56] = C))
        : (C = eT[56])
      let tq = (0, x.G)(C),
        tX = tA && (e_ || eW)
      eT[57] !== tX ? ((k = (e) => (tX ? e : 0)), (eT[57] = tX), (eT[58] = k)) : (k = eT[58])
      let tY = (0, x.G)(eH, k)
      eT[59] !== ek ||
      eT[60] !== tz ||
      eT[61] !== e$ ||
      eT[62] !== eq ||
      eT[63] !== e_ ||
      eT[64] !== tA ||
      eT[65] !== tO ||
      eT[66] !== eV
        ? ((P = () => {
            let e = (eq ? ek : eV).get()
            return tA && e_ && e$ ? `max(0px, calc(${e}px + ${tz} - ${tO.get()}))` : `calc(${e}px + ${tz})`
          }),
          (eT[59] = ek),
          (eT[60] = tz),
          (eT[61] = e$),
          (eT[62] = eq),
          (eT[63] = e_),
          (eT[64] = tA),
          (eT[65] = tO),
          (eT[66] = eV),
          (eT[67] = P))
        : (P = eT[67])
      let tZ = (0, x.G)(P),
        tJ = (eq && !tw) || tv
      ;(0, u.I)(eM, c.bX, !tJ)
      let tQ = ti.filter(en),
        t0 = ti.filter(et),
        t1 = !e3 && t0.some(ee),
        t2 = t1 && !eB ? eG : tF,
        t5 = eq ? e9 : eV
      eT[68] !== tF || eT[69] !== tg || eT[70] !== eG || eT[71] !== eB
        ? ((E = () => (eB ? tg.get() : `calc(${tF.get()} + ${tg.get()} - ${eG.get()}px)`)),
          (eT[68] = tF),
          (eT[69] = tg),
          (eT[70] = eG),
          (eT[71] = eB),
          (eT[72] = E))
        : (E = eT[72])
      let t3 = (0, x.G)(E),
        t4 = t1 ? t3 : void 0
      eT[73] !== tt || eT[74] !== t4
        ? ((A = { "--app-shell-header-end-actions-width": tt, "--titlebar-balance": t4 }),
          (eT[73] = tt),
          (eT[74] = t4),
          (eT[75] = A))
        : (A = eT[75])
      let t6 = A,
        t7 = ti.filter(Q),
        t8 = tQ.length > 0,
        t9 = t0.length > 0,
        ne = t7.length > 0,
        nt = t7.some(J),
        nn = e7?.inline,
        nl = tm.length > 0 ? "pe-1.5" : "pe-2",
        na = e_ ? tB : "auto",
        nr = e_ ? "auto" : 0
      eT[76] !== tZ || eT[77] !== na || eT[78] !== nr
        ? ((L = { insetInlineStart: na, insetInlineEnd: nr, width: tZ }),
          (eT[76] = tZ),
          (eT[77] = na),
          (eT[78] = nr),
          (eT[79] = L))
        : (L = eT[79])
      let ni = L
      eT[80] !== ni || eT[81] !== tg
        ? (($ = { ...ni, "--app-shell-titlebar-trailing-width": tg }), (eT[80] = ni), (eT[81] = tg), (eT[82] = $))
        : ($ = eT[82])
      let no = $
      eT[83] !== e$ || eT[84] !== tU
        ? ((B = e$
            ? (0, r.jsx)(w.P.div, {
                "aria-hidden": !0,
                "data-app-shell-leading-sidebar-spacer": !0,
                className: "pointer-events-none h-full shrink-0 [-webkit-app-region:initial]",
                style: { width: tU },
              })
            : null),
          (eT[83] = e$),
          (eT[84] = tU),
          (eT[85] = B))
        : (B = eT[85])
      let ns = B,
        nd = U.t,
        nc = w.P,
        nu = tu
          ? "absolute inset-x-0 top-0"
          : "fixed top-[calc(var(--app-shell-root-banner-height,0px)+var(--app-shell-page-banner-height,0px)+var(--app-shell-application-menu-height,0px))] end-[var(--app-shell-trailing-sidebar-width,0px)]",
        nh =
          tu &&
          !eY &&
          "[--app-shell-page-header-offset:calc(var(--app-shell-titlebar-height)+var(--app-shell-page-banner-height,0px))]",
        np = eZ
          ? "[--app-shell-titlebar-height:var(--app-shell-header-height)] [--app-shell-page-inline-end-inset:0px]"
          : eY && "[--app-shell-header-height:var(--app-shell-titlebar-height)]",
        nf =
          tL &&
          "after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:border-b-hairline after:border-default after:content-['']",
        nm = !tw && (e1 || nn ? "bg-transparent" : "bg-[var(--codex-titlebar-tint,transparent)]"),
        nb = !tu && !eB && "start-0 shell-debug-panel-margins",
        ng = th && !tu && "pe-(--app-shell-page-inline-end-inset)",
        nv =
          tW &&
          "after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:border-b after:border-[light-dark(var(--color-border-subtle),var(--color-border))] after:content-['']"
      eT[86] !== nu ||
      eT[87] !== nh ||
      eT[88] !== np ||
      eT[89] !== nf ||
      eT[90] !== nm ||
      eT[91] !== nb ||
      eT[92] !== ng ||
      eT[93] !== nv
        ? ((V = (0, g.$)(
            "shell-header-controls [anchor-scope:--titlebar-end-controls]",
            "pointer-events-none z-30 flex h-[var(--app-shell-titlebar-height,var(--height-toolbar))] min-w-0 items-center overflow-x-clip draggable",
            nu,
            nh,
            np,
            nf,
            nm,
            nb,
            ng,
            nv,
          )),
          (eT[86] = nu),
          (eT[87] = nh),
          (eT[88] = np),
          (eT[89] = nf),
          (eT[90] = nm),
          (eT[91] = nb),
          (eT[92] = ng),
          (eT[93] = nv),
          (eT[94] = V))
        : (V = eT[94])
      let nx = !!tT || void 0,
        nw = eB ? ta : void 0
      ;(eT[95] !== nw ? ((eo = { insetInlineStart: nw }), (eT[95] = nw), (eT[96] = eo)) : (eo = eT[96]),
        eT[97] !== ni ||
        eT[98] !== e0 ||
        eT[99] !== e4?.headerWidth ||
        eT[100] !== e$ ||
        eT[101] !== tG ||
        eT[102] !== eZ
          ? ((ed =
              null != e0
                ? (0, r.jsx)(w.P.div, {
                    "aria-hidden": !0,
                    "data-app-shell-rail-header-divider": ("workspace" === e0 && !e$ && !eZ) || void 0,
                    className: "pointer-events-none absolute bottom-0 border-t-hairline border-default",
                    style: "content" === e0 ? ni : { insetInlineStart: tG, insetInlineEnd: e4?.headerWidth ?? 0 },
                  })
                : null),
            (eT[97] = ni),
            (eT[98] = e0),
            (eT[99] = e4?.headerWidth),
            (eT[100] = e$),
            (eT[101] = tG),
            (eT[102] = eZ),
            (eT[103] = ed))
          : (ed = eT[103]),
        eT[104] !== e6 ||
        eT[105] !== e4?.headerWidth ||
        eT[106] !== tG ||
        eT[107] !== eZ ||
        eT[108] !== eV ||
        eT[109] !== e8
          ? ((ec =
              !e8 || e6 || eZ
                ? null
                : (0, r.jsx)(w.P.div, {
                    "aria-hidden": !0,
                    className:
                      "pointer-events-none absolute top-[var(--app-shell-page-header-offset,0px)] h-[var(--app-shell-header-height,var(--height-toolbar))] border-b-hairline border-strong",
                    style: { insetInlineStart: tG, insetInlineEnd: e4?.headerWidth || eV },
                  })),
            (eT[104] = e6),
            (eT[105] = e4?.headerWidth),
            (eT[106] = tG),
            (eT[107] = eZ),
            (eT[108] = eV),
            (eT[109] = e8),
            (eT[110] = ec))
          : (ec = eT[110]))
      let ny = eB ? ns : null,
        nI = tc ? "gap-1.5 [--spacing-toolbar-action:0px]" : void 0,
        nS = tc || (tI && tC),
        nj = eB ? e9 : tE
      ;(eT[111] !== eL ||
      eT[112] !== to ||
      eT[113] !== eG ||
      eT[114] !== th ||
      eT[115] !== nI ||
      eT[116] !== nS ||
      eT[117] !== nj
        ? ((eu = (0, r.jsx)(ei, {
            contentClassName: nI,
            direction: eL,
            entries: to,
            fitWidth: eG,
            insetEnd: nS,
            inTitlebar: th,
            slotWidth: nj,
            side: "start",
          })),
          (eT[111] = eL),
          (eT[112] = to),
          (eT[113] = eG),
          (eT[114] = th),
          (eT[115] = nI),
          (eT[116] = nS),
          (eT[117] = nj),
          (eT[118] = eu))
        : (eu = eT[118]),
        eT[119] !== tT || eT[120] !== eF || eT[121] !== eO || eT[122] !== eD?.hasPageSidebar
          ? ((eh =
              tT && (eF ? eD?.hasPageSidebar : eO)
                ? (0, r.jsx)("div", {
                    "aria-hidden": !0,
                    className: "pointer-events-none h-full shrink-0 border-s border-transparent",
                  })
                : null),
            (eT[119] = tT),
            (eT[120] = eF),
            (eT[121] = eO),
            (eT[122] = eD?.hasPageSidebar),
            (eT[123] = eh))
          : (eh = eT[123]))
      let nT = eB ? null : ns,
        nC = (0, g.$)(
          "pointer-events-none top-[var(--app-shell-page-header-offset,0px)] flex h-[var(--app-shell-header-height,var(--height-toolbar))] min-w-0 flex-1 isolate self-start items-center gap-toolbar-action overflow-x-clip [contain:layout_style] [-webkit-app-region:initial]",
          nt && "@container/main-titlebar",
          nn && th && "no-drag",
          !tT && !tA && "ps-2",
          tA ? "absolute" : "relative",
          tJ && "invisible",
          tA
            ? ["pe-1.5 [--app-shell-toolbar-end-inset:0px]", eA && "me-[anchor-size(--titlebar-end-controls_inline)]"]
            : nl,
          th && "rounded-se-xl-base",
          eJ &&
            e5?.background === "header" && [
              "bg-surface",
              eN && [
                tu && "border-l-hairline border-l-(--app-shell-sidebar-divider)",
                eU && "min-[768px]:border-l-hairline min-[768px]:border-l-(--app-shell-sidebar-divider)",
              ],
            ],
          eJ &&
            !eZ &&
            e5?.divider === "header" &&
            "after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:border-b after:border-subtle after:content-['']",
        )
      ;(eT[124] !== tV || eT[125] !== tH
        ? ((ep = { insetInlineStart: tH, insetInlineEnd: tV }), (eT[124] = tV), (eT[125] = tH), (eT[126] = ep))
        : (ep = eT[126]),
        eT[127] !== tq || eT[128] !== t$
          ? ((ef = t$
              ? (0, r.jsx)(G.C, { boundary: "pane", className: "inset-y-0", style: { insetInlineStart: tq } })
              : null),
            (eT[127] = tq),
            (eT[128] = t$),
            (eT[129] = ef))
          : (ef = eT[129]),
        eT[130] !== tT || eT[131] !== tj || eT[132] !== tw || eT[133] !== eX || eT[134] !== tx
          ? ((em = tw
              ? (0, r.jsxs)("div", {
                  className: (0, g.$)("min-w-0 flex-1", tj && "pointer-events-auto"),
                  children: [
                    tT ? tx.toolbar : null,
                    null == eX
                      ? null
                      : (0, r.jsx)("div", {
                          "aria-hidden": tT,
                          inert: tT,
                          className: (0, g.$)("pointer-events-none min-w-0", z, tT ? "hidden" : "flex"),
                          "data-app-shell-focus-area": "main",
                          children: (0, r.jsx)(K.l, { container: eX.main }),
                        }),
                  ],
                })
              : null),
            (eT[130] = tT),
            (eT[131] = tj),
            (eT[132] = tw),
            (eT[133] = eX),
            (eT[134] = tx),
            (eT[135] = em))
          : (em = eT[135]),
        eT[136] !== eJ || eT[137] !== tr
          ? ((eb = eJ
              ? (0, r.jsx)("div", {
                  className: (0, g.$)("pointer-events-none w-full min-w-0 flex-1", z),
                  "data-app-shell-page-header": !0,
                  children: tr,
                })
              : null),
            (eT[136] = eJ),
            (eT[137] = tr),
            (eT[138] = eb))
          : (eb = eT[138]))
      let nk =
          t8 && (0, r.jsx)("div", { className: "flex min-w-0 items-center gap-toolbar-action", children: tQ.map(Z) }),
        nP =
          tT && t9
            ? (0, r.jsx)("div", {
                className: "flex max-w-1/2 min-w-0 items-center gap-toolbar-action",
                children: t0.map(Y),
              })
            : null,
        nE =
          ne &&
          (0, r.jsx)("div", {
            className: (0, g.$)("ms-auto flex items-center gap-toolbar-action", nt ? "min-w-0" : "shrink-0"),
            ref: tl,
            children: t7.map(X),
          })
      eT[139] !== tJ ||
      eT[140] !== nC ||
      eT[141] !== ep ||
      eT[142] !== ef ||
      eT[143] !== em ||
      eT[144] !== eb ||
      eT[145] !== nk ||
      eT[146] !== nP ||
      eT[147] !== nE
        ? ((eg = (0, r.jsxs)(w.P.div, {
            "aria-hidden": tJ,
            inert: tJ,
            "data-app-shell-main-titlebar": !0,
            "data-testid": "app-shell-header-context-menu-surface",
            className: nC,
            style: ep,
            children: [ef, em, eb, nk, nP, nE],
          })),
          (eT[139] = tJ),
          (eT[140] = nC),
          (eT[141] = ep),
          (eT[142] = ef),
          (eT[143] = em),
          (eT[144] = eb),
          (eT[145] = nk),
          (eT[146] = nP),
          (eT[147] = nE),
          (eT[148] = eg))
        : (eg = eT[148])
      let nA =
        t9 && !tT
          ? (0, r.jsxs)("div", {
              "aria-hidden": tJ || void 0,
              inert: tJ,
              className: (0, g.$)(
                "pointer-events-none flex h-[var(--app-shell-header-height,var(--height-toolbar))] overflow-x-clip [-webkit-app-region:initial]",
                t1 && "[--app-shell-page-header-offset:0px]",
                tu
                  ? "absolute inset-x-0 top-[var(--app-shell-page-header-offset,0px)]"
                  : [
                      "fixed top-[calc(var(--app-shell-root-banner-height,0px)+var(--app-shell-page-banner-height,0px)+var(--app-shell-application-menu-height,0px)+var(--app-shell-page-header-offset,0px))] start-0 shell-debug-panel-margins",
                      eF
                        ? "end-[calc(var(--app-shell-trailing-sidebar-width,0px)+var(--spacing))]"
                        : "end-[var(--app-shell-trailing-sidebar-width,0px)]",
                    ],
                tJ && "invisible",
              ),
              children: [
                (0, r.jsx)(w.P.div, { "aria-hidden": !0, className: "h-full shrink-0", style: { width: t2 } }),
                (0, r.jsx)(w.P.div, {
                  className: (0, g.$)(
                    "@container/header-center-actions flex min-w-0 flex-1 items-center justify-center gap-1.5",
                    t1 && "before:w-[max(0px,var(--titlebar-balance))] after:w-[max(0px,-1*var(--titlebar-balance))]",
                  ),
                  style: t6,
                  children: t0.map(q),
                }),
                (0, r.jsx)(w.P.div, {
                  "aria-hidden": !0,
                  className: "h-full shrink-0",
                  style: { width: t1 ? tg : t5 },
                }),
              ],
            })
          : null
      eT[149] !== tR ||
      eT[150] !== tX ||
      eT[151] !== tK ||
      eT[152] !== tY ||
      eT[153] !== no ||
      eT[154] !== tg ||
      eT[155] !== tT ||
      eT[156] !== eZ ||
      eT[157] !== tv ||
      eT[158] !== t_ ||
      eT[159] !== tN ||
      eT[160] !== eX ||
      eT[161] !== tx?.paneActions
        ? ((ev =
            null == eX
              ? null
              : (0, r.jsx)(w.P.div, {
                  className: "pointer-events-none absolute inset-0 [-webkit-app-region:initial]",
                  style: { clipPath: tK },
                  children: (0, r.jsxs)(w.P.div, {
                    "aria-hidden": tT || tv,
                    inert: tT || tv,
                    className: (0, g.$)(
                      "absolute top-0 flex h-full min-w-0 overflow-x-clip [-webkit-app-region:initial] [--app-shell-header-height:var(--app-shell-titlebar-height)] [--app-shell-panel-background:transparent]",
                      "group/content-titlebar pointer-events-auto",
                      tT && "invisible",
                    ),
                    "data-app-shell-focus-area": "right-panel",
                    style: no,
                    children: [
                      (0, r.jsx)(G.C, {
                        boundary: tR,
                        className: (0, g.$)(
                          eZ || "pane" === tR ? "inset-y-0" : "top-1/2 h-4 -translate-y-1/2",
                          t_ ? "end-0" : "start-0",
                        ),
                        style: { insetInlineStart: t_ ? void 0 : tY },
                      }),
                      tX
                        ? (0, r.jsx)(w.P.div, {
                            "aria-hidden": !0,
                            className: "pointer-events-none h-full shrink-0",
                            style: { width: tY },
                          })
                        : null,
                      (0, r.jsx)(K.l, { container: eX.content }),
                      tx?.paneActions,
                      tN
                        ? (0, r.jsx)(w.P.div, {
                            "aria-hidden": !0,
                            className: "pointer-events-none ms-1.5 h-full shrink-0",
                            style: { width: tg },
                          })
                        : null,
                    ],
                  }),
                })),
          (eT[149] = tR),
          (eT[150] = tX),
          (eT[151] = tK),
          (eT[152] = tY),
          (eT[153] = no),
          (eT[154] = tg),
          (eT[155] = tT),
          (eT[156] = eZ),
          (eT[157] = tv),
          (eT[158] = t_),
          (eT[159] = tN),
          (eT[160] = eX),
          (eT[161] = tx?.paneActions),
          (eT[162] = ev))
        : (ev = eT[162])
      let nN = !tw && !eY && !t1,
        nW = tC ? eK : eV
      return (
        eT[163] !== eL ||
        eT[164] !== tD ||
        eT[165] !== tm ||
        eT[166] !== eK ||
        eT[167] !== tv ||
        eT[168] !== nN ||
        eT[169] !== nW
          ? ((ex = (0, r.jsx)(ei, {
              direction: eL,
              entries: tm,
              contentClassName: tD,
              fitWidth: eK,
              inert: tv,
              stretch: nN,
              slotWidth: nW,
              side: "end",
            })),
            (eT[163] = eL),
            (eT[164] = tD),
            (eT[165] = tm),
            (eT[166] = eK),
            (eT[167] = tv),
            (eT[168] = nN),
            (eT[169] = nW),
            (eT[170] = ex))
          : (ex = eT[170]),
        eT[171] !== eL || eT[172] !== tD || eT[173] !== te || eT[174] !== th || eT[175] !== tf || eT[176] !== td
          ? ((ew = th
              ? (0, r.jsx)("div", {
                  className: "pointer-events-none absolute end-0 top-0 h-toolbar",
                  children: (0, r.jsx)(ei, {
                    direction: eL,
                    entries: null == td ? tf : [],
                    contentClassName: tD,
                    fitWidth: te,
                    inTitlebar: !0,
                    side: "end",
                    slotWidth: "auto",
                  }),
                })
              : null),
            (eT[171] = eL),
            (eT[172] = tD),
            (eT[173] = te),
            (eT[174] = th),
            (eT[175] = tf),
            (eT[176] = td),
            (eT[177] = ew))
          : (ew = eT[177]),
        eT[178] !== tf || eT[179] !== td
          ? ((ey = null != td && tf.length > 0 ? (0, y.createPortal)((0, r.jsx)(es, { entries: tf }), td) : null),
            (eT[178] = tf),
            (eT[179] = td),
            (eT[180] = ey))
          : (ey = eT[180]),
        eT[181] !== tk || eT[182] !== tu || eT[183] !== eO || eT[184] !== ez || eT[185] !== eD?.hasPageSidebar
          ? ((eI =
              tu && tk && eD?.hasPageSidebar && eO
                ? (0, r.jsx)(w.P.div, {
                    "aria-hidden": !0,
                    className: "pointer-events-none absolute inset-y-0 w-2 no-drag",
                    style: { insetInlineStart: ez },
                  })
                : null),
            (eT[181] = tk),
            (eT[182] = tu),
            (eT[183] = eO),
            (eT[184] = ez),
            (eT[185] = eD?.hasPageSidebar),
            (eT[186] = eI))
          : (eI = eT[186]),
        eT[187] !== eL ||
        eT[188] !== eB ||
        eT[189] !== nc.header ||
        eT[190] !== V ||
        eT[191] !== nx ||
        eT[192] !== eo ||
        eT[193] !== ed ||
        eT[194] !== ec ||
        eT[195] !== ny ||
        eT[196] !== eu ||
        eT[197] !== eh ||
        eT[198] !== nT ||
        eT[199] !== eg ||
        eT[200] !== nA ||
        eT[201] !== ev ||
        eT[202] !== ex ||
        eT[203] !== ew ||
        eT[204] !== ey ||
        eT[205] !== eI
          ? ((eS = (0, r.jsxs)(nc.header, {
              className: V,
              "data-app-shell-titlebar": !0,
              "data-app-shell-application-menu-bar": eB,
              "data-app-shell-tab-row": nx,
              "data-pip-obstacle": "app-shell-header",
              dir: eL,
              style: eo,
              children: [ed, ec, ny, eu, eh, nT, eg, nA, ev, ex, ew, ey, eI],
            })),
            (eT[187] = eL),
            (eT[188] = eB),
            (eT[189] = nc.header),
            (eT[190] = V),
            (eT[191] = nx),
            (eT[192] = eo),
            (eT[193] = ed),
            (eT[194] = ec),
            (eT[195] = ny),
            (eT[196] = eu),
            (eT[197] = eh),
            (eT[198] = nT),
            (eT[199] = eg),
            (eT[200] = nA),
            (eT[201] = ev),
            (eT[202] = ex),
            (eT[203] = ew),
            (eT[204] = ey),
            (eT[205] = eI),
            (eT[206] = eS))
          : (eS = eT[206]),
        eT[207] !== nd || eT[208] !== eS
          ? ((ej = (0, r.jsx)(nd, { preserveBrowserContextMenu: !0, children: eS })),
            (eT[207] = nd),
            (eT[208] = eS),
            (eT[209] = ej))
          : (ej = eT[209]),
        ej
      )
    }
    function q(e) {
      let { actionId: t, node: n } = e
      return (0, r.jsx)("div", { className: "pointer-events-auto flex shrink-0 items-center no-drag", children: n }, t)
    }
    function X(e) {
      let { actionId: t, allowShrink: n, node: l } = e
      return (0, r.jsx)(
        "div",
        {
          className: (0, g.$)("pointer-events-auto flex items-center no-drag empty:hidden", n ? "min-w-0" : "shrink-0"),
          children: l,
        },
        t,
      )
    }
    function Y(e) {
      let { actionId: t, node: n } = e
      return (0, r.jsx)("div", { className: "pointer-events-auto flex min-w-0 items-center no-drag", children: n }, t)
    }
    function Z(e) {
      let { actionId: t, node: n } = e
      return (0, r.jsx)("div", { className: "pointer-events-auto flex min-w-0 items-center no-drag", children: n }, t)
    }
    function J(e) {
      let { allowShrink: t } = e
      return t
    }
    function Q(e) {
      let { align: t } = e
      return "end" === t
    }
    function ee(e) {
      let { desktopPlacement: t } = e
      return "titlebar" === t
    }
    function et(e) {
      let { align: t } = e
      return "center" === t
    }
    function en(e) {
      let { align: t } = e
      return "start" === t
    }
    function el(e) {
      return `${e}px`
    }
    function ea(e) {
      let { desktopPlacement: t } = e
      return "titlebar" !== t
    }
    function er(e) {
      let { desktopPlacement: t } = e
      return "titlebar" === t
    }
    function ei(e) {
      let t,
        n,
        l,
        a,
        s,
        d,
        c,
        u,
        h = (0, i.c)(29),
        {
          contentClassName: p,
          direction: f,
          entries: m,
          fitWidth: b,
          insetEnd: v,
          inert: x,
          stretch: y,
          inTitlebar: I,
          side: S,
          slotWidth: j,
        } = e,
        T = void 0 !== x && x,
        C = void 0 !== y && y,
        k = void 0 !== I && I,
        P = (0, o.Ul)(F.GB)
      h[0] !== m ? ((t = m.some(eo)), (h[0] = m), (h[1] = t)) : (t = h[1])
      let E = t,
        A = m.length > 0,
        L = A && "start" === S,
        _ = S === ("rtl" === f ? "end" : "start"),
        M = "end" === S && !C,
        $ = (0, g.$)(
          _
            ? {
                ltr: A
                  ? "ps-[max(var(--spacing-token-safe-header-left),0.5rem)]"
                  : "ps-[var(--spacing-token-safe-header-left)]",
                rtl: A
                  ? "pe-[max(var(--spacing-token-safe-header-left),0.5rem)]"
                  : "pe-[var(--spacing-token-safe-header-left)]",
              }[f]
            : A && ("start" === S ? "ps-2" : "pe-2"),
          L && (E ? "pe-[calc(var(--padding-row-x)-var(--spacing)*0.5)]" : void 0 !== v && v && "pe-1.5"),
          P &&
            L &&
            "browser:min-[768px]:[[data-app-shell-sidebar-open=false]_&]:ps-[calc(var(--app-shell-navigation-rail-width)+var(--spacing)*2)]",
        )
      h[2] !== b
        ? ((n = (e, t) => {
            if (0 === t.getClientRects().length) return
            let { width: n } = (0, N.q)(e)
            b.set(n)
          }),
          (h[2] = b),
          (h[3] = n))
        : (n = h[3])
      let R = (0, W.wY)(n),
        D = w.P,
        U = T || void 0,
        B = k && "start" === S ? "min-w-0" : "min-w-max",
        O = "end" === S && "ms-auto",
        G =
          "end" !== S || k
            ? "h-full"
            : "top-[var(--app-shell-page-header-offset,0px)] h-[var(--app-shell-header-height,var(--height-toolbar))] self-start",
        K = M ? "shrink" : "shrink-0"
      ;(h[4] !== O || h[5] !== G || h[6] !== K || h[7] !== B
        ? ((l = (0, g.$)(
            "pointer-events-none relative grid grid-cols-[max-content_minmax(0,auto)] [-webkit-app-region:initial]",
            B,
            O,
            G,
            K,
          )),
          (h[4] = O),
          (h[5] = G),
          (h[6] = K),
          (h[7] = B),
          (h[8] = l))
        : (l = h[8]),
        h[9] !== j ? ((a = { width: j }), (h[9] = j), (h[10] = a)) : (a = h[10]),
        h[11] !== R
          ? ((s = (0, r.jsx)("div", { "aria-hidden": !0, ref: R, className: "col-start-1 row-start-1" })),
            (h[11] = R),
            (h[12] = s))
          : (s = h[12]))
      let z = (0, g.$)(
          "col-span-full row-start-1 h-full min-w-max",
          M && "justify-self-end [anchor-name:--titlebar-end-controls]",
          C && "relative",
          $,
        ),
        H = C || ("start" === S && E)
      return (
        h[13] !== p || h[14] !== m || h[15] !== H
          ? ((d = (0, r.jsx)(es, { entries: m, className: p, fillSlot: H })),
            (h[13] = p),
            (h[14] = m),
            (h[15] = H),
            (h[16] = d))
          : (d = h[16]),
        h[17] !== z || h[18] !== d
          ? ((c = (0, r.jsx)("div", { className: z, children: d })), (h[17] = z), (h[18] = d), (h[19] = c))
          : (c = h[19]),
        h[20] !== T ||
        h[21] !== S ||
        h[22] !== l ||
        h[23] !== a ||
        h[24] !== s ||
        h[25] !== c ||
        h[26] !== D.div ||
        h[27] !== U
          ? ((u = (0, r.jsxs)(D.div, {
              "aria-hidden": U,
              inert: T,
              "data-app-shell-header-slot": S,
              className: l,
              style: a,
              children: [s, c],
            })),
            (h[20] = T),
            (h[21] = S),
            (h[22] = l),
            (h[23] = a),
            (h[24] = s),
            (h[25] = c),
            (h[26] = D.div),
            (h[27] = U),
            (h[28] = u))
          : (u = h[28]),
        u
      )
    }
    function eo(e) {
      let { align: t } = e
      return "end" === t
    }
    function es(e) {
      let t,
        n,
        l,
        a,
        o,
        s,
        d = (0, i.c)(17),
        { className: c, entries: u, fillSlot: h } = e
      d[0] !== u
        ? ((t = (e) =>
            u
              .filter((t) => {
                let { align: n } = t
                return n === e
              })
              .map((t, n) => {
                let { actionId: l, node: a } = t
                return (0, r.jsx)(
                  "div",
                  {
                    className: (0, g.$)(
                      "pointer-events-auto flex shrink-0 items-center no-drag",
                      "end" === e && 0 === n && "ms-auto",
                    ),
                    children: a,
                  },
                  l,
                )
              })),
          (d[0] = u),
          (d[1] = t))
        : (t = d[1])
      let p = t,
        f = void 0 !== h && h ? "pointer-events-none w-full" : "no-drag pointer-events-auto w-auto"
      return (
        d[2] !== c || d[3] !== f
          ? ((n = (0, g.$)("inline-flex h-full items-center gap-toolbar-action", c, f)),
            (d[2] = c),
            (d[3] = f),
            (d[4] = n))
          : (n = d[4]),
        d[5] !== p ? ((l = p("start")), (d[5] = p), (d[6] = l)) : (l = d[6]),
        d[7] !== u || d[8] !== p
          ? ((a = u.some(ed)
              ? (0, r.jsx)("div", {
                  className: "mx-auto flex shrink-0 items-center gap-toolbar-action",
                  children: p("center"),
                })
              : null),
            (d[7] = u),
            (d[8] = p),
            (d[9] = a))
          : (a = d[9]),
        d[10] !== p ? ((o = p("end")), (d[10] = p), (d[11] = o)) : (o = d[11]),
        d[12] !== n || d[13] !== l || d[14] !== a || d[15] !== o
          ? ((s = (0, r.jsxs)("div", { className: n, children: [l, a, o] })),
            (d[12] = n),
            (d[13] = l),
            (d[14] = a),
            (d[15] = o),
            (d[16] = s))
          : (s = d[16]),
        s
      )
    }
    function ed(e) {
      let { align: t } = e
      return "center" === t
    }
    var ec = n("XExW"),
      eu = n("Q2Qp"),
      eh = n("OM8g"),
      ep = n("ZU27"),
      ef = n("uqfE"),
      em = n("y07E"),
      eb = n("meUz"),
      eg = n("tAMX"),
      ev = n("VdP4"),
      ex = n("T1PX"),
      ew = n("GaA7"),
      ey = n("FHI1"),
      eI = n("F4YZ"),
      eS = n("y5af"),
      ej = n("SMIv"),
      eT = n("moBM"),
      eC = n("Vhua"),
      ek = n("Kyn2"),
      eP = n("PdQI"),
      eE = n("K3jS"),
      eA = n("SDCw"),
      eN = n("cuMn"),
      eW = n("hu8h"),
      eL = n("ASxG"),
      e_ = n("d6Ff"),
      eM = n("hvSK"),
      e$ = n("GDdA")
    let eR = eL.YOg(eW.$I)
    function eD(e, t, n) {
      let l = null == t ? null : e.get(t.sourceController.tabById$, t.draggedTab.tabId),
        a = null != l && l.dndId === t?.draggedTab.dndId && !l.isLabel && e.get(eT.FG) && null != e.get(eM.WI),
        r =
          a &&
          null != n &&
          (
            document.elementsFromPoint?.(n.x, n.y).map((e) => e.closest("[data-pinned-content-tab-drop-target]")) ?? []
          ).find((e) => null != e)
      if ((e.set(eA.fJ, a), !r || null == n)) return (e.set(eA.cn, null), !1)
      let i = e.get(c.af) ? (0, e$.WN)(n.x, n.y) : null
      if (null != i) {
        let t = (0, e$.ZA)(i),
          l = i.closest("[data-pinned-content-tab-drop-key]")?.getAttribute("data-pinned-content-tab-drop-key"),
          a = i.getBoundingClientRect()
        if (
          null == t ||
          l !== (0, ey.h8)((0, e_.z3)(t.threadId)) ||
          (n.y >= a.top + a.height / 4 && n.y <= a.bottom - a.height / 4)
        )
          return (e.set(eA.cn, null), !1)
      }
      try {
        let t = eR.safeParse(JSON.parse(r.getAttribute("data-pinned-content-tab-drop-keys") ?? "[]"))
        if (!t.success) return (e.set(eA.cn, null), !1)
        let l = t.data,
          a = new Map(l.map((e) => [e, e])),
          i = null
        for (let e of r.querySelectorAll("[data-pinned-content-tab-drop-key]")) {
          let t = a.get(e.getAttribute("data-pinned-content-tab-drop-key") ?? ""),
            l = e.getBoundingClientRect()
          if (null != t && n.y < (l.top + l.bottom) / 2) {
            i = t
            break
          }
        }
        return (e.set(eA.cn, { itemKeys: l, beforeItemKey: i }), !0)
      } catch {
        return (e.set(eA.cn, null), !1)
      }
    }
    var eU = n("mEZK"),
      eF = n("tQ31"),
      eB = n.n(eF)
    let eO = { leading: 0.8, trailing: 0.2 },
      eG = {
        draggable: { measure: (e) => e.getBoundingClientRect() },
        droppable: { measure: (e) => e.getBoundingClientRect() },
      }
    function eK(e) {
      if (null == e || "object" != typeof e) return null
      switch (Reflect.get(e, "kind")) {
        case "app-shell-tab":
        case "app-shell-tab-strip":
          return e
        default:
          return null
      }
    }
    function ez(e, t, n) {
      return e.map((e) => {
        let l = e.data?.droppableContainer,
          a = eK(l?.data.current)
        if (a?.kind !== "app-shell-tab") return e
        let r = n(l) ?? t.droppableRects.get(e.id)
        if (null == r) return e
        let i = t.pointerCoordinates?.x ?? null,
          o = l?.node.current,
          s = o instanceof HTMLElement && "rtl" === getComputedStyle(o).direction ? "rtl" : "ltr"
        return {
          ...e,
          data: {
            ...e.data,
            appShellTabDirection: s,
            appShellTabInsertionPlacement: eq(i, r.left, r.width, s),
            appShellTabPointerX: i,
            appShellTabRectLeft: r.left,
            appShellTabRectWidth: r.width,
          },
        }
      })
    }
    function eH(e, t, n) {
      let l = new Map(e.droppableRects)
      for (let e of t) {
        let t = n(e)
        null != t && l.set(e.id, t)
      }
      return l
    }
    function eV(e) {
      let t = e?.node.current
      if (null == t) return null
      if (eK(e?.data.current)?.kind !== "app-shell-tab") return t.getBoundingClientRect()
      let n = (0, ef.Sj)(t, { ignoreTransform: !0 }),
        l = t.currentCSSZoom ?? 1
      if (1 === l) return n
      let a = t.getBoundingClientRect()
      return new DOMRect(a.left + (n.left - a.left) * l, a.top + (n.top - a.top) * l, n.width, n.height)
    }
    function eq(e, t, n, l, a = null) {
      if (null == e) return "before"
      let r = null == a ? 0.5 : eO[a]
      return ("rtl" === l ? e < t + n * (1 - r) : e >= t + n * r) ? "after" : "before"
    }
    function eX(e) {
      return e.x < 0 || e.y < 0 || e.x >= window.innerWidth || e.y >= window.innerHeight
    }
    function eY(e, t, n) {
      return (
        t.right > t.left &&
        t.bottom > t.top &&
        e.x >= t.left - n.x &&
        e.x <= t.right + n.x &&
        e.y >= t.top - n.y &&
        e.y <= t.bottom + n.y
      )
    }
    var eZ = n("oH56"),
      eJ = n("W7UW"),
      eQ = n("L6qX")
    function e0(e, t, n) {
      return (
        n === t.sourceController &&
        (!e.get(c.af) || e.get(t.sourceController.tabById$, t.draggedTab.tabId)?.dndId === t.draggedTab.dndId)
      )
    }
    var e1 = n("BzS0"),
      e2 = n("yBA4"),
      e5 = n("RQkm"),
      e3 = n("gbzJ")
    function e4(e) {
      let t,
        n,
        l,
        a = (0, i.c)(10),
        { children: o, thumbnail: s } = e,
        d = (0, T.dz)(),
        c = `calc(100% / ${d})`,
        u = `scale(${d})`,
        h = `calc(100% / ${d})`
      return (
        a[0] !== c || a[1] !== u || a[2] !== h
          ? ((t = { height: c, transform: u, transformOrigin: "top left", width: h }),
            (a[0] = c),
            (a[1] = u),
            (a[2] = h),
            (a[3] = t))
          : (t = a[3]),
        a[4] !== s
          ? ((n =
              null == s
                ? null
                : (0, r.jsx)("div", { className: "pointer-events-none w-80 max-w-[calc(100vw-16px)]", children: s })),
            (a[4] = s),
            (a[5] = n))
          : (n = a[5]),
        a[6] !== o || a[7] !== t || a[8] !== n
          ? ((l = (0, r.jsxs)("div", { style: t, children: [o, n] })), (a[6] = o), (a[7] = t), (a[8] = n), (a[9] = l))
          : (l = a[9]),
        l
      )
    }
    var e6 = n("uDIw"),
      e7 = n("fI0l"),
      e8 = n("xvF4")
    let e9 = (0, e8.a)({
        name: "chat-bubble-bold-16",
        canvas: {
          width: 16,
          height: 16,
          viewBox: "0 0 16 16",
          frame: { x: 0, y: 0, width: 16, height: 16 },
          inkBounds: { x: 1.099609, y: 1.432983, width: 13.800781, height: 13.133789 },
          visualBounds: { x: 1.099609, y: 1.432983, width: 13.800781, height: 13.133789 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 1.099609, y: 1.432983, width: 13.800781, height: 13.133789 },
          center: { x: 8, y: 7.999878 },
          insets: { top: 1.432983, right: 1.09961, bottom: 1.433228, left: 1.099609 },
          anchors: { frame: { x: 8, y: 8 }, ink: { x: 8, y: 7.999878 }, foreground: { x: 8, y: 7.999878 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M13.1 8c0-2.5875-2.2375-4.7625-5.1-4.7625-2.8625 0-5.1 2.175-5.1 4.7625 0 1.025 0.4 1.6875 0.9875 2.85 0.1 0.2125 0.1375 0.45 0.0875 0.6875l-0.1375 0.5875 0.7-0.175c0.2-0.0625 0.4125-0.05 0.6125 0.025l0.0875 0.0375 0.3625 0.1625c0.825 0.375 1.5625 0.5875 2.4 0.5875 2.8625 0 5.1-2.175 5.1-4.7625zM14.9 8c0 3.675-3.1375 6.5625-6.9 6.5625-1.2375 0-2.2875-0.35-3.2875-0.8125l-1.6375 0.425c-0.7375 0.2-1.425-0.4625-1.2625-1.2125l0.3375-1.55c-0.4875-0.95-1.05-1.9875-1.05-3.4125 0-3.675 3.1375-6.5625 6.9-6.5625 3.7625 0 6.9 2.8875 6.9 6.5625z" fill="currentColor"/>',
        ],
      }),
      te = (0, e8.a)({
        name: "pin-bold-16",
        canvas: {
          width: 16,
          height: 16,
          viewBox: "0 0 16 16",
          frame: { x: 0, y: 0, width: 16, height: 16 },
          inkBounds: { x: 1.100098, y: 1.095703, width: 13.765419, height: 13.802734 },
          visualBounds: { x: 1.100098, y: 1.095703, width: 13.765419, height: 13.802734 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 1.100098, y: 1.095703, width: 13.765419, height: 13.802734 },
          center: { x: 7.982808, y: 7.99707 },
          insets: { top: 1.095703, right: 1.134483, bottom: 1.101563, left: 1.100098 },
          anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.982808, y: 7.99707 }, foreground: { x: 7.982808, y: 7.99707 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M8.3875 2.0625c0.75-1.1 2.2375-1.25 3.2125-0.4875l0.1875 0.1625 0.0125 0 2.4375 2.4125 0 0.0125c0.525 0.525 0.6875 1.2125 0.6125 1.8125-0.0625 0.5875-0.3625 1.1875-0.8625 1.575l-0.0125 0.0125-0.0125 0-2.4125 1.725c-0.0875 0.0625-0.15 0.1625-0.175 0.2625l-0.525 2.6-0.0125 0.025 0 0.025c-0.225 0.825-0.825 1.5125-1.6125 1.7875-0.825 0.2875-1.7375 0.0625-2.425-0.675l-1.4375-1.4125-2.725 2.7375c-0.35 0.35-0.925 0.35-1.275 0-0.35-0.35-0.35-0.925 0-1.275l2.725-2.725-1.325-1.3 0 0c-0.6875-0.6625-0.925-1.575-0.7-2.4125 0.2375-0.8375 0.925-1.4875 1.8875-1.675l2.475-0.575c0.1125-0.025 0.2-0.0875 0.2625-0.175l1.7-2.4375zM10.45 2.9625c-0.2-0.125-0.4625-0.0625-0.575 0.1125l-0.0125 0.0125-1.7 2.4375c-0.3125 0.4625-0.7875 0.775-1.325 0.9l-2.4875 0.575-0.0375 0.0125c-0.325 0.0625-0.475 0.25-0.5125 0.4-0.0375 0.15-0.025 0.35 0.1375 0.55l0.075 0.0875 0.0125 0 4.0375 3.975 0.0125 0.025 0.0125 0.0125c0.1375 0.15 0.25 0.2125 0.325 0.225 0.075 0.025 0.15 0.025 0.225 0 0.1625-0.0625 0.3625-0.2375 0.45-0.55l0.525-2.5375c0.1125-0.5625 0.425-1.05 0.8875-1.375l2.3875-1.7125c0.075-0.05 0.15-0.175 0.175-0.35 0.0125-0.1625-0.025-0.2625-0.0875-0.325l-2.4375-2.4125-0.0875-0.0625z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
        ],
      })
    var tt = n("HOLv"),
      tn = n("bVeK")
    let tl = (0, n("H5Qk").YK)({
        "new-window": { id: "appShell.tabs.dragNewWindowCue", defaultMessage: "Release to open in a new window" },
        pin: { id: "appShell.tabs.dragPinCue", defaultMessage: "Pin tab" },
        chat: { id: "appShell.tabs.dragMoveChatCue", defaultMessage: "Move to Chat" },
        "new-chat": { id: "appShell.tabs.dragMoveNewChatCue", defaultMessage: "Move to New chat" },
      }),
      ta = []
    function tr(e) {
      let t,
        n,
        l,
        o,
        s,
        d,
        c,
        u,
        h,
        p,
        f,
        m,
        b,
        v,
        x,
        w,
        y,
        I,
        j,
        T,
        C = (0, i.c)(42),
        { placement: k, destination: P } = e,
        E = (0, a.useSyncExternalStore)(e$.Nf.subscribe, e$.Nf.getSnapshot, ti),
        A = null == P ? "hidden" : "block",
        N = "fallback" === k && "group/fallback-cue only:relative"
      C[0] !== A || C[1] !== N
        ? ((t = (0, g.A)("pointer-events-none absolute inset-0 z-10 bg-surface/60 select-none", A, N)),
          (C[0] = A),
          (C[1] = N),
          (C[2] = t))
        : (t = C[2])
      let W = "new-window" === P ? "flex" : "hidden"
      ;(C[3] !== W ? ((n = (0, g.A)("items-center gap-2", W)), (C[3] = W), (C[4] = n)) : (n = C[4]),
        C[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, r.jsx)(tn.FMF, {})), (o = (0, r.jsx)(S.A, { ...tl["new-window"] })), (C[5] = l), (C[6] = o))
          : ((l = C[5]), (o = C[6])),
        C[7] !== n
          ? ((s = (0, r.jsxs)("span", { "data-cue-destination": "new-window", className: n, children: [l, o] })),
            (C[7] = n),
            (C[8] = s))
          : (s = C[8]))
      let L = "pin" === P ? "flex" : "hidden"
      ;(C[9] !== L ? ((d = (0, g.A)("items-center gap-2", L)), (C[9] = L), (C[10] = d)) : (d = C[10]),
        C[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, r.jsx)(tt.I, { className: "shrink-0", asset: te })),
            (u = (0, r.jsx)(S.A, { ...tl.pin })),
            (C[11] = c),
            (C[12] = u))
          : ((c = C[11]), (u = C[12])),
        C[13] !== d
          ? ((h = (0, r.jsxs)("span", { "data-cue-destination": "pin", className: d, children: [c, u] })),
            (C[13] = d),
            (C[14] = h))
          : (h = C[14]))
      let _ = "chat" === P ? "flex" : "hidden"
      if (
        (C[15] !== _ ? ((p = (0, g.A)("items-center gap-2", _)), (C[15] = _), (C[16] = p)) : (p = C[16]),
        C[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, r.jsx)(tt.I, { className: "shrink-0", asset: e9 })),
            (m = (0, r.jsx)(S.A, { ...tl.chat })),
            (C[17] = f),
            (C[18] = m))
          : ((f = C[17]), (m = C[18])),
        C[19] !== p
          ? ((b = (0, r.jsxs)("span", { "data-cue-destination": "chat", className: p, children: [f, m] })),
            (C[19] = p),
            (C[20] = b))
          : (b = C[20]),
        C[21] !== P || C[22] !== E)
      ) {
        let e
        ;(C[24] !== P
          ? ((e = (e) => {
              let { destination: t, icon: n, label: l } = e
              return (0, r.jsxs)(
                "span",
                {
                  "data-cue-destination": t,
                  className: (0, g.A)("min-w-0 items-center gap-2", P === t ? "flex" : "hidden"),
                  children: [n, (0, r.jsx)("span", { className: "truncate", children: l })],
                },
                t,
              )
            }),
            (C[24] = P),
            (C[25] = e))
          : (e = C[25]),
          (v = E.map(e)),
          (C[21] = P),
          (C[22] = E),
          (C[23] = v))
      } else v = C[23]
      let M = "new-chat" === P ? "flex" : "hidden"
      return (
        C[26] !== M ? ((x = (0, g.A)("items-center gap-2", M)), (C[26] = M), (C[27] = x)) : (x = C[27]),
        C[28] === Symbol.for("react.memo_cache_sentinel")
          ? ((w = (0, r.jsx)(tt.I, { className: "shrink-0", asset: e9 })),
            (y = (0, r.jsx)(S.A, { ...tl["new-chat"] })),
            (C[28] = w),
            (C[29] = y))
          : ((w = C[28]), (y = C[29])),
        C[30] !== x
          ? ((I = (0, r.jsxs)("span", { "data-cue-destination": "new-chat", className: x, children: [w, y] })),
            (C[30] = x),
            (C[31] = I))
          : (I = C[31]),
        C[32] !== h || C[33] !== b || C[34] !== v || C[35] !== I || C[36] !== s
          ? ((j = (0, r.jsxs)("div", {
              className:
                "absolute inset-0 flex items-center justify-center border border-default bg-codex-drop-overlay/60 px-3 text-center text-base font-semibold text-default group-only/fallback-cue:relative group-only/fallback-cue:py-3",
              children: [s, h, b, v, I],
            })),
            (C[32] = h),
            (C[33] = b),
            (C[34] = v),
            (C[35] = I),
            (C[36] = s),
            (C[37] = j))
          : (j = C[37]),
        C[38] !== k || C[39] !== j || C[40] !== t
          ? ((T = (0, r.jsx)("div", { "data-app-shell-tab-drag-drop-cue": k, className: t, children: j })),
            (C[38] = k),
            (C[39] = j),
            (C[40] = t),
            (C[41] = T))
          : (T = C[41]),
        T
      )
    }
    function ti() {
      return ta
    }
    var to = n("xs0G"),
      ts = n("v2mk"),
      td = n("Be82"),
      tc = n("Yscs")
    let tu = new Set(["app-region", "direction", "unicode-bidi", "position", "left", "top", "transform", "translate"])
    l = (0, td._)(Symbol.dispose)
    class th {
      surface
      card
      #h = 0
      #p = 0
      constructor(e, t) {
        ;((this.surface = e), (this.card = t))
      }
      constrainToWindow(e) {
        let t = this.card.getBoundingClientRect(),
          n = t.left - this.#h * e,
          l = t.top - this.#p * e,
          a = Math.max(0, Math.min(n, window.innerWidth - t.width)),
          r = Math.max(0, Math.min(l, window.innerHeight - t.height))
        ;((this.#h = (a - n) / e), (this.#p = (r - l) / e))
        let i = `${this.#h}px ${this.#p}px`
        this.surface.style.translate !== i && (this.surface.style.translate = i)
      }
      isReady(e, t) {
        let n = this.card.getBoundingClientRect()
        if (
          n.width <= 0 ||
          n.height <= 0 ||
          (!t &&
            this.card.querySelector(
              '[data-app-shell-tab-drag-cue-region] > [data-app-shell-tab-drag-drop-cue="fallback"]:only-child',
            ))
        )
          return !1
        let l = this.card.scrollHeight > this.surface.clientHeight
        return !(
          (!l && !t) ||
          (l &&
            (this.card.clientWidth < Math.min(this.card.scrollWidth, Math.round(window.innerWidth / e)) ||
              this.card.clientHeight < Math.min(this.card.scrollHeight, Math.round(window.innerHeight / e)))) ||
          this.#f().some((e) => {
            let t = e.getBoundingClientRect()
            return t.left < n.left || t.top < n.top || t.right > n.right || t.bottom > n.bottom
          })
        )
      }
      async getSnapshot(e, t, n) {
        let l = this.card.getBoundingClientRect(),
          a = { width: Math.round(l.width), height: Math.round(l.height) },
          r = { x: e.x - (l.left - this.#h * t), y: e.y - (l.top - this.#p * t) },
          i = Number.parseFloat(getComputedStyle(this.card).borderTopLeftRadius) * t,
          o = this.#f().map((e) => ({ element: e.cloneNode(!0), bounds: e.getBoundingClientRect() })),
          s = document.createElement("div")
        s.dataset.tabDragSnapshot = ""
        let d = this.surface.getBoundingClientRect()
        for (let e of ((s.style.cssText = `position:fixed;left:-100000px;top:-100000px;pointer-events:none;width:${d.width / t}px;height:${d.height / t}px`),
        o))
          s.append(e.element)
        this.surface.append(s)
        try {
          let e = s.querySelector("[data-app-shell-tab-drag-cue-region]"),
            d = s.querySelector("[data-thumbnail-body]") ?? e,
            c = d?.querySelectorAll("[data-app-shell-tab-drag-drop-cue]"),
            u = c?.item(c.length - 1)
          for (let e of s.querySelectorAll("[data-app-shell-tab-drag-drop-cue]")) e !== u && e.remove()
          let h = Array.from(u?.querySelectorAll("[data-cue-destination]") ?? [])
          if (null != u)
            for (let e of ((u.style.display = "block"), h))
              e.style.display = "new-window" === e.dataset.cueDestination ? "flex" : "none"
          let p = Array.from(getComputedStyle(this.card)).filter((e) => !e.startsWith("--")),
            f = new Map(),
            m = new Map(),
            b = (e, t) => {
              let l = [{ element: e, parentValues: null }]
              for (; l.length > 0;) {
                n.throwIfAborted()
                let e = l.pop()
                if (null == e) continue
                let { element: a, parentValues: r } = e
                if (t && a.hasAttribute("data-cue-destination")) continue
                let i = getComputedStyle(a),
                  o = p.map((e) => i.getPropertyValue(e))
                if (a instanceof HTMLElement || a instanceof SVGElement) {
                  let e = a.matches("[data-app-shell-tab-drag-drop-cue], [data-cue-destination]"),
                    t = null != r && !e
                  ;(f.set(
                    a,
                    (t ? "all:inherit;" : "") +
                      p
                        .map((n, l) =>
                          e && "display" === n
                            ? "display:none;"
                            : t && o[l] === r?.[l] && !tu.has(n)
                              ? ""
                              : `${n}:${o[l]};`,
                        )
                        .join(""),
                  ),
                    a instanceof HTMLImageElement && m.set(a, a.currentSrc || a.src))
                }
                for (let e of a.children) l.push({ element: e, parentValues: o })
              }
            }
          for (let e of o) e.element instanceof HTMLElement && b(e.element, !0)
          for (let e of h) e.style.display = "none"
          for (let e of h) ((e.style.display = "flex"), b(e, !1), (e.style.display = "none"))
          for (let [e, t] of (s.remove(), f)) e.setAttribute("style", t)
          for (let [e, t] of m) (e.removeAttribute("srcset"), (e.src = t))
          let g = document.createElement("div")
          for (let e of ((g.style.cssText = `position:relative;width:${a.width / t}px;height:${a.height / t}px`), o))
            e.element instanceof HTMLElement &&
              ((e.element.style.position = "absolute"),
              (e.element.style.left = `${(e.bounds.left - l.left) / t}px`),
              (e.element.style.top = `${(e.bounds.top - l.top) / t}px`),
              (e.element.style.transform = "none"),
              (e.element.style.translate = "none"),
              g.append(e.element))
          return (
            await Promise.all(
              Array.from(g.querySelectorAll("img"), async (e) => {
                ;/^(blob:|app:)/.test(e.src) &&
                  (e.src = await (0, tc.G)(await (await fetch(e.src, { signal: n })).blob()))
              }),
            ),
            await Promise.all(
              Array.from(g.querySelectorAll("[style]"), async (e) => {
                let t = e.style.backgroundImage,
                  l = /url\(["']?((?:blob:|app:)[^"')]+)["']?\)/.exec(t)
                if (null != l) {
                  let a = await (0, tc.G)(await (await fetch(l[1], { signal: n })).blob())
                  e.style.backgroundImage = t.replace(l[0], `url("${a}")`)
                }
              }),
            ),
            n.throwIfAborted(),
            { size: a, grabOffset: r, borderRadius: i, zoom: t, markup: g.outerHTML }
          )
        } finally {
          s.remove()
        }
      }
      setVisible(e) {
        let t = e ? "" : "0"
        this.surface.style.opacity !== t && (this.surface.style.opacity = t)
      }
      [l]() {
        ;(this.setVisible(!0), (this.surface.style.translate = ""))
      }
      #f() {
        let e = this.card.nextElementSibling
        return this.card.parentElement === this.surface &&
          e instanceof HTMLElement &&
          !e.hasAttribute("data-tab-drag-snapshot")
          ? [this.card, e]
          : [this.card]
      }
    }
    let tp = new Map()
    function tf({
      surface: e,
      presentation: t,
      getZoom: n,
      getIsAttached: l,
      canShowNativePreview: a,
      getCue: r,
      canCapture: i,
      pointerId: o,
      getPointer: s,
    }) {
      let d,
        c = e.firstElementChild
      if (!(c instanceof HTMLElement)) return () => {}
      let u = "label" === t ? e.querySelector("[data-app-shell-tab-capture]") : null,
        h = new th(e, u ?? c),
        p = null == o || ("label" === t && null == u) ? null : ew.appServices?.tabDragPreview,
        f = null,
        m = !1,
        b = !1,
        g = n(),
        v = !1,
        x = null,
        w = new Set(),
        y = (e) => {
          ;(x?.resolve(e), (x = null))
        },
        I = {
          retain: () => {
            if (f?.state.phase !== "floating" || null != f.cueUpdate) return null
            let e = f.request
            return ((f = null), (v = !0), e)
          },
          waitUntilFloating: (e, t) => {
            if (null == f) return Promise.resolve(!1)
            let n = f
            d = t
            let l = n.request
              .then((t) => {
                if (null == t || f !== n) return !1
                let l = t.freeze(e)
                return (T(n, t), l)
              })
              .then(
                (e) => (e || j(n), e),
                () => (j(n), !1),
              )
            return (
              "floating" !== n.state.phase && null == x && (x = (0, eb.udX)()),
              Promise.all([l, x?.promise ?? !0]).then(
                async ([e, t]) =>
                  !!e &&
                  !!t &&
                  f === n &&
                  "floating" === n.state.phase &&
                  (null != n.cueUpdate && (await C(n, n.state.session)), f === n),
              )
            )
          },
        }
      null != o && tp.set(o, I)
      let S = (e = !1) => {
          let t = f
          ;((f = null),
            y(!1),
            null != t &&
              (t.abort.abort(),
              h.setVisible(!0),
              e && (0, ts.E)(t.state.phase, "showing", "floating")
                ? (w.add(t),
                  requestAnimationFrame(() => {
                    requestAnimationFrame(() => {
                      w.delete(t) && t.request[Symbol.dispose]()
                    })
                  }))
                : t.request[Symbol.dispose]()))
        },
        j = (e) => {
          f === e && (S(!0), (m = !0))
        },
        T = (e, t) => {
          let n = void 0 === d ? r() : d,
            l = n?.destination ?? "none"
          l !== e.cueSignature &&
            ((e.cueSignature = l),
            (e.cueUpdate = t.updateCue(n)),
            e.cueUpdate.then(
              (t) => {
                t || j(e)
              },
              () => j(e),
            ))
        },
        C = async (e, t) => {
          e.state = { phase: "showing", session: t }
          try {
            if (null != e.cueUpdate && !(await e.cueUpdate)) return void j(e)
            if (f !== e) return
            let n = e.cueUpdate
            ;(await t.show())
              ? f === e &&
                (e.cueUpdate === n && (e.cueUpdate = null),
                (e.state = { phase: "floating", session: t }),
                h.setVisible(!1),
                y(!0))
              : j(e)
          } catch {
            j(e)
          }
        },
        k = () => {
          if (v) return
          let e = n()
          e !== g && (S(!0), (m = !1), (g = e))
          let r = null != p && a()
          r || (S(!0), (m = !1))
          let o = s?.()
          h.constrainToWindow(e)
          let c = void 0 !== d || !l()
          ;(c || null == f || (0, ts.E)(f.state.phase, "preparing", "window-ready") || S(),
            b && !c && (m = !1),
            (b = c),
            r &&
              null != o &&
              !m &&
              null == f &&
              (() => {
                if (null != p)
                  try {
                    let e = {
                      request: p.prepare(),
                      abort: new AbortController(),
                      cueSignature: "none",
                      cueUpdate: null,
                      state: { phase: "preparing" },
                    }
                    ;((f = e),
                      (async () => {
                        try {
                          let t = await e.request
                          if (f !== e) return
                          null != t && (await t.ready())
                            ? f === e && (e.state = { phase: "window-ready", session: t })
                            : j(e)
                        } catch {
                          j(e)
                        }
                      })())
                  } catch {
                    m = !0
                  }
              })())
          let u = f
          if (null == u) return
          let x = u.state
          ;("preparing" !== x.phase && T(u, x.session),
            "window-ready" === x.phase &&
              c &&
              null != o &&
              (i?.() ?? !0) &&
              h.isReady(e, "label" === t) &&
              (async (e, t, n, l) => {
                e.state = { phase: "snapshotting", session: t }
                try {
                  let a = await h.getSnapshot(n, l, e.abort.signal)
                  if (f !== e || e.abort.signal.aborted) return
                  if (null == a) return void j(e)
                  e.state = { phase: "loading", session: t }
                  let r = await t.load(a)
                  if (f !== e) return
                  r ? C(e, t) : j(e)
                } catch {
                  j(e)
                }
              })(u, x.session, o, e))
        }
      return (
        k(),
        to.Gt.postRender(k, !0),
        () => {
          for (let e of (null != o && tp.get(o) === I && tp.delete(o), (0, to.WG)(k), S(), w))
            e.request[Symbol.dispose]()
          ;(w.clear(), h[Symbol.dispose]())
        }
      )
    }
    var tm = n("fzAg")
    function tb(e) {
      let t,
        n,
        l,
        o,
        s,
        d,
        c,
        u,
        h,
        p,
        f,
        m = (0, i.c)(35),
        { isDragging: b, header: g, thumbnail: v, isAttached: x, nativePreview: w, dropCue: y } = e,
        { activeNodeRect: I, activatorEvent: S } = (0, ef.fF)(),
        j = (0, T.dz)(),
        C = (0, ex.I)(),
        k = (0, a.useRef)(null)
      m[0] !== S || m[1] !== I || m[2] !== j
        ? ((t = () => {
            let e = S && (0, e6.e_)(S)
            return {
              width: (I?.width ?? 0) / j,
              height: (I?.height ?? 0) / j,
              grabOffset: null != e && null != I ? { x: (e.x - I.left) / j, y: (e.y - I.top) / j } : null,
            }
          }),
          (m[0] = S),
          (m[1] = I),
          (m[2] = j),
          (m[3] = t))
        : (t = m[3])
      let [P] = (0, a.useState)(t)
      m[4] === Symbol.for("react.memo_cache_sentinel") ? ((n = { card: !0, header: !0 }), (m[4] = n)) : (n = m[4])
      let E = (0, a.useRef)(n),
        A = w?.pointerId ?? null,
        N = w?.getPointer
      m[5] !== j ? ((l = () => j), (m[5] = j), (m[6] = l)) : (l = m[6])
      let W = (0, a.useEffectEvent)(l)
      m[7] !== x ? ((o = () => x), (m[7] = x), (m[8] = o)) : (o = m[8])
      let L = (0, a.useEffectEvent)(o)
      m[9] !== w ? ((s = () => w?.canShow() ?? !1), (m[9] = w), (m[10] = s)) : (s = m[10])
      let _ = (0, a.useEffectEvent)(s)
      m[11] !== y ? ((d = () => (null == y ? null : { destination: y })), (m[11] = y), (m[12] = d)) : (d = m[12])
      let M = (0, a.useEffectEvent)(d)
      m[13] !== C ? ((c = () => C || (E.current.card && E.current.header)), (m[13] = C), (m[14] = c)) : (c = m[14])
      let $ = (0, a.useEffectEvent)(c)
      ;(m[15] !== $ || m[16] !== _ || m[17] !== M || m[18] !== L || m[19] !== N || m[20] !== W || m[21] !== A
        ? ((u = () => {
            let e = k.current
            if (null != e)
              return tf({
                surface: e,
                presentation: "thumbnail",
                getZoom: W,
                getIsAttached: L,
                canShowNativePreview: _,
                getCue: M,
                canCapture: $,
                pointerId: A,
                getPointer: N,
              })
          }),
          (m[15] = $),
          (m[16] = _),
          (m[17] = M),
          (m[18] = L),
          (m[19] = N),
          (m[20] = W),
          (m[21] = A),
          (m[22] = u))
        : (u = m[22]),
        m[23] !== N || m[24] !== A ? ((h = [N, A]), (m[23] = N), (m[24] = A), (m[25] = h)) : (h = m[25]),
        (0, a.useLayoutEffect)(u, h))
      let R = b && !x
      return (
        m[26] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (e, t) => {
              E.current[e] = t
            }),
            (m[26] = p))
          : (p = m[26]),
        m[27] !== y ||
        m[28] !== g ||
        m[29] !== P.grabOffset ||
        m[30] !== P.height ||
        m[31] !== P.width ||
        m[32] !== R ||
        m[33] !== v
          ? ((f = (0, r.jsx)(e4, {
              thumbnail: null,
              children: (0, r.jsx)(tx, {
                ref: k,
                header: g,
                expanded: R,
                sourceWidth: P.width,
                sourceHeight: P.height,
                grabOffset: P.grabOffset,
                dropCue: y,
                onMorphAnimationChange: p,
                thumbnail: v,
              }),
            })),
            (m[27] = y),
            (m[28] = g),
            (m[29] = P.grabOffset),
            (m[30] = P.height),
            (m[31] = P.width),
            (m[32] = R),
            (m[33] = v),
            (m[34] = f))
          : (f = m[34]),
        f
      )
    }
    function tg(e) {
      let t,
        n,
        l,
        o,
        s,
        d,
        c = (0, i.c)(17),
        { children: u, isAttached: h, nativePreview: p } = e,
        f = (0, T.dz)(),
        m = (0, a.useRef)(null),
        b = p?.pointerId ?? null,
        g = p?.getPointer
      c[0] !== f ? ((t = () => f), (c[0] = f), (c[1] = t)) : (t = c[1])
      let v = (0, a.useEffectEvent)(t)
      c[2] !== h ? ((n = () => h), (c[2] = h), (c[3] = n)) : (n = c[3])
      let x = (0, a.useEffectEvent)(n)
      c[4] !== p ? ((l = () => p?.canShow() ?? !1), (c[4] = p), (c[5] = l)) : (l = c[5])
      let w = (0, a.useEffectEvent)(l)
      return (
        c[6] !== w || c[7] !== x || c[8] !== g || c[9] !== v || c[10] !== b
          ? ((o = () => {
              let e = m.current
              if (null != e)
                return tf({
                  surface: e,
                  presentation: "label",
                  getZoom: v,
                  getIsAttached: x,
                  canShowNativePreview: w,
                  getCue: tv,
                  pointerId: b,
                  getPointer: g,
                })
            }),
            (c[6] = w),
            (c[7] = x),
            (c[8] = g),
            (c[9] = v),
            (c[10] = b),
            (c[11] = o))
          : (o = c[11]),
        c[12] !== g || c[13] !== b ? ((s = [g, b]), (c[12] = g), (c[13] = b), (c[14] = s)) : (s = c[14]),
        (0, a.useLayoutEffect)(o, s),
        c[15] !== u ? ((d = (0, r.jsx)("div", { ref: m, children: u })), (c[15] = u), (c[16] = d)) : (d = c[16]),
        d
      )
    }
    function tv() {
      return null
    }
    function tx(e) {
      let t,
        n,
        l,
        o,
        s,
        d,
        c,
        u,
        h,
        p,
        f,
        m,
        b,
        g,
        v,
        x,
        I,
        S,
        j,
        C,
        k,
        P,
        E = (0, i.c)(71),
        {
          ref: A,
          header: N,
          expanded: L,
          sourceWidth: _,
          sourceHeight: $,
          grabOffset: R,
          dropCue: D,
          onMorphAnimationChange: U,
          thumbnail: F,
        } = e,
        B = (0, ex.I)(),
        O = (0, T.dz)(),
        [G, K] = (0, W.Xl)(),
        { width: z, height: H } = K
      E[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = []), (E[0] = t)) : (t = E[0])
      let [V, q] = (0, a.useState)(t)
      E[1] === Symbol.for("react.memo_cache_sentinel")
        ? ((n = (e) => (q((t) => [...t, e]), () => q((t) => t.filter((t) => t !== e)))), (E[1] = n))
        : (n = E[1])
      let X = (0, M.K)(n),
        Y = H ?? 0,
        Z = L && Y > 0,
        J = null != z && z > 0 ? z : _,
        Q = $ + Y,
        ee = `${$}px`,
        et = `calc(100vw / ${O} - 16px)`
      E[2] !== ee || E[3] !== et
        ? ((l = { "--tab-thumbnail-header-height": ee, maxWidth: et }), (E[2] = ee), (E[3] = et), (E[4] = l))
        : (l = E[4])
      let en = l,
        el = Z && null != R && R.x > J - 16,
        ea = el ? R.x - J + 16 : 0,
        er = el ? R.y - $ / 2 : 0,
        ei = Z ? J : _
      E[5] !== ea || E[6] !== er || E[7] !== ei
        ? ((o = { x: ea, y: er, width: ei }), (E[5] = ea), (E[6] = er), (E[7] = ei), (E[8] = o))
        : (o = E[8])
      let eo = o
      E[9] !== L || E[10] !== B
        ? ((s = B || !L ? { duration: 0 } : e7.G), (E[9] = L), (E[10] = B), (E[11] = s))
        : (s = E[11])
      let es = s
      ;(E[12] !== $ || E[13] !== _
        ? ((d = { width: _, height: $ }), (E[12] = $), (E[13] = _), (E[14] = d))
        : (d = E[14]),
        E[15] !== U
          ? ((c = () => U?.("card", !1)), (u = () => U?.("card", !0)), (E[15] = U), (E[16] = c), (E[17] = u))
          : ((c = E[16]), (u = E[17])))
      let ed = L ? void 0 : "hidden",
        ec = `calc(100vw / ${O})`,
        eu = `calc(100vh / ${O})`
      E[18] !== ed || E[19] !== ec || E[20] !== eu
        ? ((h = { visibility: ed, maxWidth: ec, maxHeight: eu }), (E[18] = ed), (E[19] = ec), (E[20] = eu), (E[21] = h))
        : (h = E[21])
      let eh = Z ? Q : $
      if (
        (E[22] !== eo || E[23] !== eh
          ? ((p = { ...eo, height: eh }), (E[22] = eo), (E[23] = eh), (E[24] = p))
          : (p = E[24]),
        E[25] !== $ ? ((f = (0, r.jsx)("div", { style: { height: $ } })), (E[25] = $), (E[26] = f)) : (f = E[26]),
        E[27] !== F ? ((m = (0, r.jsx)(tm.h4, { value: !0, children: F })), (E[27] = F), (E[28] = m)) : (m = E[28]),
        E[29] !== X || E[30] !== m
          ? ((b = (0, r.jsx)(tm.lp, { value: X, children: m })), (E[29] = X), (E[30] = m), (E[31] = b))
          : (b = E[31]),
        E[32] !== V || E[33] !== D)
      ) {
        let e
        ;(E[35] !== D
          ? ((e = (e) => (0, y.createPortal)((0, r.jsx)(tr, { placement: "content", destination: D }), e)),
            (E[35] = D),
            (E[36] = e))
          : (e = E[36]),
          (g = V.map(e)),
          (E[32] = V),
          (E[33] = D),
          (E[34] = g))
      } else g = E[34]
      return (
        E[37] !== V.length || E[38] !== D
          ? ((v = 0 === V.length && (0, r.jsx)(tr, { placement: "fallback", destination: D })),
            (E[37] = V.length),
            (E[38] = D),
            (E[39] = v))
          : (v = E[39]),
        E[40] !== G || E[41] !== b || E[42] !== g || E[43] !== v || E[44] !== en
          ? ((x = (0, r.jsxs)("div", {
              ref: G,
              className: "relative w-80",
              "data-app-shell-tab-drag-cue-region": !0,
              style: en,
              children: [b, g, v],
            })),
            (E[40] = G),
            (E[41] = b),
            (E[42] = g),
            (E[43] = v),
            (E[44] = en),
            (E[45] = x))
          : (x = E[45]),
        E[46] !== c || E[47] !== u || E[48] !== h || E[49] !== p || E[50] !== f || E[51] !== x || E[52] !== es
          ? ((I = (0, r.jsxs)(w.P.div, {
              initial: !1,
              transition: es,
              className:
                "pointer-events-none absolute top-0 left-0 overflow-hidden rounded-xl bg-surface-elevated-secondary shadow-xl-spread ring-[0.5px] ring-border select-none",
              "data-app-shell-tab-drag-thumbnail": !0,
              onAnimationStart: c,
              onAnimationComplete: u,
              style: h,
              animate: p,
              children: [f, x],
            })),
            (E[46] = c),
            (E[47] = u),
            (E[48] = h),
            (E[49] = p),
            (E[50] = f),
            (E[51] = x),
            (E[52] = es),
            (E[53] = I))
          : (I = E[53]),
        E[54] !== U
          ? ((S = () => U?.("header", !1)), (j = () => U?.("header", !0)), (E[54] = U), (E[55] = S), (E[56] = j))
          : ((S = E[55]), (j = E[56])),
        E[57] !== $ ? ((C = { height: $ }), (E[57] = $), (E[58] = C)) : (C = E[58]),
        E[59] !== N || E[60] !== eo || E[61] !== S || E[62] !== j || E[63] !== C || E[64] !== es
          ? ((k = (0, r.jsx)(w.P.div, {
              className: "pointer-events-none absolute top-0 left-0 select-none",
              onAnimationStart: S,
              onAnimationComplete: j,
              initial: !1,
              animate: eo,
              transition: es,
              style: C,
              children: N,
            })),
            (E[59] = N),
            (E[60] = eo),
            (E[61] = S),
            (E[62] = j),
            (E[63] = C),
            (E[64] = es),
            (E[65] = k))
          : (k = E[65]),
        E[66] !== A || E[67] !== d || E[68] !== I || E[69] !== k
          ? ((P = (0, r.jsxs)("div", {
              ref: A,
              "aria-hidden": !0,
              className: "relative",
              inert: !0,
              style: d,
              children: [I, k],
            })),
            (E[66] = A),
            (E[67] = d),
            (E[68] = I),
            (E[69] = k),
            (E[70] = P))
          : (P = E[70]),
        P
      )
    }
    var tw = n("omJY"),
      ty = n("EpL9")
    function tI(e) {
      let t,
        n,
        l,
        s,
        u,
        h = (0, i.c)(23),
        { isAttached: p, dragState: f, dropCue: m } = e,
        b = (0, o.gh)(d.GD),
        g = (0, o.Ul)(c.af),
        v = (0, a.useContext)(eZ.y)?.dragState?.sessionId === f.sessionId
      h[0] !== f || h[1] !== v || h[2] !== b
        ? ((t =
            v && null != f.floatingPreview
              ? {
                  ...f.floatingPreview,
                  canShow: () => {
                    var e, t
                    let n
                    return (
                      (e = b),
                      (t = f),
                      (n = e.get(t.sourceController.tabById$, t.draggedTab.tabId)),
                      ("darwin" !== (0, e3.$M)() || !e.get(e5.f)) &&
                        t.sourceController.isCurrentTabInstance(e, t.draggedTab) &&
                        n?.tabType.windowTransfer?.canTransfer(e, n.props) === !0
                    )
                  },
                }
              : void 0),
          (h[0] = f),
          (h[1] = v),
          (h[2] = b),
          (h[3] = t))
        : (t = h[3])
      let x = t
      h[4] !== f.draggedTab || h[5] !== g
        ? ((n = g && (0, ty.QI)(f.draggedTab)), (h[4] = f.draggedTab), (h[5] = g), (h[6] = n))
        : (n = h[6])
      let w = n,
        y = g && (p || !v),
        I = y ? "flex pe-0.5" : "flex pe-1"
      ;(h[7] !== f || h[8] !== y ? ((l = f.renderLabel(y)), (h[7] = f), (h[8] = y), (h[9] = l)) : (l = h[9]),
        h[10] !== I || h[11] !== l
          ? ((s = (0, r.jsx)("div", {
              "aria-hidden": !0,
              className: I,
              "data-app-shell-tab-drag-preview": !0,
              inert: !0,
              children: l,
            })),
            (h[10] = I),
            (h[11] = l),
            (h[12] = s))
          : (s = h[12]))
      let S = s
      return (
        h[13] !== f.draggedTab ||
        h[14] !== f.sourceController ||
        h[15] !== m ||
        h[16] !== p ||
        h[17] !== v ||
        h[18] !== S ||
        h[19] !== x ||
        h[20] !== w ||
        h[21] !== g
          ? ((u = w
              ? (0, r.jsx)(tb, {
                  isDragging: v,
                  header: S,
                  thumbnail: (0, r.jsx)(tw.G, { controller: f.sourceController, tab: f.draggedTab }),
                  isAttached: p,
                  nativePreview: x,
                  dropCue: m,
                })
              : (0, r.jsx)(e4, {
                  thumbnail: null,
                  children: g ? (0, r.jsx)(tg, { isAttached: p, nativePreview: x, children: S }) : S,
                })),
            (h[13] = f.draggedTab),
            (h[14] = f.sourceController),
            (h[15] = m),
            (h[16] = p),
            (h[17] = v),
            (h[18] = S),
            (h[19] = x),
            (h[20] = w),
            (h[21] = g),
            (h[22] = u))
          : (u = h[22]),
        u
      )
    }
    var tS = n("aAWW"),
      tj = n("GOWG"),
      tT = n("aPIw"),
      tC = n("WSqI")
    function tk({ strip: e, onLeave: t }) {
      return (
        (0, a.useEffect)(() => {
          let n
          if (null == e) return
          let l = ew.appServices.tabDragPreview
          if (null == l) return
          let a = !1,
            r = async () => {
              try {
                let i = { stack: [], error: void 0, hasError: !1 }
                try {
                  let o = (0, tT._)(i, l.getPointerPosition(), !1),
                    s = await o
                  if (a) return
                  let d = e.getBoundingClientRect()
                  if (null == s || !e.isConnected || s.x < d.left || s.x >= d.right || s.y < d.top || s.y >= d.bottom)
                    return void t()
                  n = window.setTimeout(() => {
                    r()
                  }, 50)
                } catch (e) {
                  ;((i.error = e), (i.hasError = !0))
                } finally {
                  ;(0, tC._)(i)
                }
              } catch {
                a || t()
              }
            }
          return (
            r(),
            () => {
              ;((a = !0), window.clearTimeout(n))
            }
          )
        }, [e, t]),
        null
      )
    }
    var tP = n("O5ge"),
      tE = n("tILS"),
      tA = n("V8uZ")
    function tN(e) {
      let t,
        n,
        l,
        o,
        s,
        d,
        c,
        u,
        h,
        p,
        f,
        m,
        b,
        v,
        x,
        I,
        S,
        j,
        C,
        k,
        P,
        E,
        A = (0, i.c)(57),
        { previews: N } = e,
        L = N[N.length - 1],
        _ = (0, a.useId)(),
        M = (0, T.dz)(),
        $ = (0, ex.I)()
      A[0] !== L.anchor ? ((t = { element: L.anchor, moved: !1 }), (A[0] = L.anchor), (A[1] = t)) : (t = A[1])
      let [R, D] = (0, a.useState)(t)
      R.element !== L.anchor && D({ element: L.anchor, moved: !0 })
      let [U, F] = (0, W.Xl)()
      ;(A[2] !== L.anchor ? ((n = { reference: L.anchor }), (A[2] = L.anchor), (A[3] = n)) : (n = A[3]),
        A[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, tP.cY)(2)),
            (o = (0, tP.UU)({ padding: 8 })),
            (s = (0, tP.BN)({ padding: 8 })),
            (A[4] = l),
            (A[5] = o),
            (A[6] = s))
          : ((l = A[4]), (o = A[5]), (s = A[6])),
        A[7] !== M
          ? ((d = (0, tP.Ej)({
              padding: 8,
              apply(e) {
                let { availableWidth: t, availableHeight: n, elements: l } = e
                ;(l.floating.style.setProperty("--radix-tooltip-content-available-width", `${Math.max(0, t) / M}px`),
                  l.floating.style.setProperty("--radix-tooltip-content-available-height", `${Math.max(0, n) / M}px`))
              },
            })),
            (A[7] = M),
            (A[8] = d))
          : (d = A[8]),
        A[9] !== d ? ((c = [l, o, s, d]), (A[9] = d), (A[10] = c)) : (c = A[10]),
        A[11] !== n || A[12] !== c
          ? ((u = {
              elements: n,
              strategy: "fixed",
              placement: "bottom-start",
              middleware: c,
              whileElementsMounted: tE.ll,
            }),
            (A[11] = n),
            (A[12] = c),
            (A[13] = u))
          : (u = A[13]))
      let { refs: B, floatingStyles: O, isPositioned: G } = (0, tP.we)(u)
      ;(A[14] !== _ || A[15] !== L.anchor
        ? ((p = () => {
            let e = L.anchor.matches("button, [role=tab]")
                ? L.anchor
                : (L.anchor.querySelector("[role=tab]") ?? L.anchor),
              t = e.getAttribute("aria-describedby")
            return (
              e.setAttribute("aria-describedby", t ? `${t} ${_}` : _),
              () => {
                let t = e
                  .getAttribute("aria-describedby")
                  ?.split(" ")
                  .filter((e) => e !== _)
                  .join(" ")
                t ? e.setAttribute("aria-describedby", t) : e.removeAttribute("aria-describedby")
              }
            )
          }),
          (h = [_, L.anchor]),
          (A[14] = _),
          (A[15] = L.anchor),
          (A[16] = h),
          (A[17] = p))
        : ((h = A[16]), (p = A[17])),
        (0, a.useLayoutEffect)(p, h))
      let K = $ || L.keyboard ? 0 : 0.15
      A[18] !== K ? ((f = { duration: K, ease: tA.Wu }), (A[18] = K), (A[19] = f)) : (f = A[19])
      let z = f
      A[20] !== B ? ((m = (e) => B.setFloating(e)), (A[20] = B), (A[21] = m)) : (m = A[21])
      let H = R.moved && !$ && !L.keyboard && "transition-transform duration-basic ease-enter-snappy"
      A[22] !== H ? ((b = (0, g.A)("pointer-events-none z-50 w-max", H)), (A[22] = H), (A[23] = b)) : (b = A[23])
      let V = G && 0 !== F.height ? void 0 : "hidden"
      A[24] !== O || A[25] !== V ? ((v = { ...O, visibility: V }), (A[24] = O), (A[25] = V), (A[26] = v)) : (v = A[26])
      let q = F.width || void 0,
        X = F.height || void 0
      if (
        (A[27] !== q || A[28] !== X
          ? ((x = { width: q, height: X }), (A[27] = q), (A[28] = X), (A[29] = x))
          : (x = A[29]),
        A[30] !== M
          ? ((I = { zoom: M, maxWidth: "var(--radix-tooltip-content-available-width)" }), (A[30] = M), (A[31] = I))
          : (I = A[31]),
        A[32] === Symbol.for("react.memo_cache_sentinel")
          ? ((S = { maxWidth: "var(--radix-tooltip-content-available-width)" }), (A[32] = S))
          : (S = A[32]),
        A[33] !== L || A[34] !== N || A[35] !== z)
      ) {
        let e
        ;(A[37] !== L || A[38] !== N.length || A[39] !== z
          ? ((e = (e) => {
              let t = e === L
              return (0, r.jsx)(
                w.P.div,
                {
                  "aria-hidden": !t || void 0,
                  className: t ? void 0 : "absolute top-0 left-0 w-max",
                  initial: N.length > 1 && { opacity: 0 },
                  animate: t ? { display: "block", opacity: 1 } : { opacity: 0, transitionEnd: { display: "none" } },
                  transition: z,
                  children: e.thumbnail,
                },
                e.dndId,
              )
            }),
            (A[37] = L),
            (A[38] = N.length),
            (A[39] = z),
            (A[40] = e))
          : (e = A[40]),
          (j = N.map(e)),
          (A[33] = L),
          (A[34] = N),
          (A[35] = z),
          (A[36] = j))
      } else j = A[36]
      return (
        A[41] !== j ? ((C = (0, r.jsx)(tm.Ag, { value: !0, children: j })), (A[41] = j), (A[42] = C)) : (C = A[42]),
        A[43] !== U || A[44] !== C
          ? ((k = (0, r.jsx)("div", { ref: U, className: "relative w-max", style: S, children: C })),
            (A[43] = U),
            (A[44] = C),
            (A[45] = k))
          : (k = A[45]),
        A[46] !== _ || A[47] !== x || A[48] !== I || A[49] !== k || A[50] !== z
          ? ((P = (0, r.jsx)(w.P.div, {
              id: _,
              className:
                "relative m-px w-fit max-w-full overflow-hidden rounded-xl bg-surface-elevated-secondary text-sm text-default shadow-xl-spread ring-[0.5px] ring-border select-none",
              role: "tooltip",
              initial: !1,
              animate: x,
              transition: z,
              style: I,
              children: k,
            })),
            (A[46] = _),
            (A[47] = x),
            (A[48] = I),
            (A[49] = k),
            (A[50] = z),
            (A[51] = P))
          : (P = A[51]),
        A[52] !== m || A[53] !== b || A[54] !== v || A[55] !== P
          ? ((E = (0, y.createPortal)(
              (0, r.jsx)("div", { ref: m, className: b, style: v, children: P }),
              document.body,
            )),
            (A[52] = m),
            (A[53] = b),
            (A[54] = v),
            (A[55] = P),
            (A[56] = E))
          : (E = A[56]),
        E
      )
    }
    function tW(e) {
      let t,
        n,
        l,
        o,
        s,
        d,
        c,
        u,
        h,
        p,
        f,
        m,
        b,
        g,
        v,
        x = (0, i.c)(39),
        { children: w } = e
      x[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = []), (x[0] = t)) : (t = x[0])
      let [y, I] = (0, a.useState)(t),
        [S, j] = (0, a.useState)(null)
      x[1] === Symbol.for("react.memo_cache_sentinel") ? ((n = []), (x[1] = n)) : (n = x[1])
      let T = (0, a.useRef)(n),
        C = (0, a.useRef)(null)
      x[2] === Symbol.for("react.memo_cache_sentinel")
        ? ((l = (e) => {
            ;((T.current = e), I(e))
          }),
          (x[2] = l))
        : (l = x[2])
      let k = (0, M.K)(l)
      x[3] === Symbol.for("react.memo_cache_sentinel")
        ? ((o = () => {
            null != C.current && (window.clearTimeout(C.current.timer), (C.current = null))
          }),
          (x[3] = o))
        : (o = x[3])
      let P = (0, M.K)(o)
      x[4] !== k
        ? ((s = () => {
            ;(j(null), T.current.length > 0 && k([]))
          }),
          (x[4] = k),
          (x[5] = s))
        : (s = x[5])
      let E = (0, M.K)(s)
      x[6] !== P || x[7] !== E
        ? ((d = () => {
            ;(P(), E())
          }),
          (x[6] = P),
          (x[7] = E),
          (x[8] = d))
        : (d = x[8])
      let A = (0, M.K)(d)
      x[9] !== P || x[10] !== A || x[11] !== E || x[12] !== k
        ? ((c = (e, t, n) => {
            if ((j(null), T.current.at(-1)?.anchor === e || (C.current?.anchor === e && !n))) return
            P()
            let l = t()
            if (null == l || !e.isConnected) return void E()
            let a = (t) => {
              k([
                ...T.current.filter((e) => e.dndId !== t.dndId),
                { anchor: e, keyboard: n, dndId: t.dndId, thumbnail: t.thumbnail },
              ])
            }
            if (!n && T.current.length > 0) return void a(l)
            if (((0, tS.e)(), A(), !l.isActive)) {
              if (n) return void a(l)
              C.current = {
                anchor: e,
                timer: window.setTimeout(() => {
                  C.current = null
                  let n = t()
                  null != n && !n.isActive && e.isConnected && a(n)
                }, 250),
              }
            }
          }),
          (x[9] = P),
          (x[10] = A),
          (x[11] = E),
          (x[12] = k),
          (x[13] = c))
        : (c = x[13])
      let N = (0, M.K)(c)
      x[14] !== P || x[15] !== E
        ? ((u = (e, t, n) => {
            if (
              (C.current?.anchor === e && P(),
              !(T.current.at(-1)?.anchor !== e || (n.relatedTarget instanceof Node && t?.contains(n.relatedTarget))))
            ) {
              if (null == n.relatedTarget && null != t && null != ew.appServices.tabDragPreview) {
                let e = t.getBoundingClientRect()
                if (n.clientX >= e.left && n.clientX < e.right && n.clientY >= e.top && n.clientY < e.bottom)
                  return void j(t)
              }
              E()
            }
          }),
          (x[14] = P),
          (x[15] = E),
          (x[16] = u))
        : (u = x[16])
      let W = (0, M.K)(u)
      x[17] !== P || x[18] !== A || x[19] !== k
        ? ((h = (e, t) => {
            let { preservePending: n } = void 0 === t ? {} : t
            ;(T.current.at(-1)?.anchor === e ? A() : (void 0 !== n && n) || C.current?.anchor !== e || P(),
              !e.isConnected && T.current.length > 0 && k(T.current.filter((t) => t.anchor !== e)))
          }),
          (x[17] = P),
          (x[18] = A),
          (x[19] = k),
          (x[20] = h))
        : (h = x[20])
      let L = (0, M.K)(h)
      return (
        x[21] !== P || x[22] !== A
          ? ((p = () => {
              let e = (e) => {
                  let t = T.current.at(-1)
                  null == t ||
                    t.keyboard ||
                    !(e.target instanceof Element) ||
                    t.anchor.contains(e.target) ||
                    (null != e.target.closest("button, [role=tab]") && A())
                },
                t = (e) => {
                  "Escape" === e.key && A()
                }
              return (
                window.addEventListener("blur", A),
                window.addEventListener(tS.C, A),
                document.addEventListener("keydown", t, !0),
                document.addEventListener("pointermove", e),
                document.addEventListener("pointerdown", A, !0),
                () => {
                  ;(P(),
                    window.removeEventListener("blur", A),
                    window.removeEventListener(tS.C, A),
                    document.removeEventListener("keydown", t, !0),
                    document.removeEventListener("pointermove", e),
                    document.removeEventListener("pointerdown", A, !0))
                }
              )
            }),
            (f = [P, A]),
            (x[21] = P),
            (x[22] = A),
            (x[23] = p),
            (x[24] = f))
          : ((p = x[23]), (f = x[24])),
        (0, a.useEffect)(p, f),
        x[25] !== L || x[26] !== N || x[27] !== W
          ? ((m = { enter: N, leave: W, dismiss: L }), (x[25] = L), (x[26] = N), (x[27] = W), (x[28] = m))
          : (m = x[28]),
        x[29] !== E || x[30] !== S
          ? ((b = (0, r.jsx)(tk, { strip: S, onLeave: E })), (x[29] = E), (x[30] = S), (x[31] = b))
          : (b = x[31]),
        x[32] !== y ? ((g = y.length > 0 && (0, r.jsx)(tN, { previews: y })), (x[32] = y), (x[33] = g)) : (g = x[33]),
        x[34] !== w || x[35] !== m || x[36] !== b || x[37] !== g
          ? ((v = (0, r.jsxs)(tj.v, { value: m, children: [w, b, g] })),
            (x[34] = w),
            (x[35] = m),
            (x[36] = b),
            (x[37] = g),
            (x[38] = v))
          : (v = x[38]),
        v
      )
    }
    function tL(e) {
      let t,
        n,
        l,
        s,
        u,
        h,
        p,
        f,
        m,
        b,
        g,
        v,
        x,
        w,
        I,
        S,
        j,
        C,
        k,
        P,
        E,
        A,
        N,
        W,
        L,
        R,
        D,
        U,
        F,
        B = (0, i.c)(106),
        { children: O } = e,
        G = (0, o.gh)(d.GD),
        K = (0, T.dz)(),
        { dragAnnouncementContainer: z } = (0, o.Ul)($.Tv),
        H = (0, _.I)(),
        V = (0, o.Ul)(c.af),
        q = (0, ex.I)(),
        X = (0, o.Ul)(eT.FG),
        Y = V || X,
        Z = V && ew.appServices?.tabDragPreview != null,
        J = (0, a.useRef)(null),
        Q = (0, a.useRef)(null),
        ee = (0, a.useRef)(null),
        et = (0, a.useRef)(!1)
      ;(B[0] !== G || B[1] !== Y
        ? ((t = () => {
            if (!Y) return
            let e = (e) => {
              et.current ||
                (null != Q.current && e.pointerId !== Q.current) ||
                (J.current = { x: e.clientX, y: e.clientY })
            }
            return (
              document.addEventListener("pointermove", e, !0),
              document.addEventListener("pointerup", e, !0),
              () => {
                ;(document.removeEventListener("pointermove", e, !0),
                  document.removeEventListener("pointerup", e, !0),
                  (Q.current = null),
                  t$(ee),
                  (0, e$.pB)(null),
                  eD(G, null, null))
              }
            )
          }),
          (n = [G, Y]),
          (B[0] = G),
          (B[1] = Y),
          (B[2] = t),
          (B[3] = n))
        : ((t = B[2]), (n = B[3])),
        (0, a.useEffect)(t, n))
      let en = V ? 10 : 6
      ;(B[4] !== en ? ((l = { distance: en }), (B[4] = en), (B[5] = l)) : (l = B[5]),
        B[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (e) => {
              let { event: t } = e
              Q.current = (0, ev.$)(t)
            }),
            (B[6] = s))
          : (s = B[6]),
        B[7] !== l ? ((u = { activationConstraint: l, onActivation: s }), (B[7] = l), (B[8] = u)) : (u = B[8]))
      let el = (0, ef.FR)((0, ef.MS)(ef.AN, u)),
        [ea, er] = (0, a.useState)(null),
        ei = null != ea && ea.sourceRoute !== G.node.signalBindings,
        eo = (0, o.Ul)(eC.aY),
        [es, ed] = (0, a.useState)(null),
        [ec, eu] = (0, a.useState)(!1),
        [eh, em] = (0, a.useState)(!1),
        eW = (0, a.useRef)(null),
        eL = (0, a.useRef)(null),
        [e_, eM] = (0, a.useState)(!1),
        eR = null != ea
      B[9] !== e_ || B[10] !== V ? ((h = () => V && e_), (B[9] = e_), (B[10] = V), (B[11] = h)) : (h = B[11])
      let eF = (0, M.K)(h)
      B[12] !== q || B[13] !== eF ? ((p = (0, eg.R)(eF, q)), (B[12] = q), (B[13] = eF), (B[14] = p)) : (p = B[14])
      let eO = p
      B[15] !== G
        ? ((f = (e, t, n) => {
            var l, a
            let r,
              i,
              o,
              s = (function (e, t = null) {
                let n = e?.data
                return "number" == typeof n?.appShellTabRectLeft && "number" == typeof n.appShellTabRectWidth
                  ? eq(
                      "number" == typeof n.appShellTabPointerX ? n.appShellTabPointerX : null,
                      n.appShellTabRectLeft,
                      n.appShellTabRectWidth,
                      "rtl" === n.appShellTabDirection ? "rtl" : "ltr",
                      t,
                    )
                  : n?.appShellTabInsertionPlacement === "after"
                    ? "after"
                    : "before"
              })(
                e,
                ((l = t.sourceController),
                (a = t.tabId),
                (i = (r = G.get(l.tabIds$)).indexOf(a)),
                (o = r.indexOf(n)),
                -1 === i || -1 === o || i === o ? null : o > i ? "trailing" : "leading"),
              )
            !(function (e, t, n, l, a) {
              let r = e.get(t.tabIds$),
                i = r.indexOf(n),
                o = r.indexOf(l)
              if (
                -1 === i ||
                -1 === o ||
                i === o ||
                e.get(t.tabById$, n)?.isWorkspaceHome ||
                e.get(t.tabById$, l)?.isWorkspaceHome
              )
                return
              let s = r.filter((e) => e !== n),
                d = (0, eQ.A)(s, l, a)
              d !== i && e.set(t.tabIds$, [...s.slice(0, d), n, ...s.slice(d)])
            })(G, t.sourceController, t.tabId, n, s)
          }),
          (B[15] = G),
          (B[16] = f))
        : (f = B[16])
      let e5 = f
      B[17] !== ea || B[18] !== G || B[19] !== V
        ? ((m = () => {
            let e = J.current,
              t = eD(G, ea, e),
              n = !t && V && null != ea ? (0, e$.WN)(e?.x ?? null, e?.y ?? null) : null,
              l = null == n ? null : (0, e$.ZA)(n),
              a = null == ea ? null : G.get(ea.sourceController.tabById$, ea.draggedTab.tabId),
              r =
                null != l &&
                null != ea &&
                a?.dndId === ea.draggedTab.dndId &&
                ea.sourceController.canMoveTabToConversation(G, ea.draggedTab.tabId, l)
                  ? l
                  : null
            return ((0, e$.pB)(null == r ? null : n), t ? "pinned" : r)
          }),
          (B[17] = ea),
          (B[18] = G),
          (B[19] = V),
          (B[20] = m))
        : (m = B[20])
      let e3 = m
      B[21] !== Z || B[22] !== G
        ? ((b = (e) => {
            if (G.get(eC.aY)) return
            let t = eK(e.active.data.current)
            if (t?.kind !== "app-shell-tab") return
            ;((0, e$.pB)(null),
              em(!1),
              eM(!1),
              (et.current = !1),
              eu(!1),
              ed(null),
              eD(G, null, null),
              (Q.current = (0, ev.$)(e.activatorEvent)))
            let n = G.get(c.J8),
              l = G.get(ep.It.activeTab$)
            eW.current = G.get(c.af)
              ? {
                  externallyFocusedTabId: l?.hasExternalFocus?.() === !0 ? l.dndId : null,
                  focusArea: n,
                  workspaceFocusArea: G.get(c.Ws),
                }
              : null
            let a = G.get(t.controller.tabs$),
              r = a.findIndex((e) => e.tabId === t.tabId),
              i = a[r] ?? null
            if (null == i || (0, eU.Uy)(i.dndId) || (0, eP.pK)(i.dndId)) return
            let o =
              Z && e.activatorEvent instanceof PointerEvent && "mouse" === e.activatorEvent.pointerType
                ? e.activatorEvent.pointerId
                : void 0
            if (null != o)
              try {
                ;(document.documentElement.setPointerCapture(o), (ee.current = o))
              } catch {
                ;((Q.current = null), (eW.current = null))
                return
              }
            ;(0, e2.AI)()
            let s = G.get(t.controller.activeTab$)?.tabId === t.tabId
            eL.current = { sourceController: t.controller, sourceIndex: r, tabId: t.tabId, wasDraggedTabActive: s }
            let d = {
              sessionId: Symbol(),
              draggedTab: i,
              floatingPreview: null == o ? void 0 : { pointerId: o, getPointer: () => J.current },
              renderLabel: t.renderLabel,
              sourceController: t.controller,
            }
            ;(er({ ...d, sourceRoute: G.node.signalBindings }), eD(G, d, null))
          }),
          (B[21] = Z),
          (B[22] = G),
          (B[23] = b))
        : (b = B[23])
      let e4 = b
      B[24] !== ea || B[25] !== G || B[26] !== V || B[27] !== K
        ? ((g = (e) => {
            let t = eL.current,
              n = J.current,
              l = null == t ? null : G.get(t.sourceController.tabById$, t.tabId)
            return (
              V &&
              ea?.floatingPreview != null &&
              null != Q.current &&
              t?.sourceController.isCurrentTabInstance(G, ea.draggedTab) === !0 &&
              l?.tabType.windowTransfer?.canTransfer(G, l.props) === !0 &&
              tR(n, e, null != G.get(eA.Lv), K)
            )
          }),
          (B[24] = ea),
          (B[25] = G),
          (B[26] = V),
          (B[27] = K),
          (B[28] = g))
        : (g = B[28])
      let e6 = g
      B[29] !== e6 || B[30] !== ea || B[31] !== V
        ? ((v = (e, t) =>
            V && null != ea
              ? "pinned" === t
                ? "pin"
                : null != t
                  ? (t.previewDestination ?? ((0, eb.L$F)(t.threadId) ? "new-chat" : "chat"))
                  : e6(e)
                    ? "new-window"
                    : null
              : null),
          (B[29] = e6),
          (B[30] = ea),
          (B[31] = V),
          (B[32] = v))
        : (v = B[32])
      let e7 = v
      B[33] !== ea || B[34] !== e7 || B[35] !== e3
        ? ((x = (e) => {
            let t = eL.current
            if (et.current || null == ea || null == t) return
            let n = e3()
            ed(e7(e.collisions, n))
          }),
          (B[33] = ea),
          (B[34] = e7),
          (B[35] = e3),
          (B[36] = x))
        : (x = B[36])
      let e8 = x
      B[37] !== ea || B[38] !== e7 || B[39] !== e5 || B[40] !== G || B[41] !== e3
        ? ((w = (e) => {
            let t = eL.current
            if (et.current || null == ea || null == t) return
            let n = e3()
            if ((ed(e7(e.collisions, n)), null != n)) return
            let l = e.collisions?.[0],
              a = eK(l?.data?.droppableContainer.data.current)
            a?.kind === "app-shell-tab" && a.tabId !== t.tabId && e0(G, ea, a.controller) && e5(l, t, a.tabId)
          }),
          (B[37] = ea),
          (B[38] = e7),
          (B[39] = e5),
          (B[40] = G),
          (B[41] = e3),
          (B[42] = w))
        : (w = B[42])
      let e9 = w
      B[43] !== ea || B[44] !== G
        ? ((I = () => {
            let e,
              t,
              n = eL.current
            null != ea &&
              null != n &&
              G.get(n.sourceController.tabById$, n.tabId)?.dndId === ea.draggedTab.dndId &&
              -1 !== (t = (e = G.get(n.sourceController.tabIds$)).indexOf(n.tabId)) &&
              (t !== n.sourceIndex && G.set(n.sourceController.tabIds$, (0, eJ.be)(e, t, n.sourceIndex)),
              n.wasDraggedTabActive &&
                G.get(n.sourceController.activeTab$)?.tabId !== n.tabId &&
                n.sourceController.activateTab(G, n.tabId))
            let l = eW.current
            if (null != l) {
              ;(G.set(c.Ws, l.workspaceFocusArea), (0, c.B4)(G, l.focusArea, { updateWorkspaceFocusArea: !1 }))
              let e = l.externallyFocusedTabId
              null != e &&
                requestAnimationFrame(() => {
                  let t = G.get(ep.It.activeTab$),
                    n = null == t ? null : document.getElementById((0, e1.Ii)(t.dndId))
                  t?.dndId !== e ||
                    G.get(c.J8) !== l.focusArea ||
                    t.hasExternalFocus?.() === !0 ||
                    (null != n && document.activeElement !== n && n.contains(document.activeElement)) ||
                    t.onRestoreFocus?.()
                })
            }
          }),
          (B[43] = ea),
          (B[44] = G),
          (B[45] = I))
        : (I = B[45])
      let te = I
      B[46] === Symbol.for("react.memo_cache_sentinel")
        ? ((S = () => {
            ;((Q.current = null), t$(ee))
          }),
          (B[46] = S))
        : (S = B[46])
      let tt = S
      B[47] !== ei || B[48] !== te || B[49] !== G
        ? ((j = () => {
            ;(tt(),
              (J.current = null),
              (0, e$.pB)(null),
              em(!1),
              eM(!1),
              (et.current = !1),
              eu(!1),
              ed(null),
              eD(G, null, null),
              ei || te(),
              er(null),
              (eW.current = null),
              (eL.current = null))
          }),
          (B[47] = ei),
          (B[48] = te),
          (B[49] = G),
          (B[50] = j))
        : (j = B[50])
      let tn = j
      ;(B[51] !== ei || B[52] !== ea || B[53] !== eo
        ? ((C = () => {
            null != ea &&
              (eo || ei) &&
              document.dispatchEvent(
                new KeyboardEvent("keydown", { bubbles: !0, cancelable: !0, code: ef.vL.Esc, key: ef.vL.Esc }),
              )
          }),
          (k = [ea, eo, ei]),
          (B[51] = ei),
          (B[52] = ea),
          (B[53] = eo),
          (B[54] = C),
          (B[55] = k))
        : ((C = B[54]), (k = B[55])),
        (0, a.useLayoutEffect)(C, k),
        B[56] !== e6 || B[57] !== ei || B[58] !== ea || B[59] !== G
          ? ((P = (e) => {
              var t
              let n
              if (G.get(eC.aY) || ei) return !0
              let l = J.current,
                a = ea?.floatingPreview?.pointerId
              return (
                eD(G, ea, l),
                null != l &&
                  null != a &&
                  !!e6(e.collisions) &&
                  ((et.current = !0),
                  eu(!0),
                  ed("new-window"),
                  Promise.race([
                    ((t = { destination: "new-window" }), tp.get(a)?.waitUntilFloating(l, t) ?? Promise.resolve(!1)),
                    new Promise((e) => {
                      n = window.setTimeout(() => e(!1), 1500)
                    }),
                  ]).then(() => (window.clearTimeout(n), !1)))
              )
            }),
            (B[56] = e6),
            (B[57] = ei),
            (B[58] = ea),
            (B[59] = G),
            (B[60] = P))
          : (P = B[60]))
      let tl = P
      B[61] !== tn ||
      B[62] !== ei ||
      B[63] !== ea ||
      B[64] !== te ||
      B[65] !== G ||
      B[66] !== V ||
      B[67] !== e3 ||
      B[68] !== K
        ? ((E = (e) => {
            var t
            if (G.get(eC.aY) || ei) return void tn()
            let n = J.current,
              l = !(null != n && eX(n)) && eD(G, ea, n)
            if (V && ea?.floatingPreview != null && (null != Q.current || et.current) && tR(n, e.collisions, l, K)) {
              let e = eL.current,
                n = null == e ? null : G.get(e.sourceController.tabById$, e.tabId),
                l = ((t = ea.floatingPreview.pointerId), tp.get(t)?.retain() ?? null)
              return (tn(),
              e?.sourceController.isCurrentTabInstance(G, ea.draggedTab) &&
                n?.tabType.windowTransfer?.canTransfer(G, n.props))
                ? void (0, ek.q)(G, (0, eE.moveTabToNewWindow)(G, e.sourceController, n, l))
                : void l?.[Symbol.dispose]()
            }
            let a = eL.current
            if (null != ea && null != a && l) {
              let e = G.get(eA.Lv)
              tn()
              let t = (0, eN.EN)(G, a.sourceController, a.tabId)
              if ((eM(null != t), null != t && null != e)) {
                let n = (0, ey.DB)(t),
                  l = (0, eS._Y)({
                    visibleThreadKeys: e.itemKeys,
                    activeThreadKey: n,
                    beforeThreadKey: e.beforeItemKey,
                  })
                ;(0, eS.hN)(l, e.itemKeys) || (0, eI.F)(G, l, e.itemKeys)
              }
              return
            }
            let r = e3()
            if (null != ea && null != a && null != r && "pinned" !== r) {
              ;((0, y.flushSync)(() => {
                ;(tn(), em(!0))
              }),
                a.sourceController.moveTabToConversation(G, a.tabId, r, r.invalidated).then((e) => {
                  e && !r.invalidated.aborted && r.onTransferred?.(G)
                }, t_))
              return
            }
            ;(tt(), (J.current = null))
            let i = eK(e.collisions?.[0]?.data?.droppableContainer.data.current)
            if (null != ea && null != a)
              if (null != i && e0(G, ea, i.controller)) {
                let e
                ;-1 !== (e = G.get(a.sourceController.tabIds$).indexOf(a.tabId)) &&
                  e !== a.sourceIndex &&
                  a.sourceController.recordTabMoved(G, a.tabId)
              } else te()
            ;((0, e$.pB)(null),
              (et.current = !1),
              eu(!1),
              ed(null),
              eD(G, null, null),
              er(null),
              (eW.current = null),
              (eL.current = null))
          }),
          (B[61] = tn),
          (B[62] = ei),
          (B[63] = ea),
          (B[64] = te),
          (B[65] = G),
          (B[66] = V),
          (B[67] = e3),
          (B[68] = K),
          (B[69] = E))
        : (E = B[69])
      let ta = E
      return (
        (0, ev.o)(eR && !ec, Q, tn, ea?.floatingPreview != null),
        B[70] !== ea ? ((A = { dragState: ea }), (B[70] = ea), (B[71] = A)) : (A = B[71]),
        B[72] !== z ? ((N = { container: z }), (B[72] = z), (B[73] = N)) : (N = B[73]),
        B[74] !== V || B[75] !== K
          ? ((W = (e) =>
              (function (e, t, n) {
                var l, a, r, i, o, s
                let d = eK(e.active.data.current),
                  c = e.droppableContainers.filter((t) => {
                    var n, l
                    let a,
                      r,
                      i = eK(t.data.current)
                    return (
                      (n = e),
                      (l = t),
                      (a = eK(n.active.data.current)),
                      (r = eK(l.data.current)),
                      (a?.kind !== "app-shell-tab" ||
                        r?.kind !== "app-shell-tab" ||
                        a.controller !== r.controller ||
                        a.tabId !== r.tabId) &&
                        (null == d || null == i || d.controller === i.controller)
                    )
                  }),
                  u = eB()(eV),
                  h = e.pointerCoordinates
                if (t) {
                  let e = u(c.find((e) => eK(e.data.current)?.kind === "app-shell-tab-strip"))
                  if (null == e || null == h || eX(h) || !eY(h, e, { x: 0, y: 15 * n })) return []
                  h = { x: h.x, y: (e.top + e.bottom) / 2 }
                }
                let p =
                    ((l = h),
                    (a = c),
                    (r = u),
                    null == l
                      ? []
                      : a.flatMap((e) => {
                          let t = r(e)
                          return null == t || l.x < t.left || l.x > t.right || l.y < t.top || l.y > t.bottom
                            ? []
                            : [{ id: e.id, data: { droppableContainer: e, value: 0 } }]
                        })),
                  f = p.filter((e) => eK(e.data?.droppableContainer.data.current)?.kind === "app-shell-tab")
                if (f.length > 0) return ez(f, e, u)
                let m =
                    p.find((e) => eK(e.data?.droppableContainer.data.current)?.kind === "app-shell-tab-strip") ?? null,
                  b = eK(m?.data?.droppableContainer.data.current)
                if (null != m && b?.kind === "app-shell-tab-strip") {
                  let t,
                    n = c.filter((e) => {
                      let t = eK(e.data.current)
                      return t?.kind === "app-shell-tab" && t.controller === b.controller
                    })
                  return n.length > 0
                    ? ez(
                        ((i = e),
                        (o = n),
                        (s = u),
                        null == (t = i.pointerCoordinates)
                          ? (0, ef.fp)({ ...i, droppableContainers: o, droppableRects: eH(i, o, s) })
                          : o
                              .flatMap((e) => {
                                let n = s(e)
                                return null == n
                                  ? []
                                  : [
                                      {
                                        id: e.id,
                                        data: { droppableContainer: e, value: Math.abs(t.x - (n.left + n.width / 2)) },
                                      },
                                    ]
                              })
                              .sort((e, t) => e.data.value - t.data.value)),
                        e,
                        u,
                      )
                    : [m]
                }
                return ez((0, ef.fp)({ ...e, droppableContainers: c, droppableRects: eH(e, c, u) }), e, u)
              })(e, V, K)),
            (B[74] = V),
            (B[75] = K),
            (B[76] = W))
          : (W = B[76]),
        B[77] !== G
          ? ((L = () => {
              ;((Q.current = null),
                (J.current = null),
                ed(null),
                (0, e$.pB)(null),
                (et.current = !1),
                eu(!1),
                eD(G, null, null))
            }),
            (B[77] = G),
            (B[78] = L))
          : (L = B[78]),
        B[79] !== O ? ((R = (0, r.jsx)(tW, { children: O })), (B[79] = O), (B[80] = R)) : (R = B[80]),
        B[81] !== ei ||
        B[82] !== ea ||
        B[83] !== eO ||
        B[84] !== es ||
        B[85] !== eR ||
        B[86] !== H ||
        B[87] !== ec ||
        B[88] !== eh
          ? ((D =
              H &&
              (0, y.createPortal)(
                (0, r.jsxs)(r.Fragment, {
                  children: [
                    !eR || ec
                      ? null
                      : (0, r.jsx)("div", {
                          "aria-hidden": !0,
                          className: "fixed inset-0 cursor-grabbing",
                          style: { zIndex: ej.I },
                        }),
                    !eh &&
                      (0, r.jsx)(tM, {
                        dragState: ei ? null : ea,
                        dropCue: es,
                        isWindowDropPending: ec,
                        dropAnimation: eO,
                      }),
                  ],
                }),
                document.body,
              )),
            (B[81] = ei),
            (B[82] = ea),
            (B[83] = eO),
            (B[84] = es),
            (B[85] = eR),
            (B[86] = H),
            (B[87] = ec),
            (B[88] = eh),
            (B[89] = D))
          : (D = B[89]),
        B[90] !== tl ||
        B[91] !== tn ||
        B[92] !== ta ||
        B[93] !== e9 ||
        B[94] !== e8 ||
        B[95] !== e4 ||
        B[96] !== el ||
        B[97] !== N ||
        B[98] !== W ||
        B[99] !== L ||
        B[100] !== R ||
        B[101] !== D
          ? ((U = (0, r.jsxs)(ef.Mp, {
              accessibility: N,
              sensors: el,
              cancelDrop: tl,
              collisionDetection: W,
              measuring: eG,
              onDragStart: e4,
              onDragMove: e9,
              onDragOver: e8,
              onDragAbort: L,
              onDragCancel: tn,
              onDragEnd: ta,
              children: [R, D],
            })),
            (B[90] = tl),
            (B[91] = tn),
            (B[92] = ta),
            (B[93] = e9),
            (B[94] = e8),
            (B[95] = e4),
            (B[96] = el),
            (B[97] = N),
            (B[98] = W),
            (B[99] = L),
            (B[100] = R),
            (B[101] = D),
            (B[102] = U))
          : (U = B[102]),
        B[103] !== A || B[104] !== U
          ? ((F = (0, r.jsx)(eZ.y.Provider, { value: A, children: U })), (B[103] = A), (B[104] = U), (B[105] = F))
          : (F = B[105]),
        F
      )
    }
    function t_() {}
    function tM(e) {
      let t,
        n,
        l,
        a = (0, i.c)(11),
        { dragState: s, dropCue: d, isWindowDropPending: u, dropAnimation: h } = e,
        { collisions: p } = (0, ef.fF)(),
        f = (0, o.Ul)(c.af) && p?.length !== 0 && !u
      a[0] !== f ? ((t = f ? [em.dU] : void 0), (a[0] = f), (a[1] = t)) : (t = a[1])
      let m = u ? "pointer-events-none" : void 0
      return (
        a[2] !== s || a[3] !== d || a[4] !== f
          ? ((n = null != s && (0, r.jsx)(tI, { dragState: s, isAttached: f, dropCue: d })),
            (a[2] = s),
            (a[3] = d),
            (a[4] = f),
            (a[5] = n))
          : (n = a[5]),
        a[6] !== h || a[7] !== t || a[8] !== m || a[9] !== n
          ? ((l = (0, r.jsx)(ef.Hd, {
              modifiers: t,
              adjustScale: !1,
              className: m,
              dropAnimation: h,
              zIndex: ej.I,
              children: n,
            })),
            (a[6] = h),
            (a[7] = t),
            (a[8] = m),
            (a[9] = n),
            (a[10] = l))
          : (l = a[10]),
        l
      )
    }
    function t$(e) {
      let t = e.current
      ;((e.current = null),
        null != t && document.documentElement.hasPointerCapture(t) && document.documentElement.releasePointerCapture(t))
    }
    function tR(e, t, n, l) {
      return (
        null != e &&
        (!!eX(e) ||
          (!n &&
            t?.[0] == null &&
            !Array.from(document.querySelectorAll("[data-app-shell-tab-row]")).some((t) =>
              eY(e, t.getBoundingClientRect(), { x: 6 * l, y: 6 * l }),
            ) &&
            null == (0, e$.WN)(e.x, e.y)))
      )
    }
    var tD = n("hZX8"),
      tU = n("VEyj"),
      tF = n("QHJe"),
      tB = n("MUTm"),
      tO = n("dt6g"),
      tG = n("WwnD"),
      tK = n("pZMh"),
      tz = n("kpIY"),
      tH = n("FHYD"),
      tV = n("OWtl")
    let tq = (0, o.A4)(
      tV.u,
      (e) => e.get(),
      (e, { set: t }) => {
        let n = () => t(e.get())
        return e.on("change", () => queueMicrotask(n))
      },
      { autoDispose: !0 },
    )
    function tX(e) {
      let t,
        n,
        l,
        a,
        o,
        s,
        d,
        c,
        u = (0, i.c)(26),
        { children: h, width: p, fullWidth: f, edge: m, showBorder: b, showBackground: v, clipPath: x, resizer: y } = e,
        I = void 0 === b || b
      ;(u[0] !== m || u[1] !== y || u[2] !== p
        ? ((t = null != y && (0, r.jsx)(tY, { extendIntoToolbar: !1, ...y, width: p, edge: m })),
          (u[0] = m),
          (u[1] = y),
          (u[2] = p),
          (u[3] = t))
        : (t = u[3]),
        u[4] !== x ? ((n = { clipPath: x }), (u[4] = x), (u[5] = n)) : (n = u[5]))
      let S = void 0 !== f && f ? "min-w-full max-w-full" : "min-w-0",
        j = "right" === m ? "right-0" : "left-0",
        T = (void 0 === v || v) && "bg-[var(--app-shell-panel-background,var(--color-surface))]"
      return (
        u[6] !== m || u[7] !== I
          ? ((l = I && (0, g.A)("border-default", "right" === m ? "border-r" : "border-l")),
            (u[6] = m),
            (u[7] = I),
            (u[8] = l))
          : (l = u[8]),
        u[9] !== S || u[10] !== j || u[11] !== T || u[12] !== l
          ? ((a = (0, g.A)("absolute top-0 bottom-0", S, j, T, l)),
            (u[9] = S),
            (u[10] = j),
            (u[11] = T),
            (u[12] = l),
            (u[13] = a))
          : (a = u[13]),
        u[14] !== p ? ((o = { width: p }), (u[14] = p), (u[15] = o)) : (o = u[15]),
        u[16] !== h || u[17] !== a || u[18] !== o
          ? ((s = (0, r.jsx)(w.P.div, { className: a, style: o, children: h })),
            (u[16] = h),
            (u[17] = a),
            (u[18] = o),
            (u[19] = s))
          : (s = u[19]),
        u[20] !== s || u[21] !== n
          ? ((d = (0, r.jsx)(w.P.div, {
              className: "absolute inset-0 min-h-0 min-w-0 overflow-hidden",
              style: n,
              children: s,
            })),
            (u[20] = s),
            (u[21] = n),
            (u[22] = d))
          : (d = u[22]),
        u[23] !== d || u[24] !== t
          ? ((c = (0, r.jsxs)(r.Fragment, { children: [t, d] })), (u[23] = d), (u[24] = t), (u[25] = c))
          : (c = u[25]),
        c
      )
    }
    function tY(e) {
      let t,
        n,
        l,
        a,
        s,
        d = (0, i.c)(11)
      d[0] !== e
        ? (({ width: l, getMaximumSize: t, ...n } = e), (d[0] = e), (d[1] = t), (d[2] = n), (d[3] = l))
        : ((t = d[1]), (n = d[2]), (l = d[3]))
      let c = (0, o._U)(tq, l),
        u = (0, o._U)(tq, (0, x.G)(t))
      return (
        d[4] !== l ? ((a = () => l.get()), (d[4] = l), (d[5] = a)) : (a = d[5]),
        d[6] !== c || d[7] !== u || d[8] !== n || d[9] !== a
          ? ((s = (0, r.jsx)(tH.$, { ...n, currentSize: c, maximumSize: u, getCurrentSize: a })),
            (d[6] = c),
            (d[7] = u),
            (d[8] = n),
            (d[9] = a),
            (d[10] = s))
          : (s = d[10]),
        s
      )
    }
    var tZ = n("eJl1"),
      tJ = n("GEvD"),
      tQ = n("Pnbh")
    function t0(e) {
      let t,
        n,
        l,
        a,
        s,
        d,
        u,
        h = (0, i.c)(37),
        { isVisible: p, placement: f } = e,
        { direction: m, isContentPaneAtStart: b } = f,
        v = (0, o.Ul)(c.i7),
        y = (0, o.Ul)(ep.It.singleTab$),
        I = (0, o.Ul)(c.ZL),
        S = (0, o.Ul)(c.vn),
        j = (0, o.Ul)(c.DP),
        T = j?.mode === "split",
        C = (0, o.Ul)(null == j ? c.j9 : null),
        k = (0, o.Ul)($.s1),
        {
          headerLeftWidth: P,
          headerRightWidth: E,
          hasCustomTitleBar: A,
          hasPrimaryPane: N,
          hasTitlebarHeader: W,
          isContentFullWidth: L,
          titleBarLeftInset: _,
          titlebarSlots: M,
        } = (0, O.Fd)(),
        R = (0, o.Ul)(N ? tK.g4 : null),
        D = !N && (null == j || ("split" === j.visibleStrip && !j.hasSideTabStrip)),
        U = T ? null == M && (b || L) : L && !k
      h[0] !== T ? ((t = (e) => (T && 0 === e ? "none" : "block")), (h[0] = T), (h[1] = t)) : (t = h[1])
      let F = (0, x.G)(_, t),
        B = (0, o.Ul)(c.nm)
      if (h[2] !== W || h[3] !== B || h[4] !== M) {
        let e
        ;(h[6] !== W || h[7] !== M
          ? ((e = (e) => {
              let { desktopPlacement: t } = e
              return null == M || W || "titlebar" === t
            }),
            (h[6] = W),
            (h[7] = M),
            (h[8] = e))
          : (e = h[8]),
          (n = B.some(e)),
          (h[2] = W),
          (h[3] = B),
          (h[4] = M),
          (h[5] = n))
      } else n = h[5]
      let G = n,
        K = !A && (G || "rtl" === m) && (!T || !b)
      h[9] !== E || h[10] !== K || h[11] !== M
        ? ((l = K
            ? (0, r.jsx)(w.P.div, {
                "aria-hidden": !0,
                "data-testid": "right-panel-tab-bar-header-spacer",
                className: "pointer-events-none flex h-full shrink-0 items-center",
                style: { width: null == M ? E : "var(--app-shell-titlebar-trailing-width)" },
              })
            : null),
          (h[9] = E),
          (h[10] = K),
          (h[11] = M),
          (h[12] = l))
        : (l = h[12])
      let z = l,
        H = !T && !y,
        V = H ? null : z
      return (
        h[13] !== F || h[14] !== P || h[15] !== T || h[16] !== U || h[17] !== _
          ? ((a =
              U &&
              (0, r.jsx)(w.P.div, {
                "aria-hidden": !0,
                className: (0, g.A)(
                  "pointer-events-none h-full shrink-0",
                  T && "box-content border-e border-default pe-1.5",
                ),
                style: { display: F, width: T ? _ : P },
              })),
            (h[13] = F),
            (h[14] = P),
            (h[15] = T),
            (h[16] = U),
            (h[17] = _),
            (h[18] = a))
          : (a = h[18]),
        h[19] !== S || h[20] !== a
          ? ((s = (0, r.jsxs)(r.Fragment, { children: [a, S] })), (h[19] = S), (h[20] = a), (h[21] = s))
          : (s = h[21]),
        h[22] !== H || h[23] !== v || h[24] !== z || h[25] !== K || h[26] !== j
          ? ((d =
              null != v || null == j || (H && K)
                ? (0, r.jsxs)("div", {
                    className: "contents",
                    children: [v, null == j ? (0, r.jsx)(tJ.o, {}) : null, H ? z : null],
                  })
                : null),
            (h[22] = H),
            (h[23] = v),
            (h[24] = z),
            (h[25] = K),
            (h[26] = j),
            (h[27] = d))
          : (d = h[27]),
        h[28] !== p ||
        h[29] !== R ||
        h[30] !== I ||
        h[31] !== C ||
        h[32] !== D ||
        h[33] !== V ||
        h[34] !== s ||
        h[35] !== d
          ? ((u = (0, r.jsx)(tQ.C, {
              excludeTabId: R,
              isVisible: p,
              headerHeight: "toolbar",
              shellHeaderControlsSpacer: V,
              beforeList: s,
              afterListSticky: I,
              emptyState: C,
              afterList: d,
              controller: ep.It,
              scrollTabsWithWheel: !0,
              showTabStrip: D,
            })),
            (h[28] = p),
            (h[29] = R),
            (h[30] = I),
            (h[31] = C),
            (h[32] = D),
            (h[33] = V),
            (h[34] = s),
            (h[35] = d),
            (h[36] = u))
          : (u = h[36]),
        u
      )
    }
    var t1 = n("DUYS"),
      t2 = n("mR55")
    let t5 = (0, o.un)(d.GD, ({ get: e }) => {
        if (e(tK.H9)) return "chat"
        let t = e(c.dX) ? e(tK.nS) : e(ep.It.activeTab$)
        return t?.tabType.kind === t2.g$ || t?.tabType.kind === t2.jx ? "chat" : "content"
      }),
      t3 = (0, o.un)(d.GD, ({ get: e }) => {
        let t = e(ep.It.activeTab$)
        if (null != t) return t.paneWidth ?? t.tabType.paneWidth?.(t.props)
        let n = e(c.k3)
        return "tabs" === n ? void 0 : n?.paneWidth
      }),
      t4 = (0, o.un)(d.GD, ({ get: e }) => e(c.ih)?.paneWidth ?? e(t3) ?? e(c.VB)),
      t6 = (0, o.un)(d.GD, ({ get: e }) => null != e(ep.It.activeTab$))
    function t7(e) {
      let t,
        n,
        l,
        s,
        u,
        h,
        p,
        f,
        m,
        b,
        v,
        y,
        S,
        j,
        T,
        C,
        k,
        P,
        E,
        A,
        N,
        W,
        L,
        _,
        M,
        R = (0, i.c)(98),
        {
          ref: D,
          retainOnCollapse: U,
          getContentPaneDefaultWidth: F,
          contentPaneWidth: B,
          contentPaneWidthRatio: G,
          isPrimaryFullWidth: z,
          isContentPaneOpen: H,
          workspaceWidth: V,
        } = e,
        q = void 0 !== U && U,
        X = (0, o.gh)(d.GD),
        Y = (0, I.A)()
      ;(R[0] !== X
        ? ((t = () => (0, tF.fc)(X, ep.It.activeTab$)), (n = [X]), (R[0] = X), (R[1] = t), (R[2] = n))
        : ((t = R[1]), (n = R[2])),
        (0, a.useLayoutEffect)(t, n),
        R[3] !== X
          ? ((l = () => {
              let e = X.get(c.kF)
              return X.watch((t) => {
                let { get: n } = t,
                  l = n(c.kF)
                l !== e && ((e = l), (0, tB.sx)(X, l))
              })
            }),
            (s = [X]),
            (R[3] = X),
            (R[4] = l),
            (R[5] = s))
          : ((l = R[4]), (s = R[5])),
        (0, a.useEffect)(l, s))
      let Z = (0, o.Ul)(t6),
        J = (0, o.Ul)(Z ? "tabs" : c.k3),
        Q = (0, o.Ul)(c.ih)?.content,
        ee = H && null == Q,
        et = (0, o.Ul)(c.Mj),
        en = (0, o.Ul)(t4),
        el = (0, o.Ul)(c.DP),
        ea = (0, o.Ul)(c.QY),
        er = null != el,
        ei = (0, o.Ul)(tK.dX),
        eo = (0, o._U)(c.T1, Y.locale),
        { side: es, direction: ed, isContentPaneAtStart: ec } = eo,
        {
          headerRightWidth: eu,
          isContentFullWidth: eh,
          rightPanelLayoutTick: ef,
          titleBarLeftInset: em,
          hasTitlebarHeader: eb,
          titlebarSlots: eg,
        } = (0, O.Fd)(),
        [ev, ex] = (0, a.useState)(!1),
        ew = (0, a.useRef)(!1),
        ey = (0, a.useRef)(null),
        eI = (0, a.useRef)(es),
        eS = null == eg && eh ? em : void 0,
        ej = "left" === es ? "right" : "left",
        eT = er ? "unified" : "regular"
      R[6] !== H ? ((u = (e) => (H ? e : 0)), (R[6] = H), (R[7] = u)) : (u = R[7])
      let eC = (0, x.G)(B, u)
      ;(R[8] !== eu || R[9] !== em || R[10] !== eC || R[11] !== V
        ? ((h = [em, eu, V, eC]), (R[8] = eu), (R[9] = em), (R[10] = eC), (R[11] = V), (R[12] = h))
        : (h = R[12]),
        R[13] !== ed || R[14] !== Z || R[15] !== ec || R[16] !== eg || R[17] !== el?.mode
          ? ((p = (e) => {
              let [t, n, l, a] = e
              if (null != eg || el?.mode !== "split" || !Z) return "none"
              let r = l - a,
                i = Math.max(0, t - (ec ? 0 : r)),
                o = Math.max(0, n - (ec ? r : 0)),
                s = Math.min(a, "rtl" === ed ? o : i),
                d = Math.max(s, a - ("rtl" === ed ? i : o))
              return `polygon(${s}px 0, ${d}px 0, ${d}px var(--height-toolbar), 100% var(--height-toolbar), 100% 100%, 0 100%, 0 var(--height-toolbar), ${s}px var(--height-toolbar))`
            }),
            (R[13] = ed),
            (R[14] = Z),
            (R[15] = ec),
            (R[16] = eg),
            (R[17] = el?.mode),
            (R[18] = p))
          : (p = R[18]))
      let ek = (0, x.G)(h, p)
      ;(R[19] !== ef
        ? ((f = () => {
            ef.set(ef.get() + 1)
          }),
          (R[19] = ef),
          (R[20] = f))
        : (f = R[20]),
        (0, tD.L)(eC, "change", f),
        R[21] !== ef || R[22] !== es
          ? ((m = () => {
              eI.current !== es && ((eI.current = es), ef.set(ef.get() + 1))
            }),
            (b = [ef, es]),
            (R[21] = ef),
            (R[22] = es),
            (R[23] = m),
            (R[24] = b))
          : ((m = R[23]), (b = R[24])),
        (0, a.useLayoutEffect)(m, b))
      let eP = q && Z,
        eE = ei || (void 0 !== z && z) || eP
      if (!eE && !H && !ev) return null
      R[25] !== ea || R[26] !== eS
        ? ((v =
            null != ea
              ? (0, r.jsx)(K.X, {
                  target: "content",
                  children: (0, r.jsx)(w.P.div, {
                    className: null == eS ? "contents" : "flex min-w-0 flex-1 flex-col",
                    style: { paddingInlineStart: eS },
                    children: ea,
                  }),
                })
              : null),
          (R[25] = ea),
          (R[26] = eS),
          (R[27] = v))
        : (v = R[27])
      let eA = null != Q,
        eN = eh && Z && "[--viewer-header-start-inset:var(--app-shell-titlebar-left-inset,0px)]"
      R[28] !== eN
        ? ((y = (0, g.$)(
            "min-h-0 flex-1",
            "ltr:ps-[var(--floating-chat-dock-left,0px)] ltr:pe-[var(--floating-chat-dock-right,0px)] rtl:ps-[var(--floating-chat-dock-right,0px)] rtl:pe-[var(--floating-chat-dock-left,0px)]",
            eN,
          )),
          (R[28] = eN),
          (R[29] = y))
        : (y = R[29])
      let eW = null != Q
      ;(R[30] !== J || R[31] !== eo || R[32] !== ee
        ? ((S = "tabs" === J ? (0, r.jsx)(t0, { isVisible: ee, placement: eo }) : J?.content),
          (R[30] = J),
          (R[31] = eo),
          (R[32] = ee),
          (R[33] = S))
        : (S = R[33]),
        R[34] !== eA || R[35] !== y || R[36] !== eW || R[37] !== S
          ? ((j = (0, r.jsx)("div", { "aria-hidden": eA, className: y, inert: eW, children: S })),
            (R[34] = eA),
            (R[35] = y),
            (R[36] = eW),
            (R[37] = S),
            (R[38] = j))
          : (j = R[38]),
        R[39] !== Q
          ? ((T = null == Q ? null : (0, r.jsx)("div", { className: "absolute inset-0 min-h-0", children: Q })),
            (R[39] = Q),
            (R[40] = T))
          : (T = R[40]),
        R[41] !== v || R[42] !== j || R[43] !== T
          ? ((C = (0, r.jsxs)("div", {
              className:
                "flex h-full min-h-0 min-w-0 flex-col overflow-hidden overscroll-y-contain [contain:layout_paint] [--thread-content-top-inset:calc(var(--spacing)*8)]",
              children: [v, j, T],
            })),
            (R[41] = v),
            (R[42] = j),
            (R[43] = T),
            (R[44] = C))
          : (C = R[44]))
      let eL = C,
        e_ = eE && !H,
        eM = (eE && !H) || void 0,
        e$ = eh && H ? "min-w-full" : "min-w-0",
        eR = eh && "max-w-full",
        eD = eh && "windows:[--app-shell-panel-background:transparent]",
        eU = ec ? "me-auto" : "ms-auto",
        eF = er && "pointer-events-none"
      ;(R[45] !== e$ || R[46] !== eR || R[47] !== eD || R[48] !== eU || R[49] !== eF
        ? ((k = (0, g.$)("relative z-[41] h-full min-h-0 shrink-0 overflow-visible", e$, eR, eD, eU, eF)),
          (R[45] = e$),
          (R[46] = eR),
          (R[47] = eD),
          (R[48] = eU),
          (R[49] = eF),
          (R[50] = k))
        : (k = R[50]),
        R[51] !== eC ? ((P = { width: eC }), (R[51] = eC), (R[52] = P)) : (P = R[52]))
      let eB = er && "pointer-events-auto",
        eO = el?.mode !== "full" || eb ? "top-0" : "top-toolbar"
      ;(R[53] !== eB || R[54] !== eO
        ? ((E = (0, g.$)("absolute inset-x-0 bottom-0 min-h-0 min-w-0 overflow-visible", eB, eO)),
          (R[53] = eB),
          (R[54] = eO),
          (R[55] = E))
        : (E = R[55]),
        R[56] !== ej || R[57] !== H || R[58] !== eh
          ? ((A =
              H &&
              !eh &&
              (0, r.jsx)("div", {
                "aria-hidden": !0,
                className: (0, g.$)(
                  "pointer-events-none absolute inset-y-0 z-30 w-px shadow-[-8px_0_16px_-8px_rgb(0_0_0/0.18)]",
                  "right" === ej ? "right-0 rotate-180" : "left-0",
                ),
              })),
            (R[56] = ej),
            (R[57] = H),
            (R[58] = eh),
            (R[59] = A))
          : (A = R[59]))
      let eG = !eh,
        eK = el?.mode !== "split"
      return (
        R[60] !== et ||
        R[61] !== en ||
        R[62] !== G ||
        R[63] !== F ||
        R[64] !== ei ||
        R[65] !== eb ||
        R[66] !== Y ||
        R[67] !== H ||
        R[68] !== eh ||
        R[69] !== ev ||
        R[70] !== X ||
        R[71] !== eT ||
        R[72] !== V
          ? ((N =
              (H && !eh) || ev
                ? {
                    allowPointerOverflow: !0,
                    ariaLabel: Y.formatMessage({
                      id: "codex.appShell.resizeWorkspacePanes",
                      defaultMessage: "Resize workspace panes",
                    }),
                    defaultSize: () =>
                      (0, t1.vu)({
                        primaryPane: X.get(tK.dX) ? "content" : "chat",
                        secondaryPane: X.get(t5),
                        workspaceWidth: V.get(),
                        contentWidth: et ?? F(),
                      }),
                    extendIntoToolbar: !!eb && "titlebar",
                    getMaximumSize: () => (0, t1.Ju)(1, V.get(), eT),
                    minimumSize: 320,
                    hitArea: "after",
                    layer: "document",
                    observePointerResize: (e) => {
                      let [t, n] = X.get(tK.K$)
                      for (let l of [t, n]) {
                        let t = l?.tabType.paneResizeObserver?.(l.props)
                        if (null != l && null != t)
                          return t(X, e, () => {
                            let [e, t] = X.get(tK.K$)
                            return e?.contentInstance === l.contentInstance || t?.contentInstance === l.contentInstance
                          })
                      }
                    },
                    onResizingChange: (e) => {
                      ;(ex(e), (ey.current = e ? V.get() : null), e && (ew.current = X.get($.yN)))
                    },
                    setSize: (e) =>
                      (0, tO.$)(X, "pane_resize", () => {
                        if (ew.current && X.get(c.af) && 0 === X.get(ep.It.tabs$).length) return
                        let t = e >= (0, O.B7)(320)
                        X.get($.SZ) !== t && (t && ew.current ? (0, $.mC)(X, !0) : (0, $.m_)(X, t))
                        let n = ey.current ?? V.get(),
                          l = X.get(t6) && e > (0, t1.Ju)(1, n, eT) && n - e < (0, O.B7)(320)
                        ;((0, tZ.X8)(X, l, { notifyTab: !1 }), !t || X.get(c.kF) || G.set((0, t1.R2)(e, n, eT)))
                      }),
                    onResizeEnd: (e) => {
                      let t = X.get(tK.xI)
                      if (ei && null != t && e < (0, O.B7)(320))
                        return void (0, tO.$)(X, "pane_resize", () => {
                          ;((0, tG.xO)(X, t, "full"), X.set(c.ab, !0))
                        })
                      if (X.get(c.kF)) {
                        let e = X.get(ep.It.activeTab$)
                        e?.tabType.onEnterFullWidth?.(X, e.props)
                        return
                      }
                      e < (0, O.B7)(320) || "initialWidth" in en || (0, tz.jx)(en.storageKey, G.get())
                    },
                  }
                : void 0),
            (R[60] = et),
            (R[61] = en),
            (R[62] = G),
            (R[63] = F),
            (R[64] = ei),
            (R[65] = eb),
            (R[66] = Y),
            (R[67] = H),
            (R[68] = eh),
            (R[69] = ev),
            (R[70] = X),
            (R[71] = eT),
            (R[72] = V),
            (R[73] = N))
          : (N = R[73]),
        R[74] !== H || R[75] !== eL || R[76] !== q
          ? ((W = q ? (0, r.jsx)(tU.Y, { mode: H ? "visible" : "hidden", children: eL }) : eL),
            (R[74] = H),
            (R[75] = eL),
            (R[76] = q),
            (R[77] = W))
          : (W = R[77]),
        R[78] !== ek ||
        R[79] !== B ||
        R[80] !== ej ||
        R[81] !== eh ||
        R[82] !== eG ||
        R[83] !== eK ||
        R[84] !== N ||
        R[85] !== W
          ? ((L = (0, r.jsx)(tX, {
              width: B,
              fullWidth: eh,
              edge: ej,
              showBorder: eG,
              showBackground: eK,
              clipPath: ek,
              resizer: N,
              children: W,
            })),
            (R[78] = ek),
            (R[79] = B),
            (R[80] = ej),
            (R[81] = eh),
            (R[82] = eG),
            (R[83] = eK),
            (R[84] = N),
            (R[85] = W),
            (R[86] = L))
          : (L = R[86]),
        R[87] !== E || R[88] !== A || R[89] !== L
          ? ((_ = (0, r.jsxs)("div", { className: E, children: [A, L] })),
            (R[87] = E),
            (R[88] = A),
            (R[89] = L),
            (R[90] = _))
          : (_ = R[90]),
        R[91] !== D || R[92] !== e_ || R[93] !== eM || R[94] !== k || R[95] !== P || R[96] !== _
          ? ((M = (0, r.jsx)(w.P.aside, {
              ref: D,
              "data-app-shell-focus-area": "right-panel",
              inert: e_,
              "aria-hidden": eM,
              className: k,
              style: P,
              children: _,
            })),
            (R[91] = D),
            (R[92] = e_),
            (R[93] = eM),
            (R[94] = k),
            (R[95] = P),
            (R[96] = _),
            (R[97] = M))
          : (M = R[97]),
        M
      )
    }
    var t8 = n("iOtI"),
      t9 = n("V3rO")
    function ne(e) {
      return e
    }
    n("qbQ6")
    let nt = new WeakMap()
    function nn(e) {
      return `${e}px`
    }
    function nl() {
      return {
        main: Object.assign(document.createElement("div"), { className: "contents" }),
        content: Object.assign(document.createElement("div"), { className: "contents" }),
      }
    }
    function na(e) {
      let t = e instanceof Element ? e.closest(`[${c.pi}]`) : null
      return null == t ? null : "right-panel" === t.getAttribute(c.pi) ? "right-panel" : "main"
    }
    var nr = n("MeAu")
    let ni = {
      Root: (0, a.memo)(function (e) {
        let t,
          n,
          l,
          s,
          u,
          h,
          f,
          b,
          R,
          D,
          U,
          F,
          B,
          G,
          z,
          H,
          q,
          X,
          Y,
          Z,
          J,
          Q,
          ee,
          et,
          en,
          el,
          ea,
          er,
          ei,
          eo,
          es,
          ed,
          ef,
          em,
          eb,
          eg,
          ev,
          ex,
          ew,
          ey,
          eI,
          eS,
          ej,
          eT,
          eC,
          ek,
          eP,
          eE,
          eA,
          eN,
          eW,
          eL,
          e_,
          eM,
          e$,
          eR,
          eD,
          eU,
          eF,
          eB = (0, i.c)(278),
          {
            banners: eO,
            mainOverlay: eG,
            mainSurfaceVariables: eK,
            panelDivider: ez,
            retainWorkspacePane: eH,
            children: eV,
            hasPrimaryPane: eq,
            primaryTabKey: eX,
            onPrimaryPaneInteraction: eY,
            secondaryPaneKey: eZ,
            showRightPanel: eJ,
            titleBar: eQ,
          } = e,
          e0 = void 0 === ez ? "workspace" : ez,
          e2 = void 0 !== eH && eH,
          e5 = void 0 !== eq && eq,
          e3 = (0, o.gh)(d.GD),
          e4 = (0, T.dz)(),
          e6 = (0, j.Y)(),
          e7 = (0, a.useContext)(ec.F)
        if (null == e7) throw Error("WindowShell is missing")
        let {
            shellElement: e8,
            skipLinkContainer: e9,
            rootBannerContainer: te,
            titleBarContainer: tt,
            headerLeftWidth: tn,
            hasCustomTitleBar: tl,
            hasNativeWindowChrome: ta,
            isApplicationMenuBarEnabled: tr,
            hasFullHeightPageSurface: ti,
            hasPageSurface: to,
            sidebarMotion: ts,
            isLeftPanelCollapsible: td,
            isLeftPanelMounted: tc,
            leftPanelAppearance: tu,
            leftPanelWidth: th,
            leftPanelViewportWidth: tp,
            leadingSidebarWidth: tf,
            mainContentInlineInset: tm,
            mainContentWidth: tb,
            shellWidth: tg,
          } = e7,
          tv = (0, o.Ul)(to ? P.IU : null),
          tx = to && "macOS" === tv,
          tw = (0, _.I)(),
          ty = (0, o.Ul)(d.Rj),
          [tI, tS] = (0, a.useState)(null),
          tj = (0, a.useRef)(null),
          tT = (0, a.useId)(),
          [tC, tk] = (0, a.useState)(null)
        eB[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (e) => {
              null != e && tk(e)
            }),
            (eB[0] = t))
          : (t = eB[0])
        let tP = (0, M.K)(t),
          [tE, tA] = (0, a.useState)(null)
        eB[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (e) => {
              null != e && tA((t) => (t?.deref() === e ? t : new WeakRef(e)))
            }),
            (eB[1] = n))
          : (n = eB[1])
        let tN = (0, M.K)(n),
          [tW] = (0, a.useState)(nl),
          t_ = (0, o.Ul)(!!e5 && c.ab),
          tM = (0, o.Ul)(ep.im),
          t$ = t_ || tM,
          tR = !ty && !t_ && void 0 !== eJ && eJ,
          tD = tR && !tM,
          tU = (0, o.Ul)(c.BG),
          { workspace: tF, toolbar: tB, transcriptScrollsUnderHeader: tO } = tU,
          tG = tF?.mode,
          tK = null != tG,
          tz = (0, o.Ul)(c.em),
          tH = (0, o.Ul)(c.eN) && tw,
          tV = (0, o.Ul)(c.A6),
          tq = tV && tR && !tH
        ;(eB[2] !== tR || eB[3] !== tV || eB[4] !== e3
          ? ((l = () => {
              tV && !tR && e3.set(c.A6, !1)
            }),
            (s = [e3, tV, tR]),
            (eB[2] = tR),
            (eB[3] = tV),
            (eB[4] = e3),
            (eB[5] = l),
            (eB[6] = s))
          : ((l = eB[5]), (s = eB[6])),
          (0, a.useLayoutEffect)(l, s))
        let tX = tD && (tq || tH || (tz && (!e5 || "full" === tG))),
          [tY, tZ] = (0, a.useState)(!1)
        eB[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (e) => {
              tZ((0, N.q)(e).height > 0)
            }),
            (eB[7] = u))
          : (u = eB[7])
        let tJ = (0, W.wY)(u),
          tQ = ta && tY,
          t0 = (0, o.Ul)(c.So),
          [t2, t5] = (0, a.useState)(!1),
          t3 = (0, v.d)("0px")
        eB[8] !== t3
          ? ((h = (e) => {
              let { height: t } = (0, N.q)(e)
              ;(t3.set(`${t}px`), t5(t > 0))
            }),
            (eB[8] = t3),
            (eB[9] = h))
          : (h = eB[9])
        let t6 = (0, W.wY)(h),
          nr = to && tU.inTitlebar,
          ni = !tl && tU.hasPageHeader,
          no = tU.panelOpen || null != tU.dockedSummary,
          ns = nr && tO && !no && tU.options?.divider !== "window" && !tU.showHeaderSeparator,
          nd = nr && tr,
          nc = tF?.visibleStrip,
          nu = "full" === nc || ("split" === nc && tD),
          nh = nd && nu,
          np =
            (tU.dockedSummary?.headerWidth ?? 0) > 0 ||
            ((tO || tB?.scrollUnder === !0) &&
              !tX &&
              "full" !== nc &&
              nr &&
              !tr &&
              !no &&
              (!e5 || tB?.scrollUnder === !0) &&
              !tQ &&
              !t2),
          nf = to && !np && !nd,
          nm = "split" === tG && !tX && !nh,
          nb = null
        ;(tU.options?.divider !== "window" &&
          (null != tU.dockedSummary
            ? (nb = "workspace")
            : to && tU.panelOpen && ("workspace" === e0 || nm) && (nb = e0)),
          eB[10] !== nb ||
          eB[11] !== ni ||
          eB[12] !== nr ||
          eB[13] !== np ||
          eB[14] !== nd ||
          eB[15] !== tU ||
          eB[16] !== nf ||
          eB[17] !== nh
            ? ((f = {
                page: tU,
                hasPageHeader: ni,
                hasTitlebarHeader: nr,
                isApplicationMenuPageHeader: nd,
                tabsFillPageHeader: nh,
                headerOverlapsContent: np,
                reservePageTitlebar: nf,
                divider: nb,
              }),
              (eB[10] = nb),
              (eB[11] = ni),
              (eB[12] = nr),
              (eB[13] = np),
              (eB[14] = nd),
              (eB[15] = tU),
              (eB[16] = nf),
              (eB[17] = nh),
              (eB[18] = f))
            : (f = eB[18]))
        let ng = f,
          nv = !tU.allowsContentFade,
          nx = (tq || tK || tH) && tX,
          nw = (0, a.useRef)(null)
        ;(eB[19] !== nx
          ? ((b = () => {
              if (nx && null != nw.current)
                return (function (e) {
                  let t,
                    n = null,
                    l = new MutationObserver((t) => {
                      t.some(
                        (t) => "attributes" === t.type || (null != n && (!e.contains(n) || t.target.contains(n))),
                      ) && a()
                    })
                  function a() {
                    if ((t?.(), null == (n = e.querySelector("[data-retained-panel-content]")))) {
                      ;(e.setAttribute("inert", ""),
                        e.setAttribute("aria-hidden", "true"),
                        (t = () => {
                          ;(e.removeAttribute("inert"), e.removeAttribute("aria-hidden"))
                        }))
                      return
                    }
                    let l = (0, eh.KI)(n, e),
                      a = []
                    for (let t = n.parentElement; null != t && t !== e; t = t.parentElement)
                      t.tabIndex >= 0 &&
                        (a.push({ element: t, tabIndex: t.getAttribute("tabindex") }), (t.tabIndex = -1))
                    t = () => {
                      for (let { element: e, tabIndex: t } of (l(), a))
                        null == t ? e.removeAttribute("tabindex") : e.setAttribute("tabindex", t)
                    }
                  }
                  return (
                    l.observe(e, { subtree: !0, childList: !0, attributeFilter: ["data-retained-panel-content"] }),
                    a(),
                    () => {
                      ;(l.disconnect(), t?.())
                    }
                  )
                })(nw.current)
            }),
            (R = [nx]),
            (eB[19] = nx),
            (eB[20] = b),
            (eB[21] = R))
          : ((b = eB[20]), (R = eB[21])),
          (0, a.useLayoutEffect)(b, R))
        let ny = (0, o._U)(c.T1, (0, I.A)().locale),
          { isContentPaneAtStart: nI } = ny,
          nS = (0, o.Ul)($.s1),
          nj = (0, v.d)(0),
          nT = (0, v.d)(0)
        eB[22] !== to || eB[23] !== tn || eB[24] !== tr || eB[25] !== tf || eB[26] !== tp || eB[27] !== ts
          ? ((D = () => {
              let e = tn.get() - (tr ? 0 : tf.get())
              if (tr) return e
              let t = tp.get()
              if (null == ts || !to) return Math.max(0, e - t)
              let n = ts.visibleWidth.get(),
                l = ts.closedWidth
              if (n === l) return Math.max(0, e - t)
              let a = Math.max(0, e - l)
              return Math.max(0, a + ((t - l) * (Math.max(0, e - n) - a)) / (n - l))
            }),
            (eB[22] = to),
            (eB[23] = tn),
            (eB[24] = tr),
            (eB[25] = tf),
            (eB[26] = tp),
            (eB[27] = ts),
            (eB[28] = D))
          : (D = eB[28])
        let nC = (0, x.G)(D)
        ;((0, x.G)(nC, nn),
          eB[29] !== tD ||
          eB[30] !== tX ||
          eB[31] !== t$ ||
          eB[32] !== tK ||
          eB[33] !== e7 ||
          eB[34] !== e6 ||
          eB[35] !== e2
            ? ((U = {
                pixelScale: e6,
                isContentFullWidth: tX,
                isPrimaryFullWidth: t$,
                isUnifiedWorkspace: tK,
                navigation: e7,
                hasContentPane: tD,
                retainWorkspacePane: e2,
                autoCollapsePanels: !0,
                hasSidebarDrawer: !1,
              }),
              (eB[29] = tD),
              (eB[30] = tX),
              (eB[31] = t$),
              (eB[32] = tK),
              (eB[33] = e7),
              (eB[34] = e6),
              (eB[35] = e2),
              (eB[36] = U))
            : (U = eB[36]))
        let {
          contentPaneVisibleWidth: nk,
          getContentPaneDefaultWidth: nP,
          onWorkspaceResize: nE,
          contentPaneTargetWidth: nA,
          contentPaneWidth: nN,
          contentPaneWidthRatio: nW,
          mainPaneWidth: nL,
          mainContentTargetWidth: n_,
        } = (function (e) {
          let t,
            n,
            l,
            r,
            s,
            c,
            u,
            h,
            p,
            f,
            m,
            b,
            g,
            v,
            w,
            y,
            I = (0, i.c)(60),
            {
              isContentFullWidth: S,
              isPrimaryFullWidth: j,
              isUnifiedWorkspace: T,
              pixelScale: C,
              navigation: k,
              hasContentPane: P,
              retainWorkspacePane: E,
              autoCollapsePanels: A,
              hasSidebarDrawer: N,
            } = e,
            W = void 0 !== j && j,
            L = (0, o.gh)(d.GD),
            _ = (0, o.gh)(t9.l7),
            { shellHeight: R, shellWidth: D, workspaceTargetWidth: U, mainContentWidth: F } = k,
            B = (0, o.Ul)(t4),
            O = T ? "unified" : "regular",
            G = (function (e, t, n, l) {
              let r = (0, a.useRef)(null)
              if (r.current?.config === e) return r.current.widthRatio
              if ("initialWidth" in e) {
                let n = nt.get(e)
                if (null == n) {
                  let a = t.get()
                  ;((n = (0, t8.OQ)((0, t1.R2)(e.initialWidth(a), a, l))), nt.set(e, n))
                }
                return n
              }
              let i = (0, t8.OQ)(
                (0, t1.t7)({
                  ...e,
                  defaultWidth: (0, t1.Mv)({
                    defaultWidth: e.defaultWidth,
                    mainContentWidth: t.get(),
                    shellHeight: n.get(),
                  }),
                  mainContentWidth: t.get(),
                  widthMode: l,
                }),
              )
              return ((r.current = { config: e, widthRatio: i }), i)
            })(B, "initialWidth" in B ? U : F, R, O)
          I[0] !== B || I[1] !== R || I[2] !== F
            ? ((t = () =>
                "initialWidth" in B
                  ? F.get() - B.initialWidth(F.get())
                  : (0, t1.Mv)({ defaultWidth: B.defaultWidth, mainContentWidth: F.get(), shellHeight: R.get() })),
              (I[0] = B),
              (I[1] = R),
              (I[2] = F),
              (I[3] = t))
            : (t = I[3])
          let K = t
          I[4] !== W || I[5] !== C || I[6] !== O
            ? ((n = (e) => {
                let [t, n] = e
                return W ? 0 : (0, t1.Ju)(n, t, O, C)
              }),
              (I[4] = W),
              (I[5] = C),
              (I[6] = O),
              (I[7] = n))
            : (n = I[7])
          let z = n
          I[8] !== G || I[9] !== F ? ((l = [F, G]), (I[8] = G), (I[9] = F), (I[10] = l)) : (l = I[10])
          let H = (0, x.G)(l, z)
          I[11] !== G || I[12] !== U ? ((r = [U, G]), (I[11] = G), (I[12] = U), (I[13] = r)) : (r = I[13])
          let V = (0, x.G)(r, z),
            q = P && (!S || T)
          I[14] !== q
            ? ((s = (e) => {
                let [t, n] = e
                return q ? Math.max(0, t - n) : t
              }),
              (I[14] = q),
              (I[15] = s))
            : (s = I[15])
          let X = s
          I[16] !== H || I[17] !== F ? ((c = [F, H]), (I[16] = H), (I[17] = F), (I[18] = c)) : (c = I[18])
          let Y = (0, x.G)(c, X)
          I[19] !== V || I[20] !== U ? ((u = [U, V]), (I[19] = V), (I[20] = U), (I[21] = u)) : (u = I[21])
          let Z = (0, x.G)(u, X),
            J = (0, x.G)(S ? U : V, ne)
          I[22] !== P || I[23] !== S
            ? ((h = (e) => (P && !S ? e : 0)), (I[22] = P), (I[23] = S), (I[24] = h))
            : (h = I[24])
          let Q = (0, x.G)(H, h),
            ee = (0, a.useRef)(!1),
            et = (0, a.useRef)(void 0)
          I[25] === Symbol.for("react.memo_cache_sentinel") ? ((p = new WeakMap()), (I[25] = p)) : (p = I[25])
          let en = (0, a.useRef)(p)
          I[26] !== A ||
          I[27] !== P ||
          I[28] !== N ||
          I[29] !== k.hasKnownLeftPanel ||
          I[30] !== k.isExpandedLeftPanelVisible ||
          I[31] !== k.isLeftPanelCollapsible ||
          I[32] !== E ||
          I[33] !== L ||
          I[34] !== D ||
          I[35] !== _
            ? ((f = (e) => {
                let t = D.get()
                N && t >= 768 && L.get($.Nb) && L.set($.Nb, !1)
                let n = et.current
                if ((null != e && (et.current = e), !A)) return
                let l = t <= 720,
                  a = l !== ee.current
                ee.current = l
                let r = a && k.isLeftPanelCollapsible && L.get($.co)
                if (null != e) {
                  let t = (E ? en.current.get(_.node) : n) ?? 1 / 0
                  E && en.current.set(_.node, e)
                  let i = r ? k.hasKnownLeftPanel && !l : k.isExpandedLeftPanelVisible,
                    o = (0, t1.Q0)({ previousWidth: t, width: e, sidebarExpanded: i, crossedWindowBreakpoint: a })
                  "restore" === o ? (0, $.g3)(L) : "collapse" === o && P && (0, $.Kg)(L, L.get(ep.It.activeTab$))
                }
                r && (0, $.is)(L, !l)
              }),
              (I[26] = A),
              (I[27] = P),
              (I[28] = N),
              (I[29] = k.hasKnownLeftPanel),
              (I[30] = k.isExpandedLeftPanelVisible),
              (I[31] = k.isLeftPanelCollapsible),
              (I[32] = E),
              (I[33] = L),
              (I[34] = D),
              (I[35] = _),
              (I[36] = f))
            : (f = I[36])
          let el = (0, M.K)(f)
          ;(I[37] !== el || I[38] !== D
            ? ((m = () => (el(), D.on("change", () => el()))),
              (b = [el, D]),
              (I[37] = el),
              (I[38] = D),
              (I[39] = m),
              (I[40] = b))
            : ((m = I[39]), (b = I[40])),
            (0, a.useLayoutEffect)(m, b),
            I[41] !== el || I[42] !== E
              ? ((g = () => {
                  E && null != et.current && el(et.current)
                }),
                (I[41] = el),
                (I[42] = E),
                (I[43] = g))
              : (g = I[43]),
            I[44] !== el || I[45] !== E || I[46] !== _
              ? ((v = [el, E, _]), (I[44] = el), (I[45] = E), (I[46] = _), (I[47] = v))
              : (v = I[47]),
            (0, a.useLayoutEffect)(g, v),
            I[48] !== el || I[49] !== E
              ? ((w = (e) => {
                  null != e ? el(e) : E && (et.current = void 0)
                }),
                (I[48] = el),
                (I[49] = E),
                (I[50] = w))
              : (w = I[50]))
          let ea = S ? F : H
          return (
            I[51] !== J ||
            I[52] !== Q ||
            I[53] !== G ||
            I[54] !== K ||
            I[55] !== Z ||
            I[56] !== Y ||
            I[57] !== w ||
            I[58] !== ea
              ? ((y = {
                  onWorkspaceResize: w,
                  contentPaneVisibleWidth: Q,
                  getContentPaneDefaultWidth: K,
                  contentPaneTargetWidth: J,
                  contentPaneWidth: ea,
                  contentPaneWidthRatio: G,
                  mainPaneWidth: Y,
                  mainContentTargetWidth: Z,
                }),
                (I[51] = J),
                (I[52] = Q),
                (I[53] = G),
                (I[54] = K),
                (I[55] = Z),
                (I[56] = Y),
                (I[57] = w),
                (I[58] = ea),
                (I[59] = y))
              : (y = I[59]),
            y
          )
        })(U)
        eB[37] !== tD || eB[38] !== nL
          ? ((F = () => (tD ? nL.get() : "100%")), (eB[37] = tD), (eB[38] = nL), (eB[39] = F))
          : (F = eB[39])
        let nM = (0, x.G)(F),
          n$ = (0, o.Ul)(tX || "split" !== tG ? null : c.og),
          nR = null != n$,
          nD = "split" === tG && (nI || !tD),
          nU = to ? "transparent" : ts?.borderColor
        eB[40] !== eK || eB[41] !== nU
          ? ((B = { ...eK, borderLeftColor: nU }), (eB[40] = eK), (eB[41] = nU), (eB[42] = B))
          : (B = eB[42])
        let nF = B,
          nB = to && (!tr || nr) ? tW : void 0
        ;(eB[43] !== nA || eB[44] !== nN
          ? ((G = { width: nN, targetWidth: nA }), (eB[43] = nA), (eB[44] = nN), (eB[45] = G))
          : (G = eB[45]),
          eB[46] !== nk ||
          eB[47] !== tl ||
          eB[48] !== ns ||
          eB[49] !== to ||
          eB[50] !== e5 ||
          eB[51] !== nr ||
          eB[52] !== tn ||
          eB[53] !== nT ||
          eB[54] !== tX ||
          eB[55] !== t$ ||
          eB[56] !== tp ||
          eB[57] !== th ||
          eB[58] !== n_ ||
          eB[59] !== tb ||
          eB[60] !== nL ||
          eB[61] !== nj ||
          eB[62] !== tg ||
          eB[63] !== nB ||
          eB[64] !== G ||
          eB[65] !== nC
            ? ((z = {
                hasCustomTitleBar: tl,
                hasPageSurface: to,
                hasTitlebarHeader: nr,
                hasDividerlessThreadHeader: ns,
                titlebarSlots: nB,
                hasPrimaryPane: e5,
                headerLeftWidth: tn,
                headerRightWidth: nT,
                isContentFullWidth: tX,
                isPrimaryFullWidth: t$,
                leftPanelWidth: th,
                leftPanelAnimatedWidth: tp,
                mainPaneWidth: nL,
                secondaryPaneLayout: G,
                mainContentTargetWidth: n_,
                mainContentWidth: tb,
                shellWidth: tg,
                rightPanelVisibleWidth: nk,
                rightPanelLayoutTick: nj,
                titleBarLeftInset: nC,
              }),
              (eB[46] = nk),
              (eB[47] = tl),
              (eB[48] = ns),
              (eB[49] = to),
              (eB[50] = e5),
              (eB[51] = nr),
              (eB[52] = tn),
              (eB[53] = nT),
              (eB[54] = tX),
              (eB[55] = t$),
              (eB[56] = tp),
              (eB[57] = th),
              (eB[58] = n_),
              (eB[59] = tb),
              (eB[60] = nL),
              (eB[61] = nj),
              (eB[62] = tg),
              (eB[63] = nB),
              (eB[64] = G),
              (eB[65] = nC),
              (eB[66] = z))
            : (z = eB[66]))
        let nO = z
        eB[67] !== to || eB[68] !== e3 || eB[69] !== e4
          ? ((H = (e) => {
              let t = e.getBoundingClientRect(),
                n = (0, C.f)(e, t, e4)
              ;((tj.current = { element: e, hasPageSurface: to, windowZoom: e4, clip: n }),
                ((0, C.T)().style.clipPath = n))
              let { x: l, y: a, width: r, height: i } = t
              e3.set(E.oT, r > 0 && i > 0 ? { x: l, y: a, width: r, height: i } : null)
            }),
            (eB[67] = to),
            (eB[68] = e3),
            (eB[69] = e4),
            (eB[70] = H))
          : (H = eB[70])
        let nG = (0, M.K)(H)
        eB[71] !== tp || eB[72] !== tm || eB[73] !== nE || eB[74] !== nG
          ? ((q = (e, t) => {
              ;((0, A.S)("shellSurface.resizeClip", () => nG(t)),
                (0, A.S)("shellSurface.resizeBounds", () => {
                  let { width: t } = (0, N.q)(e)
                  ;(tm.set(t - e.contentRect.width), nE(t + tp.get()))
                }))
            }),
            (eB[71] = tp),
            (eB[72] = tm),
            (eB[73] = nE),
            (eB[74] = nG),
            (eB[75] = q))
          : (q = eB[75])
        let nK = (0, W.wY)(q)
        eB[76] !== tI || eB[77] !== nK || eB[78] !== nE || eB[79] !== e3
          ? ((X = (e) => {
              ;(null != e && e !== tI && tS(e),
                nK(e),
                null == e && (nE(null), e3.set(E.oT, null), ((0, C.T)().style.clipPath = "")))
            }),
            (eB[76] = tI),
            (eB[77] = nK),
            (eB[78] = nE),
            (eB[79] = e3),
            (eB[80] = X))
          : (X = eB[80])
        let nz = (0, M.K)(X)
        ;(eB[81] !== to || eB[82] !== tI || eB[83] !== nG || eB[84] !== e4
          ? ((Y = () => {
              if (null == tI) return
              let e = tj.current
              e?.element === tI && e.hasPageSurface === to && e.windowZoom === e4
                ? ((0, C.T)().style.clipPath = e.clip)
                : nG(tI)
            }),
            (Z = [to, !0, tI, nG, e4]),
            (eB[81] = to),
            (eB[82] = tI),
            (eB[83] = nG),
            (eB[84] = e4),
            (eB[85] = Y),
            (eB[86] = Z))
          : ((Y = eB[85]), (Z = eB[86])),
          (0, a.useLayoutEffect)(Y, Z))
        let nH = `${0.25 / Math.fround(e4)}px`,
          nV = nR && !nr ? "var(--height-toolbar-pane)" : "0px",
          nq
        eB[87] !== t3 || eB[88] !== nH || eB[89] !== nV || eB[90] !== nq
          ? ((J = {
              "--app-shell-clip-step": nH,
              "--app-shell-main-toolbar-height": nV,
              "--app-shell-page-banner-height": t3,
              "--app-shell-titlebar-left-inset": nq,
            }),
            (eB[87] = t3),
            (eB[88] = nH),
            (eB[89] = nV),
            (eB[90] = nq),
            (eB[91] = J))
          : (J = eB[91])
        let nX = J,
          nY = tc && ("content-surface" !== tu || ts?.hasPageSidebar),
          nZ = ts?.hasPageSidebar
        eB[92] !== nN ||
        eB[93] !== tl ||
        eB[94] !== nY ||
        eB[95] !== nD ||
        eB[96] !== ng ||
        eB[97] !== e7 ||
        eB[98] !== ny ||
        eB[99] !== tq
          ? ((Q = tl
              ? null
              : (0, r.jsx)(V, {
                  panePlacement: ny,
                  contentPaneWidth: nN,
                  navigation: e7,
                  layout: ng,
                  hasMainToolbarTrailingSlot: nD,
                  hasMainContentBorder: nY,
                  panelExpanded: tq,
                })),
            (eB[92] = nN),
            (eB[93] = tl),
            (eB[94] = nY),
            (eB[95] = nD),
            (eB[96] = ng),
            (eB[97] = e7),
            (eB[98] = ny),
            (eB[99] = tq),
            (eB[100] = Q))
          : (Q = eB[100])
        let nJ = Q
        ;(eB[101] !== e3 || eB[102] !== e8
          ? ((ee = () => {
              if (null == e8) return
              let e = e3.resolve(c.u6),
                t = (t) => {
                  let n = t instanceof HTMLElement && "tabpanel" === t.role
                  e.get() !== (n ? t.dataset.tabId : null) && e.set(null)
                  let l = na(t)
                  ;(0, c.B4)(e3, l ?? "main", { updateWorkspaceFocusArea: null != l })
                },
                n = (e) => {
                  let n = e.relatedTarget
                  null == n || (n instanceof Node && e8.contains(n)) || t(n)
                },
                l = (e) => {
                  t(e.target)
                },
                a = (e) => {
                  ;(0, c.Y9)(e3, na(e.target) ?? "main")
                }
              return (
                e8.addEventListener("pointerdown", l, !0),
                e8.addEventListener("focusout", n, !0),
                e8.addEventListener("focusin", l, !0),
                e8.addEventListener("pointerover", a, !0),
                () => {
                  ;(e.set(null),
                    e8.removeEventListener("pointerdown", l, !0),
                    e8.removeEventListener("focusout", n, !0),
                    e8.removeEventListener("focusin", l, !0),
                    e8.removeEventListener("pointerover", a, !0))
                }
              )
            }),
            (et = [e3, e8]),
            (eB[101] = e3),
            (eB[102] = e8),
            (eB[103] = ee),
            (eB[104] = et))
          : ((ee = eB[103]), (et = eB[104])),
          (0, a.useLayoutEffect)(ee, et),
          eB[105] !== eY
            ? ((en = function (e) {
                e.target instanceof Node && e.currentTarget.contains(e.target) && eY?.()
              }),
              (eB[105] = eY),
              (eB[106] = en))
            : (en = eB[106]))
        let nQ = en
        eB[107] !== nN ||
        eB[108] !== nW ||
        eB[109] !== nP ||
        eB[110] !== tD ||
        eB[111] !== ty ||
        eB[112] !== t$ ||
        eB[113] !== tb ||
        eB[114] !== e2 ||
        eB[115] !== eZ ||
        eB[116] !== tN
          ? ((el = ty
              ? null
              : (0, r.jsx)(m.L_, {
                  disabled: !0,
                  children: (0, r.jsx)(
                    t7,
                    {
                      retainOnCollapse: e2,
                      ref: tN,
                      getContentPaneDefaultWidth: nP,
                      contentPaneWidth: nN,
                      contentPaneWidthRatio: nW,
                      isPrimaryFullWidth: t$,
                      isContentPaneOpen: tD,
                      workspaceWidth: tb,
                    },
                    eZ,
                  ),
                })),
            (eB[107] = nN),
            (eB[108] = nW),
            (eB[109] = nP),
            (eB[110] = tD),
            (eB[111] = ty),
            (eB[112] = t$),
            (eB[113] = tb),
            (eB[114] = e2),
            (eB[115] = eZ),
            (eB[116] = tN),
            (eB[117] = el))
          : (el = eB[117])
        let n0 = el
        eB[118] !== eV || eB[119] !== e2 || eB[120] !== tC || eB[121] !== n0
          ? ((ea = e2 ? (0, r.jsx)(L.B, { value: { container: tC, pane: n0 }, children: eV }) : eV),
            (eB[118] = eV),
            (eB[119] = e2),
            (eB[120] = tC),
            (eB[121] = n0),
            (eB[122] = ea))
          : (ea = eB[122])
        let n1 = ea
        ;(eB[123] !== tI || eB[124] !== tT || eB[125] !== e9
          ? ((er =
              null != e9
                ? (0, y.createPortal)(
                    (0, r.jsx)("div", {
                      className:
                        "sr-only top-2 left-token-safe-header-left z-50 focus-within:not-sr-only focus-within:absolute",
                      children: (0, r.jsx)(k.z, {
                        href: `#${tT}`,
                        size: "medium",
                        onClick: (e) => {
                          ;(e.preventDefault(), tI?.focus())
                        },
                        children: (0, r.jsx)(S.A, { id: "appShell.skipToContent", defaultMessage: "Skip to content" }),
                      }),
                    }),
                    e9,
                  )
                : null),
            (eB[123] = tI),
            (eB[124] = tT),
            (eB[125] = e9),
            (eB[126] = er))
          : (er = eB[126]),
          eB[127] !== eO?.window || eB[128] !== ta || eB[129] !== te
            ? ((ei = ta || null == te ? null : (0, y.createPortal)(eO?.window, te)),
              (eB[127] = eO?.window),
              (eB[128] = ta),
              (eB[129] = te),
              (eB[130] = ei))
            : (ei = eB[130]),
          eB[131] !== eQ || eB[132] !== tt
            ? ((eo = null != eQ && null != tt ? (0, y.createPortal)(eQ, tt) : null),
              (eB[131] = eQ),
              (eB[132] = tt),
              (eB[133] = eo))
            : (eo = eB[133]))
        let n2 = nv && "[&_[data-app-shell-fade]]:hidden"
        eB[134] !== nZ || eB[135] !== to || eB[136] !== nr || eB[137] !== nd || eB[138] !== tK || eB[139] !== n2
          ? ((es = (0, g.$)(
              "contents",
              n2,
              to && !nr
                ? [
                    "[&_[data-app-shell-fade]]:rounded-se-xl-base",
                    !nZ && "[&_[data-app-shell-fade]]:rounded-ss-xl-base",
                  ]
                : !tK &&
                    "windows:[&_[data-app-shell-fade]]:[border-top-left-radius:var(--app-shell-content-fade-radius,0px)]",
              nr && "[--app-shell-page-header-offset:0px]",
              nd && "[--app-shell-header-height:var(--sidebar-navigation-header-height)]",
              nr
                ? "[--app-shell-content-fade-height:--spacing(10)] [--app-shell-content-fade:linear-gradient(to_bottom,currentColor,color-mix(in_oklab,currentColor_82%,transparent)_10%,color-mix(in_oklab,currentColor_48%,transparent)_30%,color-mix(in_oklab,currentColor_12%,transparent)_60%,transparent)]"
                : "[--app-shell-content-fade-height:--spacing(4)] [--app-shell-content-fade:linear-gradient(to_bottom,currentColor,transparent)]",
            )),
            (eB[134] = nZ),
            (eB[135] = to),
            (eB[136] = nr),
            (eB[137] = nd),
            (eB[138] = tK),
            (eB[139] = n2),
            (eB[140] = es))
          : (es = eB[140])
        let n5 = tD && !tX,
          n3 = to || ti
        eB[141] !== to || eB[142] !== nu || eB[143] !== nS || eB[144] !== tp
          ? ((ed =
              !nu || to || nS
                ? null
                : (0, r.jsx)(w.P.div, {
                    "aria-hidden": !0,
                    style: { width: tp },
                    className:
                      "pointer-events-none absolute start-0 top-[calc(var(--app-shell-root-banner-height,0px)+var(--app-shell-application-menu-height)+var(--height-toolbar))] z-50 -mt-px border-t border-default",
                  })),
            (eB[141] = to),
            (eB[142] = nu),
            (eB[143] = nS),
            (eB[144] = tp),
            (eB[145] = ed))
          : (ed = eB[145])
        let n4 = to ? nJ : null
        eB[146] !== tx || eB[147] !== np
          ? ((ef = (0, g.$)(
              tx ? ["macPane-G9W9ek", np && "edgeScroll-qcnlNB"] : "contents",
              "windows:flex windows:flex-1 windows:overflow-hidden",
            )),
            (eB[146] = tx),
            (eB[147] = np),
            (eB[148] = ef))
          : (ef = eB[148])
        let n6 =
          nY &&
          "border-l-hairline border-l-(--app-shell-sidebar-divider) [--app-shell-main-content-border-width:var(--border-width-hairline)]"
        if (
          eB[149] !== ti ||
          eB[150] !== tx ||
          eB[151] !== nZ ||
          eB[152] !== to ||
          eB[153] !== nu ||
          eB[154] !== nf ||
          eB[155] !== n6 ||
          !1 !== eB[156]
        ) {
          let e, t
          ;(eB[158] !== ti || eB[159] !== tx || eB[160] !== nZ || eB[161] !== to
            ? ((e = to
                ? [
                    !tx && "rounded-s-xl-base [clip-path:border-box]",
                    "in-[[data-app-shell-trailing-sidebar-visible=true]]:rounded-ee-xl-base",
                  ]
                : ti && nZ && "rounded-s-none [--app-shell-main-surface-clip-start-radius:0px]"),
              (eB[158] = ti),
              (eB[159] = tx),
              (eB[160] = nZ),
              (eB[161] = to),
              (eB[162] = e))
            : (e = eB[162]),
            eB[163] !== ti || eB[164] !== nZ
              ? ((t = !1), (eB[163] = ti), (eB[164] = nZ), (eB[165] = t))
              : (t = eB[165]),
            (em = (0, g.$)(
              "[--thread-floating-content-top-inset:calc(var(--spacing)*2)] [--thread-floating-content-bottom-inset:calc(var(--spacing)*2)]",
              "relative isolate flex min-h-0 min-w-0 flex-1 flex-col outline-none",
              n6,
              !1,
              !1,
              [
                !tx && "electron:overflow-hidden",
                "electron:bg-clip-padding electron:forced-colors:outline electron:forced-colors:outline-solid electron:forced-colors:outline-[CanvasText] windows:overflow-visible windows:forced-colors:-outline-offset-1",
                !to && "windows:rounded-tl-lg",
                to && "bg-surface",
                nf && "mt-(--app-shell-titlebar-height)",
                !to && (nu ? "electron:dark:bg-white/5 electron:light:bg-surface-secondary/50" : "electron:bg-surface"),
              ],
              e,
              t,
            )),
            (eB[149] = ti),
            (eB[150] = tx),
            (eB[151] = nZ),
            (eB[152] = to),
            (eB[153] = nu),
            (eB[154] = nf),
            (eB[155] = n6),
            (eB[156] = !1),
            (eB[157] = em))
        } else em = eB[157]
        ;(eB[166] !== to || eB[167] !== nu
          ? ((eb =
              nu && !to
                ? (0, r.jsx)("div", {
                    "aria-hidden": !0,
                    className:
                      "pointer-events-none absolute inset-x-0 top-toolbar -z-10 -mt-px border-t border-default",
                  })
                : null),
            (eB[166] = to),
            (eB[167] = nu),
            (eB[168] = eb))
          : (eb = eB[168]),
          eB[169] !== eO || eB[170] !== t0
            ? ((eg = eO?.renderPage ? eO.renderPage(t0) : t0), (eB[169] = eO), (eB[170] = t0), (eB[171] = eg))
            : (eg = eB[171]),
          eB[172] !== t6 || eB[173] !== eg
            ? ((ev = (0, r.jsx)("div", { ref: t6, className: "shrink-0", children: eg })),
              (eB[172] = t6),
              (eB[173] = eg),
              (eB[174] = ev))
            : (ev = eB[174]))
        let n7 = to ? null : nJ,
          n8 = e2 ? tP : void 0,
          n9 =
            !to &&
            nu &&
            "electron:before:pointer-events-none electron:before:absolute electron:before:inset-x-0 electron:before:top-toolbar electron:before:bottom-0 electron:before:-z-10 electron:before:bg-surface electron:before:content-['']",
          le = nd && !np && "pt-(--app-shell-header-height)",
          lt = nI && "flex-row-reverse"
        eB[175] !== n9 || eB[176] !== le || eB[177] !== lt
          ? ((ex = (0, g.$)("relative isolate flex min-h-0 flex-1 overflow-hidden", n9, le, lt)),
            (eB[175] = n9),
            (eB[176] = le),
            (eB[177] = lt),
            (eB[178] = ex))
          : (ex = eB[178])
        let ln = nx && "pointer-events-none",
          ll = (tX || tK) && "overflow-hidden",
          la = nd && "[--app-shell-main-toolbar-height:var(--app-shell-header-height)]",
          lr =
            to &&
            !nd &&
            np &&
            "[--app-shell-scroll-header-height:var(--app-shell-titlebar-height)] [--app-shell-header-height:var(--app-shell-scroll-header-height)]"
        eB[179] !== ln || eB[180] !== ll || eB[181] !== la || eB[182] !== lr || !1 !== eB[183]
          ? ((ew = (0, g.$)("relative flex min-h-0 min-w-0 flex-1 flex-col", ln, ll, la, lr, !1)),
            (eB[179] = ln),
            (eB[180] = ll),
            (eB[181] = la),
            (eB[182] = lr),
            (eB[183] = !1),
            (eB[184] = ew))
          : (ew = eB[184])
        let li = tB?.inline || void 0
        ;(eB[185] !== tD || eB[186] !== ng || eB[187] !== nI || eB[188] !== tK || eB[189] !== e7
          ? ((ey = (0, g.$)(
              "relative mt-(--app-shell-main-content-frame-top-offset) flex min-h-0 min-w-full flex-1 flex-col @container/app-shell-main-content",
              (function (
                { page: e, hasPageHeader: t, hasTitlebarHeader: n, headerOverlapsContent: l, reservePageTitlebar: a },
                { hasCustomTitleBar: r },
                i,
              ) {
                let { toolbar: o, workspace: s, options: d, transcriptScrollsUnderHeader: c } = e,
                  u = !n && s?.mode !== "split",
                  h = null != o && !o.scrollUnder,
                  p = u && !h && !l && (c || null != s || d?.contentInset !== "when-present" || t),
                  f = c && l,
                  m = f || (u && h && !o.inline && !r),
                  b = c && !l && !n && (t || null != s)
                return (0, g.$)(
                  "frame-sywadT",
                  a && "[--app-shell-reserved-titlebar:var(--app-shell-titlebar-height)]",
                  p
                    ? "[--app-shell-main-content-frame-top-offset:var(--height-toolbar)] max-md:[--app-shell-titlebar-left-inset:0px]"
                    : "[--app-shell-main-content-frame-top-offset:0px]",
                  f
                    ? "[--thread-content-top-inset:calc(var(--app-shell-header-height,var(--height-toolbar))+var(--spacing)*8)]"
                    : "[--thread-content-top-inset:calc(var(--spacing)*8)]",
                  m && "insetFloating-YTIMDk",
                  l && "insetSummary-KijTnV",
                  f && "overlappingThreadFade-gG97BV",
                  {
                    "border-t-[0.5px] border-strong": b && t && e.showThreadDivider,
                    "[&_[data-app-shell-fade]]:opacity-0": b || (!n && i && !f),
                  },
                )
              })(ng, e7, tD),
              tK && (nI ? "self-start" : "self-end"),
            )),
            (eB[185] = tD),
            (eB[186] = ng),
            (eB[187] = nI),
            (eB[188] = tK),
            (eB[189] = e7),
            (eB[190] = ey))
          : (ey = eB[190]),
          eB[191] !== nM ? ((eI = { width: nM }), (eB[191] = nM), (eB[192] = eI)) : (eI = eB[192]),
          eB[193] !== tD ||
          eB[194] !== nR ||
          eB[195] !== nD ||
          eB[196] !== nr ||
          eB[197] !== nT ||
          eB[198] !== nI ||
          eB[199] !== n$ ||
          eB[200] !== nC
            ? ((eS = nR
                ? (0, r.jsx)(K.X, {
                    target: "main",
                    children: (0, r.jsx)(w.P.div, {
                      className: "flex h-[var(--app-shell-header-height,var(--height-toolbar))] min-w-0 shrink-0",
                      style: { paddingInlineStart: nI && tD ? void 0 : nC, paddingInlineEnd: nD && !nr ? nT : void 0 },
                      children: (0, r.jsx)("div", {
                        className: "h-full min-w-0 flex-1",
                        "data-app-shell-tab-row": !0,
                        children: n$,
                      }),
                    }),
                  })
                : null),
              (eB[193] = tD),
              (eB[194] = nR),
              (eB[195] = nD),
              (eB[196] = nr),
              (eB[197] = nT),
              (eB[198] = nI),
              (eB[199] = n$),
              (eB[200] = nC),
              (eB[201] = eS))
            : (eS = eB[201]),
          eB[202] !== eO?.window || eB[203] !== ta || eB[204] !== tJ
            ? ((ej = ta && (0, r.jsx)("div", { ref: tJ, className: "shrink-0", children: eO?.window })),
              (eB[202] = eO?.window),
              (eB[203] = ta),
              (eB[204] = tJ),
              (eB[205] = ej))
            : (ej = eB[205]))
        let lo = e5 || tU.contentSurface
        ;(eB[206] !== lo ? ((eT = (0, r.jsx)(p, { hidden: lo })), (eB[206] = lo), (eB[207] = eT)) : (eT = eB[207]),
          eB[208] !== eX
            ? ((eC = null == eX ? void 0 : (0, e1.Ii)(eX)), (eB[208] = eX), (eB[209] = eC))
            : (eC = eB[209]))
        let ls = null == eX ? void 0 : "tabpanel",
          ld = null == eX ? void 0 : -1
        eB[210] !== eX ? ((ek = null == eX ? void 0 : (0, e1._9)(eX)), (eB[210] = eX), (eB[211] = ek)) : (ek = eB[211])
        let lc =
          e5 &&
          "ltr:ps-[var(--floating-chat-dock-left,0px)] ltr:pe-[var(--floating-chat-dock-right,0px)] rtl:ps-[var(--floating-chat-dock-right,0px)] rtl:pe-[var(--floating-chat-dock-left,0px)]"
        eB[212] !== lc
          ? ((eP = (0, g.$)("flex h-full min-h-0 min-w-0 flex-1 flex-col outline-none", lc)),
            (eB[212] = lc),
            (eB[213] = eP))
          : (eP = eB[213])
        let lu = eY && nQ,
          lh = eY && nQ
        ;(eB[214] !== n1 ||
        eB[215] !== eC ||
        eB[216] !== ls ||
        eB[217] !== ld ||
        eB[218] !== ek ||
        eB[219] !== eP ||
        eB[220] !== lu ||
        eB[221] !== lh
          ? ((eE = (0, r.jsx)("div", {
              id: eC,
              role: ls,
              tabIndex: ld,
              "aria-labelledby": ek,
              className: eP,
              "data-app-shell-focus-area": "main",
              onFocusCapture: lu,
              onPointerDownCapture: lh,
              children: n1,
            })),
            (eB[214] = n1),
            (eB[215] = eC),
            (eB[216] = ls),
            (eB[217] = ld),
            (eB[218] = ek),
            (eB[219] = eP),
            (eB[220] = lu),
            (eB[221] = lh),
            (eB[222] = eE))
          : (eE = eB[222]),
          eB[223] !== eT || eB[224] !== eE
            ? ((eA = (0, r.jsxs)("div", {
                className:
                  "relative flex min-h-0 flex-1 [--thread-content-responsive-max-width:var(--thread-content-expanded-max-width,inherit)] @max-thread-expanded/app-shell-main-content:[--thread-content-responsive-max-width:var(--thread-content-compact-max-width,inherit)]",
                children: [eT, eE],
              })),
              (eB[223] = eT),
              (eB[224] = eE),
              (eB[225] = eA))
            : (eA = eB[225]),
          eB[226] !== ey || eB[227] !== eI || eB[228] !== eS || eB[229] !== ej || eB[230] !== eA
            ? ((eN = (0, r.jsxs)(w.P.div, { className: ey, style: eI, children: [eS, ej, eA] })),
              (eB[226] = ey),
              (eB[227] = eI),
              (eB[228] = eS),
              (eB[229] = ej),
              (eB[230] = eA),
              (eB[231] = eN))
            : (eN = eB[231]),
          eB[232] !== tX || eB[233] !== ew || eB[234] !== li || eB[235] !== eN || eB[236] !== tG
            ? ((eW = (0, r.jsx)(w.P.div, {
                ref: nw,
                className: ew,
                "data-app-shell-workspace-layout": tG,
                "data-app-shell-main-pane": !0,
                "data-app-shell-inline-titlebar": li,
                "data-app-shell-right-panel-full-width": tX,
                children: eN,
              })),
              (eB[232] = tX),
              (eB[233] = ew),
              (eB[234] = li),
              (eB[235] = eN),
              (eB[236] = tG),
              (eB[237] = eW))
            : (eW = eB[237]))
        let lp = !e2 && n0
        ;(eB[238] !== n8 || eB[239] !== ex || eB[240] !== eW || eB[241] !== lp
          ? ((eL = (0, r.jsxs)("div", { ref: n8, className: ex, children: [eW, lp] })),
            (eB[238] = n8),
            (eB[239] = ex),
            (eB[240] = eW),
            (eB[241] = lp),
            (eB[242] = eL))
          : (eL = eB[242]),
          eB[243] !== tT ||
          eB[244] !== eG ||
          eB[245] !== nF ||
          eB[246] !== nz ||
          eB[247] !== em ||
          eB[248] !== eb ||
          eB[249] !== ev ||
          eB[250] !== n7 ||
          eB[251] !== eL
            ? ((e_ = (0, r.jsxs)(w.P.main, {
                id: tT,
                ref: nz,
                className: em,
                style: nF,
                "data-codex-history-swipe-page": !0,
                "data-app-shell-main-surface": "default",
                tabIndex: -1,
                children: [eG, eb, ev, n7, eL],
              })),
              (eB[243] = tT),
              (eB[244] = eG),
              (eB[245] = nF),
              (eB[246] = nz),
              (eB[247] = em),
              (eB[248] = eb),
              (eB[249] = ev),
              (eB[250] = n7),
              (eB[251] = eL),
              (eB[252] = e_))
            : (e_ = eB[252]),
          eB[253] !== ef || eB[254] !== e_
            ? ((eM = (0, r.jsx)("div", { className: ef, children: e_ })),
              (eB[253] = ef),
              (eB[254] = e_),
              (eB[255] = eM))
            : (eM = eB[255]),
          eB[256] !== n4 || eB[257] !== eM
            ? ((e$ = (0, r.jsxs)(tL, { children: [n4, eM] })), (eB[256] = n4), (eB[257] = eM), (eB[258] = e$))
            : (e$ = eB[258]),
          eB[259] !== es || eB[260] !== n5 || eB[261] !== n3 || eB[262] !== ed || eB[263] !== e$ || eB[264] !== nX
            ? ((eR = (0, r.jsxs)(w.P.div, {
                className: es,
                "data-app-shell-compact-page-gutter": n5,
                "data-app-shell-page-surface": n3,
                style: nX,
                children: [ed, e$],
              })),
              (eB[259] = es),
              (eB[260] = n5),
              (eB[261] = n3),
              (eB[262] = ed),
              (eB[263] = e$),
              (eB[264] = nX),
              (eB[265] = eR))
            : (eR = eB[265]),
          eB[266] !== nO || eB[267] !== er || eB[268] !== ei || eB[269] !== eo || eB[270] !== eR
            ? ((eD = (0, r.jsxs)(O.f$.Provider, { value: nO, children: [er, ei, eo, eR] })),
              (eB[266] = nO),
              (eB[267] = er),
              (eB[268] = ei),
              (eB[269] = eo),
              (eB[270] = eR),
              (eB[271] = eD))
            : (eD = eB[271]),
          eB[272] !== tI || eB[273] !== eD
            ? ((eU = (0, r.jsx)(m.L_, { children: (0, r.jsx)(eu.Hi.Provider, { value: tI, children: eD }) })),
              (eB[272] = tI),
              (eB[273] = eD),
              (eB[274] = eU))
            : (eU = eB[274]))
        let lf = eU
        return (
          eB[275] !== tE || eB[276] !== lf
            ? ((eF = (0, r.jsx)(eu.x_, { value: tE, children: lf })), (eB[275] = tE), (eB[276] = lf), (eB[277] = eF))
            : (eF = eB[277]),
          eF
        )
      }),
      Content: (0, a.memo)(function (e) {
        let t,
          n,
          l,
          o,
          d = (0, i.c)(6),
          { children: c } = e
        return (
          d[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, r.jsx)(s.u, { fillParent: !0, debugName: "AppShell.Content" })), (d[0] = t))
            : (t = d[0]),
          d[1] !== c
            ? ((n = (0, r.jsx)(a.Suspense, { fallback: t, children: c })), (d[1] = c), (d[2] = n))
            : (n = d[2]),
          d[3] === Symbol.for("react.memo_cache_sentinel") ? ((l = (0, r.jsx)(s.X, {})), (d[3] = l)) : (l = d[3]),
          d[4] !== n ? ((o = (0, r.jsxs)(r.Fragment, { children: [n, l] })), (d[4] = n), (d[5] = o)) : (o = d[5]),
          o
        )
      }),
      ContentSurface: function (e) {
        let t,
          n,
          l,
          a,
          s = (0, i.c)(7),
          { children: d } = e,
          u = (0, o.Ul)(c.Mn)
        return (
          s[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, r.jsx)(h.F, { signal: c.JT, value: !0 })), (n = (0, r.jsx)(p, {})), (s[0] = t), (s[1] = n))
            : ((t = s[0]), (n = s[1])),
          s[2] !== u
            ? ((l =
                u &&
                (0, r.jsx)("div", {
                  "aria-hidden": !0,
                  className: "pointer-events-none absolute inset-x-0 top-0 z-20 border-b-hairline border-strong",
                })),
              (s[2] = u),
              (s[3] = l))
            : (l = s[3]),
          s[4] !== d || s[5] !== l
            ? ((a = (0, r.jsxs)("div", {
                className: "relative isolate flex h-full min-h-0 min-w-0 flex-1 flex-col",
                children: [t, n, d, l],
              })),
              (s[4] = d),
              (s[5] = l),
              (s[6] = a))
            : (a = s[6]),
          a
        )
      },
      Header: (0, a.memo)(m.FL),
      PageBanner: (0, a.memo)(m.f8),
      HeaderAction: (0, a.memo)(function (e) {
        let t,
          n,
          l,
          r,
          s = (0, i.c)(15),
          {
            actionId: u,
            align: h,
            allowShrink: p,
            children: f,
            desktopPlacement: m,
            order: b,
            slotPosition: g,
            unifiedSlotPosition: v,
          } = e,
          x = void 0 === h ? "start" : h,
          w = void 0 !== p && p,
          y = void 0 === b ? 0 : b,
          I = (0, o.gh)(d.GD),
          S = (0, o.Ul)(null == v ? null : c.af),
          { byId$: j } = c.pe[S && null != v ? v : void 0 === g ? "center" : g],
          T = (0, a.useRef)(null)
        return (
          s[0] !== u || s[1] !== x || s[2] !== w || s[3] !== j || s[4] !== f || s[5] !== m || s[6] !== y || s[7] !== I
            ? ((t = () => {
                let e = { actionId: u, align: x, allowShrink: w, desktopPlacement: m, node: f, order: y }
                ;((T.current = e), I.set(j, (t) => new Map(t).set(u, e)))
              }),
              (n = [u, x, w, j, f, m, y, I]),
              (s[0] = u),
              (s[1] = x),
              (s[2] = w),
              (s[3] = j),
              (s[4] = f),
              (s[5] = m),
              (s[6] = y),
              (s[7] = I),
              (s[8] = t),
              (s[9] = n))
            : ((t = s[8]), (n = s[9])),
          (0, a.useLayoutEffect)(t, n),
          s[10] !== u || s[11] !== j || s[12] !== I
            ? ((l = () => () => {
                let e = I.get(j)
                if (e.get(u) !== T.current) return
                let t = new Map(e)
                ;(t.delete(u), I.set(j, t))
              }),
              (r = [u, j, I]),
              (s[10] = u),
              (s[11] = j),
              (s[12] = I),
              (s[13] = l),
              (s[14] = r))
            : ((l = s[13]), (r = s[14])),
          (0, a.useLayoutEffect)(l, r),
          null
        )
      }),
      HeaderToolbar: Object.assign((0, a.memo)(nr.oE), { Actions: nr.hq }),
      HeaderLayout: m.bn,
      ViewerTitlebar: m.$M,
      RightPanelTabs: b.H,
      RightPanelTabsEmptyState: (0, a.memo)(function (e) {
        let { children: t } = e,
          n = (0, o.gh)(d.GD)
        return ((0, u.I)(n, c.j9, t), null)
      }),
      RightPanelTabListAfter: (0, a.memo)(function (e) {
        let { children: t } = e,
          n = (0, o.gh)(d.GD)
        return ((0, u.I)(n, c.i7, t), null)
      }),
      RightPanelTabListAfterSticky: (0, a.memo)(function (e) {
        let { children: t } = e,
          n = (0, o.gh)(d.GD)
        return ((0, u.I)(n, c.ZL, t), null)
      }),
      RightPanelTabListBefore: (0, a.memo)(function (e) {
        let { children: t } = e,
          n = (0, o.gh)(d.GD)
        return ((0, u.I)(n, c.vn, t), null)
      }),
      RightPanelOutlet: (0, a.memo)(b.D),
      DetailPanel: (0, a.memo)(f.JR),
      DetailPanelLoading: (0, a.memo)(f.vr),
      DetailPanelOutlet: f.Sn,
    }
  },
  XExW: function (e, t, n) {
    var l = n("AApV")
    let a = (0, l.createContext)(null),
      r = (0, l.createContext)("default")
    n.d(t, {}, { F: a, q: r })
  },
  SDCw: function (e, t, n) {
    var l = n("SZCv"),
      a = n.n(l),
      r = n("fo2r"),
      i = n("OWtl")
    let o = (0, r.vP)(i.u, !1),
      s = (0, r.vP)(i.u, null, { isEqual: a() }),
      d = (0, r.un)(i.u, ({ get: e }) => (e(o) ? e(s) : null))
    n.d(t, {}, { Lv: d, cn: s, fJ: o })
  },
  Wz6P: function (e, t, n) {
    var l = n("alUj"),
      a = n("niyd"),
      r = n("dNkn"),
      i = n("QcW8")
    n.d(
      t,
      {},
      {
        D: function (e) {
          let t,
            n,
            o,
            s = (0, a.c)(10),
            { children: d, paneWidth: c, presentation: u, reserveTitlebarInset: h } = e,
            p = void 0 !== h && h
          s[0] !== d || s[1] !== p
            ? ((t = p
                ? (0, l.jsx)("div", {
                    className: "h-full min-h-0 [--viewer-header-start-inset:var(--app-shell-titlebar-left-inset,0px)]",
                    children: d,
                  })
                : d),
              (s[0] = d),
              (s[1] = p),
              (s[2] = t))
            : (t = s[2])
          let f = t
          s[3] !== d || s[4] !== f || s[5] !== c
            ? ((n = null == d ? null : { content: f, paneWidth: c }), (s[3] = d), (s[4] = f), (s[5] = c), (s[6] = n))
            : (n = s[6])
          let m = n
          return (
            s[7] !== m || s[8] !== u
              ? ((o =
                  "over-tabs" === u
                    ? (0, l.jsx)(r.F, { signal: i.ih, value: m })
                    : (0, l.jsx)(r.F, { signal: i.k3, value: m })),
                (s[7] = m),
                (s[8] = u),
                (s[9] = o))
              : (o = s[9]),
            o
          )
        },
        H: function () {
          let e,
            t = (0, a.c)(1)
          return (
            t[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, l.jsx)(r.F, { signal: i.k3, value: "tabs" })), (t[0] = e))
              : (e = t[0]),
            e
          )
        },
      },
    )
  },
  fI0l: function (e, t, n) {
    let l = { duration: 0.15, ease: n("V8uZ").Wu }
    n.d(t, {}, { G: l })
  },
  Iug8: function (e, t, n) {
    var l = n("SZCv"),
      a = n.n(l),
      r = n("TDcV"),
      i = n("hvSK"),
      o = n("PdQI"),
      s = n("nnol"),
      d = n("mEZK")
    n.d(
      t,
      {},
      {
        k: function (e, t, n) {
          let l = e.get(i.WI),
            c = e.get(r.j),
            u = e.get(s.OX, n.tabId)?.phase
          return () =>
            t.isCurrentTabInstance(e, n) &&
            a()(e.get(i.WI), l) &&
            e.get(r.j) === c &&
            e.get(s.OX, n.tabId)?.phase === u &&
            !(0, o.pK)(n.dndId) &&
            !(0, d.Uy)(n.dndId)
        },
      },
    )
  },
  zwGh: function (e, t, n) {
    n.d(t, { w: () => P, B: () => C })
    var l = n("niyd"),
      a = n("iRMi"),
      r = n("pkoC"),
      i = n.n(r),
      o = n("AApV"),
      s = n("H5Qk"),
      d = n("bVeK"),
      c = n("Bbed"),
      u = n("X6Vn"),
      h = n("yGJW"),
      p = n("g6fo"),
      f = n("moBM"),
      m = n("Kyn2"),
      b = n("nnol"),
      g = n("GaA7"),
      v = n("Vhua"),
      x = n("hvSK"),
      w = n("cuMn"),
      y = n("QcW8"),
      I = n("Iug8"),
      S = n("ZU27")
    let j = (0, c._)(
      () =>
        n
          .e(626374)
          .then(() => n("vd6J"))
          .then((e) => e.TabCloseConfirmationDialog),
      { suspendToParent: !0 },
    )
    function T(e) {
      let t,
        n = (0, l.c)(3),
        a = (0, o.useDeferredValue)(!0, !!j.isLoaded() && void 0)
      return (
        n[0] !== e || n[1] !== a
          ? ((t = a ? (0, o.createElement)(j, e) : null), (n[0] = e), (n[1] = a), (n[2] = t))
          : (t = n[2]),
        t
      )
    }
    function C({
      scope: e,
      controller: t,
      onBeginRename: l,
      tab: r,
      placement: o = "tab-strip",
      isSourceCurrent: c = () => !0,
    }) {
      let j = e.get(t.presentedTabById$, r.tabId)
      if (null == j || j.renderPanel !== r.renderPanel) return []
      let E = (0, I.k)(e, t, j),
        A = () => c() && E()
      if (!A()) return []
      let N = (l) => {
          let r, c
          if (!A()) return []
          let [I, C] = i()(l, (e) => e.beforePin)
          if ("sidebar-pin" !== o && !j.isLabel && !j.tabType.isPermanentHome && e.get(f.FG) && null != e.get(x.WI)) {
            let n = (0, w.ze)(e, j.tabId)
            ;(C.length > 0 &&
              C[0]?.type !== "separator" &&
              C.unshift({ id: "pin-content-tab-separator", type: "separator" }),
              C.unshift({
                id: "pin-content-tab",
                menuShortcut: "P",
                icon: n ? d.ASU : d.P0k,
                message: n ? P.unpin : P.pin,
                onSelect: () => {
                  n
                    ? ((0, w.qy)(e, j.tabId),
                      (0, h.yy)(e, a.CodexContentTabPinAction, { action: "unpin", tabKind: j.tabType.kind }))
                    : (0, w.EN)(e, t, j.tabId)
                },
              }))
          }
          C.unshift(...I)
          let E =
            "sidebar-pin" !== o && e.get(y.af)
              ? ((r = e.get(v.aY)),
                (c = []),
                j.isWorkspaceHome ||
                  null == j.tabType.windowTransfer ||
                  null == g.appServices.detachedWindows ||
                  c.push({
                    id: "unified-workspace-move-new-window",
                    enabled: !r && !(0, b.YI)(e, j.tabId) && j.tabType.windowTransfer.canTransfer(e, j.props),
                    icon: d.LWD,
                    message: (0, s.zR)({
                      id: "threadWorkspace.contextMenu.moveToNewWindow",
                      defaultMessage: "Move to new window",
                    }),
                    onSelect: () => {
                      ;(0, m.q)(
                        e,
                        Promise.resolve()
                          .then(() => n("K3jS"))
                          .then(({ moveTabToNewWindow: n }) => n(e, t, j, null)),
                      )
                    },
                  }),
                c)
              : []
          if (
            (E.length > 0 &&
              (C.length > 0 && C.push({ id: "workspace-tab-actions-separator", type: "separator" }), C.push(...E)),
            "tab-content" === o || !(0, S.Bw)(j, e.get(p._)))
          )
            return k(C, A)
          let N = e.get(t.tabs$),
            W = N.findIndex((e) => e.tabId === j.tabId),
            L = N.some((t) => t.tabId !== j.tabId && (0, S.nb)(e, t)),
            _ = -1 !== W && N.slice(W + 1).some((t) => (0, S.nb)(e, t))
          return (
            C.length > 0 && C.push({ id: "close-tab-separator", type: "separator" }),
            C.push({
              id: "close-tab",
              menuShortcut: "W",
              icon: d.Gmf,
              selectAfterClose: !0,
              message: (0, s.zR)({ id: "codex.tabs.contextMenu.close", defaultMessage: "Close" }),
              onSelect: () => {
                let n = e.get(t.tabById$, j.tabId)
                null != n && (0, S.Bw)(n, e.get(p._)) && t.closeTab(e, j.tabId)
              },
            }),
            "tab-strip" !== o ||
              (C.push({
                enabled: L,
                id: "close-other-tabs",
                menuShortcut: "O",
                icon: d.Gmf,
                message: (0, s.zR)({ id: "codex.tabs.contextMenu.closeOtherTabs", defaultMessage: "Close other tabs" }),
                onSelect: () => t.closeOtherTabs(e, j.tabId),
              }),
              C.push({
                enabled: _,
                id: "close-tabs-to-the-right",
                icon: d.Gmf,
                message: (0, s.zR)({
                  id: "codex.tabs.contextMenu.closeTabsToTheRight",
                  defaultMessage: "Close tabs to the right",
                }),
                onSelect: () => t.closeTabsToRight(e, j.tabId),
              }),
              C.push({
                enabled: N.length > 1 && N.some((t) => (0, S.nb)(e, t)),
                id: "close-all-tabs",
                icon: d.Gmf,
                selectAfterClose: !0,
                message: (0, s.zR)({ id: "codex.tabs.contextMenu.closeAllTabs", defaultMessage: "Close all tabs" }),
                onSelect: () => {
                  ;(0, u.qf)(e, T, {
                    onConfirm: () => {
                      A() && t.closeAllTabs(e)
                    },
                  })
                },
              })),
            k(C, A)
          )
        },
        W = j.tabType.getContextMenuItems?.(e, j.props, { controller: t, tab: j, placement: o, onBeginRename: l }) ?? []
      return Array.isArray(W) ? N(W) : W.then(N)
    }
    function k(e, t) {
      return e.map((e) => ({
        ...e,
        submenu: null == e.submenu ? void 0 : k(e.submenu, t),
        onSelect:
          null == e.onSelect
            ? void 0
            : () => {
                t() && e.onSelect?.()
              },
        onClick:
          null == e.onClick
            ? void 0
            : (n) => {
                t() ? e.onClick?.(n) : n.preventDefault()
              },
      }))
    }
    let P = (0, s.YK)({
      pin: { id: "codex.tabs.contextMenu.pinToSidebar", defaultMessage: "Pin to sidebar" },
      unpin: { id: "codex.tabs.contextMenu.unpinFromSidebar", defaultMessage: "Unpin from sidebar" },
    })
  },
  GDdA: function (e, t, n) {
    var l = n("RaSH")
    let a = "data-codex-tab-conversation-drop-target",
      r = new Map(),
      i = (0, l.y)([]),
      o = i.readable,
      s = null,
      d = 0
    function c(e) {
      let t = r.get(e)
      null != t &&
        (s === e && ((s = null), t.setActive(!1)),
        r.delete(e),
        t.invalidationController.abort(),
        null != t.preview && u())
    }
    function u() {
      i.set(Array.from(r.values()).flatMap(({ preview: e }) => (null == e ? [] : [e])))
    }
    n.d(
      t,
      {},
      {
        AB: function (e, t) {
          let n = r.get(e),
            l = n?.preview
          null != n &&
            (l?.icon !== t?.icon || l?.label !== t?.label) &&
            ((n.preview = null == t ? void 0 : { ...t, destination: l?.destination ?? `target:${d++}` }), u())
        },
        Nf: o,
        Sg: function (e, t, n, l) {
          c(e)
          let i = { ...t, invalidationController: new AbortController(), onTransferred: l, setActive: n }
          return (
            r.set(e, i),
            e.setAttribute(a, ""),
            () => {
              r.get(e) === i && (c(e), e.removeAttribute(a))
            }
          )
        },
        WN: function (e, t) {
          if (null == e || null == t || null == document.elementsFromPoint) return null
          for (let n of document.elementsFromPoint(e, t)) {
            let e = n.closest(`[${a}]`)
            if (e instanceof HTMLElement && r.has(e)) return e
          }
          return null
        },
        ZA: function (e) {
          let t = r.get(e)
          return null == t || t.invalidationController.signal.aborted
            ? null
            : {
                previewDestination: t.preview?.destination,
                hostId: t.hostId,
                invalidated: t.invalidationController.signal,
                onTransferred: t.onTransferred,
                threadId: t.threadId,
              }
        },
        pB: function (e) {
          s !== e && (null != s && r.get(s)?.setActive(!1), (s = e), null != e && r.get(e)?.setActive(!0))
        },
      },
    )
  },
  oH56: function (e, t, n) {
    let l = (0, n("AApV").createContext)(null)
    n.d(t, {}, { y: l })
  },
  yBA4: function (e, t, n) {
    var l = n("jDEJ")
    let a = new WeakMap()
    function r() {
      a = new WeakMap()
    }
    function i(e) {
      let t = a.get(e.currentTarget)?.timeStamp,
        n = null == t ? null : e.timeStamp - t
      return null != n && n >= 0 && n <= 500
    }
    n.d(
      t,
      {},
      {
        AI: r,
        PJ: function (e, t) {
          if (null == t || 0 !== e.button || (e.ctrlKey && (0, l.Z)())) return !1
          let n = a.get(e.currentTarget)
          return i(e)
            ? (a.delete(e.currentTarget), e.preventDefault(), (n?.action ?? t)(), !0)
            : (a.set(e.currentTarget, { timeStamp: e.timeStamp, action: n?.timeStamp == null ? n?.action : void 0 }),
              !1)
        },
        S5: function (e, t) {
          i(e) || (r(), a.set(e.currentTarget, { timeStamp: null, action: t }))
        },
      },
    )
  },
  TpEm: function (e, t, n) {
    var l = n("alUj"),
      a = n("niyd"),
      r = n("ygO2")
    n.d(
      t,
      {},
      {
        P: function (e) {
          let t,
            n,
            i,
            o = (0, a.c)(6)
          o[0] !== e ? (({ size: n, ...t } = e), (o[0] = e), (o[1] = t), (o[2] = n)) : ((t = o[1]), (n = o[2]))
          let s = void 0 === n ? "toolbar" : n
          return (
            o[3] !== t || o[4] !== s
              ? ((i = (0, l.jsx)(r.$, { size: s, ...t })), (o[3] = t), (o[4] = s), (o[5] = i))
              : (i = o[5]),
            i
          )
        },
      },
    )
  },
  GOWG: function (e, t, n) {
    let l = (0, n("AApV").createContext)(null)
    n.d(t, {}, { v: l })
  },
  fzAg: function (e, t, n) {
    var l = n("AApV")
    let a = (0, l.createContext)(!1),
      r = (0, l.createContext)(!1),
      i = (0, l.createContext)(null)
    n.d(t, {}, { Ag: r, h4: a, lp: i })
  },
  omJY: function (e, t, n) {
    var l = n("alUj"),
      a = n("niyd"),
      r = n("fo2r"),
      i = n("tSEg"),
      o = n("rfjC")
    n.d(
      t,
      {},
      {
        G: function (e) {
          let t,
            n,
            s,
            d,
            c = (0, a.c)(20),
            { controller: u, fallback: h, tab: p } = e,
            f = void 0 === h ? null : h,
            m = (0, r.gh)(i.GD),
            b = (0, r._U)(u.tabById$, p.tabId)
          if (null == b || b.dndId !== p.dndId || b.Component !== p.Component) {
            let e
            return (
              c[0] !== f ? ((e = (0, l.jsx)(l.Fragment, { children: f })), (c[0] = f), (c[1] = e)) : (e = c[1]),
              e
            )
          }
          if (null == b.tabType.renderThumbnail) {
            let e
            return (
              c[2] !== f ? ((e = (0, l.jsx)(l.Fragment, { children: f })), (c[2] = f), (c[3] = e)) : (e = c[3]),
              e
            )
          }
          if (
            (c[4] !== b.dndId ? ((t = { dndId: b.dndId }), (c[4] = b.dndId), (c[5] = t)) : (t = c[5]),
            c[6] !== u.tabStateById$ || c[7] !== b || c[8] !== m)
          ) {
            let e
            ;(c[10] !== u.tabStateById$ || c[11] !== b.tabId || c[12] !== m
              ? ((e = () => m.get(u.tabStateById$, b.tabId)?.value ?? null),
                (c[10] = u.tabStateById$),
                (c[11] = b.tabId),
                (c[12] = m),
                (c[13] = e))
              : (e = c[13]),
              (n = b.tabType.renderThumbnail(b.props, b, e)),
              (c[6] = u.tabStateById$),
              (c[7] = b),
              (c[8] = m),
              (c[9] = n))
          } else n = c[9]
          c[14] !== t || c[15] !== n
            ? ((s = (0, l.jsx)(r.Ui, { scope: o.u, value: t, children: n })), (c[14] = t), (c[15] = n), (c[16] = s))
            : (s = c[16])
          let g = s
          return (
            c[17] !== f || c[18] !== g
              ? ((d =
                  null == f
                    ? g
                    : (0, l.jsxs)(l.Fragment, {
                        children: [
                          (0, l.jsx)("div", { className: "peer contents", children: g }),
                          (0, l.jsx)("div", { className: "hidden peer-empty:contents", children: f }),
                        ],
                      })),
                (c[17] = f),
                (c[18] = g),
                (c[19] = d))
              : (d = c[19]),
            d
          )
        },
      },
    )
  },
  rfjC: function (e, t, n) {
    var l = n("fo2r"),
      a = n("tSEg")
    let r = (0, l.z8)("TabThumbnailScope", { parent: a.GD })
    n.d(t, {}, { u: r })
  },
  faua: function (e, t, n) {
    n.d(t, { $: () => g })
    var l = n("alUj"),
      a = n("niyd"),
      r = n("JyQW"),
      i = n("on57"),
      o = n("AApV"),
      s = n("VsZQ"),
      d = n("ygO2"),
      c = n("L8Yo"),
      u = n("jDEJ"),
      h = n("nsuH"),
      p = n("bULN"),
      f = n("HgLj"),
      m = n("yBA4"),
      b = n("wVUE")
    function g(e) {
      let t,
        n,
        g,
        S,
        j,
        T,
        C,
        k,
        P,
        E,
        A,
        N,
        W,
        L,
        _,
        M,
        $,
        R,
        D,
        U,
        F,
        B,
        O,
        G,
        K,
        z,
        H,
        V,
        q,
        X,
        Y,
        Z,
        J,
        Q,
        ee,
        et,
        en,
        el,
        ea,
        er,
        ei,
        eo,
        es,
        ed,
        ec,
        eu,
        eh,
        ep,
        ef,
        em,
        eb,
        eg,
        ev,
        ex,
        ew,
        ey,
        eI,
        eS,
        ej,
        eT,
        eC,
        ek,
        eP,
        eE,
        eA,
        eN,
        eW,
        eL,
        e_ = (0, a.c)(180)
      e_[0] !== e
        ? (({
            accessibleStatus: t,
            activateOnClick: F,
            activatorRef: g,
            activatorProps: n,
            ref: $,
            className: j,
            closeButtonTabIndex: T,
            disabled: K,
            tooltip: en,
            highlightedIcon: C,
            id: P,
            icon: k,
            trailingActions: el,
            trailingContent: ea,
            title: ee,
            titleContent: et,
            isDragging: z,
            isActive: H,
            isClosable: V,
            isClosing: q,
            isHighlighted: X,
            isLabel: Y,
            isPreview: Z,
            isSuspended: B,
            onActivate: E,
            onBeginRename: A,
            onClose: N,
            onDoubleClick: W,
            onDoubleClickAction: L,
            onPointerDown: _,
            onTabClick: M,
            showsTabChrome: O,
            showCloseButton: G,
            shortcutHint: D,
            style: U,
            tabActivatorRef: Q,
            tabActivatorProps: J,
            rename: R,
            ...S
          } = e),
          (e_[0] = e),
          (e_[1] = t),
          (e_[2] = n),
          (e_[3] = g),
          (e_[4] = S),
          (e_[5] = j),
          (e_[6] = T),
          (e_[7] = C),
          (e_[8] = k),
          (e_[9] = P),
          (e_[10] = E),
          (e_[11] = A),
          (e_[12] = N),
          (e_[13] = W),
          (e_[14] = L),
          (e_[15] = _),
          (e_[16] = M),
          (e_[17] = $),
          (e_[18] = R),
          (e_[19] = D),
          (e_[20] = U),
          (e_[21] = F),
          (e_[22] = B),
          (e_[23] = O),
          (e_[24] = G),
          (e_[25] = K),
          (e_[26] = z),
          (e_[27] = H),
          (e_[28] = V),
          (e_[29] = q),
          (e_[30] = X),
          (e_[31] = Y),
          (e_[32] = Z),
          (e_[33] = J),
          (e_[34] = Q),
          (e_[35] = ee),
          (e_[36] = et),
          (e_[37] = en),
          (e_[38] = el),
          (e_[39] = ea))
        : ((t = e_[1]),
          (n = e_[2]),
          (g = e_[3]),
          (S = e_[4]),
          (j = e_[5]),
          (T = e_[6]),
          (C = e_[7]),
          (k = e_[8]),
          (P = e_[9]),
          (E = e_[10]),
          (A = e_[11]),
          (N = e_[12]),
          (W = e_[13]),
          (L = e_[14]),
          (_ = e_[15]),
          (M = e_[16]),
          ($ = e_[17]),
          (R = e_[18]),
          (D = e_[19]),
          (U = e_[20]),
          (F = e_[21]),
          (B = e_[22]),
          (O = e_[23]),
          (G = e_[24]),
          (K = e_[25]),
          (z = e_[26]),
          (H = e_[27]),
          (V = e_[28]),
          (q = e_[29]),
          (X = e_[30]),
          (Y = e_[31]),
          (Z = e_[32]),
          (J = e_[33]),
          (Q = e_[34]),
          (ee = e_[35]),
          (et = e_[36]),
          (en = e_[37]),
          (el = e_[38]),
          (ea = e_[39]))
      let eM = void 0 !== F && F,
        e$ = void 0 !== K && K,
        eR = void 0 !== z && z,
        eD = void 0 !== H && H,
        eU = void 0 !== V && V,
        eF = void 0 !== q && q,
        eB = void 0 !== X && X,
        eO = void 0 !== Y && Y,
        eG = void 0 !== Z && Z,
        eK = void 0 !== B && B,
        ez = void 0 === O || O,
        eH = void 0 === G ? ez : G,
        eV = (0, s.A)(),
        eq = (0, o.useRef)(!1)
      e_[40] !== E
        ? ((er = (e, t) => {
            ;(t && e.focus({ preventScroll: !0, focusVisible: !1 }), E?.())
          }),
          (e_[40] = E),
          (e_[41] = er))
        : (er = e_[41])
      let eX = er,
        eY = (0, o.useId)(),
        eZ = (0, o.useId)(),
        [eJ, eQ] = (0, o.useState)(!1),
        e0 = null != ea && !eF,
        e1 = null != el && !eF,
        e2 = eH && eU && null != N && !eF && null == R,
        e5 = e2 && (eD || e1),
        e3 = e2 && !e5,
        e4 = !eO && ez,
        e6 = eB && null != C,
        e7 = null != k || e6,
        e8 = ez && !eF && (eD || eR),
        e9 = e3 && null == ea && !e1
      e_[42] === Symbol.for("react.memo_cache_sentinel")
        ? ((ei = (e, t) => {
            eQ(t.scrollWidth > t.clientWidth)
          }),
          (e_[42] = ei))
        : (ei = e_[42])
      let te = (0, h.wY)(ei)
      e_[43] !== eG || e_[44] !== eJ || e_[45] !== e9
        ? ((eo = (0, i.$)("block w-full min-w-0 whitespace-nowrap py-1 text-start text-cap-trim", {
            "text-fade-truncate": eJ,
            "group-focus-within/tab:text-fade-truncate group-hover/tab:text-fade-truncate": e9,
            italic: eG,
          })),
          (e_[43] = eG),
          (e_[44] = eJ),
          (e_[45] = e9),
          (e_[46] = eo))
        : (eo = e_[46])
      let tt = et ?? ee
      e_[47] !== eo || e_[48] !== tt || e_[49] !== te || e_[50] !== ee
        ? ((es = (0, l.jsx)("span", { ref: te, className: eo, dir: "auto", children: tt }, ee)),
          (e_[47] = eo),
          (e_[48] = tt),
          (e_[49] = te),
          (e_[50] = ee),
          (e_[51] = es))
        : (es = e_[51])
      let tn = es
      e_[52] !== T ||
      e_[53] !== e$ ||
      e_[54] !== eV ||
      e_[55] !== N ||
      e_[56] !== e3 ||
      e_[57] !== e2 ||
      e_[58] !== e1 ||
      e_[59] !== ee
        ? ((ed = e2
            ? (0, l.jsx)(d.$, {
                "data-app-shell-tab-close-button": !0,
                "aria-label": eV.formatMessage(
                  { id: "codex.tabs.closeNamed", defaultMessage: "Close {title} tab" },
                  { title: ee },
                ),
                className: (0, i.$)(
                  "z-30",
                  e1 ? "relative" : "absolute end-1.75 top-1/2 -translate-y-1/2",
                  e3 &&
                    "pointer-events-none opacity-0 group-focus-within/tab:pointer-events-auto group-focus-within/tab:opacity-100 group-hover/tab:pointer-events-auto group-hover/tab:opacity-100 focus-visible:pointer-events-auto focus-visible:opacity-100",
                ),
                color: "ghost",
                size: "iconMd",
                tabIndex: T,
                onClick: N,
                onMouseDown: y,
                onPointerDown: w,
                children: (0, l.jsx)(c.A, {
                  className: (0, i.$)("size-3.5", e$ && !e1 && "opacity-50"),
                  "aria-hidden": !0,
                }),
              })
            : null),
          (e_[52] = T),
          (e_[53] = e$),
          (e_[54] = eV),
          (e_[55] = N),
          (e_[56] = e3),
          (e_[57] = e2),
          (e_[58] = e1),
          (e_[59] = ee),
          (e_[60] = ed))
        : (ed = e_[60])
      let tl = ed
      ;(e_[61] !== g || e_[62] !== $
        ? ((ec = (0, f.P)(g, $)), (e_[61] = g), (e_[62] = $), (e_[63] = ec))
        : (ec = e_[63]),
        e_[64] !== j || e_[65] !== eF || e_[66] !== e1
          ? ((eu = (0, i.$)(
              "group/tab relative flex h-(--spacing-token-button-composer) shrink-0 items-center rounded-lg select-none",
              { "pe-1.75": e1, "overflow-hidden": eF },
              j,
            )),
            (e_[64] = j),
            (e_[65] = eF),
            (e_[66] = e1),
            (e_[67] = eu))
          : (eu = e_[67]),
        e_[68] !== n || e_[69] !== _
          ? ((eh = (e) => {
              0 !== e.button || (e.ctrlKey && (0, u.Z)()) ? e.stopPropagation() : (n?.onPointerDown?.(e), _?.(e))
            }),
            (e_[68] = n),
            (e_[69] = _),
            (e_[70] = eh))
          : (eh = e_[70]),
        e_[71] !== A || e_[72] !== W || e_[73] !== L
          ? ((ep = (e) => {
              if (null == L) {
                if (null != A) return void A()
                W?.(e)
              }
            }),
            (e_[71] = A),
            (e_[72] = W),
            (e_[73] = L),
            (e_[74] = ep))
          : (ep = e_[74]),
        e_[75] !== eR || e_[76] !== e8 || e_[77] !== e4
          ? ((ef = e4 && (0, l.jsx)(I, { selected: e8, isDragging: eR })),
            (e_[75] = eR),
            (e_[76] = e8),
            (e_[77] = e4),
            (e_[78] = ef))
          : (ef = e_[78]),
        e_[79] !== e$ || e_[80] !== k || e_[81] !== eV || e_[82] !== R
          ? ((em =
              null != R &&
              (0, l.jsxs)("div", {
                className: (0, i.$)(
                  "relative z-10 flex h-full min-w-0 flex-1 items-center gap-2 px-2 py-1 ps-2.5 pe-1 text-sm text-default no-drag",
                  e$ && "opacity-50",
                ),
                children: [
                  null != k &&
                    (0, l.jsx)("span", {
                      "aria-hidden": !0,
                      className: "icon-xs relative flex shrink-0 items-center justify-center",
                      children: k,
                    }),
                  (0, l.jsx)(p.r, {
                    suggestTitle: R.suggestTitle,
                    wrapperClassName: "h-full w-0 flex-1",
                    className:
                      "h-full w-0 min-w-0 flex-1 rounded-tab-rename border border-secondary-outline bg-primary-soft px-1.5 text-sm text-default outline-none select-text placeholder:text-tertiary focus:border-ring",
                    ...(function (
                      {
                        inputRef: e,
                        ariaLabel: t,
                        onFinishRenaming: n,
                        onRename: l,
                        renamePlaceholder: a,
                        renameValue: r,
                      },
                      i,
                    ) {
                      let o = (e, t = !1) => {
                        n(t)
                        let a = e.value.trim()
                        a !== (r ?? "").trim() && l(0 === a.length ? null : a)
                      }
                      return {
                        ref: e,
                        ...(0, b.M)({ onCancel: () => n(!0), onCommit: o, onEnter: (e) => o(e, !0) }),
                        "aria-label":
                          t ?? i.formatMessage({ id: "codex.tabs.renameTitleAriaLabel", defaultMessage: "Tab title" }),
                        defaultValue: r ?? "",
                        dir: "auto",
                        placeholder: a,
                        onDoubleClick(e) {
                          e.stopPropagation()
                        },
                        onPointerDown(e) {
                          e.stopPropagation()
                        },
                      }
                    })(R, eV),
                  }),
                ],
              })),
            (e_[79] = e$),
            (e_[80] = k),
            (e_[81] = eV),
            (e_[82] = R),
            (e_[83] = em))
          : (em = e_[83]),
        e_[84] !== t || e_[85] !== eY || e_[86] !== ea || e_[87] !== eZ
          ? ((eb = [null == ea ? null : eZ, null == t ? null : eY].filter(Boolean).join(" ") || void 0),
            (e_[84] = t),
            (e_[85] = eY),
            (e_[86] = ea),
            (e_[87] = eZ),
            (e_[88] = eb))
          : (eb = e_[88]))
      let ta = eD && !eF,
        tr =
          null != R
            ? "hidden"
            : "no-drag relative z-10 flex h-full min-w-0 flex-1 items-center rounded-md px-2.5 py-1 text-sm",
        ti = !e1 && e2
      ;(e_[89] !== eD || e_[90] !== eF || e_[91] !== e1 || e_[92] !== tr || e_[93] !== ti
        ? ((eg = (0, i.$)(
            "disabled:opacity-50",
            tr,
            { "pe-0": e1, "pe-1.75": ti },
            !eF && eD ? "text-default" : "text-tertiary",
          )),
          (e_[89] = eD),
          (e_[90] = eF),
          (e_[91] = e1),
          (e_[92] = tr),
          (e_[93] = ti),
          (e_[94] = eg))
        : (eg = e_[94]),
        e_[95] !== eX || e_[96] !== eM || e_[97] !== L || e_[98] !== J
          ? ((ev = (e) => {
              0 !== e.button || (e.ctrlKey && (0, u.Z)())
                ? e.stopPropagation()
                : (J?.onPointerDown?.(e),
                  null != L && (0, m.S5)(e, L),
                  (eq.current = !eM && "mouse" === e.pointerType),
                  eq.current && eX(e.currentTarget, !0))
            }),
            (e_[95] = eX),
            (e_[96] = eM),
            (e_[97] = L),
            (e_[98] = J),
            (e_[99] = ev))
          : (ev = e_[99]),
        e_[100] !== eX || e_[101] !== A || e_[102] !== L || e_[103] !== M
          ? ((ex = (e) => {
              ;(0 !== e.detail && ((0, m.PJ)(e, L ?? A) || (e.ctrlKey && (0, u.Z)()))) ||
                ((0 !== e.detail && eq.current) || eX(e.currentTarget, 0 !== e.detail), (eq.current = !1), M?.())
            }),
            (e_[100] = eX),
            (e_[101] = A),
            (e_[102] = L),
            (e_[103] = M),
            (e_[104] = ex))
          : (ex = e_[104]),
        e_[105] !== eM || e_[106] !== eU
          ? ((ew = (e) => {
              if (eU && 1 === e.button) {
                ;(e.preventDefault(), e.stopPropagation())
                return
              }
              ;(eM || 0 !== e.button || (e.ctrlKey && (0, u.Z)())) && e.preventDefault()
            }),
            (e_[105] = eM),
            (e_[106] = eU),
            (e_[107] = ew))
          : (ew = e_[107]),
        e_[108] !== eU
          ? ((ey = (e) => {
              eU && 1 === e.button && (e.preventDefault(), e.stopPropagation())
            }),
            (e_[108] = eU),
            (e_[109] = ey))
          : (ey = e_[109]),
        e_[110] !== eU || e_[111] !== N
          ? ((eI = (e) => {
              eU && 1 === e.button && (e.preventDefault(), e.stopPropagation(), N?.())
            }),
            (e_[110] = eU),
            (e_[111] = N),
            (e_[112] = eI))
          : (eI = e_[112]),
        e_[113] !== t || e_[114] !== eY
          ? ((eS = null != t && (0, l.jsx)("span", { id: eY, className: "sr-only", children: t })),
            (e_[113] = t),
            (e_[114] = eY),
            (e_[115] = eS))
          : (eS = e_[115]))
      let to = e5 && !e1,
        ts = e3 && !e1
      ;(e_[116] !== to || e_[117] !== ts
        ? ((ej = (0, i.$)("flex min-w-0 flex-1 items-center gap-2", {
            "pe-5": to,
            "group-focus-within/tab:pe-5 group-hover/tab:pe-5": ts,
          })),
          (e_[116] = to),
          (e_[117] = ts),
          (e_[118] = ej))
        : (ej = e_[118]),
        e_[119] !== C || e_[120] !== k || e_[121] !== eK || e_[122] !== e6 || e_[123] !== e7
          ? ((eT =
              e7 &&
              (0, l.jsxs)("span", {
                "aria-hidden": !0,
                className: "icon-xs relative flex shrink-0 items-center justify-center overflow-visible",
                children: [
                  null != k &&
                    (0, l.jsx)("span", {
                      className: (0, i.$)("flex size-full items-center justify-center", {
                        "opacity-70": eK && !e6,
                        "opacity-30": e6,
                      }),
                      children: k,
                    }),
                  e6 &&
                    (0, l.jsx)("span", {
                      className: "pointer-events-none absolute inset-0 z-10 flex size-full items-center justify-center",
                      children: C,
                    }),
                ],
              })),
            (e_[119] = C),
            (e_[120] = k),
            (e_[121] = eK),
            (e_[122] = e6),
            (e_[123] = e7),
            (e_[124] = eT))
          : (eT = e_[124]))
      let td = e7 && "-ms-1"
      ;(e_[125] !== td
        ? ((eC = (0, i.$)("relative min-w-0 flex-1 overflow-hidden", td)), (e_[125] = td), (e_[126] = eC))
        : (eC = e_[126]),
        e_[127] !== eR || e_[128] !== tn || e_[129] !== en
          ? ((ek = en
              ? (0, l.jsx)(r.m, {
                  content: en,
                  disabled: eR,
                  openDelay: 250,
                  side: "bottom",
                  maxWidth: 512,
                  children: tn,
                })
              : tn),
            (e_[127] = eR),
            (e_[128] = tn),
            (e_[129] = en),
            (e_[130] = ek))
          : (ek = e_[130]),
        e_[131] !== eC || e_[132] !== ek
          ? ((eP = (0, l.jsx)("span", { className: eC, children: ek })), (e_[131] = eC), (e_[132] = ek), (e_[133] = eP))
          : (eP = e_[133]))
      let tc = !eF && D
      return (
        e_[134] !== e5 || e_[135] !== e3 || e_[136] !== e1 || e_[137] !== e0 || e_[138] !== ea || e_[139] !== eZ
          ? ((eE =
              e0 &&
              (0, l.jsx)("span", {
                id: eZ,
                className: (0, i.$)("-ms-1.5 flex min-w-0 shrink-0 items-center overflow-hidden", {
                  "me-1.75": e5 && !e1,
                  "group-focus-within/tab:me-1.75 group-hover/tab:me-1.75": e3 && !e1,
                  "group-focus-within/tab:shrink group-hover/tab:shrink": e3,
                }),
                children: ea,
              })),
            (e_[134] = e5),
            (e_[135] = e3),
            (e_[136] = e1),
            (e_[137] = e0),
            (e_[138] = ea),
            (e_[139] = eZ),
            (e_[140] = eE))
          : (eE = e_[140]),
        e_[141] !== ej || e_[142] !== eT || e_[143] !== eP || e_[144] !== tc || e_[145] !== eE
          ? ((eA = (0, l.jsxs)("span", { className: ej, children: [eT, eP, tc, eE] })),
            (e_[141] = ej),
            (e_[142] = eT),
            (e_[143] = eP),
            (e_[144] = tc),
            (e_[145] = eE),
            (e_[146] = eA))
          : (eA = e_[146]),
        e_[147] !== e$ ||
        e_[148] !== eb ||
        e_[149] !== ta ||
        e_[150] !== eg ||
        e_[151] !== ev ||
        e_[152] !== ex ||
        e_[153] !== ew ||
        e_[154] !== ey ||
        e_[155] !== eI ||
        e_[156] !== eS ||
        e_[157] !== eA ||
        e_[158] !== J ||
        e_[159] !== Q ||
        e_[160] !== ee
          ? ((eN = (0, l.jsxs)("button", {
              ref: Q,
              ...J,
              disabled: e$,
              type: "button",
              role: "tab",
              "aria-describedby": eb,
              "aria-label": ee,
              "aria-selected": ta,
              className: eg,
              onPointerDown: ev,
              onClick: ex,
              onMouseDown: ew,
              onMouseUp: ey,
              onAuxClick: eI,
              children: [eS, eA],
            })),
            (e_[147] = e$),
            (e_[148] = eb),
            (e_[149] = ta),
            (e_[150] = eg),
            (e_[151] = ev),
            (e_[152] = ex),
            (e_[153] = ew),
            (e_[154] = ey),
            (e_[155] = eI),
            (e_[156] = eS),
            (e_[157] = eA),
            (e_[158] = J),
            (e_[159] = Q),
            (e_[160] = ee),
            (e_[161] = eN))
          : (eN = e_[161]),
        e_[162] !== tl || e_[163] !== e$ || e_[164] !== e1 || e_[165] !== el
          ? ((eW = e1
              ? (0, l.jsxs)("div", {
                  className: (0, i.$)("no-drag relative z-10 flex shrink-0 items-center gap-1.5", e$ && "opacity-50"),
                  onPointerDown: x,
                  onDoubleClick: v,
                  children: [el, tl],
                })
              : tl),
            (e_[162] = tl),
            (e_[163] = e$),
            (e_[164] = e1),
            (e_[165] = el),
            (e_[166] = eW))
          : (eW = e_[166]),
        e_[167] !== n ||
        e_[168] !== S ||
        e_[169] !== P ||
        e_[170] !== U ||
        e_[171] !== ec ||
        e_[172] !== eu ||
        e_[173] !== eh ||
        e_[174] !== ep ||
        e_[175] !== ef ||
        e_[176] !== em ||
        e_[177] !== eN ||
        e_[178] !== eW
          ? ((eL = (0, l.jsxs)("div", {
              ref: ec,
              "data-tab-id": P,
              className: eu,
              style: U,
              ...S,
              ...n,
              onPointerDown: eh,
              onDoubleClick: ep,
              children: [ef, em, eN, eW],
            })),
            (e_[167] = n),
            (e_[168] = S),
            (e_[169] = P),
            (e_[170] = U),
            (e_[171] = ec),
            (e_[172] = eu),
            (e_[173] = eh),
            (e_[174] = ep),
            (e_[175] = ef),
            (e_[176] = em),
            (e_[177] = eN),
            (e_[178] = eW),
            (e_[179] = eL))
          : (eL = e_[179]),
        eL
      )
    }
    function v(e) {
      return e.stopPropagation()
    }
    function x(e) {
      return e.stopPropagation()
    }
    function w(e) {
      e.stopPropagation()
    }
    function y(e) {
      ;(e.preventDefault(), e.stopPropagation())
    }
    function I(e) {
      let t,
        n,
        r = (0, a.c)(7),
        { selected: o, isDragging: s } = e,
        d = void 0 !== s && s ? "" : void 0,
        c = o && "bg-secondary-ghost-hover",
        u = !o,
        h = o && !1
      return (
        r[0] !== c || r[1] !== u || r[2] !== h
          ? ((t = (0, i.$)("pointer-events-none absolute inset-0 z-0 rounded-md", !1, c, {
              "border-transparent group-hover/tab:bg-secondary-ghost-hover": u,
              "shadow-sm": h,
            })),
            (r[0] = c),
            (r[1] = u),
            (r[2] = h),
            (r[3] = t))
          : (t = r[3]),
        r[4] !== d || r[5] !== t
          ? ((n = (0, l.jsx)("span", { "aria-hidden": !0, "data-app-shell-tab-capture": d, className: t })),
            (r[4] = d),
            (r[5] = t),
            (r[6] = n))
          : (n = r[6]),
        n
      )
    }
  },
  PZf8: function (e, t, n) {
    n.d(t, { j: () => eg })
    var l = n("alUj"),
      a = n("niyd"),
      r = n("uqfE"),
      i = n("W7UW"),
      o = n("xs0G"),
      s = n("xSMJ"),
      d = n("AApV"),
      c = n("z3ur"),
      u = n("Gmou"),
      h = n("fo2r"),
      p = n("VsZQ"),
      f = n("T1PX"),
      m = n("tSEg"),
      b = n("hZax"),
      g = n("g6fo"),
      v = n("apL4"),
      x = n("xl4g"),
      w = n("bIvi"),
      y = n("QcW8"),
      I = n("ZU27"),
      S = n("oH56"),
      j = n("RmvK"),
      T = n("rmk3"),
      C = n("ABl9"),
      k = n("dt6g"),
      P = n("WwnD"),
      E = n("Vhua"),
      A = n("uy9S"),
      N = n("zwGh"),
      W = n("yBA4"),
      L = n("HgLj"),
      _ = n("GOWG")
    function M(e) {
      let t,
        n,
        l,
        r,
        i = (0, a.c)(22),
        { children: o, dndId: s, thumbnail: c, disabled: u, isActive: h } = e,
        { enter: p, leave: f, dismiss: m } = (0, d.useContext)(_.v) ?? {},
        [b, g] = (0, d.useState)(null)
      i[0] !== u || i[1] !== s || i[2] !== h || i[3] !== c
        ? ((t = () => (u ? null : { dndId: s, thumbnail: c, isActive: h })),
          (i[0] = u),
          (i[1] = s),
          (i[2] = h),
          (i[3] = c),
          (i[4] = t))
        : (t = i[4])
      let v = (0, w.K)(t)
      return (
        i[5] !== b || i[6] !== u || i[7] !== m || i[8] !== p || i[9] !== f || i[10] !== v
          ? ((n = () => {
              if (null == b || u || !p || !f || !m) return
              let e = new AbortController(),
                t = b.closest("[data-app-shell-tab-row]"),
                n = !1,
                l = (e) => {
                  n || 0 !== e.buttons || "touch" === e.pointerType || p(b, v, !1)
                }
              ;(b.addEventListener(
                "pointerenter",
                (e) => {
                  ;((n = !1), l(e))
                },
                { signal: e.signal },
              ),
                b.addEventListener("pointermove", l, { signal: e.signal }))
              let a = (e) => {
                f(b, t, e)
              }
              ;(b.addEventListener("pointerleave", a, { signal: e.signal }),
                t?.addEventListener("pointerleave", a, { signal: e.signal }),
                b.addEventListener(
                  "focusin",
                  (e) => {
                    e.target instanceof HTMLElement &&
                      e.target === (b.matches("button, [role=tab]") ? b : b.querySelector("[role=tab]")) &&
                      e.target.matches(":focus-visible") &&
                      ((n = !1), p(b, v, !0))
                  },
                  { signal: e.signal },
                ))
              let r = () => {
                ;((n = !0), m(b))
              }
              return (
                b.addEventListener("focusout", r, { signal: e.signal }),
                b.addEventListener("click", r, { signal: e.signal }),
                b.addEventListener("contextmenu", r, { signal: e.signal }),
                () => {
                  ;(e.abort(), m(b, { preservePending: b.isConnected && null != v() }))
                }
              )
            }),
            (i[5] = b),
            (i[6] = u),
            (i[7] = m),
            (i[8] = p),
            (i[9] = f),
            (i[10] = v),
            (i[11] = n))
          : (n = i[11]),
        i[12] !== b || i[13] !== u || i[14] !== h || i[15] !== m || i[16] !== p || i[17] !== f || i[18] !== v
          ? ((l = [b, u, h, m, p, f, v]),
            (i[12] = b),
            (i[13] = u),
            (i[14] = h),
            (i[15] = m),
            (i[16] = p),
            (i[17] = f),
            (i[18] = v),
            (i[19] = l))
          : (l = i[19]),
        (0, d.useEffect)(n, l),
        i[20] !== o
          ? ((r = (0, d.cloneElement)(o, { ref: (0, L.P)(o.props.ref, g) })), (i[20] = o), (i[21] = r))
          : (r = i[21]),
        r
      )
    }
    var $ = n("omJY"),
      R = n("EpL9"),
      D = n("faua"),
      U = n("on57"),
      F = n("QioH"),
      B = n("nucZ"),
      O = n("V8uZ")
    let G = { ...O.JK, duration: 0.1 },
      K = { width: "0px" }
    function z(e) {
      let t,
        n,
        r,
        i,
        o,
        s,
        c,
        u,
        h,
        p,
        f,
        m,
        b,
        g,
        v,
        x,
        w,
        y,
        I,
        S,
        T,
        C,
        k,
        P,
        E,
        A,
        N,
        W,
        _,
        M,
        $ = (0, a.c)(69)
      $[0] !== e
        ? (({
            id: c,
            ref: f,
            className: o,
            stripId: m,
            disabled: s,
            isActive: u,
            isDragging: h,
            animatePosition: n,
            animateLayout: t,
            animateExit: g,
            animateWidth: v,
            targetWidth: x,
            layoutTransition: p,
            children: i,
            trailingDecoration: w,
            style: b,
            ...r
          } = e),
          ($[0] = e),
          ($[1] = t),
          ($[2] = n),
          ($[3] = r),
          ($[4] = i),
          ($[5] = o),
          ($[6] = s),
          ($[7] = c),
          ($[8] = u),
          ($[9] = h),
          ($[10] = p),
          ($[11] = f),
          ($[12] = m),
          ($[13] = b),
          ($[14] = g),
          ($[15] = v),
          ($[16] = x),
          ($[17] = w))
        : ((t = $[1]),
          (n = $[2]),
          (r = $[3]),
          (i = $[4]),
          (o = $[5]),
          (s = $[6]),
          (c = $[7]),
          (u = $[8]),
          (h = $[9]),
          (p = $[10]),
          (f = $[11]),
          (m = $[12]),
          (b = $[13]),
          (g = $[14]),
          (v = $[15]),
          (x = $[16]),
          (w = $[17]))
      let R = void 0 === g ? t : g,
        D = void 0 === v ? t : v,
        O = (0, d.useRef)(null),
        z = (0, d.useRef)(!1),
        H = (0, j.tF)(),
        V = (0, d.useContext)(F.t),
        q = "opening" === ((M = (0, d.useContext)(F.t)) ? M.custom : void 0),
        [X, Y] = (0, d.useState)(null),
        Z = X === x
      null == X || (H && Z) || Y(null)
      let J = !H || !Z
      $[18] !== f ? ((y = (0, L.P)(O, f)), ($[18] = f), ($[19] = y)) : (y = $[19])
      let Q = H ? "[contain:layout_style]" : "overflow-hidden contain-content",
        ee = h && "z-10 cursor-grab opacity-0"
      $[20] !== o || $[21] !== Q || $[22] !== ee
        ? ((I = (0, U.A)("@container/app-shell-tab my-auto relative flex min-w-0 items-center", o, Q, ee)),
          ($[20] = o),
          ($[21] = Q),
          ($[22] = ee),
          ($[23] = I))
        : (I = $[23])
      let et = `${x}px`
      ;($[24] !== et ? ((S = { width: et }), ($[24] = et), ($[25] = S)) : (S = $[25]),
        $[26] !== R ? ((T = R ? { ...K, transition: G } : void 0), ($[26] = R), ($[27] = T)) : (T = $[27]))
      let en = s || !H,
        el = !!t && V?.initial !== !1 && K,
        ea = !H && q ? "none" : void 0
      return (
        $[28] !== b || $[29] !== ea
          ? ((C = { ...b, display: ea }), ($[28] = b), ($[29] = ea), ($[30] = C))
          : (C = $[30]),
        $[31] !== t || $[32] !== p || $[33] !== J
          ? ((k = t && J ? p : { duration: 0 }), ($[31] = t), ($[32] = p), ($[33] = J), ($[34] = k))
          : (k = $[34]),
        $[35] !== n || $[36] !== p
          ? ((P = n ? p : { duration: 0 }), ($[35] = n), ($[36] = p), ($[37] = P))
          : (P = $[37]),
        $[38] !== D || $[39] !== p || $[40] !== J
          ? ((E = D && J ? p : { duration: 0 }), ($[38] = D), ($[39] = p), ($[40] = J), ($[41] = E))
          : (E = $[41]),
        $[42] !== k || $[43] !== P || $[44] !== E
          ? ((A = { ...k, layout: P, width: E }), ($[42] = k), ($[43] = P), ($[44] = E), ($[45] = A))
          : (A = $[45]),
        $[46] !== t || $[47] !== Z || $[48] !== u || $[49] !== H || $[50] !== x
          ? ((N = () => {
              if (!H || Z) return
              Y(x)
              let e = !z.current
              ;((z.current = !0),
                t && u && e && O.current?.scrollIntoView?.({ behavior: "smooth", block: "nearest", inline: "nearest" }))
            }),
            ($[46] = t),
            ($[47] = Z),
            ($[48] = u),
            ($[49] = H),
            ($[50] = x),
            ($[51] = N))
          : (N = $[51]),
        $[52] !== i
          ? ((W = (0, l.jsx)("div", { className: "flex min-w-0 flex-1 items-center pe-0.5", children: i })),
            ($[52] = i),
            ($[53] = W))
          : (W = $[53]),
        $[54] !== r ||
        $[55] !== c ||
        $[56] !== m ||
        $[57] !== en ||
        $[58] !== el ||
        $[59] !== C ||
        $[60] !== A ||
        $[61] !== N ||
        $[62] !== W ||
        $[63] !== y ||
        $[64] !== I ||
        $[65] !== S ||
        $[66] !== T ||
        $[67] !== w
          ? ((_ = (0, l.jsxs)(B.P.div, {
              ref: y,
              className: I,
              animate: S,
              "data-app-shell-tab-controller": m,
              "data-tab-id": c,
              exit: T,
              inert: en,
              initial: el,
              layout: "position",
              style: C,
              transition: A,
              onAnimationComplete: N,
              ...r,
              children: [W, w],
            })),
            ($[54] = r),
            ($[55] = c),
            ($[56] = m),
            ($[57] = en),
            ($[58] = el),
            ($[59] = C),
            ($[60] = A),
            ($[61] = N),
            ($[62] = W),
            ($[63] = y),
            ($[64] = I),
            ($[65] = S),
            ($[66] = T),
            ($[67] = w),
            ($[68] = _))
          : (_ = $[68]),
        _
      )
    }
    let H = (0, h.un)(m.GD, ({ get: e }) => {
      let t = e(y.bW)
      return null == t ? null : e(y.A6) ? "full" : t.mode
    })
    function V(e) {
      let t,
        n,
        r,
        o,
        s,
        c,
        u,
        p,
        f,
        b,
        g,
        v,
        x,
        w,
        y,
        I,
        L,
        _,
        U,
        F,
        B,
        O = (0, a.c)(128),
        {
          animateLayout: G,
          animateExit: K,
          animatePosition: V,
          animateWidth: q,
          closeButtonTabIndex: X,
          controller: Y,
          disabled: Z,
          dragActivator: J,
          isActive: Q,
          isClosable: ee,
          isRenaming: et,
          layoutTransition: en,
          targetWidth: el,
          onActivate: ea,
          onRenamingChange: er,
          shortcutHint: ei,
          tab: eo,
          tabButtonProps: es,
          trailingDecoration: ed,
        } = e,
        ec = void 0 === J ? "container" : J,
        eu = (0, h.gh)(m.GD),
        eh = (0, h.Ul)(E.aY),
        ep = (0, h.Ul)(H),
        ef = null != ep
      O[0] !== eo || O[1] !== ef ? ((t = ef && (0, R.QI)(eo)), (O[0] = eo), (O[1] = ef), (O[2] = t)) : (t = O[2])
      let em = t,
        eb = (0, d.useContext)(S.y),
        eg = (0, j.tF)(),
        {
          accessibleStatus: ev,
          highlightedIcon: ex,
          icon: ew,
          isHighlighted: ey,
          isLabel: eI,
          isPreview: eS,
          isSuspended: ej,
          statusContent: eT,
          tabId: eC,
          title: ek,
          titleContent: eP,
          tooltip: eE,
          trailingContent: eA,
        } = eo,
        eN = (0, h._U)(A.TN, eC)
      O[3] !== Y || O[4] !== eS || O[5] !== eu || O[6] !== eC
        ? ((n = () => {
            eS && Y.pinTab(eu, eC)
          }),
          (O[3] = Y),
          (O[4] = eS),
          (O[5] = eu),
          (O[6] = eC),
          (O[7] = n))
        : (n = O[7])
      let eW = n
      O[8] !== eW || O[9] !== eu || O[10] !== eo || O[11] !== ep
        ? ((r = () => {
            ;(eW(), (0, k.$)(eu, "tab_double_click", () => (0, P.xO)(eu, eo, "full" === ep ? "split" : "full")))
          }),
          (O[8] = eW),
          (O[9] = eu),
          (O[10] = eo),
          (O[11] = ep),
          (O[12] = r))
        : (r = O[12])
      let eL = r
      O[13] !== er || O[14] !== eo.onRename
        ? ((o =
            null == eo.onRename
              ? void 0
              : () => {
                  ;((0, W.AI)(), er(!0))
                }),
          (O[13] = er),
          (O[14] = eo.onRename),
          (O[15] = o))
        : (o = O[15])
      let e_ = o,
        eM = !em
      O[16] !== ek ? ((s = (0, C.io)(ek)), (O[16] = ek), (O[17] = s)) : (s = O[17])
      let e$ = ef ? void 0 : eE
      O[18] !== ex ||
      O[19] !== ew ||
      O[20] !== Q ||
      O[21] !== ey ||
      O[22] !== eI ||
      O[23] !== eS ||
      O[24] !== ej ||
      O[25] !== eM ||
      O[26] !== s ||
      O[27] !== e$ ||
      O[28] !== eC ||
      O[29] !== eP
        ? ((c = {
            showsTabChrome: eM,
            id: eC,
            className: "w-full",
            highlightedIcon: ex,
            icon: ew,
            isActive: Q,
            isHighlighted: ey,
            isLabel: eI,
            isPreview: eS,
            isSuspended: ej,
            title: s,
            titleContent: eP,
            tooltip: e$,
          }),
          (O[18] = ex),
          (O[19] = ew),
          (O[20] = Q),
          (O[21] = ey),
          (O[22] = eI),
          (O[23] = eS),
          (O[24] = ej),
          (O[25] = eM),
          (O[26] = s),
          (O[27] = e$),
          (O[28] = eC),
          (O[29] = eP),
          (O[30] = c))
        : (c = O[30])
      let eR = c
      O[31] !== Y || O[32] !== eu || O[33] !== eC
        ? ((u = () => Y.closeTab(eu, eC)), (O[31] = Y), (O[32] = eu), (O[33] = eC), (O[34] = u))
        : (u = O[34])
      let eD = !eN
      ;(O[35] !== eT || O[36] !== eA
        ? ((p = null == eT ? eA : (0, l.jsxs)(l.Fragment, { children: [eT, eA] })),
          (O[35] = eT),
          (O[36] = eA),
          (O[37] = p))
        : (p = O[37]),
        O[38] !== eR || O[39] !== ee || O[40] !== ei || O[41] !== u || O[42] !== eD || O[43] !== p
          ? ((f = {
              ...eR,
              isClosable: ee,
              onClose: u,
              showsTabChrome: !0,
              showCloseButton: eD,
              shortcutHint: ei,
              trailingContent: p,
            }),
            (O[38] = eR),
            (O[39] = ee),
            (O[40] = ei),
            (O[41] = u),
            (O[42] = eD),
            (O[43] = p),
            (O[44] = f))
          : (f = O[44]))
      let eU = f
      O[45] !== eR || O[46] !== eU
        ? ((b = (e) =>
            (0, l.jsx)(D.$, { ...(e ? eU : eR), className: e ? "w-full bg-surface" : "w-full", isDragging: !0 })),
          (O[45] = eR),
          (O[46] = eU),
          (O[47] = b))
        : (b = O[47])
      let eF = b
      O[48] !== Y || O[49] !== eF || O[50] !== eC
        ? ((g = { controller: Y, kind: "app-shell-tab", renderLabel: eF, tabId: eC }),
          (O[48] = Y),
          (O[49] = eF),
          (O[50] = eC),
          (O[51] = g))
        : (g = O[51])
      let eB = Z || eh || eI
      O[52] !== g || O[53] !== eB || O[54] !== eo.dndId
        ? ((v = { data: g, disabled: eB, id: eo.dndId, strategy: i.m$, transition: null }),
          (O[52] = g),
          (O[53] = eB),
          (O[54] = eo.dndId),
          (O[55] = v))
        : (v = O[55])
      let {
          attributes: eO,
          index: eG,
          isDragging: eK,
          listeners: ez,
          setActivatorNodeRef: eH,
          setNodeRef: eV,
        } = (0, i.gl)(v),
        eq = eg ? ed : null
      O[56] !== e_ || O[57] !== Y || O[58] !== eu || O[59] !== eo
        ? ((x = () => (0, N.B)({ scope: eu, controller: Y, onBeginRename: e_, tab: eo })),
          (O[56] = e_),
          (O[57] = Y),
          (O[58] = eu),
          (O[59] = eo),
          (O[60] = x))
        : (x = O[60])
      let eX = "container" === ec ? eH : void 0
      O[61] !== eO || O[62] !== ec || O[63] !== ez
        ? ((w = "container" === ec ? { ...eO, ...ez } : void 0), (O[61] = eO), (O[62] = ec), (O[63] = ez), (O[64] = w))
        : (w = O[64])
      let eY = !eg
      O[65] !== Y || O[66] !== ea || O[67] !== eu || O[68] !== eC
        ? ((y = ea ?? (() => Y.activateTab(eu, eC))),
          (O[65] = Y),
          (O[66] = ea),
          (O[67] = eu),
          (O[68] = eC),
          (O[69] = y))
        : (y = O[69])
      let eZ = ef ? eL : void 0,
        eJ = "tab" === ec ? eH : void 0
      ;(O[70] !== ec || O[71] !== ez || O[72] !== es
        ? ((I = "tab" === ec ? { ...ez, ...es } : es), (O[70] = ec), (O[71] = ez), (O[72] = es), (O[73] = I))
        : (I = O[73]),
        O[74] !== et ||
        O[75] !== er ||
        O[76] !== eo.onRename ||
        O[77] !== eo.renamePlaceholder ||
        O[78] !== eo.renameValue
          ? ((L =
              null != eo.onRename && et
                ? {
                    onFinishRenaming: () => er(!1),
                    onRename: eo.onRename,
                    renamePlaceholder: eo.renamePlaceholder,
                    renameValue: eo.renameValue,
                  }
                : void 0),
            (O[74] = et),
            (O[75] = er),
            (O[76] = eo.onRename),
            (O[77] = eo.renamePlaceholder),
            (O[78] = eo.renameValue),
            (O[79] = L))
          : (L = O[79]),
        O[80] !== ev ||
        O[81] !== e_ ||
        O[82] !== X ||
        O[83] !== Z ||
        O[84] !== eK ||
        O[85] !== eW ||
        O[86] !== eU ||
        O[87] !== eX ||
        O[88] !== w ||
        O[89] !== eY ||
        O[90] !== y ||
        O[91] !== eZ ||
        O[92] !== eJ ||
        O[93] !== I ||
        O[94] !== L ||
        O[95] !== eo.onTabClick
          ? ((_ = (0, l.jsx)(D.$, {
              ...eU,
              accessibleStatus: ev,
              activatorRef: eX,
              activatorProps: w,
              closeButtonTabIndex: X,
              disabled: Z,
              isClosing: eY,
              isDragging: eK,
              onActivate: y,
              onBeginRename: e_,
              onDoubleClick: eW,
              onDoubleClickAction: eZ,
              onTabClick: eo.onTabClick,
              tabActivatorRef: eJ,
              tabActivatorProps: I,
              rename: L,
            })),
            (O[80] = ev),
            (O[81] = e_),
            (O[82] = X),
            (O[83] = Z),
            (O[84] = eK),
            (O[85] = eW),
            (O[86] = eU),
            (O[87] = eX),
            (O[88] = w),
            (O[89] = eY),
            (O[90] = y),
            (O[91] = eZ),
            (O[92] = eJ),
            (O[93] = I),
            (O[94] = L),
            (O[95] = eo.onTabClick),
            (O[96] = _))
          : (_ = O[96]),
        O[97] !== x || O[98] !== _
          ? ((U = (0, l.jsx)(T.t, { menuShortcuts: !0, getItems: x, children: _ })),
            (O[97] = x),
            (O[98] = _),
            (O[99] = U))
          : (U = O[99]),
        O[100] !== K ||
        O[101] !== G ||
        O[102] !== V ||
        O[103] !== q ||
        O[104] !== Y.panelId ||
        O[105] !== Z ||
        O[106] !== eG ||
        O[107] !== Q ||
        O[108] !== eK ||
        O[109] !== en ||
        O[110] !== eV ||
        O[111] !== eq ||
        O[112] !== U ||
        O[113] !== eC ||
        O[114] !== el
          ? ((F = (0, l.jsx)(z, {
              id: eC,
              ref: eV,
              stripId: Y.panelId,
              disabled: Z,
              isActive: Q,
              isDragging: eK,
              animatePosition: V,
              animateLayout: G,
              animateExit: K,
              animateWidth: q,
              targetWidth: el,
              layoutTransition: en,
              layoutDependency: eG,
              trailingDecoration: eq,
              children: U,
            })),
            (O[100] = K),
            (O[101] = G),
            (O[102] = V),
            (O[103] = q),
            (O[104] = Y.panelId),
            (O[105] = Z),
            (O[106] = eG),
            (O[107] = Q),
            (O[108] = eK),
            (O[109] = en),
            (O[110] = eV),
            (O[111] = eq),
            (O[112] = U),
            (O[113] = eC),
            (O[114] = el),
            (O[115] = F))
          : (F = O[115]))
      let eQ = F
      return (
        O[116] !== Y ||
        O[117] !== Z ||
        O[118] !== Q ||
        O[119] !== eI ||
        O[120] !== eg ||
        O[121] !== et ||
        O[122] !== eo ||
        O[123] !== eb?.dragState ||
        O[124] !== eQ ||
        O[125] !== em ||
        O[126] !== ef
          ? ((B = ef
              ? (0, l.jsx)(M, {
                  disabled: !em || Z || !eg || et || eI || eb?.dragState != null,
                  dndId: eo.dndId,
                  isActive: Q,
                  thumbnail: (0, l.jsx)($.G, { controller: Y, tab: eo }),
                  children: eQ,
                })
              : eQ),
            (O[116] = Y),
            (O[117] = Z),
            (O[118] = Q),
            (O[119] = eI),
            (O[120] = eg),
            (O[121] = et),
            (O[122] = eo),
            (O[123] = eb?.dragState),
            (O[124] = eQ),
            (O[125] = em),
            (O[126] = ef),
            (O[127] = B))
          : (B = O[127]),
        B
      )
    }
    var q = n("jEN2"),
      X = n("Fx3v"),
      Y = n("BzS0")
    let Z = (e) => e()
    var J = n("JyQW"),
      Q = n("gLTP"),
      ee = n("ho10"),
      et = n("bVeK"),
      en = n("yC2B"),
      el = n("jDEJ"),
      ea = n("nsuH"),
      er = n("YdMv")
    n("fI0l")
    var ei = n("TpEm"),
      eo = n("TL6G")
    let es = (0, d.createContext)({ hoveredTabId: null, focusedTabId: null })
    function ed(e) {
      let t,
        n,
        r,
        i,
        o,
        s,
        c,
        u,
        h,
        p = (0, a.c)(16)
      p[0] !== e ? (({ children: t, ...n } = e), (p[0] = e), (p[1] = t), (p[2] = n)) : ((t = p[1]), (n = p[2]))
      let [f, m] = (0, d.useState)(null),
        [b, g] = (0, d.useState)(null)
      return (
        p[3] !== b || p[4] !== f
          ? ((r = { hoveredTabId: f, focusedTabId: b }), (p[3] = b), (p[4] = f), (p[5] = r))
          : (r = p[5]),
        p[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (e) => m(eu(e.target))),
            (o = () => m(null)),
            (s = (e) => g(eu(e.target))),
            (c = (e) => g(e.currentTarget.contains(e.relatedTarget) ? eu(e.relatedTarget) : null)),
            (p[6] = i),
            (p[7] = o),
            (p[8] = s),
            (p[9] = c))
          : ((i = p[6]), (o = p[7]), (s = p[8]), (c = p[9])),
        p[10] !== t || p[11] !== n
          ? ((u = (0, l.jsx)("div", {
              ...n,
              onPointerOver: i,
              onPointerLeave: o,
              onFocusCapture: s,
              onBlurCapture: c,
              children: t,
            })),
            (p[10] = t),
            (p[11] = n),
            (p[12] = u))
          : (u = p[12]),
        p[13] !== r || p[14] !== u
          ? ((h = (0, l.jsx)(es, { value: r, children: u })), (p[13] = r), (p[14] = u), (p[15] = h))
          : (h = p[15]),
        h
      )
    }
    function ec(e) {
      let t,
        n,
        r,
        i = (0, a.c)(9),
        { tabId: o, nextTabId: s } = e,
        { hoveredTabId: c, focusedTabId: u } = (0, d.useContext)(es)
      return (
        i[0] !== u || i[1] !== c || i[2] !== s || i[3] !== o
          ? ((t = [o, s].some((e) => e === c || e === u) && "invisible"),
            (i[0] = u),
            (i[1] = c),
            (i[2] = s),
            (i[3] = o),
            (i[4] = t))
          : (t = i[4]),
        i[5] !== t
          ? ((n = (0, U.A)("h-3 w-px shrink-0 end-0 absolute bg-border", t)), (i[5] = t), (i[6] = n))
          : (n = i[6]),
        i[7] !== n
          ? ((r = (0, l.jsx)("div", { "aria-hidden": !0, className: n })), (i[7] = n), (i[8] = r))
          : (r = i[8]),
        r
      )
    }
    function eu(e) {
      return e instanceof Element ? (e.closest("[data-app-shell-tab-controller]")?.dataset.tabId ?? null) : null
    }
    function eh(e) {
      let t,
        n,
        r,
        i,
        o,
        s,
        c,
        u,
        h,
        f,
        m,
        b,
        g,
        v,
        x,
        y,
        I,
        S,
        j,
        T,
        C,
        k,
        P,
        E,
        A,
        N,
        W,
        _,
        M,
        $,
        R,
        F,
        K,
        z,
        H,
        V,
        q,
        es,
        eu,
        eh,
        eg,
        ev,
        ex = (0, a.c)(148),
        {
          id: ew,
          className: ey,
          height: eI,
          activeTabId: eS,
          pinnedTab: ej,
          tabs: eT,
          label: eC,
          before: ek,
          after: eP,
          afterSticky: eE,
          focusArea: eA,
          scrollTabsWithWheel: eN,
          scrollerKey: eW,
          scrollerRef: eL,
          contentRef: e_,
          onScrollLeftChange: eM,
          isDragging: e$,
          keyboardNavigationDisabled: eR,
          reducedMotion: eD,
          onActivateTab: eU,
          onCloseTab: eF,
          onCloseFocusFallback: eB,
          startInstantTransition: eO,
        } = e,
        [eG, eK] = (0, d.useState)(!1),
        ez = (0, d.useRef)(null)
      ex[0] !== eO
        ? ((t = (e) => {
            null != eO
              ? eO(e)
              : (eK(!0),
                e(),
                null != ez.current && cancelAnimationFrame(ez.current),
                (ez.current = requestAnimationFrame(() => {
                  ;((ez.current = null), eK(!1))
                })))
          }),
          (ex[0] = eO),
          (ex[1] = t))
        : (t = ex[1])
      let eH = (0, w.K)(t)
      ;(ex[2] === Symbol.for("react.memo_cache_sentinel")
        ? ((n = () => () => {
            null != ez.current && cancelAnimationFrame(ez.current)
          }),
          (r = []),
          (ex[2] = n),
          (ex[3] = r))
        : ((n = ex[2]), (r = ex[3])),
        (0, d.useLayoutEffect)(n, r))
      let eV = !eD && !(null == eO && eG),
        eq = (0, p.A)()
      ex[4] !== eq.locale ? ((i = (0, en.b)(eq.locale)), (ex[4] = eq.locale), (ex[5] = i)) : (i = ex[5])
      let eX = i,
        eY = (0, d.useRef)(null),
        eZ = (0, d.useRef)(null),
        eJ = (0, d.useRef)(null),
        eQ = (0, d.useRef)(null),
        e0 = (0, d.useRef)(!1),
        [e1, e2] = (0, d.useState)(null)
      ex[6] !== e1 || ex[7] !== eH
        ? ((o = () => {
            if (e0.current) return
            let e = eJ.current,
              t = e?.parentElement,
              n = e?.nextElementSibling
            if (null == e || null == t || !e.isConnected) return
            let l = parseFloat(getComputedStyle(t).width)
            if (!(l > 0)) return
            let a = Math.round(l - (n instanceof HTMLElement ? parseFloat(getComputedStyle(n).width) : 0))
            Number.isFinite(a) && (null == e1 ? eH(() => e2(a)) : e1 !== a && e2(a))
          }),
          (ex[6] = e1),
          (ex[7] = eH),
          (ex[8] = o))
        : (o = ex[8])
      let e5 = (0, w.K)(o),
        e3 = (0, d.useRef)(!1)
      ex[9] !== e5
        ? ((s = () => {
            e3.current ||
              ((e3.current = !0),
              queueMicrotask(() => {
                ;((e3.current = !1), (0, ee.flushSync)(e5))
              }))
          }),
          (ex[9] = e5),
          (ex[10] = s))
        : (s = ex[10])
      let e4 = (0, w.K)(s),
        e6 = (0, ea.wY)(e4),
        e7 = (0, ea.wY)(e4),
        e8 = (0, ea.wY)(e4)
      ex[11] !== e6 || ex[12] !== e5 || ex[13] !== eH
        ? ((c = (e) => {
            ;(null != e && ((e0.current = eQ.current === e), (eQ.current = e)),
              (eJ.current = e),
              null != e && e0.current
                ? queueMicrotask(() => {
                    eJ.current === e &&
                      eH(() => {
                        ;((e0.current = !1), e5())
                      })
                  })
                : e5(),
              e6(e))
          }),
          (ex[11] = e6),
          (ex[12] = e5),
          (ex[13] = eH),
          (ex[14] = c))
        : (c = ex[14])
      let e9 = (0, w.K)(c),
        [te, tt] = (0, d.useState)(null),
        tn = null != te,
        tl = eV && !e$,
        ta = tl && !tn,
        [tr, ti] = (0, d.useState)(null),
        to = eT.find((e) => e.canRename && e.id === tr?.id && e.key === tr.key)?.id ?? null,
        [ts, td] = (0, d.useState)(eT.length)
      ex[15] !== eW || ex[16] !== eT.length
        ? ((u = { count: eT.length, isOpening: !1, scrollerKey: eW }),
          (ex[15] = eW),
          (ex[16] = eT.length),
          (ex[17] = u))
        : (u = ex[17])
      let [tc, tu] = (0, d.useState)(u)
      ex[18] !== te
        ? ((h = () => {
            null != te && tt(null)
          }),
          (ex[18] = te),
          (ex[19] = h))
        : (h = ex[19])
      let th = (0, d.useEffectEvent)(h)
      ex[20] === Symbol.for("react.memo_cache_sentinel")
        ? ((f = () => {
            tt(null)
          }),
          (ex[20] = f))
        : (f = ex[20])
      let tp = (0, d.useEffectEvent)(f)
      ;(ex[21] !== tp || ex[22] !== eX || ex[23] !== tn || ex[24] !== th
        ? ((m = () => {
            if (tn && null != eZ.current)
              return (function (e, t, n, l) {
                let a,
                  r = e.ownerDocument,
                  i = r.defaultView
                if (null == i) return () => {}
                let o = e.closest("header[data-app-shell-titlebar]") ?? e,
                  s = new AbortController(),
                  d = { capture: !0, passive: !0, signal: s.signal },
                  c = () => {
                    ;(i.clearTimeout(a), (a = void 0))
                  },
                  u = () => {
                    null == a && (a = i.setTimeout(n, 300))
                  },
                  h = () => {
                    ;(c(), l())
                  },
                  p = (e) => {
                    let n = o.getBoundingClientRect(),
                      l = n.height / o.offsetHeight,
                      a = 60 * l
                    e.clientX >= n.left - ("rtl" === t ? a : 0) &&
                    e.clientX < n.right + ("ltr" === t ? a : 0) &&
                    e.clientY >= n.top &&
                    e.clientY < n.bottom + 40 * l
                      ? c()
                      : u()
                  }
                ;(r.addEventListener("pointermove", p, d),
                  r.addEventListener("pointerover", p, d),
                  r.addEventListener(
                    "pointerout",
                    (e) => {
                      null == e.relatedTarget && u()
                    },
                    d,
                  ),
                  r.addEventListener(
                    "pointerdown",
                    (t) => {
                      ;(c(), (t.target instanceof Node && e.contains(t.target)) || l())
                    },
                    d,
                  ),
                  r.addEventListener("keydown", h, d),
                  r.addEventListener("wheel", h, d),
                  r.addEventListener("pointercancel", h, d))
                {
                  let e = eo.O1.subscribe("electron-window-focus-changed", ({ isFocused: e }) => {
                    e || h()
                  })
                  s.signal.addEventListener("abort", e, { once: !0 })
                }
                return () => {
                  ;(c(), s.abort())
                }
              })(eZ.current, eX, th, tp)
          }),
          (ex[21] = tp),
          (ex[22] = eX),
          (ex[23] = tn),
          (ex[24] = th),
          (ex[25] = m))
        : (m = ex[25]),
        ex[26] !== eX || ex[27] !== tn ? ((b = [eX, tn]), (ex[26] = eX), (ex[27] = tn), (ex[28] = b)) : (b = ex[28]),
        (0, d.useEffect)(m, b),
        ex[29] !== te?.stripWidth
          ? ((g = (e, t) => {
              let n = te?.stripWidth
              null != n && t.offsetWidth !== n && tt(null)
            }),
            (ex[29] = te?.stripWidth),
            (ex[30] = g))
          : (g = ex[30]))
      let tf = (0, ea.wY)(g),
        tm = (e) => {
          if (
            0 === e.button &&
            e.target instanceof Element &&
            (eY.current?.contains(e.target) ||
              (!(e.ctrlKey && (0, el.Z)()) && null != e.target.closest('[role="tab"]')))
          )
            return
          if (
            null != to ||
            !(e.target instanceof Element) ||
            (1 !== e.button && (0 !== e.button || null == e.target.closest("[data-app-shell-tab-close-button]")))
          )
            return void tt(null)
          let t = e.target.closest("[data-app-shell-tab-controller]"),
            n = eT.findIndex((e) => e.isClosable && e.id === t?.dataset.tabId),
            l = eT[n]
          if (null == t || null == l) return void tt(null)
          let a =
            te ??
            (function (e, t, n, l) {
              let a = t.parentElement,
                r = t.closest("[data-app-shell-tab-strip-controller]"),
                i = r?.parentElement
              if (null == a || null == r || null == i) return null
              let o = parseFloat(getComputedStyle(t).width)
              if (null != l && o < l - 1) return null
              let s = parseFloat(getComputedStyle(a).paddingInlineStart),
                d = Math.abs(r.scrollLeft)
              return {
                count: n,
                leadingSpace: s,
                pendingClose: null,
                scrollerExtraWidth: Math.max(0, parseFloat(getComputedStyle(r).width) + d - (n * o + s)),
                scrollOffset: d,
                scrollWidth: r.scrollWidth,
                stripWidth: e.offsetWidth,
                width: o,
              }
            })(e.currentTarget, t, eT.length, tc.isOpening ? tI : null)
          if (null == a) return
          let r = Math.abs(t.closest("[data-app-shell-tab-strip-controller]")?.scrollLeft ?? 0)
          tt({ ...a, pendingClose: { key: l.key, wasLast: n === eT.length - 1, width: tk }, scrollOffset: r })
        }
      if (eT.length > 0 && te?.pendingClose != null && !eT.some((e) => e.key === te.pendingClose?.key)) {
        let e = te.pendingClose.wasLast && te.leadingSpace + te.pendingClose.width >= te.scrollOffset,
          t = te.width
        ;(e &&
          (t = Math.min(240, (eT.length * t + te.pendingClose.width + te.leadingSpace - te.scrollOffset) / eT.length)),
          tt({
            ...te,
            count: e ? eT.length : te.count,
            width: t,
            leadingSpace: e ? te.scrollOffset : te.leadingSpace + (te.pendingClose.wasLast ? te.pendingClose.width : 0),
            pendingClose: null,
          }))
      }
      if (eT.length !== tc.count || eW !== tc.scrollerKey) {
        let e = eT.length > tc.count
        ;(tu({ count: eT.length, isOpening: e, scrollerKey: eW }), (e || eW !== tc.scrollerKey) && tt(null))
      }
      ;(tn && (e$ || eR) && tt(null),
        (eT.length > ts || eW !== tc.scrollerKey) && td(eT.length),
        0 === eT.length && tn && tt(null))
      let tb = !tc.isOpening && eT.length < ts ? G : O.JK,
        tg = tb.duration
      ex[31] !== tb.ease ? ((v = tb.ease.join(",")), (ex[31] = tb.ease), (ex[32] = v)) : (v = ex[32])
      let tv = `${tg}s cubic-bezier(${v})`,
        tx = e1 ?? 0,
        tw = eT.length
      null != to && tx < 160 * tw && ((tx -= 160), (tw -= 1))
      let ty = null == e1 || tn || (!tc.isOpening && eT.length < ts) || tx < 90 * tw,
        tI = null == e1 ? 240 : Math.max(90, Math.min(240, tx / Math.max(1, tw))),
        {
          width: tS,
          leadingSpace: tj,
          scrollOffset: tT,
          scrollerExtraWidth: tC,
        } = te ?? { width: tI, leadingSpace: 0, scrollOffset: 0, scrollerExtraWidth: 0 },
        tk = Math.max(90, tS),
        tP = Math.max(160, tk),
        tE = eT.length * tk + (null == to ? 0 : tP - tk) + tj - tT,
        tA = null == e1 || Math.round(tE) > e1 || tT > tj,
        tN = null == te ? 0 : Math.max(Math.max(eT.length, te.count) * tS, te.scrollWidth),
        tW = Math.max(0, tE + tC),
        tL = tl && te?.pendingClose == null
      ex[33] !== ej || ex[34] !== eT
        ? ((x = null == ej ? eT : [ej, ...eT]), (ex[33] = ej), (ex[34] = eT), (ex[35] = x))
        : (x = ex[35])
      let t_ = x
      if (ex[36] !== eS || ex[37] !== t_) {
        let e
        ;(ex[39] !== eS
          ? ((e = (e) => !e.disabled && ("selected" in e ? e.selected : eS === e.id)), (ex[39] = eS), (ex[40] = e))
          : (e = ex[40]),
          (y = t_.find(e)),
          (ex[36] = eS),
          (ex[37] = t_),
          (ex[38] = y))
      } else y = ex[38]
      let tM = y
      ex[41] !== ej || ex[42] !== tM || ex[43] !== t_
        ? ((I = tM ?? (ej && t_.find(eb))), (ex[41] = ej), (ex[42] = tM), (ex[43] = t_), (ex[44] = I))
        : (I = ex[44])
      let t$ = I
      ex[45] !== t_ ? ((S = t_.map(em).join(" ")), (ex[45] = t_), (ex[46] = S)) : (S = ex[46])
      let tR = S,
        [tD, tU] = (0, d.useState)({
          availableTabWidth: e1,
          count: eT.length,
          targetTabWidth: tI,
          tabScrollerWidth: tW,
          renamingTabId: to,
          animate: !1,
        })
      ;(tD.availableTabWidth !== e1 ||
        tD.count !== eT.length ||
        tD.targetTabWidth !== tI ||
        tD.tabScrollerWidth !== tW ||
        tD.renamingTabId !== to) &&
        tU({
          availableTabWidth: e1,
          count: eT.length,
          targetTabWidth: tI,
          tabScrollerWidth: tW,
          renamingTabId: to,
          animate: tD.availableTabWidth === e1,
        })
      let tF = tD.animate && (ta || tL)
      ex[47] !== tf ? ((j = (0, L.P)(eZ, tf)), (ex[47] = tf), (ex[48] = j)) : (j = ex[48])
      let tB =
          "toolbar" === (void 0 === eI ? "toolbar" : eI)
            ? "h-[var(--app-shell-header-height,var(--height-toolbar))]"
            : "h-toolbar-pane",
        tO = ey ?? "gap-1"
      ;(ex[49] !== tB || ex[50] !== tO
        ? ((T = (0, U.A)(
            "relative isolate flex w-full min-w-0 shrink-0 items-center bg-transparent ps-2 [contain:layout_paint] select-none",
            tB,
            tO,
          )),
          (ex[49] = tB),
          (ex[50] = tO),
          (ex[51] = T))
        : (T = ex[51]),
        ex[52] === Symbol.for("react.memo_cache_sentinel")
          ? ((C = () => {
              tt(null)
            }),
            (ex[52] = C))
          : (C = ex[52]),
        ex[53] !== eX ||
        ex[54] !== eR ||
        ex[55] !== eU ||
        ex[56] !== eB ||
        ex[57] !== eF ||
        ex[58] !== eO ||
        ex[59] !== t_
          ? ((k = (e) => {
              ;(tt(null),
                e.defaultPrevented ||
                  eR ||
                  (function ({
                    items: e,
                    direction: t,
                    event: n,
                    onActivateTab: l,
                    onCloseTab: a,
                    onCloseFocusFallback: r,
                    startTransition: i = Z,
                  }) {
                    let o
                    if (
                      n.defaultPrevented ||
                      (0, X.r)(n) ||
                      !["ArrowLeft", "ArrowRight", "Home", "End", "Delete"].includes(n.key) ||
                      !(n.target instanceof HTMLButtonElement) ||
                      "tab" !== n.target.getAttribute("role")
                    )
                      return
                    if ("Delete" === n.key) {
                      let t = n.target.id,
                        l = e.find((e) => (0, Y._9)(e.key) === t)
                      if (null != l && "isClosable" in l && l.isClosable) {
                        let e = n.currentTarget
                        ;(a(l.id),
                          n.preventDefault(),
                          requestAnimationFrame(() => {
                            if (!e.isConnected) return void r?.()
                            let t = Array.from(e.querySelectorAll('[role="tab"]:not(:disabled)')).filter(
                                (e) => null == e.closest("[inert]"),
                              ),
                              n = t.find((e) => "true" === e.getAttribute("aria-selected")) ?? t[0]
                            null != n ? n.focus({ preventScroll: !0 }) : r?.()
                          }))
                      }
                      return
                    }
                    let s = Array.from(n.currentTarget.querySelectorAll('[role="tab"]:not(:disabled)')).filter(
                        (e) => null == e.closest("[inert]"),
                      ),
                      d = s.indexOf(n.target)
                    o =
                      "Home" === n.key
                        ? 0
                        : "End" === n.key
                          ? s.length - 1
                          : (d +
                              (("ArrowRight" === n.key && "ltr" === t) || ("ArrowLeft" === n.key && "rtl" === t)
                                ? 1
                                : -1) +
                              s.length) %
                            s.length
                    let c = s[o]
                    if (null != c && c !== n.target) {
                      let t = e.find((e) => (0, Y._9)(e.key) === c.id)
                      null != t &&
                        i(() => {
                          ;(c.focus(), "onActivate" in t ? t.onActivate() : l(t.id))
                        })
                    }
                    n.preventDefault()
                  })({
                    items: t_,
                    direction: eX,
                    event: e,
                    onActivateTab: eU,
                    onCloseTab: eF,
                    onCloseFocusFallback: eB,
                    startTransition: eO,
                  }))
            }),
            (ex[53] = eX),
            (ex[54] = eR),
            (ex[55] = eU),
            (ex[56] = eB),
            (ex[57] = eF),
            (ex[58] = eO),
            (ex[59] = t_),
            (ex[60] = k))
          : (k = ex[60]),
        ex[61] !== eC || ex[62] !== tR
          ? ((P =
              tR.length > 0
                ? (0, l.jsx)("div", {
                    "aria-label": eC,
                    "aria-owns": tR,
                    className: "sr-only",
                    "aria-orientation": "horizontal",
                    role: "tablist",
                  })
                : null),
            (ex[61] = eC),
            (ex[62] = tR),
            (ex[63] = P))
          : (P = ex[63]),
        ex[64] !== t$ || ex[65] !== ej
          ? ((E =
              null != ej &&
              (0, l.jsxs)(l.Fragment, {
                children: [
                  (0, l.jsx)(D.$, {
                    id: ej.key,
                    "data-app-shell-focus-area": "main",
                    style: { minWidth: ej.rename ? 160 : 90, maxWidth: 240 },
                    icon: ej.content,
                    title: ej.title,
                    trailingActions: ej.trailingActions,
                    rename: ej.rename,
                    onDoubleClickAction: ej.onBeginRename,
                    isActive: ej.selected,
                    disabled: ej.disabled,
                    activateOnClick: !0,
                    onActivate: ej.onActivate,
                    tabActivatorProps: {
                      id: (0, Y._9)(ej.key),
                      "aria-controls": (0, Y.Ii)(ej.key),
                      tabIndex: t$ === ej ? 0 : -1,
                      title: ej.title,
                    },
                  }),
                  (0, l.jsx)(J.m, {
                    content: ej.chevronLabel,
                    openDelay: 250,
                    children: (0, l.jsx)(ei.P, {
                      "aria-label": ej.chevronLabel,
                      color: "ghost",
                      "data-app-shell-focus-area": "main",
                      uniform: !0,
                      onMouseDown: ep,
                      onClick: ej.onChevronClick,
                      children: (0, l.jsx)(et.uM3, { className: "rtl:rotate-180" }),
                    }),
                  }),
                ],
              })),
            (ex[64] = t$),
            (ex[65] = ej),
            (ex[66] = E))
          : (E = ex[66]),
        ex[67] !== e_ || ex[68] !== e7
          ? ((A = (0, L.P)(e_, e7)), (ex[67] = e_), (ex[68] = e7), (ex[69] = A))
          : (A = ex[69]))
      let tG = B.P,
        tK = eN && ty && !e$ ? er.M : void 0
      ex[70] !== eL || ex[71] !== e9 || ex[72] !== tK
        ? ((N = (0, L.P)(eL, e9, tK)), (ex[70] = eL), (ex[71] = e9), (ex[72] = tK), (ex[73] = N))
        : (N = ex[73])
      let tz = tn || void 0,
        tH = ty ? "overflow-x-auto overflow-y-hidden" : "overflow-clip",
        tV = tA && "horizontal-scroll-fade-mask [--edge-fade-distance:--spacing(10)]"
      ;(ex[74] !== tH || ex[75] !== tV
        ? ((W = (0, U.A)(
            "relative isolate hide-scrollbar flex h-full min-w-0 flex-initial scroll-px-1 items-center [contain:layout_paint]",
            tH,
            tV,
          )),
          (ex[74] = tH),
          (ex[75] = tV),
          (ex[76] = W))
        : (W = ex[76]),
        ex[77] !== tW ? ((_ = { width: tW }), (ex[77] = tW), (ex[78] = _)) : (_ = ex[78]),
        ex[79] !== tb || ex[80] !== tL || ex[81] !== tD.animate
          ? ((M = tD.animate && tL ? tb : { duration: 0 }),
            (ex[79] = tb),
            (ex[80] = tL),
            (ex[81] = tD.animate),
            (ex[82] = M))
          : (M = ex[82]))
      let tq = tn ? "none" : void 0
      ;(ex[83] !== tq ? (($ = { overflowAnchor: tq }), (ex[83] = tq), (ex[84] = $)) : ($ = ex[84]),
        ex[85] !== eM
          ? ((R = (e) => {
              eM?.(e.currentTarget.scrollLeft)
            }),
            (ex[85] = eM),
            (ex[86] = R))
          : (R = ex[86]))
      let tX = !ty && "max-w-full",
        tY = e$ ? "z-20" : "z-0"
      ex[87] !== tX || ex[88] !== tY
        ? ((F = (0, U.A)("relative flex w-max shrink-0 items-center", tX, tY)),
          (ex[87] = tX),
          (ex[88] = tY),
          (ex[89] = F))
        : (F = ex[89])
      let tZ = tD.animate && tL ? `min-width ${tv}, padding-inline-start ${tv}` : void 0
      ex[90] !== tj || ex[91] !== tN || ex[92] !== tZ
        ? ((K = { minWidth: tN, paddingInlineStart: tj, transition: tZ }),
          (ex[90] = tj),
          (ex[91] = tN),
          (ex[92] = tZ),
          (ex[93] = K))
        : (K = ex[93])
      let tJ = Q.N,
        tQ = tc.isOpening ? "opening" : void 0
      ex[94] !== ts || ex[95] !== eT.length || ex[96] !== eH
        ? ((z = () => {
            ts !== eT.length &&
              eH(() => {
                td(eT.length)
              })
          }),
          (ex[94] = ts),
          (ex[95] = eT.length),
          (ex[96] = eH),
          (ex[97] = z))
        : (z = ex[97])
      let t0 = eT.map((e, t) => {
        let n = eS === e.id,
          a = eT[t + 1],
          r = e.render({
            disabled: e.disabled,
            isActive: n,
            isClosable: e.isClosable,
            isRenaming: to === e.id,
            animateLayout: ta,
            animateExit: eV && !e$,
            animatePosition: eV && e$,
            animateWidth: tF,
            layoutTransition: tb,
            targetWidth: to === e.id ? tP : tk,
            onRenamingChange: (t) => {
              ;(t && tt(null), ti((n) => (t ? { id: e.id, key: e.key } : n?.id === e.id && n.key === e.key ? null : n)))
            },
            trailingDecoration: null == a || n || eS === a.id ? null : (0, l.jsx)(ec, { tabId: e.id, nextTabId: a.id }),
            tabButtonProps: {
              "aria-controls": (0, Y.Ii)(e.key),
              "aria-keyshortcuts": e.isClosable ? "Delete" : void 0,
              id: (0, Y._9)(e.key),
              tabIndex: t$ === e ? 0 : -1,
            },
          })
        return null == r ? null : (0, d.cloneElement)(r, { key: e.key })
      })
      ;(ex[98] !== tJ || ex[99] !== tQ || ex[100] !== z || ex[101] !== t0
        ? ((H = (0, l.jsx)(tJ, { custom: tQ, initial: !1, onExitComplete: z, children: t0 })),
          (ex[98] = tJ),
          (ex[99] = tQ),
          (ex[100] = z),
          (ex[101] = t0),
          (ex[102] = H))
        : (H = ex[102]),
        ex[103] !== F || ex[104] !== K || ex[105] !== H
          ? ((V = (0, l.jsx)("div", { className: F, role: "presentation", style: K, children: H })),
            (ex[103] = F),
            (ex[104] = K),
            (ex[105] = H),
            (ex[106] = V))
          : (V = ex[106]),
        ex[107] !== ew ||
        ex[108] !== eW ||
        ex[109] !== tG.div ||
        ex[110] !== N ||
        ex[111] !== tz ||
        ex[112] !== W ||
        ex[113] !== _ ||
        ex[114] !== M ||
        ex[115] !== $ ||
        ex[116] !== R ||
        ex[117] !== V
          ? ((q = (0, l.jsx)(
              tG.div,
              {
                ref: N,
                "data-app-shell-tab-strip-controller": ew,
                "data-app-shell-pointer-close-lock": tz,
                className: W,
                animate: _,
                initial: !1,
                transition: M,
                style: $,
                layoutScroll: !0,
                role: "presentation",
                onScroll: R,
                children: V,
              },
              eW,
            )),
            (ex[107] = ew),
            (ex[108] = eW),
            (ex[109] = tG.div),
            (ex[110] = N),
            (ex[111] = tz),
            (ex[112] = W),
            (ex[113] = _),
            (ex[114] = M),
            (ex[115] = $),
            (ex[116] = R),
            (ex[117] = V),
            (ex[118] = q))
          : (q = ex[118]),
        ex[119] !== eY || ex[120] !== e8
          ? ((es = (0, L.P)(eY, e8)), (ex[119] = eY), (ex[120] = e8), (ex[121] = es))
          : (es = ex[121]))
      let t1 = 0 === eT.length
      return (
        ex[122] !== e$ || ex[123] !== t1
          ? ((eu = (0, U.A)("flex shrink-0 items-center empty:ps-0", { "ps-1": t1, "pointer-events-none": e$ })),
            (ex[122] = e$),
            (ex[123] = t1),
            (ex[124] = eu))
          : (eu = ex[124]),
        ex[125] !== eE || ex[126] !== es || ex[127] !== eu
          ? ((eh = (0, l.jsx)("div", { ref: es, className: eu, children: eE })),
            (ex[125] = eE),
            (ex[126] = es),
            (ex[127] = eu),
            (ex[128] = eh))
          : (eh = ex[128]),
        ex[129] !== eA || ex[130] !== A || ex[131] !== q || ex[132] !== eh
          ? ((eg = (0, l.jsxs)("div", {
              ref: A,
              className: "flex h-full min-w-0 flex-1 items-center",
              "data-app-shell-focus-area": eA,
              children: [q, eh],
            })),
            (ex[129] = eA),
            (ex[130] = A),
            (ex[131] = q),
            (ex[132] = eh),
            (ex[133] = eg))
          : (eg = ex[133]),
        ex[134] !== ed ||
        ex[135] !== eP ||
        ex[136] !== ek ||
        ex[137] !== eX ||
        ex[138] !== tm ||
        ex[139] !== j ||
        ex[140] !== T ||
        ex[141] !== C ||
        ex[142] !== k ||
        ex[143] !== ef ||
        ex[144] !== P ||
        ex[145] !== E ||
        ex[146] !== eg
          ? ((ev = (0, l.jsxs)(ed, {
              ref: j,
              className: T,
              "data-app-shell-tab-row": !0,
              dir: eX,
              role: "presentation",
              onPointerCancel: C,
              onPointerDownCapture: tm,
              onKeyDown: k,
              onContextMenu: ef,
              children: [P, ek, E, eg, eP],
            })),
            (ex[134] = ed),
            (ex[135] = eP),
            (ex[136] = ek),
            (ex[137] = eX),
            (ex[138] = tm),
            (ex[139] = j),
            (ex[140] = T),
            (ex[141] = C),
            (ex[142] = k),
            (ex[143] = ef),
            (ex[144] = P),
            (ex[145] = E),
            (ex[146] = eg),
            (ex[147] = ev))
          : (ev = ex[147]),
        ev
      )
    }
    function ep(e) {
      return e.preventDefault()
    }
    function ef(e) {
      e.defaultPrevented && e.stopPropagation()
    }
    function em(e) {
      return (0, Y._9)(e.key)
    }
    function eb(e) {
      return !e.disabled
    }
    function eg(e) {
      let t,
        n,
        j,
        T,
        C,
        k,
        P,
        E,
        A,
        N,
        W,
        L,
        _,
        M = (0, a.c)(65),
        {
          activeTabId: $,
          after: R,
          afterSticky: D,
          before: U,
          className: F,
          controller: B,
          height: O,
          pinnedTab: G,
          scrollTabsWithWheel: K,
          tabs: z,
          workspaceReady: H,
        } = e,
        X = (0, h.gh)(m.GD),
        Z = (0, h.Ul)(g._),
        J = (0, h.Ul)(x.K),
        Q = (0, h.Ul)(y.af),
        ee = (0, p.A)(),
        et = (0, d.useContext)(S.y),
        en = (function () {
          let [e, t] = (0, u.C)(),
            n = (0, d.useRef)(-1)
          return (
            (0, d.useEffect)(() => {
              o.Gt.postRender(() =>
                o.Gt.postRender(() => {
                  t === n.current && (s.W.instantAnimations = !1)
                }),
              )
            }, [t]),
            (l) => {
              var a
              ;((a = () => {
                ;((s.W.instantAnimations = !0), e(), l(), (n.current = t + 1))
              }),
                c.i.current && ((c.i.current.isUpdating = !1), c.i.current.blockUpdate(), a && a()))
            }
          )
        })(),
        el = (0, b.Zj)("2163293173"),
        ea = (0, f.I)(),
        er = `app-shell-tab-strip:${B.panelId}`
      ;(M[0] !== B ? ((t = { controller: B, kind: "app-shell-tab-strip" }), (M[0] = B), (M[1] = t)) : (t = M[1]),
        M[2] !== er || M[3] !== t ? ((n = { id: er, data: t }), (M[2] = er), (M[3] = t), (M[4] = n)) : (n = M[4]))
      let { setNodeRef: ei } = (0, r.zM)(n),
        eo = (0, d.useRef)(null)
      M[5] !== B.scrollLeft$ || M[6] !== X
        ? ((j = (e) => {
            if (null == e) return
            let t = X.get(B.scrollLeft$)
            ;(eo.current?.node !== e || eo.current.scrollLeft !== t) &&
              (e.scrollLeft !== t && (e.scrollLeft = t), (eo.current = { node: e, scrollLeft: t }))
          }),
          (M[5] = B.scrollLeft$),
          (M[6] = X),
          (M[7] = j))
        : (j = M[7])
      let es = (0, w.K)(j)
      M[8] !== z ? ((T = z.map(ev)), (M[8] = z), (M[9] = T)) : (T = M[9])
      let ed = B.panelId
      if (M[10] !== B || M[11] !== Q || M[12] !== X || M[13] !== z || M[14] !== Z || M[15] !== H) {
        let e
        ;(M[17] !== B || M[18] !== Q || M[19] !== X || M[20] !== Z || M[21] !== H
          ? ((e = (e) => ({
              id: e.tabId,
              key: e.dndId,
              disabled: !H && !1 !== e.requiresWorkspaceReady,
              isClosable: (0, I.Bw)(e, Z),
              canRename: null != e.onRename,
              render: (t) =>
                (0, l.jsx)(V, {
                  ...t,
                  closeButtonTabIndex: -1,
                  controller: B,
                  onActivate: () => B.activateTab(X, e.tabId),
                  dragActivator: Q ? "tab" : "container",
                  tab: e,
                  shortcutHint: Q ? (0, l.jsx)(v.n, { tabId: e.dndId }) : void 0,
                }),
            })),
            (M[17] = B),
            (M[18] = Q),
            (M[19] = X),
            (M[20] = Z),
            (M[21] = H),
            (M[22] = e))
          : (e = M[22]),
          (C = z.map(e)),
          (M[10] = B),
          (M[11] = Q),
          (M[12] = X),
          (M[13] = z),
          (M[14] = Z),
          (M[15] = H),
          (M[16] = C))
      } else C = M[16]
      ;(M[23] !== X.value.clientThreadId || M[24] !== X.value.persistentWorkspace || M[25] !== J
        ? ((k =
            null == X.value.persistentWorkspace
              ? X.value.clientThreadId
              : JSON.stringify([
                  J,
                  X.value.persistentWorkspace.session.accountId,
                  X.value.persistentWorkspace.session.hostId,
                ])),
          (M[23] = X.value.clientThreadId),
          (M[24] = X.value.persistentWorkspace),
          (M[25] = J),
          (M[26] = k))
        : (k = M[26]),
        M[27] !== B.scrollLeft$ || M[28] !== X
          ? ((P = (e) => {
              ;(null != eo.current && (eo.current.scrollLeft = e), X.set(B.scrollLeft$, e))
            }),
            (M[27] = B.scrollLeft$),
            (M[28] = X),
            (M[29] = P))
          : (P = M[29]))
      let ec = et?.dragState != null,
        eu = et?.dragState != null
      ;(M[30] !== ee
        ? ((E = ee.formatMessage({ id: "threadWorkspace.tabList", defaultMessage: "Chat tabs" })),
          (M[30] = ee),
          (M[31] = E))
        : (E = M[31]),
        M[32] !== B || M[33] !== X
          ? ((A = (e) => B.activateTab(X, e)),
            (N = (e) => B.closeTab(X, e)),
            (M[32] = B),
            (M[33] = X),
            (M[34] = A),
            (M[35] = N))
          : ((A = M[34]), (N = M[35])),
        M[36] !== B.activeTab$ || M[37] !== X
          ? ((W = () =>
              (function (e) {
                if (e?.hasExternalFocus?.()) return
                let t = null == e ? null : document.getElementById((0, Y.Ii)(e.dndId))
                null != t && null == t.closest("[inert]")
                  ? t.contains(document.activeElement) || t.focus({ preventScroll: !0 })
                  : (0, q.xJ)()
              })(X.get(B.activeTab$))),
            (M[36] = B.activeTab$),
            (M[37] = X),
            (M[38] = W))
          : (W = M[38]))
      let ep = el ? void 0 : en
      return (
        M[39] !== $ ||
        M[40] !== R ||
        M[41] !== D ||
        M[42] !== U ||
        M[43] !== F ||
        M[44] !== B.panelId ||
        M[45] !== O ||
        M[46] !== G ||
        M[47] !== ea ||
        M[48] !== K ||
        M[49] !== ei ||
        M[50] !== es ||
        M[51] !== ec ||
        M[52] !== eu ||
        M[53] !== E ||
        M[54] !== A ||
        M[55] !== N ||
        M[56] !== W ||
        M[57] !== ep ||
        M[58] !== C ||
        M[59] !== k ||
        M[60] !== P
          ? ((L = (0, l.jsx)(eh, {
              id: ed,
              className: F,
              height: O,
              pinnedTab: G,
              scrollTabsWithWheel: K,
              activeTabId: $,
              tabs: C,
              before: U,
              after: R,
              afterSticky: D,
              focusArea: "right-panel",
              scrollerKey: k,
              scrollerRef: es,
              contentRef: ei,
              onScrollLeftChange: P,
              isDragging: ec,
              keyboardNavigationDisabled: eu,
              reducedMotion: ea,
              label: E,
              onActivateTab: A,
              onCloseTab: N,
              onCloseFocusFallback: W,
              startInstantTransition: ep,
            })),
            (M[39] = $),
            (M[40] = R),
            (M[41] = D),
            (M[42] = U),
            (M[43] = F),
            (M[44] = B.panelId),
            (M[45] = O),
            (M[46] = G),
            (M[47] = ea),
            (M[48] = K),
            (M[49] = ei),
            (M[50] = es),
            (M[51] = ec),
            (M[52] = eu),
            (M[53] = E),
            (M[54] = A),
            (M[55] = N),
            (M[56] = W),
            (M[57] = ep),
            (M[58] = C),
            (M[59] = k),
            (M[60] = P),
            (M[61] = L))
          : (L = M[61]),
        M[62] !== L || M[63] !== T
          ? ((_ = (0, l.jsx)(i.gB, { items: T, strategy: i.m$, children: L })), (M[62] = L), (M[63] = T), (M[64] = _))
          : (_ = M[64]),
        _
      )
    }
    function ev(e) {
      return e.dndId
    }
  },
  Pnbh: function (e, t, n) {
    n.d(t, { v: () => R, C: () => $ })
    var l = n("alUj"),
      a = n("niyd"),
      r = n("on57"),
      i = n("fo2r"),
      o = n("AApV"),
      s = n("VsZQ"),
      d = n("Uokk"),
      c = n("ygO2"),
      u = n("uXTt"),
      h = n("WFTG"),
      p = n("QHJe"),
      f = n("tSEg"),
      m = n("jXc7"),
      b = n("bIvi"),
      g = n("Vhua"),
      v = n("FrrB"),
      x = n("SGsN"),
      w = n("GaA7"),
      y = n("PdQI")
    function I(e) {
      let t,
        n,
        r,
        s,
        c,
        u = (0, a.c)(18),
        { tab: h } = e,
        p = (0, i.gh)(f.GD),
        [m, b] = (0, o.useState)(!1)
      if (u[0] !== p || u[1] !== h.tabId) {
        t = async () => {
          b(!0)
          try {
            switch (await w.appServices.detachedWindows?.restore(p.value.clientThreadId, h.tabId)) {
              case "moved":
              case "closed":
                break
              case "not-moved":
              case void 0:
                e()
            }
          } catch {
            e()
          }
          b(!1)
        }
        let e = () => {
          p.get(x.Id).info(
            (0, l.jsx)(d.A, {
              id: "appShell.tabs.windowRestoreFailed",
              defaultMessage: "Couldn\u2019t restore this tab",
            }),
          )
        }
        ;((u[0] = p), (u[1] = h.tabId), (u[2] = t))
      } else t = u[2]
      return (
        u[3] !== h.icon || u[4] !== h.props || u[5] !== h.tabType.windowTransfer
          ? ((n = h.tabType.windowTransfer?.renderPlaceholderIcon?.(h.props, h.icon) ?? h.icon),
            (u[3] = h.icon),
            (u[4] = h.props),
            (u[5] = h.tabType.windowTransfer),
            (u[6] = n))
          : (n = u[6]),
        u[7] !== t ? ((r = () => void t()), (u[7] = t), (u[8] = r)) : (r = u[8]),
        u[9] !== p || u[10] !== h.tabId
          ? ((s = () => (0, y.of)(p, h.tabId)), (u[9] = p), (u[10] = h.tabId), (u[11] = s))
          : (s = u[11]),
        u[12] !== m || u[13] !== n || u[14] !== r || u[15] !== s || u[16] !== h.title
          ? ((c = (0, l.jsx)(S, { title: h.title, icon: n, restoring: m, onRestore: r, onShowWindow: s })),
            (u[12] = m),
            (u[13] = n),
            (u[14] = r),
            (u[15] = s),
            (u[16] = h.title),
            (u[17] = c))
          : (c = u[17]),
        c
      )
    }
    function S(e) {
      let t,
        n,
        r,
        i,
        o,
        s,
        u,
        h,
        p = (0, a.c)(17),
        { title: f, icon: m, restoring: b, onRestore: g, onShowWindow: x } = e
      return (
        p[0] !== m
          ? ((t = (0, l.jsx)("span", {
              className:
                "flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-3xl border border-default bg-surface-elevated text-default",
              children: (0, l.jsx)("span", {
                className: "icon-xs relative flex shrink-0 items-center justify-center overflow-visible",
                children: m,
              }),
            })),
            (p[0] = m),
            (p[1] = t))
          : (t = p[1]),
        p[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, l.jsx)(d.A, {
              id: "appShell.tabs.detachedDescription",
              defaultMessage: "This tab is open in a separate window",
            })),
            (p[2] = n))
          : (n = p[2]),
        p[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, l.jsx)(d.A, { id: "appShell.tabs.restoreToTab", defaultMessage: "Restore tab" })), (p[3] = r))
          : (r = p[3]),
        p[4] !== g || p[5] !== b
          ? ((i = (0, l.jsx)(c.$, { color: "primary", loading: b, onClick: g, children: r })),
            (p[4] = g),
            (p[5] = b),
            (p[6] = i))
          : (i = p[6]),
        p[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, l.jsx)(d.A, { id: "appShell.tabs.showDetachedWindow", defaultMessage: "Show window" })),
            (p[7] = o))
          : (o = p[7]),
        p[8] !== x
          ? ((s = (0, l.jsx)(c.$, { color: "secondary", onClick: x, children: o })), (p[8] = x), (p[9] = s))
          : (s = p[9]),
        p[10] !== i || p[11] !== s
          ? ((u = (0, l.jsxs)(l.Fragment, { children: [i, s] })), (p[10] = i), (p[11] = s), (p[12] = u))
          : (u = p[12]),
        p[13] !== t || p[14] !== u || p[15] !== f
          ? ((h = (0, l.jsx)(v.A, {
              className: "h-full select-none",
              title: f,
              illustration: t,
              description: n,
              actions: u,
            })),
            (p[13] = t),
            (p[14] = u),
            (p[15] = f),
            (p[16] = h))
          : (h = p[16]),
        h
      )
    }
    var j = n("nnol"),
      T = n("qRqa"),
      C = n("I7bK"),
      k = n("yXmW"),
      P = n("r3Os"),
      E = n("QcW8"),
      A = n("zwGh"),
      N = n("BzS0"),
      W = n("IDNd"),
      L = n("PZf8"),
      _ = n("lixQ")
    let M = (0, i.un)(f.GD, ({ get: e }) => e(E.bW)?.isVisible !== !1)
    function $(e) {
      let t,
        n,
        c,
        u,
        h,
        p,
        m,
        b,
        v = (0, a.c)(75),
        {
          excludeTabId: x,
          afterList: w,
          afterListSticky: y,
          beforeList: I,
          emptyState: S,
          shellHeaderControlsSpacer: j,
          headerHeight: k,
          controller: A,
          isVisible: N,
          scrollTabsWithWheel: W,
          showTabStrip: M,
        } = e,
        $ = void 0 === N || N,
        D = (0, i.gh)(f.GD),
        U = (0, i.Ul)(A.singleTab$),
        F = (0, s.A)(),
        B = (0, o.useContext)(C.f$),
        O = ((0, i.Ul)(E.af) && B?.hasPageSurface === !1) || B?.titlebarSlots?.content != null,
        G = (0, i.Ul)(A.tabs$),
        K = (0, i.Ul)(A.activeTab$),
        z = (0, i.Ul)(A.activeTabOwnsSingleTabHeader$),
        H = (0, i.Ul)(A.mountedTabs$),
        V = (0, i.Ul)(A.preparedReplacement$),
        q = (0, i.Ul)(A.preparedReplacementReactKey$),
        X = "ready" === (0, i.Ul)(g.HO),
        Y = null != K && (X || !1 === K.requiresWorkspaceReady),
        Z = (void 0 === M || M) && !U && !(Y && z)
      if (
        v[0] !== K?.tabId ||
        v[1] !== Y ||
        v[2] !== z ||
        v[3] !== A ||
        v[4] !== x ||
        v[5] !== $ ||
        v[6] !== H ||
        v[7] !== Z ||
        v[8] !== U
      ) {
        let e,
          a = Y
            ? H.filter((e) => {
                let { tab: t } = e
                return t.tabId !== x
              })
            : []
        ;((t = "relative flex min-h-0 min-w-0 flex-1 bg-[var(--app-shell-panel-background,var(--color-surface))]"),
          v[11] !== K?.tabId || v[12] !== z || v[13] !== A || v[14] !== $ || v[15] !== Z || v[16] !== U
            ? ((e = (e) => {
                let { tab: t, reactKey: n } = e,
                  a = t.tabId === K?.tabId
                return (0, l.jsx)(
                  R,
                  {
                    controller: A,
                    hasExternalTab: !Z && !U && !z,
                    hasVisibleTabTitle: Z,
                    ownsSingleTabHeader: z,
                    isActive: a,
                    isVisible: $,
                    hidden: !a,
                    tab: t,
                  },
                  n,
                )
              }),
              (v[11] = K?.tabId),
              (v[12] = z),
              (v[13] = A),
              (v[14] = $),
              (v[15] = Z),
              (v[16] = U),
              (v[17] = e))
            : (e = v[17]),
          (n = a.map(e)),
          (v[0] = K?.tabId),
          (v[1] = Y),
          (v[2] = z),
          (v[3] = A),
          (v[4] = x),
          (v[5] = $),
          (v[6] = H),
          (v[7] = Z),
          (v[8] = U),
          (v[9] = t),
          (v[10] = n))
      } else ((t = v[9]), (n = v[10]))
      ;(v[18] !== Y || v[19] !== A || v[20] !== V || v[21] !== q || v[22] !== Z || v[23] !== U
        ? ((c =
            Y &&
            null != V &&
            (0, l.jsx)(
              R,
              {
                controller: A,
                hasExternalTab: !Z && !U,
                hasVisibleTabTitle: Z,
                ownsSingleTabHeader: !1,
                preparing: !0,
                tab: V,
              },
              q,
            )),
          (v[18] = Y),
          (v[19] = A),
          (v[20] = V),
          (v[21] = q),
          (v[22] = Z),
          (v[23] = U),
          (v[24] = c))
        : (c = v[24]),
        v[25] !== Y || v[26] !== S || v[27] !== X
          ? ((u = Y
              ? null
              : X
                ? (0, l.jsx)("div", { className: "relative min-h-0 flex-1", children: S })
                : (0, l.jsx)("div", {
                    className: "flex min-h-0 flex-1 items-center justify-center p-4 text-center text-sm text-secondary",
                    children: (0, l.jsx)(d.A, {
                      id: "appShell.tabPanel.worktreeProvisioning",
                      defaultMessage: "Available when the chat is ready",
                    }),
                  })),
            (v[25] = Y),
            (v[26] = S),
            (v[27] = X),
            (v[28] = u))
          : (u = v[28]),
        v[29] !== t || v[30] !== n || v[31] !== c || v[32] !== u
          ? ((h = (0, l.jsxs)("div", { className: t, children: [n, c, u] })),
            (v[29] = t),
            (v[30] = n),
            (v[31] = c),
            (v[32] = u),
            (v[33] = h))
          : (h = v[33]))
      let J = h
      if (U && null != K) {
        let e,
          t,
          n,
          a,
          r,
          i,
          o = !Y || !z,
          s = null != K.icon && null
        return (
          v[34] !== K.title
            ? ((e = (0, l.jsx)("h2", { className: "truncate select-none", children: K.title })),
              (v[34] = K.title),
              (v[35] = e))
            : (e = v[35]),
          v[36] !== K.statusContent || v[37] !== K.trailingContent || v[38] !== e || v[39] !== s
            ? ((t = (0, l.jsxs)("div", {
                className: "flex min-w-0 items-center gap-2",
                children: [s, e, K.statusContent, K.trailingContent],
              })),
              (v[36] = K.statusContent),
              (v[37] = K.trailingContent),
              (v[38] = e),
              (v[39] = s),
              (v[40] = t))
            : (t = v[40]),
          v[41] !== F
            ? ((n = F.formatMessage({ id: "appShell.singleTab.close", defaultMessage: "Close panel" })),
              (v[41] = F),
              (v[42] = n))
            : (n = v[42]),
          v[43] !== K.tabId || v[44] !== A || v[45] !== D
            ? ((a = () => A.closeTab(D, K.tabId)), (v[43] = K.tabId), (v[44] = A), (v[45] = D), (v[46] = a))
            : (a = v[46]),
          v[47] !== J ? ((r = (0, l.jsx)(P.H, { children: J })), (v[47] = J), (v[48] = r)) : (r = v[48]),
          v[49] !== w || v[50] !== j || v[51] !== t || v[52] !== n || v[53] !== a || v[54] !== r || v[55] !== o
            ? ((i = (0, l.jsx)(T.JR, {
                showHeader: o,
                actions: w,
                shellHeaderControlsSpacer: j,
                leading: t,
                closeLabel: n,
                onClose: a,
                children: r,
              })),
              (v[49] = w),
              (v[50] = j),
              (v[51] = t),
              (v[52] = n),
              (v[53] = a),
              (v[54] = r),
              (v[55] = o),
              (v[56] = i))
            : (i = v[56]),
          i
        )
      }
      return (
        v[57] !== K?.tabId ||
        v[58] !== w ||
        v[59] !== y ||
        v[60] !== I ||
        v[61] !== A ||
        v[62] !== k ||
        v[63] !== W ||
        v[64] !== j ||
        v[65] !== O ||
        v[66] !== Z ||
        v[67] !== G ||
        v[68] !== X
          ? ((p = Z
              ? (0, l.jsx)(_.X, {
                  target: "content",
                  children: (0, l.jsx)(L.j, {
                    className: (0, r.A)(
                      "gap-1.5 border-b",
                      O ? "border-transparent" : "border-default",
                      null == j && "pe-1.5",
                    ),
                    height: k,
                    activeTabId: K?.tabId ?? null,
                    after:
                      null != w || null != j
                        ? (0, l.jsxs)("div", {
                            className: "flex h-full shrink-0 items-center gap-1.5",
                            role: "presentation",
                            children: [w, j],
                          })
                        : null,
                    afterSticky: y,
                    before:
                      null == I
                        ? null
                        : (0, l.jsx)("div", {
                            className: "my-auto flex h-full shrink-0 items-center empty:hidden",
                            role: "presentation",
                            children: I,
                          }),
                    controller: A,
                    scrollTabsWithWheel: W,
                    tabs: G,
                    workspaceReady: X,
                  }),
                })
              : null),
            (v[57] = K?.tabId),
            (v[58] = w),
            (v[59] = y),
            (v[60] = I),
            (v[61] = A),
            (v[62] = k),
            (v[63] = W),
            (v[64] = j),
            (v[65] = O),
            (v[66] = Z),
            (v[67] = G),
            (v[68] = X),
            (v[69] = p))
          : (p = v[69]),
        v[70] !== J ? ((m = (0, l.jsx)(P.H, { children: J })), (v[70] = J), (v[71] = m)) : (m = v[71]),
        v[72] !== p || v[73] !== m
          ? ((b = (0, l.jsxs)("div", {
              "data-app-shell-tabs": "true",
              className: "isolate flex h-full min-h-0 flex-col [contain:layout_paint]",
              children: [p, m],
            })),
            (v[72] = p),
            (v[73] = m),
            (v[74] = b))
          : (b = v[74]),
        b
      )
    }
    let R = (0, o.memo)(function (e) {
      let t,
        n,
        o,
        s,
        d,
        c,
        b,
        g,
        v,
        x,
        w = (0, a.c)(51),
        {
          controller: y,
          hasExternalTab: S,
          hasVisibleTabTitle: T,
          hidden: C,
          isActive: P,
          isVisible: A,
          ownsSingleTabHeader: L,
          preparing: _,
          tab: $,
        } = e,
        R = void 0 !== T && T,
        F = void 0 !== C && C,
        B = void 0 !== P && P,
        O = void 0 === A || A,
        G = void 0 !== _ && _,
        K = (0, i.gh)(f.GD),
        z = (0, i._U)(j.OX, $.tabId),
        H = (0, i.Ul)(!!S && M)
      w[0] !== y || w[1] !== K || w[2] !== $.isPreview || w[3] !== $.tabId
        ? ((t = (e) => {
            !e.nativeEvent
              .composedPath()
              .some((e) => e instanceof Element && e.hasAttribute("data-tab-preview-pin-exempt")) &&
              $.isPreview &&
              y.pinTab(K, $.tabId)
          }),
          (w[0] = y),
          (w[1] = K),
          (w[2] = $.isPreview),
          (w[3] = $.tabId),
          (w[4] = t))
        : (t = w[4])
      let V = t
      w[5] !== $.dndId ? ((n = (0, N.Ii)($.dndId)), (w[5] = $.dndId), (w[6] = n)) : (n = w[6])
      let q = H ? void 0 : $.title
      w[7] !== H || w[8] !== $.dndId
        ? ((o = H ? (0, N._9)($.dndId) : void 0), (w[7] = H), (w[8] = $.dndId), (w[9] = o))
        : (o = w[9])
      let X = y.panelId,
        Y = $.tabId
      w[10] !== y || w[11] !== K || w[12] !== $
        ? ((s = (e) => {
            if (
              "Escape" !== e.key ||
              e.nativeEvent.isComposing ||
              !$.closeOnEscape ||
              $.kind === m.S ||
              null != e.currentTarget.querySelector("[data-tab-keep-open-on-escape]") ||
              null != (0, E.kZ)(e.target)
            )
              return
            let t = e.nativeEvent,
              n = e.currentTarget
            setTimeout(() => {
              !t.defaultPrevented &&
                n.isConnected &&
                null == n.closest("[inert]") &&
                y.isCurrentTabInstance(K, $) &&
                K.get(y.activeTab$)?.tabId === $.tabId &&
                null == K.get(j.OX, $.tabId) &&
                y.closeActiveTab(K)
            }, 0)
          }),
          (w[10] = y),
          (w[11] = K),
          (w[12] = $),
          (w[13] = s))
        : (s = w[13])
      let Z = F && "hidden",
        J = G ? "pointer-events-none invisible absolute inset-0" : "relative"
      w[14] !== Z || w[15] !== J
        ? ((d = (0, r.A)("min-h-0 min-w-0 flex-1 outline-none", Z, J)), (w[14] = Z), (w[15] = J), (w[16] = d))
        : (d = w[16])
      let Q = G || F,
        ee = G || F || void 0
      w[17] !== $
        ? ((c = () => {
            ;((0, p.y4)($.tabLoad), $.onRenderError?.())
          }),
          (w[17] = $),
          (w[18] = c))
        : (c = w[18])
      let et = `${$.tabId}:${z?.phase ?? "attached"}`
      return (
        w[19] !== y || w[20] !== L || w[21] !== K || w[22] !== $.tabId
          ? ((b = (e) =>
              (0, k.E)({
                headerRows: [],
                content: (0, l.jsx)(U, {
                  onClose: L ? () => y.closeTab(K, $.tabId) : void 0,
                  onRetry: () => {
                    ;(0, h.r)(e.error, () => {
                      e.resetError()
                    })
                  },
                }),
              })),
            (w[19] = y),
            (w[20] = L),
            (w[21] = K),
            (w[22] = $.tabId),
            (w[23] = b))
          : (b = w[23]),
        w[24] !== y ||
        w[25] !== z ||
        w[26] !== H ||
        w[27] !== R ||
        w[28] !== F ||
        w[29] !== B ||
        w[30] !== O ||
        w[31] !== G ||
        w[32] !== $
          ? ((g =
              null != z && "restoring" !== z.phase
                ? (0, k.E)({ headerRows: [], content: (0, l.jsx)(I, { tab: $ }) })
                : (0, l.jsx)(W.eX, {
                    value: R || H ? $.tabId : null,
                    children: (0, l.jsx)(D, { controller: y, tab: $, isVisible: O && !F && !G, isActive: B }),
                  })),
            (w[24] = y),
            (w[25] = z),
            (w[26] = H),
            (w[27] = R),
            (w[28] = F),
            (w[29] = B),
            (w[30] = O),
            (w[31] = G),
            (w[32] = $),
            (w[33] = g))
          : (g = w[33]),
        w[34] !== c || w[35] !== et || w[36] !== b || w[37] !== g
          ? ((v = (0, l.jsx)(u.t, { name: "AppShellTabPanel", onError: c, resetKey: et, fallback: b, children: g })),
            (w[34] = c),
            (w[35] = et),
            (w[36] = b),
            (w[37] = g),
            (w[38] = v))
          : (v = w[38]),
        w[39] !== y.panelId ||
        w[40] !== V ||
        w[41] !== s ||
        w[42] !== d ||
        w[43] !== Q ||
        w[44] !== ee ||
        w[45] !== v ||
        w[46] !== n ||
        w[47] !== q ||
        w[48] !== o ||
        w[49] !== $.tabId
          ? ((x = (0, l.jsx)("div", {
              id: n,
              role: "tabpanel",
              "aria-label": q,
              "aria-labelledby": o,
              "data-app-shell-tab-panel-controller": X,
              "data-tab-id": Y,
              tabIndex: -1,
              onKeyDown: s,
              onKeyDownCapture: V,
              onPointerDownCapture: V,
              className: d,
              inert: Q,
              "aria-hidden": ee,
              children: v,
            })),
            (w[39] = y.panelId),
            (w[40] = V),
            (w[41] = s),
            (w[42] = d),
            (w[43] = Q),
            (w[44] = ee),
            (w[45] = v),
            (w[46] = n),
            (w[47] = q),
            (w[48] = o),
            (w[49] = $.tabId),
            (w[50] = x))
          : (x = w[50]),
        x
      )
    })
    function D({ controller: e, tab: t, isVisible: n, isActive: a }) {
      let r = (0, i.gh)(f.GD),
        s = (0, o.useContext)(W.Gc)
      ;(0, i._U)(e.tabStateById$, t.tabId)
      let d = (0, b.K)(() => s && n && a),
        c = (0, b.K)(() => (0, A.B)({ scope: r, controller: e, tab: t, placement: "tab-content", isSourceCurrent: d }))
      return (0, l.jsx)(W.Gc, {
        value: s && n,
        children: (0, l.jsx)(W.vb, {
          value: c,
          children: (0, l.jsx)(p.DY, {
            value: t.tabLoad ?? null,
            children: t.renderPanel(r, () => e.closeTab(r, t.tabId), k.E, n, a),
          }),
        }),
      })
    }
    function U(e) {
      let t,
        n,
        r,
        i,
        o,
        s = (0, a.c)(9),
        { onClose: u, onRetry: h } = e
      return (
        s[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, l.jsx)("div", {
              className: "font-medium text-default",
              children: (0, l.jsx)(d.A, {
                id: "appShell.tabPanelRenderError.title",
                defaultMessage: "Tab content couldn't render",
              }),
            })),
            (s[0] = t))
          : (t = s[0]),
        s[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, l.jsx)(d.A, { id: "appShell.tabPanelRenderError.retry", defaultMessage: "Try again" })),
            (s[1] = n))
          : (n = s[1]),
        s[2] !== h
          ? ((r = (0, l.jsx)(c.$, { color: "secondary", size: "default", onClick: h, children: n })),
            (s[2] = h),
            (s[3] = r))
          : (r = s[3]),
        s[4] !== u
          ? ((i =
              null != u &&
              (0, l.jsx)(c.$, {
                color: "ghost",
                size: "default",
                onClick: u,
                children: (0, l.jsx)(d.A, { id: "appShell.singleTab.close", defaultMessage: "Close panel" }),
              })),
            (s[4] = u),
            (s[5] = i))
          : (i = s[5]),
        s[6] !== r || s[7] !== i
          ? ((o = (0, l.jsxs)("div", {
              className:
                "flex h-full min-h-0 flex-col items-center justify-center gap-3 p-4 text-center text-sm text-secondary",
              children: [t, r, i],
            })),
            (s[6] = r),
            (s[7] = i),
            (s[8] = o))
          : (o = s[8]),
        o
      )
    }
  },
  A3MQ: function (e, t, n) {
    var l = n("alUj"),
      a = n("niyd"),
      r = n("on57"),
      i = n("nucZ"),
      o = n("fo2r"),
      s = n("QcW8")
    n.d(
      t,
      {},
      {
        C: function (e) {
          let t,
            n,
            d = (0, a.c)(7),
            { boundary: c, className: u, style: h } = e,
            p = (0, o.Ul)("navigation" === c && s.Rl),
            f =
              "navigation" === c &&
              (p
                ? "hidden group-has-[[data-tab-id]]/content-titlebar:block"
                : "hidden group-has-[[data-app-shell-titlebar-strip]]/content-titlebar:block")
          return (
            d[0] !== u || d[1] !== f
              ? ((t = (0, r.$)("pointer-events-none absolute z-10 w-px bg-border", f, u)),
                (d[0] = u),
                (d[1] = f),
                (d[2] = t))
              : (t = d[2]),
            d[3] !== c || d[4] !== h || d[5] !== t
              ? ((n = (0, l.jsx)(i.P.div, {
                  "aria-hidden": !0,
                  className: t,
                  "data-app-shell-titlebar-divider": c,
                  style: h,
                })),
                (d[3] = c),
                (d[4] = h),
                (d[5] = t),
                (d[6] = n))
              : (n = d[6]),
            n
          )
        },
      },
    )
  },
  lixQ: function (e, t, n) {
    n.d(t, { X: () => h, l: () => p })
    var l = n("alUj"),
      a = n("niyd"),
      r = n("fo2r"),
      i = n("AApV"),
      o = n("gbrq"),
      s = n("i7gm"),
      d = n("I7bK"),
      c = n("QcW8")
    function u(e, t) {
      let n = e.ownerDocument,
        l = n.activeElement
      if (!(l instanceof HTMLElement) || !e.contains(l)) return void t()
      let a = !1,
        r = () => {
          a = !0
        }
      ;(n.addEventListener("focusin", r, !0),
        t(),
        queueMicrotask(() => {
          ;(n.removeEventListener("focusin", r, !0),
            !a && l.isConnected && e.contains(l) && n.activeElement === n.body && l.focus({ preventScroll: !0 }))
        }))
    }
    function h(e) {
      let t,
        n,
        u = (0, a.c)(11),
        { children: h, target: p } = e,
        f = (0, i.useContext)(d.f$),
        m = f?.titlebarSlots?.[p],
        b = (0, r.Ul)("content" === p ? c.ih : null),
        g = (0, r.Ul)("content" === p ? o.SZ : null),
        v = (0, r.Ul)("content" === p ? o.yN : null),
        x = "content" === p && (!g || !v || null != b),
        w = "content" === p && (null != b || (g && !v))
      if (null == m) {
        let e
        return (u[0] !== h ? ((e = (0, l.jsx)(l.Fragment, { children: h })), (u[0] = h), (u[1] = e)) : (e = u[1]), e)
      }
      let y = w ? "hidden" : "contents",
        I = ("content" === p && !w) || void 0,
        S = x || void 0
      return (
        u[2] !== h || u[3] !== x || u[4] !== y || u[5] !== I || u[6] !== S
          ? ((t = (0, l.jsx)("div", {
              className: y,
              "data-app-shell-titlebar-strip": I,
              "aria-hidden": S,
              inert: x,
              children: h,
            })),
            (u[2] = h),
            (u[3] = x),
            (u[4] = y),
            (u[5] = I),
            (u[6] = S),
            (u[7] = t))
          : (t = u[7]),
        u[8] !== m || u[9] !== t
          ? ((n = (0, l.jsx)(s.s, { container: m, children: t })), (u[8] = m), (u[9] = t), (u[10] = n))
          : (n = u[10]),
        n
      )
    }
    function p(e) {
      let t,
        n,
        r,
        o = (0, a.c)(4),
        { container: s } = e,
        d = (0, i.useRef)(null)
      return (
        o[0] !== s
          ? ((t = () => {
              let e = d.current
              return (
                u(s, () => e?.appendChild(s)),
                () => {
                  s.parentNode === e && u(s, () => s.remove())
                }
              )
            }),
            (n = [s]),
            (o[0] = s),
            (o[1] = t),
            (o[2] = n))
          : ((t = o[1]), (n = o[2])),
        (0, i.useLayoutEffect)(t, n),
        o[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, l.jsx)("div", { ref: d, className: "min-w-0 flex-1" })), (o[3] = r))
          : (r = o[3]),
        r
      )
    }
  },
  tAMX: function (e, t, n) {
    var l = n("uqfE")
    n.d(
      t,
      {},
      {
        R: function (e, t) {
          return {
            ...l.by,
            duration: t ? 0 : l.by.duration,
            keyframes: (t) => (e() ? [{ opacity: 1 }, { opacity: 0 }] : l.by.keyframes(t)),
            sideEffects: ({ active: t }) => {
              if (e()) return
              let n = t.node.animate({ opacity: 0 }, { duration: 0, fill: "forwards" })
              return () => n.cancel()
            },
          }
        },
      },
    )
  },
  VdP4: function (e, t, n) {
    var l = n("niyd"),
      a = n("uqfE"),
      r = n("AApV")
    let i = new WeakSet()
    function o(e) {
      if (null != e) {
        let t = new PointerEvent("pointercancel", { bubbles: !0, cancelable: !0, pointerId: e })
        ;(i.add(t), document.dispatchEvent(t))
        return
      }
      document.dispatchEvent(
        new KeyboardEvent("keydown", { bubbles: !0, cancelable: !0, code: a.vL.Esc, key: a.vL.Esc }),
      )
    }
    n.d(
      t,
      {},
      {
        $: function (e) {
          return null != e && "pointerId" in e && "number" == typeof e.pointerId ? e.pointerId : null
        },
        o: function (e, t, n, a) {
          let s,
            d,
            c,
            u,
            h = (0, l.c)(11),
            p = void 0 !== a && a
          h[0] !== e ? ((s = () => ("function" == typeof e ? e() : e)), (h[0] = e), (h[1] = s)) : (s = h[1])
          let f = (0, r.useEffectEvent)(s),
            m = (0, r.useEffectEvent)(n)
          h[2] !== p ? ((d = () => p), (h[2] = p), (h[3] = d)) : (d = h[3])
          let b = (0, r.useEffectEvent)(d)
          ;(h[4] !== t || h[5] !== b || h[6] !== m || h[7] !== f
            ? ((c = () => {
                let e = null,
                  n = null,
                  l = null,
                  a = () => {
                    ;(null != e && (window.clearTimeout(e), (e = null)),
                      null != n && (window.clearTimeout(n), (n = null)))
                  },
                  r = (e) => {
                    if (null != e || f()) {
                      if ((o(e), !f())) {
                        t.current === e && (t.current = null)
                        return
                      }
                      ;(null != n && window.clearTimeout(n),
                        (n = window.setTimeout(() => {
                          ;((n = null), t.current === e && f() && m())
                        }, 0)))
                    }
                  },
                  s = (n) => {
                    ;(null != e && window.clearTimeout(e),
                      (e = window.setTimeout(() => {
                        ;((e = null), t.current === n && r(n))
                      }, 0)))
                  },
                  d = (e) => {
                    let n = t.current
                    return null != n && e.pointerId === n
                  },
                  c = () => {
                    s(t.current)
                  },
                  u = () => {
                    "visible" !== document.visibilityState && c()
                  },
                  h = (e) => {
                    !i.has(e) && d(e) && ((l = e.pointerId), s(e.pointerId))
                  },
                  p = (e) => {
                    d(e) && (l !== e.pointerId && r(e.pointerId), s(e.pointerId))
                  },
                  g = (e) => {
                    b() || p(e)
                  },
                  v = (e) => {
                    ;(e.pointerId === t.current &&
                      (a(), o(e.pointerId), t.current === e.pointerId && (f() ? m() : (t.current = null))),
                      l === e.pointerId && (l = null))
                  },
                  x = (e) => {
                    if (d(e) && 0 === e.buttons) {
                      if (((l = e.pointerId), !f())) return void r(e.pointerId)
                      s(e.pointerId)
                    }
                  }
                return (
                  window.addEventListener("blur", c),
                  document.addEventListener("visibilitychange", u),
                  document.addEventListener("pointerdown", v, !0),
                  document.addEventListener("pointerup", h, !0),
                  document.addEventListener("pointercancel", h, !0),
                  document.addEventListener("pointermove", x, !0),
                  document.addEventListener("lostpointercapture", p, !0),
                  document.documentElement.addEventListener("pointerleave", g),
                  () => {
                    ;(a(),
                      window.removeEventListener("blur", c),
                      document.removeEventListener("visibilitychange", u),
                      document.removeEventListener("pointerdown", v, !0),
                      document.removeEventListener("pointerup", h, !0),
                      document.removeEventListener("pointercancel", h, !0),
                      document.removeEventListener("pointermove", x, !0),
                      document.removeEventListener("lostpointercapture", p, !0),
                      document.documentElement.removeEventListener("pointerleave", g))
                  }
                )
              }),
              (h[4] = t),
              (h[5] = b),
              (h[6] = m),
              (h[7] = f),
              (h[8] = c))
            : (c = h[8]),
            h[9] !== t ? ((u = [t]), (h[9] = t), (h[10] = u)) : (u = h[10]),
            (0, r.useEffect)(c, u))
        },
      },
    )
  },
  Aof8: function (e, t, n) {
    var l = n("alUj"),
      a = n("niyd"),
      r = n("fo2r"),
      i = n("AApV"),
      o = n("MCtJ"),
      s = n("nlNF"),
      d = n("SvXF"),
      c = n("qjsf"),
      u = n("liTb"),
      h = n("PC7y"),
      p = n("tSEg"),
      f = n("qeru"),
      m = n("zOE4")
    let b = (0, r.vP)(p.GD, 0),
      g = (0, r.vP)(p.GD, 0),
      v = (0, r.un)(
        p.GD,
        ({ get: e, scope: t }) => (null != t.value.orbitId || (0, u.Xu)(t.value.pathname)) && !e(p.Rj),
      ),
      x = (0, r.un)(p.GD, ({ get: e }) => e(b) > 0)
    function w() {
      let e,
        t,
        n,
        s,
        h,
        m,
        b = (0, a.c)(19),
        v = (0, r.gh)(p.GD),
        w = (0, r.Ul)(x),
        y = (0, r.Ul)(g) > 0,
        { pathname: I, search: S } = v.value
      b[0] !== y || b[1] !== I || b[2] !== S
        ? ((e = !y && (0, u.VC)(I, S)), (b[0] = y), (b[1] = I), (b[2] = S), (b[3] = e))
        : (e = b[3])
      let j = e
      return (
        b[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, l.jsx)(o.bn, { contentInset: "none" })), (b[4] = t))
          : (t = b[4]),
        b[5] !== w || b[6] !== j
          ? ((n = w && j && (0, l.jsx)(d.W, {})), (b[5] = w), (b[6] = j), (b[7] = n))
          : (n = b[7]),
        b[8] !== y || b[9] !== w || b[10] !== j
          ? ((s = w && !j && !y && (0, l.jsx)(i.Suspense, { fallback: null, children: (0, l.jsx)(c.vi, {}) })),
            (b[8] = y),
            (b[9] = w),
            (b[10] = j),
            (b[11] = s))
          : (s = b[11]),
        b[12] !== w || b[13] !== j
          ? ((h = w && !j && (0, l.jsx)(f.xS, {})), (b[12] = w), (b[13] = j), (b[14] = h))
          : (h = b[14]),
        b[15] !== n || b[16] !== s || b[17] !== h
          ? ((m = (0, l.jsxs)(l.Fragment, { children: [t, n, s, h] })),
            (b[15] = n),
            (b[16] = s),
            (b[17] = h),
            (b[18] = m))
          : (m = b[18]),
        m
      )
    }
    function y(e) {
      return e - 1
    }
    function I(e) {
      return e - 1
    }
    function S(e) {
      return e + 1
    }
    function j(e) {
      return e + 1
    }
    n.d(
      t,
      {},
      {
        X: function () {
          let e,
            t = (0, a.c)(2),
            n = (0, r.Ul)(v)
          return (t[0] !== n ? ((e = n ? (0, l.jsx)(w, {}) : null), (t[0] = n), (t[1] = e)) : (e = t[1]), e)
        },
        u: function (e) {
          let t,
            n,
            i,
            o,
            d,
            c,
            u = (0, a.c)(14)
          u[0] !== e
            ? (({ chromeProvided: i, ...n } = e), (u[0] = e), (u[1] = n), (u[2] = i))
            : ((n = u[1]), (i = u[2]))
          let f = void 0 !== i && i,
            x = (0, r.gh)(p.GD),
            w = (0, r.Ul)(v),
            T = (0, r.Ul)(w ? null : s.x2)
          u[3] !== T ? ((o = (0, h.QZ)(T)), (u[3] = T), (u[4] = o)) : (o = u[4])
          let C = o
          if (!w) {
            let e,
              t = null != C || n.routeFallback
            return (
              u[5] !== n || u[6] !== t
                ? ((e = (0, l.jsx)(m.LoadingPage, { ...n, routeFallback: t })), (u[5] = n), (u[6] = t), (u[7] = e))
                : (e = u[7]),
              e
            )
          }
          u[8] !== f || u[9] !== x
            ? ((d = () => (
                x.set(b, j),
                f && x.set(g, S),
                () => {
                  ;(x.set(b, I), f && x.set(g, y))
                }
              )),
              (u[8] = f),
              (u[9] = x),
              (u[10] = d))
            : (d = u[10])
          return (
            u[11] !== d || u[12] !== t
              ? ((c = (0, l.jsx)("span", { ref: d, hidden: !0, "data-loading-stage": t })),
                (u[11] = d),
                (u[12] = t),
                (u[13] = c))
              : (c = u[13]),
            c
          )
        },
      },
    )
  },
  SvXF: function (e, t, n) {
    var l = n("alUj"),
      a = n("niyd"),
      r = n("Uokk")
    n.d(
      t,
      {},
      {
        W: function () {
          let e,
            t,
            n = (0, a.c)(2)
          return (
            n[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, l.jsx)("span", {
                  "aria-hidden": !0,
                  className: "size-4 pulsing-dot rounded-full bg-current text-tertiary",
                })),
                (n[0] = e))
              : (e = n[0]),
            n[1] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, l.jsxs)("div", {
                  role: "status",
                  className:
                    "pointer-events-none absolute inset-x-0 top-[calc(-1*var(--app-shell-main-content-frame-top-offset,0px))] bottom-0 grid place-items-center",
                  children: [
                    e,
                    (0, l.jsx)("span", {
                      className: "sr-only",
                      children: (0, l.jsx)(r.A, { id: "orbit.entry.loading", defaultMessage: "Loading your dot" }),
                    }),
                  ],
                })),
                (n[1] = t))
              : (t = n[1]),
            t
          )
        },
      },
    )
  },
  qjsf: function (e, t, n) {
    var l = n("alUj"),
      a = n("niyd"),
      r = n("fo2r"),
      i = n("AApV"),
      o = n("To5n"),
      s = n("Bbed"),
      d = n("tSEg")
    let c = (0, s._)(async () => (await n.e(760301).then(() => n("YmMY"))).OrbitLoadingShell),
      u = (0, s._)(
        async () =>
          (
            await Promise.all([
              n.e(490057),
              n.e(868961),
              n.e(442291),
              n.e(753841),
              n.e(281477),
              n.e(348103),
              n.e(923712),
              n.e(863972),
              n.e(773276),
              n.e(757833),
              n.e(304156),
              n.e(358012),
              n.e(464686),
              n.e(389238),
              n.e(480801),
              n.e(374757),
              n.e(901368),
              n.e(48995),
              n.e(461556),
              n.e(876224),
              n.e(376195),
              n.e(383002),
              n.e(133510),
              n.e(464366),
              n.e(756731),
              n.e(58851),
              n.e(219272),
              n.e(418752),
              n.e(658881),
              n.e(301030),
              n.e(434505),
              n.e(991488),
              n.e(700756),
              n.e(587936),
              n.e(150734),
              n.e(452048),
              n.e(848904),
              n.e(664734),
              n.e(6085),
              n.e(612928),
              n.e(992177),
              n.e(73627),
              n.e(571962),
              n.e(90304),
              n.e(390843),
              n.e(980572),
              n.e(944947),
              n.e(456011),
              n.e(34134),
              n.e(42596),
              n.e(710512),
              n.e(827769),
              n.e(963028),
              n.e(243305),
              n.e(355475),
              n.e(880847),
              n.e(231920),
              n.e(969408),
              n.e(52774),
              n.e(519320),
              n.e(814243),
              n.e(34937),
              n.e(298096),
              n.e(653676),
              n.e(843067),
              n.e(832892),
              n.e(784169),
              n.e(491041),
              n.e(793129),
              n.e(752565),
              n.e(674067),
              n.e(34727),
              n.e(361692),
              n.e(555353),
              n.e(316911),
            ]).then(() => n("c9PD"))
          ).OrbitLoadingChrome,
        { fallback: (0, l.jsx)(h, {}) },
      )
    function h() {
      let e,
        t,
        n,
        r = (0, a.c)(5),
        s = (0, i.useContext)(o.ay)
      return (r[0] !== s?.matches || r[1] !== s?.matches.at
        ? ((t =
            null != (e = s?.matches.at(-1)?.route.handle) &&
            "object" == typeof e &&
            "orbitLoadingShell" in e &&
            (0, i.isValidElement)(e.orbitLoadingShell)),
          (r[0] = s?.matches),
          (r[1] = s?.matches.at),
          (r[2] = e),
          (r[3] = t))
        : ((e = r[2]), (t = r[3])),
      t)
        ? e.orbitLoadingShell
        : (r[4] === Symbol.for("react.memo_cache_sentinel") ? ((n = (0, l.jsx)(c, {})), (r[4] = n)) : (n = r[4]), n)
    }
    n.d(
      t,
      {},
      {
        Rh: c,
        Rs: u,
        vi: function () {
          let e,
            t,
            n = (0, a.c)(4),
            i = (0, r.gh)(d.GD)
          n[0] !== i.value ? ((e = (0, d.Qm)(i.value)), (n[0] = i.value), (n[1] = e)) : (e = n[1])
          let o = e
          return (
            n[2] !== o
              ? ((t = null == o ? (0, l.jsx)(h, {}) : (0, l.jsx)(u, { conversationId: o })), (n[2] = o), (n[3] = t))
              : (t = n[3]),
            t
          )
        },
      },
    )
  },
  zm5q: function (e, t, n) {
    n.d(
      t,
      {},
      {
        S: function (e, t, n) {
          return t()
        },
      },
    )
  },
  Zb8o: function (e, t, n) {
    let l = (0, n("AApV").createContext)(null)
    n.d(t, {}, { B: l })
  },
  F4YZ: function (e, t, n) {
    n.d(t, { F: () => E, B: () => A })
    var l = n("dMO9"),
      a = n.n(l),
      r = n("nuXe"),
      i = n.n(r),
      o = n("fo2r"),
      s = n("meUz"),
      d = n("SGsN"),
      c = n("svjy"),
      u = n("ay73"),
      h = n("OWtl"),
      p = n("V3rO"),
      f = n("UXmr"),
      m = n("rhZq"),
      b = n("FHI1"),
      g = n("dPHU"),
      v = n("B1od"),
      x = n("EDyN"),
      w = n("r6TF"),
      y = n("kkgo"),
      I = n("h54q"),
      S = n("d6Ff"),
      j = n("y5af"),
      T = n("Og9d"),
      C = n("o27H"),
      k = n("Tsvt")
    let P = (0, o.T1)(h.u, (e) => ({}))
    function E(e, t, n) {
      let l = e.get(x.we),
        r = "manual" !== l && t.some(b.vA),
        o = a()(
          n.map((t) => {
            let n = (0, j.bO)(t)
            return null == n ? null : e.get(w.oI, n)
          }),
        )
      ;(0, T.PT)(e, t, n)
      let u = e.get(T.lI)
      return (function (e, t, n, l) {
        n.some((e) => e.startsWith("space:") || e.startsWith("site:") || (0, b.TD)(e)) && (0, x.qO)(e, "manual")
        let r = i()(a()(n.map(j.bO)))
        if (0 === r.length) return Promise.resolve()
        let o = e.get(v.XM)
        if (
          ((function (e, t) {
            for (let n of t)
              "pendingThreadId" in n
                ? (0, k.U)(e, n.pendingThreadId, !0, n.beforeThreadId)
                : (0, C.lN)(e, n.pendingWorktreeId, n.beforeThreadId)
          })(
            e,
            (function ({ sortablePinnedThreadKeys: e, tasksByKey: t }) {
              let n = [],
                l = null
              for (let a = e.length - 1; a >= 0; a--) {
                let r = t.get(e[a])
                if (null != r) {
                  if (null != r.summary) {
                    l = r.summary.conversationId
                    continue
                  }
                  ;((r.pendingWorktree ?? r.pendingThreadStart).pinnedBeforeThreadId ?? null) !== l &&
                    (null != r.pendingThreadStart
                      ? n.push({ pendingThreadId: r.pendingThreadStart.clientThreadId, beforeThreadId: l })
                      : n.push({ pendingWorktreeId: r.pendingWorktree.id, beforeThreadId: l }))
                }
              }
              return n.reverse()
            })({ sortablePinnedThreadKeys: r, tasksByKey: new Map(t.map((e) => [e.key, e])) }),
          ),
          !l &&
            (0, j.hN)(
              t.map((e) => e.key),
              r,
            ))
        )
          return Promise.resolve()
        let s = i()((0, j.jF)(r, (0, I.mU)(t))),
          d = (0, j.fp)({ threadIds: o, visibleThreadIds: s, nextVisibleThreadIds: s })
        return A(e, { pinnedThreadIds: o, nextPinnedThreadIds: d })
      })(e, o, t, r)
        .then(() => !0)
        .catch(() => {
          let r = e.get(T.lI),
            i = e.get(x.we)
          if ((0, j.hN)(r, u)) ((0, T.PT)(e, n, t), (0, x.qO)(e, "manual" === i ? l : i))
          else {
            let t = new Set(r),
              n = new Map()
            for (let [e, l] of (0, I.mU)(o)) {
              let a = (0, b.h8)(e),
                r = t.has(a) ? a : (0, b.h8)((0, S.z3)((0, s.JXB)(l)))
              t.has(r) && n.set(l, r)
            }
            let l = a()(e.get(v.XM).map((e) => n.get(e))),
              d = (0, j.fp)({ threadIds: r, visibleThreadIds: l, nextVisibleThreadIds: l })
            if ((0, j.hN)(r, d)) return !1
            ;((0, T.PT)(e, d, r), (0, x.qO)(e, i))
          }
          return (
            e
              .get(d.Id)
              .danger(
                e
                  .get(c.g)
                  .formatMessage({
                    id: "sidebarElectron.pinnedOrder.saveError",
                    defaultMessage: "Couldn\u2019t save pinned order",
                    description: "Shown when saving task order in the Pinned sidebar fails and that order is restored",
                  }),
                { errorAnalytics: { toastId: "sidebarElectron.pinnedOrder.saveError" } },
              ),
            !1
          )
        })
    }
    async function A(e, { pinnedThreadIds: t, nextPinnedThreadIds: n }) {
      let l = i()(t),
        a = i()(n)
      if (((0, x.qO)(e, "manual"), !(0, j.hN)(l, a)))
        return e.get(u.XF)
          ? (async function (e, t, n) {
              let l = e.query.snapshot(u.yQ),
                a = (0, u.oL)(e) ?? e.get(u.yQ).data
              if (a?.serverOrderedThreadIds == null) return
              let r = i()(N(e, n)),
                o = new Set(a.serverOrderedThreadIds),
                d = r.filter((e) => o.has(e)),
                c = e.get(v.PN),
                h = (0, u.xn)(e)
              ;(e.set(v.PN, r), l.setData({ ...a, threadIds: r, serverOrderedThreadIds: d }))
              let p = e.get(P, void 0),
                b = p.save,
                x = {
                  confirmed: { ...a, serverOrderedThreadIds: a.serverOrderedThreadIds },
                  confirmedPersistedOrder: c,
                  done: Promise.resolve(),
                }
              ;((p.save = x),
                (x.done = (async function () {
                  null != b &&
                    (await b.done.catch(() => {}),
                    (x.confirmed = b.confirmed),
                    (x.confirmedPersistedOrder = b.confirmedPersistedOrder))
                  let n = new Set(x.confirmed.serverOrderedThreadIds),
                    l = W(
                      e,
                      r.filter((e) => n.has(e)),
                    ),
                    a = W(e, x.confirmed.serverOrderedThreadIds),
                    i = !1
                  for (let [t, n] of a) {
                    let a = l.get(t)
                    if (null == a) continue
                    let o = new Set(a),
                      d = (0, j.fp)({ threadIds: n, visibleThreadIds: a, nextVisibleThreadIds: a }),
                      c = n,
                      u = async (l, a) => {
                        ;(w(),
                          await (0, m.J3)(e, t, l, { kind: "placement", sectionId: s.vKV, beforeThreadId: a }, () =>
                            (0, f.x)(r, {
                              movedThreadId: l,
                              beforeThreadId: a,
                              hostId: t || void 0,
                              useAppServerPins: !0,
                            }),
                          ),
                          (i = !0),
                          (c = (0, s.R_c)({ threadIds: c, threadId: l, beforeThreadId: a })))
                        let o = (0, j.fp)({
                          threadIds: x.confirmed.serverOrderedThreadIds,
                          visibleThreadIds: n,
                          nextVisibleThreadIds: c,
                        })
                        x.confirmed = {
                          ...x.confirmed,
                          serverOrderedThreadIds: o,
                          threadIds: (0, g.$)(r, o, (t) => (0, y.M0)(e.get, (0, s.JXB)(t)) ?? ""),
                        }
                      },
                      h = (0, j.Y9)(n, d)
                    if (null != h && o.has(h.threadId)) {
                      await u(h.threadId, h.beforeThreadId)
                      continue
                    }
                    let p = null
                    for (let e of d.toReversed())
                      (o.has(e) && (c[c.indexOf(e) + 1] ?? null) !== p && (await u(e, p)), (p = e))
                  }
                  if (!i) {
                    let l = (null == b ? N(e, t) : x.confirmed.threadIds).filter((e) => !n.has(e)),
                      a = r.filter((e) => !n.has(e))
                    ;(0, j.hN)(l, a) ||
                      (w(),
                      await (0, f.x)(r, { useAppServerPins: !0 }),
                      (x.confirmed = { ...x.confirmed, threadIds: r }))
                  }
                  x.confirmedPersistedOrder = r
                })()))
              try {
                await x.done
              } catch (t) {
                throw (e.get(v.PN) === r && (l.setData(x.confirmed), e.set(v.PN, x.confirmedPersistedOrder)), t)
              } finally {
                ;(p.save === x && delete p.save, h())
              }
              function w() {
                let t = e.get(v.PN)
                if (null == t || !(0, j.hN)(t, r)) throw Error("Pinned thread order changed while saving")
              }
            })(e, l, a)
          : (async function (e, t) {
              let n = e.query.snapshot(u.yQ),
                l = n.getData(),
                a = (0, u.xn)(e)
              n.setData({ threadIds: t })
              try {
                await (0, f.x)(t)
              } catch (a) {
                let e = n.getData()
                throw (null != e && (0, j.hN)(e.threadIds, t) && n.setData(l), a)
              } finally {
                a()
              }
            })(e, a)
    }
    function N(e, t) {
      return t.flatMap((t) => {
        if (!(0, s.L$F)(t)) return [t]
        let n = e.get(p.Tl, t)
        return null == n ? [] : [n]
      })
    }
    function W(e, t) {
      let n = new Map()
      for (let l of t) {
        let t = (0, y.M0)(e.get, (0, s.JXB)(l)) ?? "",
          a = n.get(t)
        null == a ? n.set(t, [l]) : a.push(l)
      }
      return n
    }
  },
  MUTm: function (e, t, n) {
    var l = n("iRMi"),
      a = n("QcW8"),
      r = n("ZU27"),
      i = n("Kktf"),
      o = n("T8X0"),
      s = n("yGJW"),
      d = n("qixt"),
      c = n("sVEf"),
      u = n("dt6g")
    function h(e) {
      return e.get(a.kF) ? (0, c.y)(e.get(r.It.activeTab$)) : null
    }
    function p(e) {
      return "chatgpt-thread" === e.value.routeKind
        ? "tpp" === e.get(i.uh, e.value.conversationId)
          ? l.CodexExpandedSidePanelProductSurface.CODEX_EXPANDED_SIDE_PANEL_PRODUCT_SURFACE_WORK
          : l.CodexExpandedSidePanelProductSurface.CODEX_EXPANDED_SIDE_PANEL_PRODUCT_SURFACE_CHAT
        : "home" === e.value.routeKind && "chat" === e.get(o.uI)
          ? l.CodexExpandedSidePanelProductSurface.CODEX_EXPANDED_SIDE_PANEL_PRODUCT_SURFACE_CHAT
          : e.get(d.e2)
            ? l.CodexExpandedSidePanelProductSurface.CODEX_EXPANDED_SIDE_PANEL_PRODUCT_SURFACE_WORK
            : l.CodexExpandedSidePanelProductSurface.CODEX_EXPANDED_SIDE_PANEL_PRODUCT_SURFACE_CODEX
    }
    n.d(
      t,
      {},
      {
        Eu: function (e, { composerPresentation: t, productSurface: n }) {
          e.get(a.kF) &&
            (0, s.yy)(e, l.CodexExpandedSidePanelPromptSubmitted, {
              composerPresentation: t,
              productSurface: n,
              tabType: h(e) ?? void 0,
            })
        },
        I$: h,
        NL: p,
        sx: function (e, t) {
          ;(0, s.yy)(e, l.CodexExpandedSidePanelStateChanged, {
            isExpanded: t,
            source: e.get(u.v),
            productSurface: p(e),
            tabType: (0, c.y)(e.get(r.It.activeTab$)) ?? void 0,
          })
        },
      },
    )
  },
  qeru: function (e, t, n) {
    var l = n("alUj"),
      a = n("niyd"),
      r = n("on57"),
      i = n("AApV"),
      o = n("VsZQ"),
      s = n("Uokk"),
      d = n("jqSg"),
      c = n("bVeK"),
      u = n("jZDY"),
      h = n("KkZX")
    let p = (0, i.createContext)(null),
      f = "u" < typeof window ? i.useEffect : i.useLayoutEffect
    function m(e) {
      let t,
        n,
        r,
        o = (0, a.c)(10),
        { page: s, onResponseTimeout: d, status: c } = e,
        h = void 0 !== s && s,
        m = (0, i.useContext)(p),
        b = (0, u.I)()
      return (
        o[0] !== d || o[1] !== m || o[2] !== h || o[3] !== c
          ? ((t = () => {
              let e = m?.register({ part: h ? "page" : "transcript", status: c })
              if (!d) return e
              let t = window.setTimeout(d, 5e3)
              return () => {
                ;(window.clearTimeout(t), e?.())
              }
            }),
            (n = [h, m, c, d]),
            (o[0] = d),
            (o[1] = m),
            (o[2] = h),
            (o[3] = c),
            (o[4] = t),
            (o[5] = n))
          : ((t = o[4]), (n = o[5])),
        f(t, n),
        o[6] !== b || o[7] !== m || o[8] !== c
          ? ((r = null != m && b ? null : (0, l.jsx)(x, { status: c })), (o[6] = b), (o[7] = m), (o[8] = c), (o[9] = r))
          : (r = o[9]),
        r
      )
    }
    function b(e) {
      let t,
        n,
        o,
        s,
        d,
        c,
        u,
        f,
        b,
        y = (0, a.c)(19),
        { children: I, showCodexComposer: S } = e
      y[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = []), (y[0] = t)) : (t = y[0])
      let [j, T] = (0, i.useState)(t)
      y[1] === Symbol.for("react.memo_cache_sentinel")
        ? ((n = () => {
            let e = !1
            return {
              register: (t) => (
                (e = !0),
                T((e) => [...e, t]),
                () => {
                  T((e) => e.filter((e) => e !== t))
                }
              ),
              wasPending: () => e,
            }
          }),
          (y[1] = n))
        : (n = y[1])
      let [C] = (0, i.useState)(n)
      y[2] !== j ? ((o = j.findLast(v) ?? j.at(-1)), (y[2] = j), (y[3] = o)) : (o = y[3])
      let k = o
      return (
        y[4] === Symbol.for("react.memo_cache_sentinel") ? ((s = (0, l.jsx)(m, { page: !0 })), (y[4] = s)) : (s = y[4]),
        y[5] !== I ? ((d = (0, l.jsx)(i.Suspense, { fallback: s, children: I })), (y[5] = I), (y[6] = d)) : (d = y[6]),
        y[7] !== k ? ((c = null != k && (0, l.jsx)(x, { status: k.status })), (y[7] = k), (y[8] = c)) : (c = y[8]),
        y[9] !== j || y[10] !== S
          ? ((u =
              S &&
              j.some(g) &&
              (0, l.jsx)("div", {
                className: (0, r.A)(
                  h.Aj,
                  "pointer-events-none absolute inset-x-0 bottom-(--thread-composer-bottom-inset) z-10",
                ),
                children: (0, l.jsx)(w, { productMode: "codex" }),
              })),
            (y[9] = j),
            (y[10] = S),
            (y[11] = u))
          : (u = y[11]),
        y[12] !== d || y[13] !== c || y[14] !== u
          ? ((f = (0, l.jsxs)("div", {
              className: "relative flex h-full min-h-0 w-full flex-1 flex-col",
              children: [d, c, u],
            })),
            (y[12] = d),
            (y[13] = c),
            (y[14] = u),
            (y[15] = f))
          : (f = y[15]),
        y[16] !== C || y[17] !== f
          ? ((b = (0, l.jsx)(p, { value: C, children: f })), (y[16] = C), (y[17] = f), (y[18] = b))
          : (b = y[18]),
        b
      )
    }
    function g(e) {
      let { part: t } = e
      return "page" === t
    }
    function v(e) {
      let { part: t } = e
      return "transcript" === t
    }
    function x(e) {
      let t,
        n,
        r,
        i = (0, a.c)(9),
        { status: d } = e,
        c = (0, o.A)()
      if ("silent" === d) {
        let e
        return (
          i[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, l.jsx)("span", { hidden: !0, "data-thread-opening-pending": "" })), (i[0] = e))
            : (e = i[0]),
          e
        )
      }
      i[1] !== c || i[2] !== d
        ? ((t =
            "chatgpt" === d
              ? c.formatMessage({
                  id: "chatgptConversations.loadingConversation",
                  defaultMessage: "Loading ChatGPT conversation",
                })
              : void 0),
          (i[1] = c),
          (i[2] = d),
          (i[3] = t))
        : (t = i[3])
      let u = t
      return (
        i[4] !== u
          ? ((n = u ?? (0, l.jsx)(s.A, { id: "localConversation.loadingTask", defaultMessage: "Loading chat\u2026" })),
            (i[4] = u),
            (i[5] = n))
          : (n = i[5]),
        i[6] !== u || i[7] !== n
          ? ((r = (0, l.jsx)("div", {
              role: "status",
              className: "sr-only",
              "aria-label": u,
              "data-thread-opening-pending": "",
              children: n,
            })),
            (i[6] = u),
            (i[7] = n),
            (i[8] = r))
          : (r = i[8]),
        r
      )
    }
    function w(e) {
      let t,
        n,
        r,
        i,
        s,
        u = (0, a.c)(9),
        { productMode: h } = e,
        p = (0, o.A)()
      return (
        u[0] !== p || u[1] !== h
          ? ((t = (0, d.wd)(p, h, { isFollowUp: !0 })), (u[0] = p), (u[1] = h), (u[2] = t))
          : (t = u[2]),
        u[3] !== t
          ? ((n = (0, l.jsx)("span", {
              className:
                "box-content block min-h-(--min-height-composer) truncate p-(--padding-composer-input) text-size-chat leading-(--line-height-composer) composer-placeholder [--composer-editor-placeholder-opacity:var(--opacity-composer-placeholder)]",
              children: t,
            })),
            (u[3] = t),
            (u[4] = n))
          : (n = u[4]),
        u[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, l.jsx)("div", {
              className: "grid size-token-button-composer place-items-center",
              children: (0, l.jsx)(c.xFs, { className: "icon-sm" }),
            })),
            (u[5] = r))
          : (r = u[5]),
        u[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, l.jsxs)("div", {
              className:
                "mt-(--spacing-composer-input-footer) flex justify-between px-2 pb-(--spacing-composer-footer-bottom)",
              children: [
                r,
                (0, l.jsx)("div", {
                  className: "grid size-token-button-composer place-items-center rounded-full bg-surface-tertiary",
                  children: (0, l.jsx)(c.npO, { className: "icon-sm" }),
                }),
              ],
            })),
            (u[6] = i))
          : (i = u[6]),
        u[7] !== n
          ? ((s = (0, l.jsxs)("div", {
              "aria-hidden": !0,
              "data-thread-opening-composer": "",
              inert: !0,
              className:
                "rounded-(--composer-radius) bg-surface-elevated-secondary text-secondary shadow-(--elevation-composer) before:block before:p-(--padding-composer-empty-attachments) dark:shadow-(--elevation-composer-dark)",
              children: [n, i],
            })),
            (u[7] = n),
            (u[8] = s))
          : (s = u[8]),
        s
      )
    }
    n.d(
      t,
      {},
      {
        I_: m,
        Wn: function (e) {
          let t,
            n,
            r,
            o,
            s = (0, a.c)(14),
            { waiting: d, responsePending: c, onResponseTimeout: u, status: h, children: f } = e,
            b = (0, i.useContext)(p)
          s[0] !== b ? ((t = () => b?.wasPending() === !0), (s[0] = b), (s[1] = t)) : (t = s[1])
          let [g] = (0, i.useState)(t),
            v = c || (g && d)
          s[2] !== u || s[3] !== v || s[4] !== h
            ? ((n = v ? (0, l.jsx)(m, { status: h, onResponseTimeout: u }) : null),
              (s[2] = u),
              (s[3] = v),
              (s[4] = h),
              (s[5] = n))
            : (n = s[5])
          let x = v || void 0,
            w = v ? "invisible contents" : "contents"
          return (
            s[6] !== f || s[7] !== v || s[8] !== x || s[9] !== w
              ? ((r = (0, l.jsx)("div", { "aria-busy": x, className: w, inert: v, children: f })),
                (s[6] = f),
                (s[7] = v),
                (s[8] = x),
                (s[9] = w),
                (s[10] = r))
              : (r = s[10]),
            s[11] !== n || s[12] !== r
              ? ((o = (0, l.jsxs)(l.Fragment, { children: [n, r] })), (s[11] = n), (s[12] = r), (s[13] = o))
              : (o = s[13]),
            o
          )
        },
        r1: function (e) {
          return null == (0, i.useContext)(p)
            ? (0, l.jsx)(b, { ...e })
            : (0, l.jsx)(l.Fragment, { children: e.children })
        },
        xS: x,
      },
    )
  },
  apL4: function (e, t, n) {
    n.d(t, { P: () => j, n: () => S })
    var l = n("alUj"),
      a = n("niyd"),
      r = n("on57"),
      i = n("fo2r"),
      o = n("e2yU"),
      s = n("AGyq"),
      d = n("RU3e"),
      c = n("n5iL"),
      u = n("XYHU"),
      h = n("svjy"),
      p = n("yC2B"),
      f = n("ziRc"),
      m = n("GaA7"),
      b = n("OWtl"),
      g = n("tSEg"),
      v = n("pZMh")
    let x = { meta: f.RZ, control: f.nw, alt: f.bd },
      w = (0, i.un)(
        b.u,
        ({ get: e }) =>
          (0, s.RR)({ primaryNumberShortcutTarget: e(c.nH)?.primaryNumberShortcutTarget, isMacOS: "macOS" === e(u.IU) })
            .tabs.keyboardModifier,
      ),
      y = (0, i.SZ)(b.u, !1, ({ get: e, set: t, scope: n }) => {
        let l,
          a = e(w),
          r = x[a],
          i = "macOS" === e(u.IU) ? m.appServices.keyboardModifiers : null,
          o = !1,
          s = () => {
            let e = l
            ;((l = void 0), e?.[Symbol.dispose]())
          },
          c = () => {
            if (null == i) return void t(!0)
            let e = (0, f.Uc)(),
              d = (a) => {
                if (l === u) {
                  if ("held" === a) return void t(!0)
                  if ((s(), "unavailable" === a)) return void t(o)
                  if ((0, f.Uc)() !== e) return void c()
                  ;(t(!1), n.set(r, !1))
                }
              },
              u = i.watchHold(a, d)
            ;((l = u), u.onRpcBroken(() => d("unavailable")))
          },
          h = n.watch(({ get: e }) => {
            let n = !1 !== e(d.$O)
            o = e(r)
            let a = null != l && !document.hasFocus()
            if (!n || (!o && !a)) {
              ;(s(), t(!1))
              return
            }
            if (null == l) {
              let e = setTimeout(c, 500)
              return () => clearTimeout(e)
            }
          })
        return () => {
          ;(h(), s())
        }
      }),
      I = (0, i.i1)(g.GD, (e, { get: t }) => {
        let n = (0, p.b)(t(h.g).locale),
          l = t(v.HC),
          a = l.findIndex((t) => ("primary" === t ? t : t.dndId) === e)
        if (-1 === a) return null
        let r = "rtl" === n ? l.length - 1 - a : a
        if (r >= 8 && r !== l.length - 1) return null
        let i = s.CX[Math.min(r, 8)]
        return null == i ? null : t(c.X1, i)
      })
    function S(e) {
      let t,
        n = (0, a.c)(2),
        { tabId: r } = e,
        s = (0, i.Ul)(y),
        d = (0, i._U)(s ? I : null, r)
      return (
        n[0] !== d
          ? ((t =
              null == d
                ? null
                : (0, l.jsx)("span", {
                    "aria-hidden": !0,
                    className: "shrink-0 text-codex-description select-none",
                    children: (0, l.jsx)(o.x, { keysLabel: d }),
                  })),
            (n[0] = d),
            (n[1] = t))
          : (t = n[1]),
        t
      )
    }
    function j(e) {
      let t,
        n,
        s,
        d,
        c = (0, a.c)(11),
        { children: u } = e,
        h = (0, i._U)(I, "primary"),
        p = (0, i.Ul)(null != h && y),
        f = p && "invisible"
      return (
        c[0] !== f
          ? ((t = (0, r.A)("icon-xs col-start-1 row-start-1 flex items-center justify-center", f)),
            (c[0] = f),
            (c[1] = t))
          : (t = c[1]),
        c[2] !== u || c[3] !== t
          ? ((n = (0, l.jsx)("span", { className: t, children: u })), (c[2] = u), (c[3] = t), (c[4] = n))
          : (n = c[4]),
        c[5] !== h || c[6] !== p
          ? ((s =
              null != h &&
              (0, l.jsx)(o.x, { keysLabel: h, className: (0, r.A)("col-start-1 row-start-1", !p && "invisible") })),
            (c[5] = h),
            (c[6] = p),
            (c[7] = s))
          : (s = c[7]),
        c[8] !== n || c[9] !== s
          ? ((d = (0, l.jsxs)("span", {
              "aria-hidden": !0,
              className: "grid place-items-center [&>kbd]:!px-1",
              children: [n, s],
            })),
            (c[8] = n),
            (c[9] = s),
            (c[10] = d))
          : (d = c[10]),
        d
      )
    }
  },
  xl4g: function (e, t, n) {
    var l = n("fo2r"),
      a = n("V3rO")
    let r = (0, l.vP)(a.l7, ({ scope: e }) => e.value.clientThreadId)
    n.d(t, {}, { K: r })
  },
  YdMv: function (e, t, n) {
    n.d(
      t,
      {},
      {
        M: function (e) {
          if (null == e) return
          let t = (t) => {
            let n = t.deltaMode
            if (
              !t.cancelable ||
              t.defaultPrevented ||
              t.ctrlKey ||
              t.metaKey ||
              t.altKey ||
              t.shiftKey ||
              0 !== t.deltaX ||
              0 === t.deltaY
            )
              return
            let l = e.scrollWidth - e.clientWidth
            if (l <= 0) return
            let a = getComputedStyle(e)
            if ("clip" === a.overflowX) return
            let r = "rtl" === a.direction ? -1 : 1,
              i = t.deltaY
            n === WheelEvent.DOM_DELTA_LINE
              ? (i *= parseFloat(a.lineHeight) || parseFloat(a.fontSize))
              : n === WheelEvent.DOM_DELTA_PAGE && (i *= e.clientWidth)
            let o = e.scrollLeft
            ;((e.scrollLeft = r * Math.min(l, Math.max(0, r * o + i))), e.scrollLeft !== o && t.preventDefault())
          }
          return (e.addEventListener("wheel", t, { passive: !1 }), () => e.removeEventListener("wheel", t))
        },
      },
    )
  },
  hZX8: function (e, t, n) {
    var l = n("AApV")
    n.d(
      t,
      {},
      {
        L: function (e, t, n) {
          ;(0, l.useInsertionEffect)(() => e.on(t, n), [e, t, n])
        },
      },
    )
  },
}
//# sourceMappingURL=819786.e2e59e1bfe.js.map
