export const __rspack_esm_ids = [652320]
export const __webpack_modules__ = {
  toSb(e, t, n) {
    var a = n("alUj")
    ;(n("AApV"),
      (t.A = (e) =>
        (0, a.jsxs)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: 20,
          height: 20,
          fill: "none",
          stroke: "currentColor",
          strokeLinecap: "round",
          strokeLinejoin: "round",
          strokeWidth: 1.6,
          viewBox: "0 0 24 24",
          ...e,
          children: [
            (0, a.jsx)("circle", { cx: 12, cy: 12, r: 7.25 }),
            (0, a.jsx)("ellipse", { cx: 12, cy: 12, rx: 10.5, ry: 3.5, transform: "rotate(-30 12 12)" }),
          ],
        })))
  },
  PxnS(e, t, n) {
    var a = n("EA6X"),
      r = n("lSdY"),
      l = n("fo2r"),
      i = n("aiHW"),
      s = n("yGJW"),
      o = n("OWtl"),
      d = n("xsLm"),
      u = n("HgLj"),
      c = n("XW2n")
    let p = (0, l.vP)(o.u, () => new WeakMap()),
      h = (0, l.i1)(o.u, ({ widgetType: e, turnMessageId: t, sourceMessageId: n }, { get: a }) => {
        let l = a(c.vj)
        if (l?.productExperience !== r.b.CHATGPT_PRODUCT_EXPERIENCE_DOTS) return
        let i = n ?? t,
          s = null != t && l.messageIds.has(t) ? t : void 0
        if (null != i && (l.messageIds.has(i) || null != s))
          return { widgetType: e, messageId: i, assistantMessageId: s }
      })
    function f(e, t, n, r) {
      ;(0, s.yy)(e, a.wk, {
        ...t,
        actionType: n,
        widgetActionTarget: r,
        surfaceLocation: a.Rc.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_RESPONSE,
        isGenui: "model_written_dil" === t.widgetType || void 0,
      })
    }
    n.d(
      t,
      {},
      {
        Sl: h,
        bh: function (e, t, n, a) {
          return (0, u.P)(a, (n) => {
            if (!t || !n) return
            let a = e.get(p)
            if (a.get(n) !== t.messageId)
              return (0, d.q)(
                n,
                () => {
                  for (let e = (0, i.lh)(n); e; e = (0, i.lh)(e))
                    if (e.hasAttribute("data-shared-answer-widget-shell")) return !0
                  return (
                    a.set(n, t.messageId),
                    f(e, t, "CHATGPT_ENGAGEMENT_ACTION_TYPE_VIEWPORT_IMPRESSION", "widget_container"),
                    !0
                  )
                },
                { threshold: 0.01 },
              )
          })(n)
        },
        oT: function (e, t, n) {
          t && f(e, t, "CHATGPT_ENGAGEMENT_ACTION_TYPE_CLICKED", n)
        },
      },
    )
  },
  uQwp(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      l = n("JyQW"),
      i = n("VsZQ"),
      s = n("jHDJ"),
      o = n("uuN8"),
      d = n("sMz9"),
      u = n("cMQ6")
    function c(e, t) {
      return t + 1
    }
    ;(n("YjxB"),
      n.d(
        t,
        {},
        {
          U: function (e) {
            let t,
              n,
              p,
              h,
              f,
              m,
              g,
              b,
              x,
              v,
              y,
              I,
              w,
              k,
              j,
              S = (0, r.c)(41),
              { code: _, tool: A, provider: M, providerIcon: E, fullHeight: C } = e,
              N = (0, i.A)()
            S[0] !== _.text ? ((t = _.text.split("\n").map(c).join("\n")), (S[0] = _.text), (S[1] = t)) : (t = S[1])
            let R = t
            if (
              (S[2] !== E
                ? ((n =
                    E &&
                    (0, a.jsx)("span", { "aria-hidden": "true", className: "shrink-0 text-secondary", children: E })),
                  (S[2] = E),
                  (S[3] = n))
                : (n = S[3]),
              S[4] !== M
                ? ((p =
                    M &&
                    (0, a.jsxs)(a.Fragment, {
                      children: [
                        M,
                        " ",
                        (0, a.jsx)("span", { "aria-hidden": "true", className: "before:content-['\xb7']" }),
                        " ",
                      ],
                    })),
                  (S[4] = M),
                  (S[5] = p))
                : (p = S[5]),
              S[6] !== A)
            ) {
              let e
              ;(S[8] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = /^mcp__codex_apps__/), (S[8] = e))
                : (e = S[8]),
                (h = A.replace(e, "")),
                (S[6] = A),
                (S[7] = h))
            } else h = S[7]
            ;(S[9] !== h
              ? ((f = (0, a.jsx)("code", { tabIndex: 0, className: "font-mono select-all", children: h })),
                (S[9] = h),
                (S[10] = f))
              : (f = S[10]),
              S[11] !== p || S[12] !== f
                ? ((m = (0, a.jsxs)("span", {
                    className: "min-w-0 flex-1 truncate text-xs text-secondary",
                    children: [p, f],
                  })),
                  (S[11] = p),
                  (S[12] = f),
                  (S[13] = m))
                : (m = S[13]),
              S[14] !== m || S[15] !== A
                ? ((g = (0, a.jsx)(l.m, { content: A, enabledWhen: "target-overflows", children: m })),
                  (S[14] = m),
                  (S[15] = A),
                  (S[16] = g))
                : (g = S[16]),
              S[17] !== _.text
                ? ((b = (0, a.jsx)(o.i, {
                    iconOnly: !0,
                    variant: "blockAction",
                    className: "shrink-0",
                    onCopy: (e) => (0, d.lW)(_.text, e),
                  })),
                  (S[17] = _.text),
                  (S[18] = b))
                : (b = S[18]),
              S[19] !== n || S[20] !== g || S[21] !== b
                ? ((x = (0, a.jsxs)("div", {
                    className: "flex min-w-0 items-center gap-2 border-b border-default py-1 ps-3 pe-1",
                    children: [n, g, b],
                  })),
                  (S[19] = n),
                  (S[20] = g),
                  (S[21] = b),
                  (S[22] = x))
                : (x = S[22]),
              S[23] !== _.tab || S[24] !== N
                ? ((v = N.formatMessage(u.a_[_.tab])), (S[23] = _.tab), (S[24] = N), (S[25] = v))
                : (v = S[25]))
            let z = void 0 !== C && C ? "overflow-x-auto" : "max-h-96 overflow-auto"
            return (
              S[26] !== R
                ? ((y = (0, a.jsx)("pre", {
                    "aria-hidden": "true",
                    className: "shrink-0 text-end leading-5 text-tertiary select-none",
                    children: R,
                  })),
                  (S[26] = R),
                  (S[27] = y))
                : (y = S[27]),
              S[28] !== _.language || S[29] !== _.text
                ? ((I = (0, a.jsx)(s.CodeSnippet, {
                    variant: "hover",
                    content: _.text,
                    language: _.language,
                    showActionBar: !1,
                    renderSvgAsImage: !1,
                    codeClassName: "block leading-5",
                  })),
                  (S[28] = _.language),
                  (S[29] = _.text),
                  (S[30] = I))
                : (I = S[30]),
              S[31] !== y || S[32] !== I
                ? ((w = (0, a.jsxs)("div", {
                    className: "flex w-max min-w-full items-start gap-3 p-3 font-mono text-xs leading-5",
                    children: [y, I],
                  })),
                  (S[31] = y),
                  (S[32] = I),
                  (S[33] = w))
                : (w = S[33]),
              S[34] !== v || S[35] !== z || S[36] !== w
                ? ((k = (0, a.jsx)("div", {
                    dir: "ltr",
                    role: "region",
                    "aria-label": v,
                    tabIndex: 0,
                    className: z,
                    children: w,
                  })),
                  (S[34] = v),
                  (S[35] = z),
                  (S[36] = w),
                  (S[37] = k))
                : (k = S[37]),
              S[38] !== x || S[39] !== k
                ? ((j = (0, a.jsxs)("div", {
                    className: "overflow-hidden rounded-xl border border-default bg-surface-secondary",
                    children: [x, k],
                  })),
                  (S[38] = x),
                  (S[39] = k),
                  (S[40] = j))
                : (j = S[40]),
              j
            )
          },
        },
      ))
  },
  uB7x(e, t, n) {
    var a = n("CsaD"),
      r = n("ASxG")
    let l = r
        .YjP()
        .min(1)
        .max(80)
        .refine((e) => !/\p{Surrogate}/u.test(e), "Annotation IDs must be well-formed Unicode"),
      i = r.rej({
        id: l,
        label: a.qc,
        selector: r.YjP().min(1).max(1024),
        tagName: r.YjP().regex(/^[a-z][a-z0-9-]{0,79}$/),
        visible: r.zMY().optional(),
        rect: r.rej({ x: r.aig(), y: r.aig(), width: r.aig().nonnegative(), height: r.aig().nonnegative() }),
      }),
      s = r.rej({
        registrationId: l,
        annotationControls: a.Rf.refine(
          (e) => JSON.stringify(e).length <= 16384,
          "Annotation controls exceed the maximum size",
        ),
        targets: r.YOg(i).min(1).max(128),
      }),
      o = r.rej({
        carousel: r.aig().int().nonnegative().max(31),
        label: r.YjP().max(256).optional(),
        variant: r.YjP().min(1).max(256),
      }),
      d = r
        .gMt("type", [
          s.extend({ type: r.euz("register") }),
          s.extend({ type: r.euz("update") }),
          r.rej({ type: r.euz("select"), registrationId: l, targetId: l }),
          r.rej({ type: r.euz("dispose"), registrationId: l }),
          r.rej({ type: r.euz("escape") }),
          r.rej({ type: r.euz("variants"), selectedVariants: r.YOg(o).max(32) }),
        ])
        .superRefine((e, t) => {
          if ("register" !== e.type && "update" !== e.type) return
          let n = new Set()
          for (let [a, r] of e.targets.entries())
            (n.has(r.id) &&
              t.addIssue({
                code: "custom",
                message: "Annotation target IDs must be unique",
                path: ["targets", a, "id"],
              }),
              n.add(r.id))
        })
    n.d(t, {}, { A: d, g: "__codex_visualization_annotations__" })
  },
  v0nn(e, t, n) {
    n.d(
      t,
      {},
      {
        m: function (e, t) {
          let n = e.contentDocument
          if (null == n) throw Error("Visualization frame is unavailable")
          let a = n.createElement("meta")
          ;((a.httpEquiv = "Content-Security-Policy"),
            (a.content = `default-src 'none'; frame-src ${t}; base-uri 'none'; form-action 'none'`),
            n.head.append(a),
            (n.documentElement.style.colorScheme = "light dark"),
            (n.body.style.margin = "0"))
          let r = e.ownerDocument.createElement("iframe")
          return (
            r.setAttribute("sandbox", "allow-scripts allow-same-origin"),
            r.setAttribute("referrerpolicy", "no-referrer"),
            (r.style.cssText = "display:block;width:100%;height:100vh;border:0"),
            n.body.append(r),
            r
          )
        },
      },
    )
  },
  pndd(e, t, n) {
    var a = n("Nh13")
    n.d(
      t,
      {},
      {
        w: function ({ accountId: e, userId: t, source: n, file: r, fragment: l, desiredAccessMode: i }) {
          return null == e || null == t
            ? null
            : {
                accountId: e,
                userId: t,
                sourceHostId: "codex" === n.kind ? n.hostId : "chatgpt",
                sourceThreadId: n.threadId,
                file: r,
                revision: `fragment-v1-${(0, a.D)(l)}`,
                desiredAccessMode: i,
              }
        },
      },
    )
  },
  Lec7(e, t, n) {
    var a = n("E8Sp"),
      r = n("jAnS")
    n.d(
      t,
      {},
      {
        H: function (e, t) {
          "chatgpt" === t.backend
            ? (0, a.oo)(e, (0, r.mv)(t.threadId ?? t.clientThreadId))
            : null != t.threadId && (0, a.Bq)(e, t.threadId, t.hostId)
        },
      },
    )
  },
  rD20(e, t, n) {
    var a = n("meUz"),
      r = n("ASxG"),
      l = n("KaH3")
    let i = r.Ikc({
        id: r.YjP(),
        project_id: r.YjP(),
        status: r.euz("succeeded"),
        type: r.euz("publish"),
        url: r.YjP(),
      }),
      s = r
        .Ikc({
          result: r.Pq9().optional(),
          structuredContent: r.Pq9().optional(),
          structured_content: r.Pq9().optional(),
        })
        .catch({}),
      o = "(?:get_deployment_status|save_version_and_deploy_private|deploy_private_site_version|deploy_site_version)",
      d = RegExp(`^sites[._]${o}$`),
      u = RegExp(`/(?:sites_)?${o}$`)
    n.d(
      t,
      {},
      {
        r: function (e) {
          if (
            "codex_apps" !== e.invocation.server ||
            !e.completed ||
            e.result?.type !== "success" ||
            0 === (0, l.yT)([e]).length
          )
            return null
          let t = e.invocationResourceUri ?? e.mcpAppResourceUri
          if (!(null == t ? d.test(e.invocation.tool) : u.test(t))) return null
          let n = e.result.structuredContent,
            r = s.parse(n),
            o = s.parse(r.result),
            c = i.safeParse(
              r.structuredContent ??
                r.structured_content ??
                o.structuredContent ??
                o.structured_content ??
                r.result ??
                n,
            )
          if (!c.success || !c.data.id.trim() || !c.data.project_id.trim()) return null
          try {
            let e = new URL(c.data.url)
            if ("https:" !== e.protocol || e.username || e.password || (0, a.hfz)(e.href)) return null
            return { projectId: c.data.project_id, url: e.href }
          } catch {
            return null
          }
        },
      },
    )
  },
  QpmX(e, t, n) {
    var a = n("bH3R"),
      r = n("fo2r"),
      l = n("meUz"),
      i = n("ASxG"),
      s = n("ChYf"),
      o = n("Dgwo"),
      d = n("l00C"),
      u = n("Biv6"),
      c = n("hyoK"),
      p = n("pA0U"),
      h = n("KvJy"),
      f = n("SPnB"),
      m = n("aFoA"),
      g = n("OOaz"),
      b = n("FkWE"),
      x = n("yGJW"),
      v = n("OWtl"),
      y = n("gZd7"),
      I = n("V3rO")
    n("G5p6")
    var w = n("d6Ff"),
      k = n("mZsk"),
      j = n("OMIV"),
      S = n("kpIY"),
      _ = n("Qox8"),
      A = n("UglZ"),
      M = n("rD20")
    let E = "codex:visualization-share-admissions-v1",
      C = i.g1P(i.YjP(), i.KCZ([A.z2, A.tE])),
      N = (0, r.bD)(v.u, (e) => "idle", void 0, { autoDispose: !1 }),
      R = (0, r.bD)(v.u, (e) => null, void 0, { autoDispose: 6e4 }),
      z = (0, r.T1)(v.u, () => new Map()),
      P = (0, r.A4)(
        v.u,
        (e) => null,
        (e, { get: t }) => {
          if (
            "chatgpt" === e.backend ||
            null == e.threadId ||
            !t(j.JW, "4070967303") ||
            t(f.chatGptAuthenticatedAccountId$) !== e.accountId ||
            t(f.o8) !== e.userId
          )
            return
          let n = t(d.u$, e.hostId)
          if (null == n) return
          let a = n.rpc.ensureConversationHistoryLoaded((0, l.JXB)(e.threadId), [], { force: !0 })
          return (a.catch(() => {}), () => a[Symbol.dispose]())
        },
        { key: (e) => JSON.stringify([D(e), e.attemptId, e.threadId]), autoDispose: !0 },
      ),
      O = (0, r.SZ)(
        v.u,
        () => "loading",
        ({ set: e }) => {
          let t = !0
          return (
            n
              .e(818386)
              .then(() => n("HXTG"))
              .then(
                (n) => {
                  t && e(n)
                },
                () => {
                  t && e("failed")
                },
              ),
            () => {
              t = !1
            }
          )
        },
      )
    function T(e) {
      return `${E}:${D(e)}`
    }
    function D(e) {
      return JSON.stringify([e.accountId, e.userId, e.sourceHostId, e.sourceThreadId, e.file, e.revision])
    }
    function L(e, t) {
      return e.get(f.chatGptAuthenticatedAccountId$) === t.accountId && e.get(f.o8) === t.userId
    }
    function F(e, t) {
      if (!L(e, t)) return !1
      let n = D(t),
        a = A.Us.safeParse((0, S.TB)(A.dj)).data
      return null != a && null == a[n] && Object.keys(a).length >= 100
        ? (e.set(N, n, "capacity"), !1)
        : ((0, S.EG)(A.dj, { entries: { [n]: { value: t } } }), !0)
    }
    function U(e, t) {
      if (!L(e, t)) return null
      let n = A.Us.safeParse((0, S.TB)(A.dj)).data,
        a = D(t),
        r = e.get(R, a),
        l = n?.[a],
        i = null != r && r.attemptId !== l?.attemptId ? r : l
      if (null == i) return null
      let s =
        i.threadId ??
        ("chatgpt" === i.backend
          ? e.get(m.CL, i.clientThreadId)
          : (e.get(I.Tl, i.clientThreadId) ?? H(e.get(y.H, i.clientThreadId))))
      return null == s ? i : { ...i, threadId: s }
    }
    function B(e, t) {
      let n
      if (!e.get(j.JW, "4070967303")) return Promise.resolve()
      let a = U(e, t)
      if (null == a) return Promise.resolve()
      if (
        null != a.publication &&
        (null == a.desiredAccessMode ||
          "confirmed" === a.publication.accessStatus ||
          "failed" === a.publication.accessStatus)
      )
        return V(e, a).catch(() => {})
      let r = e.get(z, void 0),
        i = D(t),
        s = r.get(i)
      if (null != s) return s
      let o = e
        .when(({ get: e }) => {
          if (!e(j.JW, "4070967303")) return !0
          let a = e(W, t)
          return ["ready", "sharing", "sharing-failed", "failed", "account-changed"].includes(a.phase)
            ? ((n = a), !0)
            : (null != a.job && "chatgpt" !== a.job.backend && null != a.job.threadId && e(P, a.job), !1)
        })
        .then(async () => {
          if (n?.phase === "ready" || n?.phase === "sharing") {
            let a = U(e, t)
            if (a?.attemptId !== n.job.attemptId) return
            let r = { ...a, publication: a.publication ?? { url: n.url, projectId: n.projectId } }
            F(e, r) &&
              ("sharing" === n.phase &&
                (await (async function (e, t) {
                  if (!e.get(j.JW, "4070967303") || null == t.publication || !L(e, t)) return
                  let { projectId: n } = t.publication,
                    a = "failed"
                  try {
                    if (
                      (await e.when(({ get: e }) => {
                        if (
                          !e(j.JW, "4070967303") ||
                          e(f.chatGptAuthenticatedAccountId$) !== t.accountId ||
                          e(f.o8) !== t.userId
                        )
                          return !0
                        if ("chatgpt" === t.backend) {
                          let n = e(O)
                          return "string" != typeof n && e(n.cloudShareTaskFinished$, t)
                        }
                        if (null == t.threadId) return !1
                        let n = { hostId: t.hostId, threadId: (0, l.JXB)(t.threadId) }
                        ;(e(c.Ct, n), e(P, t))
                        let a = e(u.zp, n)
                        if (a?.type === "active") return a.activeFlags.length > 0
                        let r = e(c._2, n),
                          i = e(c.OM, r)
                        return !0 === e(c.uI, n) && ("completed" === i || "failed" === i || "interrupted" === i)
                      }),
                      await e.query.invalidate(h.ox, n, { refetchType: "none" }),
                      !e.get(j.JW, "4070967303") || !L(e, t))
                    )
                      return
                    let r = await e.query.fetch(h.ox, n)
                    r?.access_mode === "workspace_all" && (a = "confirmed")
                  } catch {}
                  if (!e.get(j.JW, "4070967303")) return
                  let r = U(e, t)
                  r?.attemptId === t.attemptId &&
                    null != r.publication &&
                    F(e, { ...r, publication: { ...r.publication, accessStatus: a } })
                })(e, r)),
              await V(e, r))
          }
        })
        .catch(() => {})
        .finally(() => r.delete(i))
      return (
        r.set(i, o),
        "preparing" === a.phase &&
          null == a.threadId &&
          (async function (e, t) {
            await navigator.locks?.request(T(t), () =>
              navigator.locks.request(E, () => {
                if (!e.get(j.JW, "4070967303")) return
                let n = U(e, t),
                  a = C.parse(JSON.parse(localStorage.getItem(E) ?? "{}"))[D(t)]
                n?.attemptId === t.attemptId &&
                  "preparing" === n.phase &&
                  null == n.threadId &&
                  null == n.publication &&
                  a?.attemptId === t.attemptId &&
                  "preparing" === a.phase &&
                  F(e, { ...n, phase: "failed" })
              }),
            )
          })(e, a).catch(() => {}),
        o
      )
    }
    async function V(e, t) {
      if (!_.H) return
      let r = U(e, t)
      if (
        r?.attemptId !== t.attemptId ||
        "pending" !== r.completionFeedback ||
        null == r.publication ||
        ("workspace_all" === r.desiredAccessMode && "confirmed" !== r.publication.accessStatus) ||
        !e.get(j.JW, "4070967303") ||
        (await e.when(
          ({ get: e }) =>
            !e(j.JW, "4070967303") ||
            e(f.chatGptAuthenticatedAccountId$) !== t.accountId ||
            e(f.o8) !== t.userId ||
            !e(s.G, { name: "browser.in-app" }).isLoading,
        ),
        !e.get(j.JW, "4070967303") || !L(e, t))
      )
        return
      e.get(s.G, { name: "browser.in-app" }).isCapable && (await k.ZZ.whenReached("first_content_visible"))
      let { showShareCompletion: l } = await n.e(656480).then(() => n("iBam"))
      await navigator.locks?.request(E, () => {
        let n = U(e, t)
        if (
          n?.attemptId !== t.attemptId ||
          "pending" !== n.completionFeedback ||
          null == n.publication ||
          ("workspace_all" === n.desiredAccessMode && "confirmed" !== n.publication.accessStatus) ||
          !e.get(j.JW, "4070967303")
        )
          return
        let r = C.parse(JSON.parse(localStorage.getItem(E) ?? "{}")),
          i = D(t),
          s = r[i]
        if (s?.attemptId === t.attemptId) {
          if ("shown" === s.completionFeedback) return void F(e, { ...n, completionFeedback: "shown" })
          if (
            ((r[i] = { ...s, completionFeedback: "shown" }),
            localStorage.setItem(E, JSON.stringify(r)),
            F(e, { ...n, completionFeedback: "shown" }))
          ) {
            try {
              ;(0, x.yy)(e, a.CodexInlineVisualizationShareSucceeded, {})
            } catch {}
            l(e, n.publication.url)
          }
        }
      })
    }
    let q = (0, r.A4)(
        v.u,
        (e) => !1,
        (e, { get: t, set: n, scope: a }) => {
          ;(n(null != t(W, e).job), B(a, e))
        },
      ),
      $ = (0, r.i1)(v.u, (e, { get: t }) =>
        t(j.JW, "4070967303") ? (t(q, e), t(W, e)) : { phase: "confirm", job: null },
      ),
      W = (0, r.i1)(v.u, (e, { get: t, scope: n }) => {
        if (!t(j.JW, "4070967303")) return { phase: "confirm", job: null }
        if (t(f.chatGptAuthenticatedAccountId$) !== e.accountId || t(f.o8) !== e.userId)
          return { phase: "account-changed", job: null }
        let a = D(e),
          r = t(A.Hy)?.[a],
          i = t(R, a),
          s = null != i && i.attemptId !== r?.attemptId ? i : r
        if (null == s) {
          let e = t(N, a)
          return { phase: "idle" === e ? "confirm" : e, job: null }
        }
        if (null != s.publication) {
          let e = "ready"
          return (
            "workspace_all" === s.desiredAccessMode &&
              "confirmed" !== s.publication.accessStatus &&
              (e = "failed" === s.publication.accessStatus ? "sharing-failed" : "sharing"),
            { phase: e, job: s, ...s.publication }
          )
        }
        if ("chatgpt" === s.backend) {
          let e = t(O),
            n =
              "string" == typeof e
                ? { phase: "failed" === e ? "unavailable" : "unconfirmed", job: s }
                : t(e.cloudShareStatus$, s)
          return "unconfirmed" === n.phase && "preparing" === s.phase && "preparing" === t(N, a)
            ? { phase: "preparing", job: n.job }
            : n
        }
        let o = s.threadId ?? t(I.Tl, s.clientThreadId) ?? H(t(y.H, s.clientThreadId))
        if (null == o) {
          let e = "unconfirmed"
          return (
            "failed" === s.phase
              ? (e = "failed")
              : "preparing" === s.phase && "preparing" === t(N, a) && (e = "preparing"),
            { phase: e, job: s }
          )
        }
        let d = { ...s, threadId: o },
          h = { hostId: d.hostId, threadId: (0, l.JXB)(o) }
        t(c.Ct, h)
        let m = t(c._2, h),
          g = t(c.M, h)
        for (let e of g?.slice().reverse() ?? []) {
          ;(t(c.hm, e), t(c.OM, e))
          let a = (0, c.od)(n, e)
          if (null != a)
            for (let n of (0, p.W)(a.items).reverse()) {
              if ("mcpToolCall" !== n.type) continue
              let r = t(c.mz, { ...e, itemId: n.id })
              if (r?.type !== "mcpToolCall") continue
              let l = (0, M.r)((0, b.H5)(a, r))
              if (null != l)
                return {
                  phase: "workspace_all" === d.desiredAccessMode ? "sharing" : "ready",
                  job: d,
                  url: l.url,
                  projectId: l.projectId,
                }
            }
        }
        let x = t(u.zp, h)
        if (x?.type === "active" && x.activeFlags.length > 0) return { phase: "needs-input", job: d }
        let v = t(c.fl, h)
        if ("error" === v || "unavailable" === v || "missing" === v) return { phase: "unavailable", job: d }
        let w = t(c.OM, m)
        return m?.entityKey === d.previousTurnKey
          ? { phase: "unconfirmed", job: d }
          : "ready" !== v || !0 !== t(c.uI, h)
            ? { phase: "inProgress" === w ? "publishing" : "unconfirmed", job: d }
            : "failed" === w || "interrupted" === w
              ? { phase: "failed", job: d }
              : "completed" === w
                ? { phase: "needs-input", job: d }
                : "failed" === d.phase && null == m
                  ? { phase: "failed", job: d }
                  : { phase: "inProgress" === w ? "publishing" : "unconfirmed", job: d }
      })
    function H(e) {
      let t = (0, w.Pc)(e)
      return null == t ? e : "local" === t.kind ? t.threadId : null
    }
    n.d(
      t,
      {},
      {
        CU: function (e) {
          return e.watch(({ get: t }) => {
            for (let n of t(A.PJ)) B(e, n)
          })
        },
        HT: async function (e, t, n, a = "codex") {
          if (!e.get(j.JW, "4070967303")) return null
          let r = D(t)
          if (null == navigator.locks) return (e.set(N, r, "unsupported"), null)
          try {
            return await navigator.locks.request(E, () => {
              if (!e.get(j.JW, "4070967303") || !L(e, t)) return null
              let i = U(e, t)
              if (null != i && (!n || "failed" !== e.get($, t).phase)) return null
              let s = C.parse(JSON.parse(localStorage.getItem(E) ?? "{}")),
                o = s[r]
              if (null != o && o.attemptId !== i?.attemptId) {
                let n =
                  "chatgpt" === o.backend
                    ? { ...t, ...o, phase: o.phase ?? "unconfirmed" }
                    : { ...t, ...o, hostId: o.hostId ?? "local", phase: o.phase ?? "unconfirmed" }
                return (e.set(R, r, n), null)
              }
              let d = A.Us.safeParse((0, S.TB)(A.dj)).data
              if (null == o && new Set([...Object.keys(s), ...Object.keys(d ?? {})]).size >= 100) {
                let t = Object.entries(d ?? {}).find(
                  ([, e]) =>
                    null != e.publication &&
                    (null == e.desiredAccessMode || "confirmed" === e.publication.accessStatus),
                )
                if (null == t) return (e.set(N, r, "capacity"), null)
                ;(delete s[t[0]], (0, S.EG)(A.dj, { entries: { [t[0]]: null } }))
              }
              let u = {
                  ...t,
                  attemptId: crypto.randomUUID(),
                  threadId: i?.threadId,
                  phase: "preparing",
                  completionFeedback: "pending",
                },
                p = i?.threadId == null ? a : (i.backend ?? "codex"),
                h =
                  "chatgpt" === p
                    ? {
                        ...u,
                        backend: p,
                        sideChat: i?.backend === "chatgpt" && null != i.threadId ? i.sideChat : void 0,
                        clientThreadId: i?.backend === "chatgpt" && null != i.threadId ? i.clientThreadId : (0, g.co)(),
                      }
                    : {
                        ...u,
                        hostId: i?.threadId != null && "chatgpt" !== i.backend ? i.hostId : t.sourceHostId,
                        sideChat: i?.backend !== "chatgpt" && i?.threadId != null ? i.sideChat : void 0,
                        clientThreadId:
                          null != i && "chatgpt" !== i.backend && null != i.threadId ? i.clientThreadId : (0, l.xa2)(),
                        previousTurnKey:
                          i?.threadId == null || "chatgpt" === i.backend
                            ? void 0
                            : e.get(c._2, { hostId: i.hostId, threadId: (0, l.JXB)(i.threadId) })?.entityKey,
                      }
              return ((s[r] = "chatgpt" === h.backend ? A.tE.parse(h) : A.z2.parse(h)),
              localStorage.setItem(E, JSON.stringify(s)),
              F(e, h))
                ? (e.set(R, r, null), e.set(N, r, "preparing"), h)
                : null
            })
          } catch {
            return (L(e, t) && e.set(N, r, "unsupported"), null)
          }
        },
        ND: N,
        SR: F,
        WS: async function (e, t) {
          return navigator.locks.request(E, () => {
            if (!e.get(j.JW, "4070967303")) return !1
            let n = U(e, t),
              a = C.parse(JSON.parse(localStorage.getItem(E) ?? "{}")),
              r = D(t),
              l = a[r]
            return (
              n?.attemptId === t.attemptId &&
              l?.attemptId === t.attemptId &&
              ((a[r] = { ...l, phase: "unconfirmed" }),
              localStorage.setItem(E, JSON.stringify(a)),
              F(e, { ...n, phase: "unconfirmed" }))
            )
          })
        },
        Yz: function (e, t, n) {
          let a = U(e, t)
          if (a?.attemptId === t.attemptId) {
            if ("failed" === n.status) F(e, { ...a, phase: "failed" })
            else if ("created" === n.status) {
              if ("submitted" === a.phase && "outcome-unknown" === n.firstTurn.status) return
              let t = "failed"
              ;("accepted" === n.firstTurn.status
                ? (t = "submitted")
                : "outcome-unknown" === n.firstTurn.status && (t = "unconfirmed"),
                F(e, { ...a, threadId: n.conversationId, phase: t }))
            }
          }
        },
        ay: L,
        jl: async function (e, t) {
          if ((await e.get(z, void 0).get(D(t)), !e.get(j.JW, "4070967303"))) return
          let n = U(e, t)
          n?.publication != null &&
            "workspace_all" === n.desiredAccessMode &&
            F(e, { ...n, publication: { ...n.publication, accessStatus: "pending" } }) &&
            (await B(e, t))
        },
        lP: U,
        rT: T,
        t0: B,
        tZ: D,
        y3: async function (e, t) {
          if (!e.get(j.JW, "4070967303")) return
          let a = U(e, t)
          if (null != a) {
            if (null != a.publication) return void (await B(e, t))
            if ((B(e, t), null != a.threadId)) {
              if ("chatgpt" === a.backend) {
                let { chatGptConversationQueryById$: r } = await Promise.resolve().then(() => n("pio6"))
                if (!e.get(j.JW, "4070967303") || !L(e, t)) return
                await e.query.getOrFetch(r, a.threadId)
                return
              }
              await (0, o.V)(e, a.hostId).ensureConversationHistoryLoaded((0, l.JXB)(a.threadId))
            }
          }
        },
        yz: $,
      },
    )
  },
  D4N2(e, t, n) {
    ;(n.r(t), n.d(t, { VisualizationDirectiveRenderer: () => a$, VisualizationSandbox: () => aT }))
    var a = n("alUj"),
      r = n("AApV"),
      l = n("niyd"),
      i = n("on57"),
      s = n("fo2r"),
      o = n("zKw6"),
      d = n.n(o),
      u = n("F6B1"),
      c = n("VsZQ"),
      p = n("HVBu"),
      h = n.n(p),
      f = n("PgGO"),
      m = n("KJ1J"),
      g = n("T1PX"),
      b = n("OWtl"),
      x = n("hZax"),
      v = n("AUaN"),
      y = n("c41v"),
      I = n("mSKC"),
      w = n("etlu"),
      k = n("eQls"),
      j = n("sTIw"),
      S = n("An4S"),
      _ = n("IYQY"),
      A = n("JyQW"),
      M = n("bRln"),
      E = n("H5Qk"),
      C = n("Uokk"),
      N = n("ygO2"),
      R = n("jHDJ"),
      z = n("HOLv"),
      P = n("bVeK"),
      O = n("zkPp"),
      T = n("RNul"),
      D = n("BrP7"),
      L = n("NwXu"),
      F = n("xa6O"),
      U = n("sqj8"),
      B = n("MZ1a"),
      V = n("mCdG"),
      q = n("toSb"),
      $ = (e) =>
        (0, a.jsxs)("svg", {
          width: 16,
          height: 16,
          viewBox: "0 0 16 16",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: [
            (0, a.jsx)("path", {
              d: "M8 2.25v11.5M3.02 5.13l9.96 5.74M12.98 5.13 3.02 10.87",
              stroke: "currentColor",
              strokeWidth: 1.5,
              strokeLinecap: "round",
            }),
            (0, a.jsx)("path", {
              d: "m6.4 3.85 1.6 1.6 1.6-1.6M6.4 12.15 8 10.55l1.6 1.6M3.85 6.05l2.18.58-.58-2.18M12.15 9.95l-2.18-.58.58 2.18M12.15 6.05l-2.18.58.58-2.18M3.85 9.95l2.18-.58-.58 2.18",
              stroke: "currentColor",
              strokeWidth: 1.25,
              strokeLinecap: "round",
              strokeLinejoin: "round",
            }),
          ],
        }),
      W = n("J4cZ"),
      H = n("SZCv"),
      G = n.n(H),
      J = n("ZtSy"),
      K = n("fUne"),
      Y = n("mUDD"),
      Z = n("okCa"),
      Q = n("nsuH"),
      X = n("bIvi"),
      ee = "toolbar-tf2VL9",
      et = "table-jvKR1s"
    let en = (0, E.YK)({
      expand: { id: "codex.dashboard.expandDataTable", defaultMessage: "Expand table" },
      close: { id: "codex.dashboard.closeDataTable", defaultMessage: "Close table preview" },
    })
    function ea(e, t, n = !1) {
      return t.map((t, r) =>
        (0, a.jsx)(
          e,
          {
            scope: "th" === e ? "col" : void 0,
            children: n ? (0, a.jsx)(eo, { text: t }) : (0, a.jsx)("bdi", { children: t }),
          },
          r,
        ),
      )
    }
    function er(e) {
      let t,
        n,
        s,
        o,
        d,
        u,
        p,
        h,
        f,
        m,
        g,
        b,
        x,
        v,
        y,
        I,
        w,
        k,
        j,
        S,
        _,
        A,
        M,
        E,
        R,
        z,
        O,
        T,
        D = (0, l.c)(79),
        { expandableValues: L, portalContainer: F, title: U, metadata: B, columns: V, rows: q, totalRows: $ } = e,
        W = (0, c.A)(),
        [H, G] = (0, r.useState)(""),
        [J, Q] = (0, r.useState)(!1),
        X = (0, r.useId)(),
        er = B?.description,
        eo = B?.dateRange
      D[0] !== er || D[1] !== eo ? ((t = [er, eo].filter(Boolean)), (D[0] = er), (D[1] = eo), (D[2] = t)) : (t = D[2])
      let eu = t.join("\n")
      D[3] !== W.locale
        ? ((n = (e) => e.replace(/\s+/g, " ").normalize().toLocaleLowerCase(W.locale).replaceAll("\u03C2", "\u03C3")),
          (D[3] = W.locale),
          (D[4] = n))
        : (n = D[4])
      let ec = n
      D[5] !== L || D[6] !== ec || D[7] !== q || D[8] !== H
        ? ((s = ec(H.trim())),
          (o = q.flatMap((e, t) =>
            s && !e.some((e) => ec(e).includes(s))
              ? []
              : (0, a.jsx)("tr", { className: L ? "align-top" : void 0, children: ea("td", e, L) }, t),
          )),
          (D[5] = L),
          (D[6] = ec),
          (D[7] = q),
          (D[8] = H),
          (D[9] = s),
          (D[10] = o))
        : ((s = D[9]), (o = D[10]))
      let ep = o
      D[11] !== W
        ? ((d = W.formatMessage({ id: "codex.dashboard.searchLoadedPreview", defaultMessage: "Search preview" })),
          (D[11] = W),
          (D[12] = d))
        : (d = D[12])
      let eh = d
      D[13] !== X || D[14] !== H || D[15] !== eh
        ? ((u = (0, a.jsx)(Z.s, {
            id: X,
            className: "search-Ztmjl5",
            label: eh,
            placeholder: eh,
            inputRole: "searchbox",
            variant: "toolbar-compact",
            searchQuery: H,
            onSearchQueryChange: G,
          })),
          (D[13] = X),
          (D[14] = H),
          (D[15] = eh),
          (D[16] = u))
        : (u = D[16])
      let ef = u,
        em = J && null != F ? es : void 0,
        eg = J || void 0,
        eb = (!J && ep.length > 12) || void 0
      ;(D[17] === Symbol.for("react.memo_cache_sentinel") ? ((p = (0, i.A)(et, "w-max")), (D[17] = p)) : (p = D[17]),
        D[18] !== V ? ((h = ea("th", V)), (D[18] = V), (D[19] = h)) : (h = D[19]),
        D[20] !== h
          ? ((f = (0, a.jsx)("thead", { children: (0, a.jsx)("tr", { children: h }) })), (D[20] = h), (D[21] = f))
          : (f = D[21]),
        D[22] !== ep ? ((m = (0, a.jsx)("tbody", { children: ep })), (D[22] = ep), (D[23] = m)) : (m = D[23]),
        D[24] !== f || D[25] !== m || D[26] !== U
          ? ((g = (0, a.jsxs)("table", { className: p, "aria-label": U, children: [f, m] })),
            (D[24] = f),
            (D[25] = m),
            (D[26] = U),
            (D[27] = g))
          : (g = D[27]),
        D[28] !== g || D[29] !== eg || D[30] !== eb || D[31] !== U
          ? ((b = (0, a.jsx)("div", {
              className: "scroll-AaXEP4",
              "data-expanded": eg,
              "data-long-table": eb,
              role: "region",
              "aria-label": U,
              tabIndex: 0,
              children: g,
            })),
            (D[28] = g),
            (D[29] = eg),
            (D[30] = eb),
            (D[31] = U),
            (D[32] = b))
          : (b = D[32]),
        D[33] !== s || D[34] !== q.length || D[35] !== $ || D[36] !== ep
          ? ((x = (0, a.jsx)("p", {
              className: "count-yW5K8Q",
              role: "status",
              children: s
                ? (0, a.jsx)(C.A, {
                    id: "codex.dashboard.queryPreviewMatches",
                    defaultMessage:
                      "{shown, plural, =0 {No matching rows} one {# matching row} other {# matching rows}} in the preview",
                    values: { shown: ep.length },
                  })
                : (0, a.jsx)(C.A, {
                    id: "codex.dashboard.queryPreviewCount",
                    defaultMessage: "{shown, number} of {total, number} rows",
                    values: { shown: q.length, total: $ },
                  }),
            })),
            (D[33] = s),
            (D[34] = q.length),
            (D[35] = $),
            (D[36] = ep),
            (D[37] = x))
          : (x = D[37]),
        D[38] !== b || D[39] !== x
          ? ((v = (0, a.jsxs)(a.Fragment, { children: [b, x] })), (D[38] = b), (D[39] = x), (D[40] = v))
          : (v = D[40]))
      let ex = v,
        ev = !J && ef
      ;(D[41] !== W ? ((y = W.formatMessage(en.close)), (D[41] = W), (D[42] = y)) : (y = D[42]),
        D[43] !== eu ? ((I = !eu && { "aria-describedby": void 0 }), (D[43] = eu), (D[44] = I)) : (I = D[44]),
        D[45] !== em || D[46] !== I
          ? ((w = { onTouchMove: em, onWheel: em, ...I, onEscapeKeyDown: ei, onKeyDown: el }),
            (D[45] = em),
            (D[46] = I),
            (D[47] = w))
          : (w = D[47]),
        D[48] !== W ? ((k = W.formatMessage(en.expand)), (D[48] = W), (D[49] = k)) : (k = D[49]),
        D[50] === Symbol.for("react.memo_cache_sentinel") ? ((j = (0, a.jsx)(P.Zdv, {})), (D[50] = j)) : (j = D[50]),
        D[51] !== k
          ? ((S = (0, a.jsx)(N.$, { color: "ghost", size: "compact", uniform: !0, "aria-label": k, children: j })),
            (D[51] = k),
            (D[52] = S))
          : (S = D[52]),
        D[53] !== U ? ((_ = (0, a.jsx)(K.L3, { children: U })), (D[53] = U), (D[54] = _)) : (_ = D[54]),
        D[55] !== eu ? ((A = eu && (0, a.jsx)(ed, { children: eu })), (D[55] = eu), (D[56] = A)) : (A = D[56]),
        D[57] !== _ || D[58] !== A
          ? ((M = (0, a.jsx)(Y.c7, {
              className: "ltr:pe-8 rtl:ps-8",
              title: _,
              subtitle: A,
              subtitleSize: "sm",
              subtitleTone: "secondary",
            })),
            (D[57] = _),
            (D[58] = A),
            (D[59] = M))
          : (M = D[59]),
        D[60] !== ef
          ? ((E = (0, a.jsx)("div", { className: ee, children: ef })), (D[60] = ef), (D[61] = E))
          : (E = D[61]),
        D[62] !== ex || D[63] !== M || D[64] !== E
          ? ((R = (0, a.jsxs)(Y.R4, { size: "full", className: "wrap-anywhere", children: [M, E, ex] })),
            (D[62] = ex),
            (D[63] = M),
            (D[64] = E),
            (D[65] = R))
          : (R = D[65]),
        D[66] !== J || D[67] !== F || D[68] !== y || D[69] !== w || D[70] !== S || D[71] !== R
          ? ((z = (0, a.jsx)(K.lG, {
              open: J,
              onOpenChange: Q,
              portalContainer: F,
              contentClassName: "dashboard-data-table-dialog",
              variant: "opaque",
              size: "xxxwideTall",
              dialogCloseLabel: y,
              contentProps: w,
              triggerContent: S,
              children: R,
            })),
            (D[66] = J),
            (D[67] = F),
            (D[68] = y),
            (D[69] = w),
            (D[70] = S),
            (D[71] = R),
            (D[72] = z))
          : (z = D[72]),
        D[73] !== ev || D[74] !== z
          ? ((O = (0, a.jsxs)("div", { className: ee, children: [ev, z] })), (D[73] = ev), (D[74] = z), (D[75] = O))
          : (O = D[75]))
      let ey = !J && ex
      return (
        D[76] !== O || D[77] !== ey
          ? ((T = (0, a.jsxs)("div", { "data-dashboard-data-table": !0, children: [O, ey] })),
            (D[76] = O),
            (D[77] = ey),
            (D[78] = T))
          : (T = D[78]),
        T
      )
    }
    function el(e) {
      "Escape" === e.key && e.stopPropagation()
    }
    function ei(e) {
      e.isComposing && e.preventDefault()
    }
    function es(e) {
      return e.stopPropagation()
    }
    function eo(e) {
      let t,
        n,
        i,
        s,
        o,
        d,
        u,
        c,
        p = (0, l.c)(25),
        { text: h } = e,
        f = (0, r.useId)()
      p[0] !== h ? ((t = (0, _.Pw)(h)), (p[0] = h), (p[1] = t)) : (t = p[1])
      let m = t,
        [g, b] = (0, r.useState)(),
        [x, v] = (0, r.useState)(!1),
        y = m !== h,
        I = x || y,
        w = I && g === h
      p[2] === Symbol.for("react.memo_cache_sentinel")
        ? ((n = function (e) {
            v(e.scrollHeight > e.clientHeight)
          }),
          (p[2] = n))
        : (n = p[2])
      let k = n
      p[3] === Symbol.for("react.memo_cache_sentinel")
        ? ((i = (e, t) => {
            k(t)
          }),
          (p[3] = i))
        : (i = p[3])
      let j = (0, Q.wY)(i)
      p[4] !== j
        ? ((s = (e) => {
            ;(j(e), e && k(e))
          }),
          (p[4] = j),
          (p[5] = s))
        : (s = p[5])
      let S = (0, X.K)(s)
      p[6] !== w || p[7] !== m || p[8] !== h
        ? ((o = w
            ? {
                key: "expanded",
                className: "block max-h-[12lh] overflow-auto whitespace-pre-wrap",
                tabIndex: 0,
                text: h,
              }
            : { key: m, className: "line-clamp-3 whitespace-pre-wrap", text: m }),
          (p[6] = w),
          (p[7] = m),
          (p[8] = h),
          (p[9] = o))
        : (o = p[9])
      let A = o,
        M = w || y ? void 0 : S
      return (
        p[10] !== A.className ||
        p[11] !== A.key ||
        p[12] !== A.tabIndex ||
        p[13] !== A.text ||
        p[14] !== f ||
        p[15] !== M
          ? ((d = (0, a.jsx)(
              "bdi",
              { id: f, ref: M, className: A.className, tabIndex: A.tabIndex, children: A.text },
              A.key,
            )),
            (p[10] = A.className),
            (p[11] = A.key),
            (p[12] = A.tabIndex),
            (p[13] = A.text),
            (p[14] = f),
            (p[15] = M),
            (p[16] = d))
          : (d = p[16]),
        p[17] !== I || p[18] !== w || p[19] !== f || p[20] !== h
          ? ((u =
              I &&
              (0, a.jsx)(N.$, {
                color: "ghostMuted",
                size: "inline",
                className: "mt-1 text-secondary",
                "aria-expanded": w,
                "aria-controls": f,
                onClick: () => b(w ? void 0 : h),
                children: w
                  ? (0, a.jsx)(C.A, { id: "codex.dashboard.collapseComputationValue", defaultMessage: "Show less" })
                  : (0, a.jsx)(C.A, { id: "codex.dashboard.expandComputationValue", defaultMessage: "Show more" }),
              })),
            (p[17] = I),
            (p[18] = w),
            (p[19] = f),
            (p[20] = h),
            (p[21] = u))
          : (u = p[21]),
        p[22] !== d || p[23] !== u
          ? ((c = (0, a.jsxs)(a.Fragment, { children: [d, u] })), (p[22] = d), (p[23] = u), (p[24] = c))
          : (c = p[24]),
        c
      )
    }
    function ed(e) {
      let t,
        n,
        i,
        s = (0, l.c)(7),
        { children: o } = e,
        [d, u] = (0, r.useState)(!1)
      s[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (e, t) => {
            let n = t.parentElement
            u(null != n && n.scrollHeight > n.clientHeight)
          }),
          (s[0] = t))
        : (t = s[0])
      let c = (0, Q.wY)(t),
        p = d ? 0 : void 0
      return (
        s[1] !== o || s[2] !== c
          ? ((n = (0, a.jsx)("span", { ref: c, className: "block", children: o })), (s[1] = o), (s[2] = c), (s[3] = n))
          : (n = s[3]),
        s[4] !== p || s[5] !== n
          ? ((i = (0, a.jsx)(K.rr, {
              className: "max-h-20 overflow-y-auto whitespace-pre-line",
              tabIndex: p,
              children: n,
            })),
            (s[4] = p),
            (s[5] = n),
            (s[6] = i))
          : (i = s[6]),
        i
      )
    }
    var eu = n("cMQ6"),
      ec = n("uQwp"),
      ep = n("ggnR")
    function eh(e) {
      let t,
        n,
        r,
        i,
        s,
        o,
        d,
        u,
        p,
        h,
        f,
        m,
        g,
        b,
        x,
        v,
        y,
        I,
        w,
        k,
        j,
        S,
        _,
        M,
        E,
        R,
        z,
        O = (0, l.c)(114),
        {
          portalContainer: D,
          panelId: L,
          name: F,
          binding: U,
          index: B,
          title: V,
          provider: q,
          providerIcon: $,
          status: W,
          elapsedSeconds: H,
          fixedResultLabel: G,
          failure: J,
          onRefreshQuery: K,
          usedBy: Y,
        } = e,
        Z = (0, c.A)()
      O[0] !== U ? ((t = (0, eu.Yy)(U)), (O[0] = U), (O[1] = t)) : (t = O[1])
      let Q = t,
        X = B.metadata[F],
        ee = B.runs[F],
        et = B.states[F],
        en = B.toolFailures[F],
        ea = B.connectorSetups?.[F],
        er = null != B.previews[F] || ee?.textPreview != null,
        el = "unavailable" === et,
        ei = "refreshing" === et || "restoring" === et,
        es = "idle"
      ;(ei ? (es = "loading") : el && (es = "error"),
        O[2] !== ei
          ? ((n = ei ? (0, a.jsx)(T.y, { className: "size-4" }) : (0, a.jsx)(P._7Q, {})), (O[2] = ei), (O[3] = n))
          : (n = O[3]))
      let eo = n
      O[4] !== Z ? ((r = Z.formatMessage(ek.refresh)), (O[4] = Z), (O[5] = r)) : (r = O[5])
      let ed = r
      if ("automaticRefreshUnavailable" === en) {
        let e
        ;(O[6] !== Z ? ((e = Z.formatMessage(ek.checkAvailability)), (O[6] = Z), (O[7] = e)) : (e = O[7]), (ed = e))
      } else if (null != G && "ready" === et) {
        let e
        ;(O[8] !== Z
          ? ((e = Z.formatMessage({
              id: "codex.dashboard.reloadSavedResult",
              defaultMessage: "Reload this result without rerunning the query",
            })),
            (O[8] = Z),
            (O[9] = e))
          : (e = O[9]),
          (ed = e))
      }
      O[10] !== G || O[11] !== Z || O[12] !== ee
        ? ((i =
            ee?.succeededAt == null || null != G || null != ee.sharedSnapshot
              ? void 0
              : Z.formatMessage(ek.lastRefreshed, {
                  time: Z.formatDate(ee.succeededAt, {
                    month: "short",
                    day: "numeric",
                    hour: "numeric",
                    minute: "2-digit",
                    second: "2-digit",
                  }),
                })),
          (O[10] = G),
          (O[11] = Z),
          (O[12] = ee),
          (O[13] = i))
        : (i = O[13])
      let ep = i,
        eh = ee?.execution?.lastDurationMs ?? ee?.execution?.durationMs
      O[14] !== ea || O[15] !== er || O[16] !== Z || O[17] !== ee?.lastFailure?.current || O[18] !== W
        ? ((s =
            null == ea || ee?.lastFailure?.current ? (W ?? (er ? void 0 : Z.formatMessage(ek.noResultsYet))) : void 0),
          (O[14] = ea),
          (O[15] = er),
          (O[16] = Z),
          (O[17] = ee?.lastFailure?.current),
          (O[18] = W),
          (O[19] = s))
        : (s = O[19])
      let em = s,
        eb = (el ? (ee?.errorMessage ?? J ?? em) : void 0) || ep || em || ed,
        ex = "pending" === et || ei ? ee?.acceptedExecution : void 0
      if (O[20] !== U || O[21] !== Q) {
        if (((o = [Q]), "json" !== Q.language && Object.keys(U.arguments).length > 1)) {
          let e, t
          ;(O[23] !== U.arguments
            ? ((e = JSON.stringify(U.arguments, null, 2)), (O[23] = U.arguments), (O[24] = e))
            : (e = O[24]),
            O[25] !== e
              ? ((t = { tab: "arguments", language: "json", text: e }), (O[25] = e), (O[26] = t))
              : (t = O[26]),
            o.push(t))
        }
        ;((O[20] = U), (O[21] = Q), (O[22] = o))
      } else o = O[22]
      let ej = L + "-title"
      ;(O[27] !== V
        ? ((d = (0, a.jsx)("span", { className: "min-w-0 wrap-anywhere", children: V })), (O[27] = V), (O[28] = d))
        : (d = O[28]),
        O[29] !== ej || O[30] !== d
          ? ((u = (0, a.jsx)("h3", {
              id: ej,
              "data-dashboard-sources-initial-focus": !0,
              tabIndex: -1,
              ref: ey,
              className: "flex items-center gap-2 text-sm font-medium outline-none",
              children: d,
            })),
            (O[29] = ej),
            (O[30] = d),
            (O[31] = u))
          : (u = O[31]),
        O[32] !== G || O[33] !== ee?.sharedSnapshot
          ? ((p =
              null != G &&
              ee?.sharedSnapshot == null &&
              (0, a.jsx)("p", { className: "mt-1 text-sm text-secondary", children: G })),
            (O[32] = G),
            (O[33] = ee?.sharedSnapshot),
            (O[34] = p))
          : (p = O[34]),
        O[35] !== ee
          ? ((h =
              ee?.sharedSnapshot != null &&
              (0, a.jsx)("p", {
                className: "mt-1 text-sm text-secondary",
                children: (0, a.jsx)(ef, { snapshot: ee.sharedSnapshot }),
              })),
            (O[35] = ee),
            (O[36] = h))
          : (h = O[36]),
        O[37] !== ep
          ? ((f = ep && (0, a.jsx)("p", { className: "mt-1 text-sm text-secondary", children: ep })),
            (O[37] = ep),
            (O[38] = f))
          : (f = O[38]),
        O[39] !== eh
          ? ((m =
              null != eh &&
              (0, a.jsx)("p", {
                className: "mt-1 text-sm text-secondary",
                children: (0, a.jsx)(C.A, {
                  id: "codex.dashboard.lastRequestDuration",
                  defaultMessage: "Last request duration: {seconds, number} s",
                  values: { seconds: Math.round(eh / 100) / 10 },
                }),
              })),
            (O[39] = eh),
            (O[40] = m))
          : (m = O[40]),
        O[41] !== ee
          ? ((g =
              ee?.sharedKeplerResult &&
              null != ee.requestId &&
              ee.requestId !== ee.attemptRequestId &&
              (0, a.jsx)(ev, { provider: ee.provider, requestId: ee.requestId })),
            (O[41] = ee),
            (O[42] = g))
          : (g = O[42]),
        O[43] !== ei || O[44] !== H || O[45] !== el || O[46] !== em
          ? ((b =
              !el &&
              em &&
              (0, a.jsxs)("p", {
                role: "status",
                className: ei && null == H ? "sr-only" : "mt-1 text-sm text-secondary",
                children: [
                  em,
                  null != H &&
                    (0, a.jsx)("span", {
                      className: "block tabular-nums",
                      children: (0, a.jsx)(C.A, {
                        id: "codex.dashboard.queryRequestElapsed",
                        defaultMessage: "Request elapsed: {seconds, number} s",
                        values: { seconds: H },
                      }),
                    }),
                ],
              })),
            (O[43] = ei),
            (O[44] = H),
            (O[45] = el),
            (O[46] = em),
            (O[47] = b))
          : (b = O[47]),
        O[48] !== X || O[49] !== F
          ? ((x =
              X?.description &&
              (X.description.length > 160
                ? (0, a.jsxs)(
                    "details",
                    {
                      className: "mt-1 text-sm text-secondary",
                      children: [
                        (0, a.jsx)("summary", {
                          className: "cursor-interaction",
                          children: (0, a.jsx)(C.A, {
                            id: "codex.dashboard.sourceDescription",
                            defaultMessage: "Source description",
                          }),
                        }),
                        (0, a.jsx)("p", { className: "mt-1 wrap-anywhere select-text", children: X.description }),
                      ],
                    },
                    F,
                  )
                : (0, a.jsx)("p", {
                    className: "mt-1 text-sm wrap-anywhere text-secondary",
                    children: X.description,
                  }))),
            (O[48] = X),
            (O[49] = F),
            (O[50] = x))
          : (x = O[50]),
        O[51] !== X
          ? ((v = X?.dateRange && (0, a.jsx)("p", { className: "mt-1 text-sm text-secondary", children: X.dateRange })),
            (O[51] = X),
            (O[52] = v))
          : (v = O[52]),
        O[53] !== h ||
        O[54] !== f ||
        O[55] !== m ||
        O[56] !== g ||
        O[57] !== b ||
        O[58] !== x ||
        O[59] !== v ||
        O[60] !== u ||
        O[61] !== p
          ? ((y = (0, a.jsxs)("div", { className: "min-w-0", children: [u, p, h, f, m, g, b, x, v] })),
            (O[53] = h),
            (O[54] = f),
            (O[55] = m),
            (O[56] = g),
            (O[57] = b),
            (O[58] = x),
            (O[59] = v),
            (O[60] = u),
            (O[61] = p),
            (O[62] = y))
          : (y = O[62]),
        O[63] !== ea
          ? ((I =
              null != ea &&
              (0, a.jsx)(N.$, {
                className: "shrink-0",
                size: "actionSm",
                onClick: () => void ea.open(),
                children:
                  "install" === ea.action
                    ? (0, a.jsx)(C.A, {
                        id: "codex.dashboard.installSource",
                        defaultMessage: "Install {connector}",
                        values: { connector: ea.name },
                      })
                    : (0, a.jsx)(C.A, {
                        id: "codex.dashboard.connectSource",
                        defaultMessage: "Connect {connector}",
                        values: { connector: ea.name },
                      }),
              })),
            (O[63] = ea),
            (O[64] = I))
          : (I = O[64]))
      let eS = ei && null == K && eo
      ;(O[65] !== ex ||
      O[66] !== ed ||
      O[67] !== ei ||
      O[68] !== ea ||
      O[69] !== F ||
      O[70] !== K ||
      O[71] !== en ||
      O[72] !== eo ||
      O[73] !== es ||
      O[74] !== et ||
      O[75] !== eb
        ? ((w =
            null == ea &&
            null != K &&
            (0, a.jsx)(A.m, {
              content: eb,
              children: (0, a.jsx)("span", {
                className: "inline-flex shrink-0",
                children: (0, a.jsx)(N.$, {
                  size: "icon",
                  color: "ghost",
                  "data-dashboard-query-refresh": !0,
                  "data-state": es,
                  "aria-label": ed,
                  "aria-description": eb,
                  "aria-busy": ei,
                  disabled:
                    ei ||
                    ("stopped" === et && "refreshRequired" !== en) ||
                    null != ex ||
                    "submissionNeedsRecovery" === en,
                  onClick: () => K(F),
                  children: eo,
                }),
              }),
            })),
          (O[65] = ex),
          (O[66] = ed),
          (O[67] = ei),
          (O[68] = ea),
          (O[69] = F),
          (O[70] = K),
          (O[71] = en),
          (O[72] = eo),
          (O[73] = es),
          (O[74] = et),
          (O[75] = eb),
          (O[76] = w))
        : (w = O[76]),
        O[77] !== y || O[78] !== I || O[79] !== eS || O[80] !== w
          ? ((k = (0, a.jsxs)("div", {
              className: "mx-4 flex items-start justify-between gap-3 py-3",
              children: [y, I, eS, w],
            })),
            (O[77] = y),
            (O[78] = I),
            (O[79] = eS),
            (O[80] = w),
            (O[81] = k))
          : (k = O[81]))
      let e_ = el ? em : void 0,
        eA = ee?.succeededAt != null || null != B.previews[F],
        eM = ex?.execution_id
      return (
        O[82] !== J || O[83] !== en || O[84] !== ee || O[85] !== e_ || O[86] !== eA || O[87] !== eM
          ? ((j = (0, a.jsx)(eg, {
              run: ee,
              reason: en,
              message: e_,
              failure: J,
              hasPreviousResult: eA,
              executionId: eM,
            })),
            (O[82] = J),
            (O[83] = en),
            (O[84] = ee),
            (O[85] = e_),
            (O[86] = eA),
            (O[87] = eM),
            (O[88] = j))
          : (j = O[88]),
        O[89] !== er ||
        O[90] !== B.previews ||
        O[91] !== X ||
        O[92] !== F ||
        O[93] !== D ||
        O[94] !== ee?.textPreview ||
        O[95] !== et ||
        O[96] !== V
          ? ((S =
              (er || "ready" === et) &&
              (0, a.jsx)(eI, {
                heading: (0, a.jsx)(C.A, { ...ek.data }),
                children: (0, a.jsx)(ew, {
                  portalContainer: D,
                  title: V,
                  preview: B.previews[F],
                  metadata: X,
                  text: ee?.textPreview,
                }),
              })),
            (O[89] = er),
            (O[90] = B.previews),
            (O[91] = X),
            (O[92] = F),
            (O[93] = D),
            (O[94] = ee?.textPreview),
            (O[95] = et),
            (O[96] = V),
            (O[97] = S))
          : (S = O[97]),
        O[98] !== U || O[99] !== o || O[100] !== q || O[101] !== $
          ? ((_ = o.map((e) =>
              (0, a.jsx)(
                eI,
                {
                  heading: (0, a.jsx)(C.A, { ...eu.a_[e.tab] }),
                  children: (0, a.jsx)(ec.U, { code: e, tool: U.tool, provider: q, providerIcon: $ }),
                },
                e.tab,
              ),
            )),
            (O[98] = U),
            (O[99] = o),
            (O[100] = q),
            (O[101] = $),
            (O[102] = _))
          : (_ = O[102]),
        O[103] !== j || O[104] !== S || O[105] !== _
          ? ((M = (0, a.jsxs)("div", {
              className: "mx-4 min-w-0 divide-y divide-border border-t border-default",
              children: [j, S, _],
            })),
            (O[103] = j),
            (O[104] = S),
            (O[105] = _),
            (O[106] = M))
          : (M = O[106]),
        O[107] === Symbol.for("react.memo_cache_sentinel")
          ? ((E = (0, a.jsx)(C.A, { ...ek.usedBy })), (O[107] = E))
          : (E = O[107]),
        O[108] !== Y
          ? ((R = (0, a.jsx)("div", {
              className: "mx-4 border-t border-default",
              children: (0, a.jsx)(eI, { heading: E, children: Y }),
            })),
            (O[108] = Y),
            (O[109] = R))
          : (R = O[109]),
        O[110] !== k || O[111] !== M || O[112] !== R
          ? ((z = (0, a.jsxs)("div", { "data-dashboard-query-detail": !0, children: [k, M, R] })),
            (O[110] = k),
            (O[111] = M),
            (O[112] = R),
            (O[113] = z))
          : (z = O[113]),
        z
      )
    }
    function ef(e) {
      let t,
        n = (0, l.c)(3),
        { snapshot: r } = e
      return (
        n[0] !== r.asOf || n[1] !== r.capturedAt
          ? ((t =
              null == r.asOf
                ? (0, a.jsx)(C.A, {
                    id: "codex.dashboard.sharedSnapshotCaptured",
                    defaultMessage:
                      "Shared snapshot \xb7 Captured on {at, date, medium} at {at, time, short} \xb7 Original query time unavailable",
                    values: { at: r.capturedAt },
                  })
                : (0, a.jsx)(C.A, {
                    id: "codex.dashboard.sharedSnapshotUpdated",
                    defaultMessage: "Shared snapshot \xb7 Updated on {at, date, medium} at {at, time, short}",
                    values: { at: r.asOf },
                  })),
            (n[0] = r.asOf),
            (n[1] = r.capturedAt),
            (n[2] = t))
          : (t = n[2]),
        t
      )
    }
    function em(e) {
      let t,
        n = (0, l.c)(2),
        { durationMs: r } = e,
        i = Math.round(r / 100) / 10
      return (
        n[0] !== i
          ? ((t = (0, a.jsx)(C.A, {
              id: "codex.dashboard.requestDurationCompact",
              defaultMessage: "Request {seconds, number} s",
              values: { seconds: i },
            })),
            (n[0] = i),
            (n[1] = t))
          : (t = n[1]),
        t
      )
    }
    function eg(e) {
      let t,
        n,
        r,
        s,
        o,
        d,
        u,
        p,
        h,
        f,
        m = (0, l.c)(39),
        { run: g, reason: b, message: x, failure: v, hasPreviousResult: y, executionId: I } = e,
        w = (0, c.A)(),
        k = g?.lastFailure,
        j = "submissionNeedsRecovery" === b ? g?.submissionRecovery : void 0
      if (null == x && null == k && g?.attemptRequestId == null && null == I && null == j) return null
      let S = null != x && "permissionNotGranted" !== b
      m[0] !== y || m[1] !== w || m[2] !== k?.current || m[3] !== x
        ? ((t = y && k?.current ? w.formatMessage(ek.refreshFailedWithData) : x),
          (m[0] = y),
          (m[1] = w),
          (m[2] = k?.current),
          (m[3] = x),
          (m[4] = t))
        : (t = m[4])
      let _ = t,
        A = g?.errorMessage
      ;(m[5] !== v || m[6] !== _ || m[7] !== A
        ? ((n = new Set([_, v, A].filter(Boolean))), (m[5] = v), (m[6] = _), (m[7] = A), (m[8] = n))
        : (n = m[8]),
        m[9] !== n ? ((r = [...n]), (m[9] = n), (m[10] = r)) : (r = m[10]))
      let M = r
      return (
        m[11] !== y || m[12] !== S
          ? ((s =
              S &&
              (0, a.jsx)(z.I, { asset: W.P, "aria-hidden": "true", className: y ? "text-yellow" : "text-danger" })),
            (m[11] = y),
            (m[12] = S),
            (m[13] = s))
          : (s = m[13]),
        m[14] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, a.jsx)(C.A, { ...ek.refreshDetails })), (m[14] = o))
          : (o = m[14]),
        m[15] !== s
          ? ((d = (0, a.jsxs)("span", { className: "flex items-center gap-2", children: [s, o] })),
            (m[15] = s),
            (m[16] = d))
          : (d = m[16]),
        m[17] !== M || m[18] !== y || m[19] !== S || m[20] !== _
          ? ((u =
              _ &&
              (0, a.jsx)("div", {
                role: "status",
                className: (0, i.A)(
                  "space-y-1 text-sm wrap-anywhere whitespace-pre-line select-text",
                  S && !y && "text-danger-surface",
                ),
                children: M.map(eb),
              })),
            (m[17] = M),
            (m[18] = y),
            (m[19] = S),
            (m[20] = _),
            (m[21] = u))
          : (u = m[21]),
        m[22] !== I ||
        m[23] !== k?.current ||
        m[24] !== b ||
        m[25] !== j?.executionId ||
        m[26] !== j?.submissionId ||
        m[27] !== g?.attemptProvider ||
        m[28] !== g?.attemptRequestId
          ? ((p =
              !k?.current &&
              (0, a.jsx)(ev, {
                provider: g?.attemptProvider,
                requestId: g?.attemptRequestId,
                reason: b,
                submissionId: j?.submissionId,
                executionId: I ?? j?.executionId,
              })),
            (m[22] = I),
            (m[23] = k?.current),
            (m[24] = b),
            (m[25] = j?.executionId),
            (m[26] = j?.submissionId),
            (m[27] = g?.attemptProvider),
            (m[28] = g?.attemptRequestId),
            (m[29] = p))
          : (p = m[29]),
        m[30] !== k || m[31] !== b || m[32] !== _
          ? ((h = null != k && (0, a.jsx)(ex, { failure: k, displayedReason: null == _ ? void 0 : b })),
            (m[30] = k),
            (m[31] = b),
            (m[32] = _),
            (m[33] = h))
          : (h = m[33]),
        m[34] !== h || m[35] !== d || m[36] !== u || m[37] !== p
          ? ((f = (0, a.jsxs)(eI, { heading: d, children: [u, p, h] })),
            (m[34] = h),
            (m[35] = d),
            (m[36] = u),
            (m[37] = p),
            (m[38] = f))
          : (f = m[38]),
        f
      )
    }
    function eb(e) {
      return (0, a.jsx)("p", { dir: "auto", children: e }, e)
    }
    function ex(e) {
      let t,
        n,
        r,
        i,
        s,
        o,
        d = (0, l.c)(23),
        { failure: u, displayedReason: p } = e,
        h = (0, c.A)()
      d[0] !== p || d[1] !== u.current || d[2] !== u.reason
        ? ((t = !u.current || "queryFailed" === u.reason || !G()(u.reason, p)),
          (d[0] = p),
          (d[1] = u.current),
          (d[2] = u.reason),
          (d[3] = t))
        : (t = d[3])
      let f = t
      d[4] !== u.at
        ? ((n = (0, a.jsx)(C.A, { ...ep.ij, values: { at: u.at } })), (d[4] = u.at), (d[5] = n))
        : (n = d[5])
      let m = n
      d[6] !== u || d[7] !== h || d[8] !== f
        ? ((r = f && (0, a.jsx)("p", { className: "mt-1", children: (0, V.E)(h, u) })),
          (d[6] = u),
          (d[7] = h),
          (d[8] = f),
          (d[9] = r))
        : (r = d[9])
      let g = u.run?.provider,
        b = u.run?.requestId,
        x = u.submissionRecovery?.submissionId,
        v = u.submissionRecovery?.executionId
      ;(d[10] !== u.reason || d[11] !== g || d[12] !== b || d[13] !== x || d[14] !== v
        ? ((i = (0, a.jsx)(ev, { provider: g, requestId: b, reason: u.reason, submissionId: x, executionId: v })),
          (d[10] = u.reason),
          (d[11] = g),
          (d[12] = b),
          (d[13] = x),
          (d[14] = v),
          (d[15] = i))
        : (i = d[15]),
        d[16] !== r || d[17] !== i
          ? ((s = (0, a.jsxs)(a.Fragment, { children: [r, i] })), (d[16] = r), (d[17] = i), (d[18] = s))
          : (s = d[18]))
      let y = s
      return (
        d[19] !== m || d[20] !== y || d[21] !== u.current
          ? ((o = (0, a.jsx)("div", {
              className: "mt-2 text-sm wrap-anywhere text-secondary select-text",
              children: u.current
                ? (0, a.jsxs)(a.Fragment, { children: [(0, a.jsx)("p", { className: "text-xs", children: m }), y] })
                : (0, a.jsxs)("details", {
                    children: [(0, a.jsx)("summary", { className: "cursor-interaction", children: m }), y],
                  }),
            })),
            (d[19] = m),
            (d[20] = y),
            (d[21] = u.current),
            (d[22] = o))
          : (o = d[22]),
        o
      )
    }
    function ev(e) {
      let t,
        n,
        r,
        i,
        s,
        o,
        d = (0, l.c)(18),
        { provider: u, requestId: c, reason: p, submissionId: h, executionId: f } = e,
        m = "object" == typeof p && "requestFailed" === p.type ? p.requestId : void 0
      return (
        d[0] !== u || d[1] !== c
          ? ((t =
              c &&
              "Kepler" === u &&
              (0, a.jsx)("p", {
                className: "mt-1 text-sm wrap-anywhere select-text",
                children: (0, a.jsx)(J.G, {
                  href: `https://kepler.apps.openai.org/permalink/${encodeURIComponent(c)}`,
                  initiator: "external_link",
                  appearance: "accent",
                  children: (0, a.jsx)(C.A, {
                    id: "codex.dashboard.openKeplerRun",
                    defaultMessage: "Open Kepler run {id}",
                    values: { id: c },
                  }),
                }),
              })),
            (d[0] = u),
            (d[1] = c),
            (d[2] = t))
          : (t = d[2]),
        d[3] !== u || d[4] !== c
          ? ((n =
              c &&
              "Kepler" !== u &&
              (0, a.jsx)("p", {
                className: "mt-1 text-xs wrap-anywhere text-secondary select-text",
                children: (0, a.jsx)(C.A, {
                  id: "codex.dashboard.connectorRunId",
                  defaultMessage: "Connector run ID {id}",
                  values: { id: (0, a.jsx)("code", { children: c }, "id") },
                }),
              })),
            (d[3] = u),
            (d[4] = c),
            (d[5] = n))
          : (n = d[5]),
        d[6] !== m
          ? ((r =
              m &&
              (0, a.jsx)("p", {
                className: "mt-1 text-xs wrap-anywhere text-secondary select-text",
                children: (0, a.jsx)(C.A, {
                  id: "codex.dashboard.connectorRequestId",
                  defaultMessage: "Service request ID {id}",
                  values: { id: (0, a.jsx)("code", { children: m }, "requestId") },
                }),
              })),
            (d[6] = m),
            (d[7] = r))
          : (r = d[7]),
        d[8] !== h
          ? ((i =
              h &&
              (0, a.jsx)("p", {
                className: "mt-1 text-xs wrap-anywhere text-secondary select-text",
                children: (0, a.jsx)(C.A, {
                  id: "codex.dashboard.recoverKeplerSubmission",
                  defaultMessage: "Submission ID: {id}",
                  values: { id: (0, a.jsx)("code", { children: h }, "submissionId") },
                }),
              })),
            (d[8] = h),
            (d[9] = i))
          : (i = d[9]),
        d[10] !== f
          ? ((s =
              f &&
              (0, a.jsx)("p", {
                className: "mt-1 text-xs wrap-anywhere text-secondary select-text",
                children: (0, a.jsx)(C.A, {
                  id: "codex.dashboard.recoverKeplerExecution",
                  defaultMessage: "Execution ID: {id}",
                  values: { id: (0, a.jsx)("code", { children: f }, "executionId") },
                }),
              })),
            (d[10] = f),
            (d[11] = s))
          : (s = d[11]),
        d[12] !== t || d[13] !== n || d[14] !== r || d[15] !== i || d[16] !== s
          ? ((o = (0, a.jsxs)(a.Fragment, { children: [t, n, r, i, s] })),
            (d[12] = t),
            (d[13] = n),
            (d[14] = r),
            (d[15] = i),
            (d[16] = s),
            (d[17] = o))
          : (o = d[17]),
        o
      )
    }
    function ey(e) {
      e?.focus({ preventScroll: !0 })
    }
    function eI(e) {
      let t,
        n,
        r = (0, l.c)(5),
        { heading: i, children: s } = e
      return (
        r[0] !== i
          ? ((t = (0, a.jsx)("h4", { className: "mb-3 text-sm font-medium", children: i })), (r[0] = i), (r[1] = t))
          : (t = r[1]),
        r[2] !== s || r[3] !== t
          ? ((n = (0, a.jsxs)("section", { className: "py-4", children: [t, s] })), (r[2] = s), (r[3] = t), (r[4] = n))
          : (n = r[4]),
        n
      )
    }
    function ew(e) {
      let t,
        n,
        r,
        i,
        s,
        o,
        d = (0, l.c)(15)
      d[0] !== e
        ? (({ preview: t, text: r, ...n } = e), (d[0] = e), (d[1] = t), (d[2] = n), (d[3] = r))
        : ((t = d[1]), (n = d[2]), (r = d[3]))
      let u = null != t && t.columns.length > 0
      if (!u && null == r) {
        let e
        return (
          d[4] !== t?.totalRows
            ? ((e = (0, a.jsx)("p", {
                className: "text-sm text-secondary",
                children:
                  t?.totalRows === 0
                    ? (0, a.jsx)(C.A, { id: "codex.dashboard.emptyQueryRows", defaultMessage: "0 rows returned" })
                    : (0, a.jsx)(C.A, {
                        id: "codex.dashboard.noQueryPreview",
                        defaultMessage: "No data preview available",
                      }),
              })),
              (d[4] = t?.totalRows),
              (d[5] = e))
            : (e = d[5]),
          e
        )
      }
      return (
        d[6] !== r
          ? ((i =
              null != r &&
              (0, a.jsxs)("section", {
                className: "pt-4",
                children: [
                  (0, a.jsx)("h4", {
                    className: "mb-2 text-sm font-medium",
                    children: (0, a.jsx)(C.A, {
                      id: "codex.dashboard.queryTextResponse",
                      defaultMessage: "Connector response",
                    }),
                  }),
                  (0, a.jsx)("pre", {
                    dir: "auto",
                    className: "max-h-40 overflow-auto font-mono text-xs break-words whitespace-pre-wrap",
                    children: r,
                  }),
                ],
              })),
            (d[6] = r),
            (d[7] = i))
          : (i = d[7]),
        d[8] !== u || d[9] !== t || d[10] !== n
          ? ((s = u && (0, a.jsx)(er, { ...n, ...t })), (d[8] = u), (d[9] = t), (d[10] = n), (d[11] = s))
          : (s = d[11]),
        d[12] !== i || d[13] !== s
          ? ((o = (0, a.jsxs)(a.Fragment, { children: [i, s] })), (d[12] = i), (d[13] = s), (d[14] = o))
          : (o = d[14]),
        o
      )
    }
    let ek = (0, E.YK)({
      refreshDetails: { id: "codex.dashboard.refreshDetails", defaultMessage: "Refresh details" },
      refreshFailedWithData: {
        id: "codex.dashboard.refreshFailedWithData",
        defaultMessage: "Refresh failed. Showing the last successful result.",
      },
      noResultsYet: { id: "codex.dashboard.queryWithoutResultsYet", defaultMessage: "This query has no results yet." },
      lastRefreshed: { id: "codex.dashboard.queryLastRefreshedAt", defaultMessage: "Last refreshed on {time}" },
      usedBy: { id: "codex.dashboard.queryUsedByHeading", defaultMessage: "Used by" },
      data: { id: "codex.dashboard.queryDataTab", defaultMessage: "Data preview" },
      refresh: { id: "codex.dashboard.refreshSourceForMe", defaultMessage: "Refresh for me" },
      checkAvailability: { id: "codex.dashboard.checkSourceAvailability", defaultMessage: "Check again" },
    })
    function ej(e) {
      let t,
        n = (0, l.c)(7),
        { forest: r, idPrefix: i, onOpenBlock: s, onOpenNode: o, blockIcon: d } = e,
        u = (0, c.A)()
      if (n[0] !== d || n[1] !== r || n[2] !== i || n[3] !== u || n[4] !== s || n[5] !== o) {
        let e = r.map(eS).reverse(),
          l = []
        for (let t = e.pop(); null != t; t = e.pop()) {
          let { item: n, parentId: r, parentTitle: c, rails: p } = t,
            h = i + "/" + [r ?? "", n.kind, n.id, n.value ?? ""].map(encodeURIComponent).join("/")
          l.push(
            (0, a.jsx)(
              "li",
              {
                children: (0, a.jsxs)("button", {
                  id: h,
                  type: "button",
                  "aria-label": u.formatMessage(
                    {
                      id: "codex.dashboard.lineage.consumer",
                      defaultMessage:
                        "{kind, select, block {Block} metrics {Function} table {Table} other {Source}}, {title}{nested, select, yes {, uses {parent}} other {}}",
                    },
                    { kind: n.kind, title: n.title, nested: null == r ? "no" : "yes", parent: c ?? "" },
                  ),
                  className:
                    "relative flex min-h-8 w-full cursor-interaction items-center gap-2 rounded-md px-2 py-1 text-start text-sm hover:bg-secondary-ghost-hover focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2",
                  style: { paddingInlineStart: `calc(.5rem + ${20 * p.length}px)` },
                  onClick: () => {
                    "block" === n.kind ? s(n.id, h, n.value) : o(n.id, h)
                  },
                  children: [
                    (0, a.jsx)(eA, { rails: p, hasChildren: n.children.length > 0 }),
                    (0, a.jsx)("span", {
                      "aria-hidden": "true",
                      className: "inline-flex size-4 shrink-0 items-center justify-center text-secondary",
                      children: "block" === n.kind ? d(n.id) : (0, a.jsx)(e_, { kind: n.kind }),
                    }),
                    (0, a.jsx)("span", { className: "min-w-0 wrap-anywhere", children: n.title }),
                  ],
                }),
              },
              h,
            ),
          )
          for (let t = n.children.length - 1; t >= 0; t--)
            e.push({
              item: n.children[t],
              parentId: n.id,
              parentTitle: n.title,
              rails: [...p.slice(0, 4), t < n.children.length - 1],
            })
        }
        ;((t = (0, a.jsx)("ul", { className: "m-0 list-none p-0", children: l })),
          (n[0] = d),
          (n[1] = r),
          (n[2] = i),
          (n[3] = u),
          (n[4] = s),
          (n[5] = o),
          (n[6] = t))
      } else t = n[6]
      return t
    }
    function eS(e) {
      return { item: e, rails: [] }
    }
    function e_(e) {
      let t,
        n = (0, l.c)(3),
        { kind: r } = e
      if ("metrics" === r) {
        let e
        return (
          n[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)("span", {
                "aria-hidden": "true",
                className: "font-serif text-sm leading-none italic before:content-['\u0192x']",
              })),
              (n[0] = e))
            : (e = n[0]),
          e
        )
      }
      return (
        n[1] !== r
          ? ((t = "table" === r ? (0, a.jsx)(P.on4, {}) : (0, a.jsx)(P.Z1A, {})), (n[1] = r), (n[2] = t))
          : (t = n[2]),
        t
      )
    }
    function eA(e) {
      let t,
        n,
        r,
        i,
        s = (0, l.c)(11),
        { rails: o, hasChildren: d } = e
      s[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = function (e) {
            return { insetInlineStart: `calc(1rem + ${20 * e}px)` }
          }),
          (s[0] = t))
        : (t = s[0])
      let u = t
      if (s[1] !== o) {
        let e
        ;(s[3] !== o.length
          ? ((e = (e, t) =>
              t < o.length - 1
                ? e && (0, a.jsx)("span", { className: "absolute inset-y-0 border-s border-default", style: u(t) }, t)
                : (0, a.jsxs)(
                    "span",
                    {
                      className: "absolute inset-y-0 grid grid-rows-[calc(50%_-_7px)_7px_1fr]",
                      style: u(t),
                      children: [
                        (0, a.jsx)("span", { className: "border-s border-default" }),
                        (0, a.jsx)("svg", {
                          width: "11",
                          height: "7",
                          viewBox: "0 0 11 7",
                          fill: "none",
                          className: "rtl:-scale-x-100",
                          children: (0, a.jsx)("path", {
                            d: e ? "M.5 0V7 M.5 0Q.5 2.3 3.2 3.8L9.5 6.5" : "M.5 0Q.5 2.3 3.2 3.8L9.5 6.5",
                            stroke: "var(--color-border)",
                          }),
                        }),
                        e && (0, a.jsx)("span", { className: "border-s border-default" }),
                      ],
                    },
                    t,
                  )),
            (s[3] = o.length),
            (s[4] = e))
          : (e = s[4]),
          (n = o.map(e)),
          (s[1] = o),
          (s[2] = n))
      } else n = s[2]
      return (
        s[5] !== d || s[6] !== o.length
          ? ((r =
              d &&
              o.length < 5 &&
              (0, a.jsx)("span", {
                className: "absolute top-[calc(50%_+_.625rem)] bottom-0 border-s border-default",
                style: u(o.length),
              })),
            (s[5] = d),
            (s[6] = o.length),
            (s[7] = r))
          : (r = s[7]),
        s[8] !== n || s[9] !== r
          ? ((i = (0, a.jsxs)("span", {
              "aria-hidden": "true",
              className: "pointer-events-none absolute inset-0",
              children: [n, r],
            })),
            (s[8] = n),
            (s[9] = r),
            (s[10] = i))
          : (i = s[10]),
        i
      )
    }
    function eM(e) {
      let t,
        n,
        r,
        i,
        s,
        o,
        d,
        u = (0, l.c)(23),
        { node: c, graph: p, isConnector: h, onOpenNode: f } = e
      if (u[0] !== p || u[1] !== h || u[2] !== c || u[3] !== f) {
        let e,
          {
            positions: l,
            edges: o,
            width: d,
            height: m,
            nodeWidth: g,
          } = (function (e, t) {
            let n = new Map([[e.id, 0]]),
              a = [],
              r = 1
            for (let e = t.nodes.length - 1; e >= 0; e--) {
              let l = t.nodes[e],
                i = n.get(l.id)
              if (void 0 === i) continue
              let s = a[i] ?? []
              for (let e of (s.push(l), (a[i] = s), (r = Math.max(r, s.length)), l.inputs))
                n.set(e, Math.max(n.get(e) ?? 0, i + 1))
            }
            let l = 1 === r ? 200 : 146,
              i = l + 10,
              s = r * i - 10,
              o = new Map()
            for (let e = a.length - 1; e >= 0; e--) {
              let t = a[e],
                n = (a.length - e - 1) * 74
              for (let [e, a] of t.reverse().entries()) {
                let s = ((r - t.length) / 2 + e) * i + l / 2
                o.set(a.id, { node: a, x: s, y: n })
              }
            }
            let d = [],
              u = new Map()
            for (let { node: e, x: t, y: n } of o.values()) {
              let a = []
              for (let t of new Set(e.inputs)) {
                let e = o.get(t)
                e && a.push(e)
              }
              let r = (e) => (n - e.y > 74 ? s : e.x)
              for (let [i, o] of (a.sort((e, t) => r(e) - r(t)), a.entries())) {
                let r = o.node.id,
                  c = t + (i - (a.length - 1) / 2) * Math.min(18, l / a.length),
                  p = `M${o.x} ${o.y + 38}`
                if (n - o.y > 74) {
                  let e = u.get(r)
                  ;(void 0 === e && ((e = s + (u.size + 1) * 10), u.set(r, e)), (p += `v18H${e}`))
                }
                ;((p += `V${n - 18}H${c}V${n - 7}`),
                  d.push({ id: JSON.stringify([r, e.id]), shaft: p, tip: `M${c - 3.5} ${n - 7}h7l-3.5 6z` }))
              }
            }
            return {
              positions: [...o.values()],
              edges: d,
              nodeWidth: l,
              width: u.size ? s + 10 * u.size + 2 : s,
              height: (a.length - 1) * 74 + 38,
            }
          })(c, p)
        ;((s = "overflow-x-auto px-0.5 py-2"),
          (t = "relative mx-auto"),
          (n = { width: d, height: m, maxWidth: d === g ? "100%" : void 0 }),
          (r = (0, a.jsx)("svg", {
            "aria-hidden": "true",
            className: "pointer-events-none absolute inset-0 size-full text-secondary",
            preserveAspectRatio: "none",
            viewBox: `0 0 ${d} ${m}`,
            children: o.map(eE),
          })),
          u[9] !== h || u[10] !== c || u[11] !== g || u[12] !== f || u[13] !== d
            ? ((e = (e) => {
                let { node: t, x: n, y: r } = e,
                  l = `dashboard-input/${encodeURIComponent(c.id)}/${encodeURIComponent(t.id)}`,
                  i = t.id === c.id
                return (0, a.jsxs)(
                  "button",
                  {
                    id: l,
                    type: "button",
                    "aria-current": i || void 0,
                    disabled: i,
                    title: t.title,
                    className:
                      "absolute flex cursor-interaction items-center justify-center gap-1.5 rounded-lg border border-default px-2 text-sm leading-tight text-default focus-visible:outline focus-visible:outline-2 enabled:hover:bg-secondary-ghost-hover disabled:cursor-default aria-[current=true]:border-ring",
                    style: { left: `${((n - g / 2) / d) * 100}%`, top: r, width: `${(g / d) * 100}%`, height: 38 },
                    onClick: () => f(t.id, l),
                    children: [
                      (0, a.jsx)("span", {
                        "aria-hidden": "true",
                        className: "inline-flex size-4 shrink-0 items-center justify-center text-secondary",
                        children:
                          "source" === t.kind && h(t.id) ? (0, a.jsx)(P.Dli, {}) : (0, a.jsx)(e_, { kind: t.kind }),
                      }),
                      (0, a.jsx)("span", { className: "line-clamp-2 min-w-0 wrap-anywhere", children: t.title }),
                    ],
                  },
                  t.id,
                )
              }),
              (u[9] = h),
              (u[10] = c),
              (u[11] = g),
              (u[12] = f),
              (u[13] = d),
              (u[14] = e))
            : (e = u[14]),
          (i = l.map(e)),
          (u[0] = p),
          (u[1] = h),
          (u[2] = c),
          (u[3] = f),
          (u[4] = t),
          (u[5] = n),
          (u[6] = r),
          (u[7] = i),
          (u[8] = s))
      } else ((t = u[4]), (n = u[5]), (r = u[6]), (i = u[7]), (s = u[8]))
      return (
        u[15] !== t || u[16] !== n || u[17] !== r || u[18] !== i
          ? ((o = (0, a.jsxs)("div", { className: t, style: n, children: [r, i] })),
            (u[15] = t),
            (u[16] = n),
            (u[17] = r),
            (u[18] = i),
            (u[19] = o))
          : (o = u[19]),
        u[20] !== s || u[21] !== o
          ? ((d = (0, a.jsx)("div", { className: s, children: o })), (u[20] = s), (u[21] = o), (u[22] = d))
          : (d = u[22]),
        d
      )
    }
    function eE(e) {
      let { id: t, shaft: n, tip: l } = e
      return (0, a.jsxs)(
        r.Fragment,
        {
          children: [
            (0, a.jsx)("path", {
              d: n,
              fill: "none",
              stroke: "currentColor",
              strokeWidth: 1.25,
              strokeLinejoin: "round",
            }),
            (0, a.jsx)("path", { d: l, fill: "currentColor" }),
          ],
        },
        t,
      )
    }
    function eC(e) {
      let t,
        n,
        r,
        i,
        s = (0, l.c)(23),
        { node: o, field: d, portalContainer: u } = e,
        p = (0, c.A)(),
        { result: h, error: f } = o
      if (null != f || void 0 === h) {
        let e, t
        return (
          s[0] !== f
            ? ((e = f ?? (0, a.jsx)(C.A, { id: "codex.dashboard.waitingForData", defaultMessage: "Waiting for data" })),
              (s[0] = f),
              (s[1] = e))
            : (e = s[1]),
          s[2] !== e
            ? ((t = (0, a.jsx)("p", { className: "px-2 text-sm text-secondary", role: "status", children: e })),
              (s[2] = e),
              (s[3] = t))
            : (t = s[3]),
          t
        )
      }
      if (s[4] !== p || s[5] !== o.title || s[6] !== u || s[7] !== h) {
        t = Symbol.for("react.early_return_sentinel")
        e: if (
          ((n = p.formatMessage({ id: "codex.dashboard.computationValue", defaultMessage: "Value" })), Array.isArray(h))
        ) {
          let e,
            r = (0, _.tr)(h, n)
          ;(s[10] !== o.title || s[11] !== u || s[12] !== r
            ? ((e = r
                ? (0, a.jsx)(er, { ...r, expandableValues: !0, portalContainer: u, title: o.title })
                : (0, a.jsx)("p", {
                    className: "px-2 text-sm text-secondary",
                    children: (0, a.jsx)(C.A, {
                      id: "codex.dashboard.noComputationColumns",
                      defaultMessage: "No columns to preview",
                    }),
                  })),
              (s[10] = o.title),
              (s[11] = u),
              (s[12] = r),
              (s[13] = e))
            : (e = s[13]),
            (t = e))
          break e
        }
        ;((s[4] = p), (s[5] = o.title), (s[6] = u), (s[7] = h), (s[8] = t), (s[9] = n))
      } else ((t = s[8]), (n = s[9]))
      if (t !== Symbol.for("react.early_return_sentinel")) return t
      if (s[14] !== d || s[15] !== o.formula || s[16] !== o.id || s[17] !== o.title || s[18] !== h || s[19] !== n) {
        i = Symbol.for("react.early_return_sentinel")
        t: {
          let e = null != h && "object" == typeof h ? Object.entries(h) : [[d ?? n, h]]
          if (0 === e.length) {
            let e
            ;(s[22] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, a.jsx)("p", {
                  className: "px-2 text-sm text-secondary",
                  children: (0, a.jsx)(C.A, {
                    id: "codex.dashboard.emptyComputationResult",
                    defaultMessage: "No values",
                  }),
                })),
                (s[22] = e))
              : (e = s[22]),
              (i = e))
            break t
          }
          r = (0, a.jsx)(
            "table",
            {
              className: et,
              "data-computation-fields": !0,
              "aria-label": o.title,
              children: (0, a.jsx)("tbody", {
                children: e.map((e) => {
                  let [t, n] = e
                  return (0, a.jsxs)(
                    "tr",
                    {
                      "data-field": t,
                      "aria-current": t === d || void 0,
                      className: "aria-[current=true]:bg-secondary-ghost-hover",
                      tabIndex: o.formula ? 0 : void 0,
                      children: [
                        (0, a.jsx)("th", { scope: "row", children: (0, a.jsx)("bdi", { children: t }) }),
                        (0, a.jsx)("td", {
                          children: Array.isArray(n)
                            ? (0, a.jsx)(eN, { items: n })
                            : (0, a.jsx)(eo, { text: (0, _.MC)(n) }),
                        }),
                      ],
                    },
                    t,
                  )
                }),
              }),
            },
            o.id,
          )
        }
        ;((s[14] = d),
          (s[15] = o.formula),
          (s[16] = o.id),
          (s[17] = o.title),
          (s[18] = h),
          (s[19] = n),
          (s[20] = r),
          (s[21] = i))
      } else ((r = s[20]), (i = s[21]))
      return i !== Symbol.for("react.early_return_sentinel") ? i : r
    }
    function eN(e) {
      let t,
        n,
        s,
        o,
        d,
        u,
        c,
        p = (0, l.c)(26),
        { items: h } = e,
        f = (0, r.useId)(),
        [m, g] = (0, r.useState)(!1)
      try {
        let e, a, r
        ;(p[0] !== h
          ? ((e = h.length > 3 && "function" != typeof Reflect.get(h, "toJSON")), (p[0] = h), (p[1] = e))
          : (e = p[1]),
          (t = e),
          p[2] !== t || p[3] !== m || p[4] !== h
            ? ((a = t && !m ? h.slice(0, 3) : h), (p[2] = t), (p[3] = m), (p[4] = h), (p[5] = a))
            : (a = p[5]),
          p[6] !== a ? ((r = (0, _.MC)(a)), (p[6] = a), (p[7] = r)) : (r = p[7]),
          (n = r))
      } catch {
        let e
        return (
          p[8] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(eo, { text: "\u2014" })), (p[8] = e))
            : (e = p[8]),
          e
        )
      }
      let b = m && "max-h-[75vh] overflow-auto"
      p[9] !== b
        ? ((s = (0, i.A)("m-0 font-mono whitespace-pre-wrap select-text", b)), (p[9] = b), (p[10] = s))
        : (s = p[10])
      let x = m ? 0 : void 0
      return (
        p[11] !== n ? ((o = (0, a.jsx)("code", { children: n })), (p[11] = n), (p[12] = o)) : (o = p[12]),
        p[13] !== f || p[14] !== s || p[15] !== x || p[16] !== o
          ? ((d = (0, a.jsx)("pre", { id: f, dir: "ltr", className: s, tabIndex: x, children: o })),
            (p[13] = f),
            (p[14] = s),
            (p[15] = x),
            (p[16] = o),
            (p[17] = d))
          : (d = p[17]),
        p[18] !== t || p[19] !== m || p[20] !== f || p[21] !== h.length
          ? ((u =
              t &&
              (0, a.jsx)(N.$, {
                color: "ghost",
                size: "compact",
                "aria-expanded": m,
                "aria-controls": f,
                onClick: (e) => {
                  let t = e.currentTarget
                  ;(g(!m),
                    requestAnimationFrame(() => {
                      t.matches(":focus") && t.scrollIntoView({ block: "nearest" })
                    }))
                },
                children: m
                  ? (0, a.jsx)(C.A, { id: "codex.dashboard.collapseResultValue", defaultMessage: "Show less" })
                  : (0, a.jsx)(C.A, {
                      id: "codex.dashboard.expandResultItems",
                      defaultMessage: "{count, plural, one {Show # item} other {Show all # items}}",
                      values: { count: h.length },
                    }),
              })),
            (p[18] = t),
            (p[19] = m),
            (p[20] = f),
            (p[21] = h.length),
            (p[22] = u))
          : (u = p[22]),
        p[23] !== d || p[24] !== u
          ? ((c = (0, a.jsxs)(a.Fragment, { children: [d, u] })), (p[23] = d), (p[24] = u), (p[25] = c))
          : (c = p[25]),
        c
      )
    }
    function eR(e) {
      return new Map(e?.nodes.map((e) => [e.id, e.inputs]))
    }
    function ez(e, t) {
      let n = new Set(t)
      for (let t of n) for (let a of e.get(t) ?? []) n.add(a)
      return n
    }
    let eP = { csv: "csvFiles", file: "files", library: "libraries", image: "images", json: "inlineData" },
      eO = (0, E.YK)({
        functions: { id: "codex.dashboard.functions", defaultMessage: "Functions" },
        tables: { id: "codex.dashboard.tables", defaultMessage: "Tables" },
        result: { id: "codex.dashboard.computationResult", defaultMessage: "Result" },
        connectors: { id: "codex.dashboard.inspector.connectors", defaultMessage: "Connectors" },
        lineageInputs: { id: "codex.dashboard.lineageInputs", defaultMessage: "Inputs" },
        lineageFormula: { id: "codex.dashboard.lineageFormula", defaultMessage: "Formula" },
        blocks: { id: "codex.dashboard.blocks", defaultMessage: "Blocks" },
        queries: { id: "codex.dashboard.queries", defaultMessage: "Queries" },
        sources: { id: "codex.dashboard.sources", defaultMessage: "Sources" },
        back: { id: "codex.dashboard.back", defaultMessage: "Back" },
        close: { id: "codex.dashboard.closePanel", defaultMessage: "Close panel" },
        file: { id: "codex.dashboard.sourceFile", defaultMessage: "File" },
        image: { id: "codex.dashboard.sourceImage", defaultMessage: "Image URL" },
        library: { id: "codex.dashboard.sourceLibrary", defaultMessage: "Library file" },
        json: { id: "codex.dashboard.sourceJson", defaultMessage: "Inline JSON" },
        usedBy: { id: "codex.dashboard.usedBy", defaultMessage: "Used by" },
        keplerExecutionAccepted: {
          id: "codex.dashboard.keplerExecutionAccepted",
          defaultMessage: "Kepler accepted this query. Use its execution ID to check the result.",
        },
        keplerExecutionWithPreviousResults: {
          id: "codex.dashboard.keplerExecutionWithPreviousResults",
          defaultMessage: "Showing previous results. Use the execution ID in Kepler to check the new query.",
        },
        retryPendingQuery: {
          id: "codex.dashboard.retryPendingQuery",
          defaultMessage: "{provider} was still running. Refresh to try again.",
        },
        waitingForQuery: {
          id: "codex.dashboard.waitingForConnectorQuery",
          defaultMessage: "{provider} was still running when this source was last checked",
        },
        previousResult: {
          id: "codex.dashboard.showingPreviousSource",
          defaultMessage: "Refresh unavailable. Showing the last successful result.",
        },
        refreshingPrevious: {
          id: "codex.dashboard.refreshingPreviousSource",
          defaultMessage: "Refreshing. Showing the last successful result.",
        },
        emptyBlocks: { id: "codex.dashboard.noSourceBlocks", defaultMessage: "No blocks to inspect." },
        noConsumers: { id: "codex.dashboard.noSourceConsumers", defaultMessage: "No blocks use this source." },
        noBlockSources: { id: "codex.dashboard.noBlockSources", defaultMessage: "No sources declared for this block." },
        emptyQueries: { id: "codex.dashboard.noSourceQueries", defaultMessage: "No connector queries declared." },
        emptySources: { id: "codex.dashboard.noDeclaredSources", defaultMessage: "No sources declared." },
        updatedOn: { id: "codex.dashboard.inspector.updatedOn", defaultMessage: "Updated on {time}" },
        queryCount: {
          id: "codex.dashboard.inspector.queryCount",
          defaultMessage: "{count, plural, one {# query} other {# queries}}",
        },
        blockCount: {
          id: "codex.dashboard.inspector.usedByBlockCount",
          defaultMessage: "Used by {count, plural, one {# block} other {# blocks}}",
        },
        tableCount: {
          id: "codex.dashboard.inspector.tableCount",
          defaultMessage: "{count, plural, one {# table} other {# tables}}",
        },
        fileCount: {
          id: "codex.dashboard.inspector.fileCount",
          defaultMessage: "{count, plural, one {# file} other {# files}}",
        },
        inputCount: {
          id: "codex.dashboard.inspector.inputCount",
          defaultMessage: "{count, plural, one {# input} other {# inputs}}",
        },
        countPair: { id: "codex.dashboard.inspector.countPair", defaultMessage: "{first} \xb7 {second}" },
        usedByQueries: { id: "codex.dashboard.inspector.usedByQueries", defaultMessage: "Used by {queries}" },
        queriesUsingTable: {
          id: "codex.dashboard.inspector.queriesUsingTable",
          defaultMessage: "Queries using this table",
        },
        csvFiles: { id: "codex.dashboard.inspector.csvFiles", defaultMessage: "CSV files" },
        files: { id: "codex.dashboard.inspector.files", defaultMessage: "Files" },
        libraries: { id: "codex.dashboard.inspector.libraryFiles", defaultMessage: "Library files" },
        images: { id: "codex.dashboard.inspector.images", defaultMessage: "Images" },
        inlineData: { id: "codex.dashboard.inspector.inlineData", defaultMessage: "Inline data" },
        fixedResult: { id: "codex.dashboard.fixedQueryResult", defaultMessage: "Fixed result" },
        engineQuery: { id: "codex.dashboard.engineQuery", defaultMessage: "{engine} query" },
      }),
      eT = new Map([
        ["line", "line"],
        ["area", "area"],
        ["stackedArea", "area"],
        ["bar", "bar"],
        ["horizontalBar", "bar"],
        ["stackedBar", "bar"],
        ["horizontalStackedBar", "bar"],
        ["stackedBar100", "bar"],
        ["horizontalStackedBar100", "bar"],
        ["sparkline", "sparkline"],
        ["scatter", "scatter"],
        ["pie", "pie"],
        ["histogram", "histogram"],
        ["waterfall", "waterfall"],
        ["heatmap", "heatmap"],
        ["leaderboard", "leaderboard"],
        ["rankedList", "rankedList"],
        ["funnel", "funnel"],
        ["boxPlot", "boxPlot"],
        ["sankey", "sankey"],
      ]),
      eD = new Map([
        ["mcp__codex_apps__kepler_submit_statsig_query", "Statsig"],
        ["mcp__codex_apps__kepler_submit_trino_query", "Trino"],
        ["mcp__codex_apps__kepler_submit_oai_spark_query", "Spark"],
        ["mcp__codex_apps__kepler_submit_rockset_query", "Rockset"],
        ["mcp__codex_apps__kepler_submit_shared_rockset_query", "Rockset"],
      ])
    function eL(e) {
      let t,
        n,
        r,
        i,
        s,
        o,
        d,
        u,
        p = (0, l.c)(19)
      p[0] !== e
        ? (({ animateEntrance: r, onEnterComplete: t, ...n } = e), (p[0] = e), (p[1] = t), (p[2] = n), (p[3] = r))
        : ((t = p[1]), (n = p[2]), (r = p[3]))
      let h = void 0 === r || r,
        f = (0, c.A)(),
        m = n.panelId
      return (
        p[4] !== n
          ? ((i = (e) => {
              "Escape" !== e.key ||
                e.defaultPrevented ||
                e.nativeEvent.isComposing ||
                (e.preventDefault(), e.stopPropagation(), n.onClose(!0))
            }),
            (p[4] = n),
            (p[5] = i))
          : (i = p[5]),
        p[6] !== f ? ((s = f.formatMessage(ep.YA)), (p[6] = f), (p[7] = s)) : (s = p[7]),
        p[8] !== n ? ((o = (0, a.jsx)(eF, { ...n }, n.panelId)), (p[8] = n), (p[9] = o)) : (o = p[9]),
        p[10] !== h || p[11] !== t || p[12] !== s || p[13] !== o
          ? ((d = (0, a.jsx)(B.Io, {
              initial: h,
              onEnterComplete: t,
              open: !0,
              height: "content",
              label: s,
              className: "pointer-events-auto w-90! overscroll-contain",
              children: o,
            })),
            (p[10] = h),
            (p[11] = t),
            (p[12] = s),
            (p[13] = o),
            (p[14] = d))
          : (d = p[14]),
        p[15] !== n.panelId || p[16] !== i || p[17] !== d
          ? ((u = (0, a.jsx)("div", {
              id: m,
              className:
                "pointer-events-none absolute inset-x-0 top-[var(--page-header-clearance,0px)] bottom-0 grid grid-cols-1 justify-items-end overflow-hidden",
              "data-codex-escape-boundary": !0,
              role: "presentation",
              tabIndex: -1,
              onKeyDown: i,
              children: d,
            })),
            (p[15] = n.panelId),
            (p[16] = i),
            (p[17] = d),
            (p[18] = u))
          : (u = p[18]),
        u
      )
    }
    function eF(e) {
      var t, n, i, s, o
      let d,
        u,
        p,
        h,
        f,
        m,
        g,
        b,
        x,
        v,
        y,
        I,
        w,
        k,
        j,
        S,
        M,
        E,
        z,
        O,
        F,
        U,
        q,
        $,
        W,
        H,
        G,
        J = (0, l.c)(120),
        {
          portalContainer: K,
          bindings: Y,
          index: Z,
          computation: Q,
          inspectFormula: X,
          panelId: ee,
          selection: et,
          initialTab: en,
          initialValue: ea,
          onNavigate: er,
          onBlockChange: el,
          onQueryChange: ei,
          onShowSources: es,
          onRefreshFile: eo,
          onRefreshQuery: ed,
          refreshingFilePath: eu,
          renderFileDefinition: ec,
          onClose: eg,
        } = e,
        eb = (0, c.A)(),
        ex = Object.keys(Y).filter((e) => "tool" === Y[e].type),
        ev = (0, _.Ku)(Y, Z),
        ey =
          Q &&
          (function (e, t) {
            let n = new Map()
            for (let { id: e, computedInputs: a } of t) a?.length && n.set(e, new Set(a))
            if (0 === n.size) return e
            let a = new Set(e.nodes.filter((e) => "source" !== e.kind).map((e) => e.id)),
              r = [...e.blocks]
            for (let { id: e, node: t } of r) n.get(e)?.delete(t)
            for (let [e, t] of n) for (let n of t) a.has(n) && r.push({ id: e, node: n })
            return { nodes: e.nodes, blocks: r }
          })(Q, Z.blocks),
        eI = ey?.nodes.some(eG) === !0,
        ek = ex.length > 0 ? ["blocks", "queries", "sources"] : ["blocks", "sources"]
      eI && ek.push("functions", "tables")
      let [eS, eA] = (0, r.useState)(() => {
          if ("sources" === en) return [{ tab: "sources" }]
          if ("source" === et.kind && Object.hasOwn(Y, et.id)) {
            let e = "tool" === Y[et.id].type ? "queries" : "sources"
            return [{ tab: e }, { tab: e, binding: et.id }]
          }
          if (Z.blocks.length > 0) {
            let e = { tab: "blocks" }
            return "block" === et.kind && Z.blocks.some((e) => e.id === et.id)
              ? [e, { ...e, block: et.id, value: ea }]
              : [e]
          }
          return [{ tab: ex.length > 0 ? "queries" : "sources" }]
        }),
        [eE, eN] = (0, r.useState)(null),
        eT = (0, r.useRef)(null),
        eL = (0, r.useRef)(null),
        eF = (0, r.useRef)(!1),
        eQ = eS[eS.length - 1],
        eX = eS.length > 1
      J[0] !== eb ? ((d = eb.formatMessage(ep.YA)), (J[0] = eb), (J[1] = d)) : (d = J[1])
      let e8 = d
      J[2] !== eQ ? ((u = "blocks" === eQ.tab ? eQ : {}), (J[2] = eQ), (J[3] = u)) : (u = J[3])
      let { block: e9, value: te } = u,
        tt =
          null == e9
            ? void 0
            : Z.blocks.find((e) => {
                let { id: t } = e
                return t === e9
              })
      J[4] !== eQ ? ((p = "sources" === eQ.tab ? eQ : {}), (J[4] = eQ), (J[5] = p)) : (p = J[5])
      let { anchor: tn, table: ta } = p,
        tr = null == tn ? void 0 : ev.find((e) => e.names.includes(tn)),
        tl = tr?.tables.find((e) => {
          let { name: t } = e
          return t === ta
        }),
        ti = e9
          ? (ey?.blocks.filter((e) => {
              let { id: t } = e
              return t === e9
            }) ?? [])
          : []
      J[6] !== te
        ? ((h = (e) => {
            let { node: t, field: n } = e
            return te && (void 0 === n ? t : t + "." + n) === te
          }),
          (J[6] = te),
          (J[7] = h))
        : (h = J[7])
      let ts = ti.find(h),
        to =
          ts ??
          (function (e, t, n) {
            let [a] = n
            if (!a || n.some((e) => e.node !== a.node)) return
            if (!t?.sources.length) return a
            let r = ez(eR(e), [a.node])
            return t.sources.every((e) => r.has(e)) ? a : void 0
          })(ey, tt, ti),
        td = ts || ti.every((e) => e.field === to?.field) ? to?.field : void 0,
        tu = (e) => ey?.nodes.find((t) => t.id === e),
        tc = "node" in eQ ? eQ.node : to?.node,
        tp = null == tc ? void 0 : tu(tc),
        th = tp?.kind === "source" ? tc : void 0,
        tf = null == th ? tp : void 0,
        tm = "binding" in eQ ? eQ.binding : th,
        tg = null != tm && Object.hasOwn(Y, tm) ? Y[tm] : void 0,
        tb = (function (e, t) {
          let n = new Map(t.map((e) => [e.id, new Set(e.sources)]))
          for (let { id: t, node: a } of e?.blocks ?? []) n.get(t)?.add(a)
          return n
        })(ey, Z.blocks),
        tx =
          !eX && ("queries" === eQ.tab || (eI && "sources" === eQ.tab))
            ? (function (e, t) {
                let n = eR(e),
                  a = new Map()
                for (let e of t.values()) for (let t of ez(n, e)) a.set(t, (a.get(t) ?? 0) + 1)
                return a
              })(ey, tb)
            : void 0,
        tv = tt?.id ?? null,
        ty = tg?.type === "tool" ? (tm ?? null) : null,
        tI =
          null == ty
            ? (tl?.queries ??
              tr?.names ??
              tt?.sources ??
              ((t = eQ),
              (n = eI),
              (i = ex),
              (s = eE),
              (o = ev),
              "queries" === t.tab || ("sources" === t.tab && n)
                ? i
                : "sources" !== t.tab || null == s
                  ? []
                  : (o.find((e) => e.names.includes(s))?.names ?? [])))
            : [ty]
      J[8] !== Z ? ((f = (e) => null != e3(Z, e)), (J[8] = Z), (J[9] = f)) : (f = J[9])
      let tw = tI.some(f),
        [tk, tj] = (0, r.useState)(Date.now)
      ;((0, r.useEffect)(() => {
        let e
        if (!tw) return
        let t = () => {
          ;(window.clearInterval(e),
            (e = void 0),
            document.hidden || (tj(Date.now()), (e = window.setInterval(() => tj(Date.now()), 1e3))))
        }
        return (
          t(),
          document.addEventListener("visibilitychange", t),
          () => {
            ;(window.clearInterval(e), document.removeEventListener("visibilitychange", t))
          }
        )
      }, [tw]),
        (0, r.useEffect)(() => {
          ei?.(ty)
        }, [ei, ty]),
        (0, r.useEffect)(() => (el?.(tv), () => el?.(null)), [el, tv]),
        J[10] !== eQ.block || J[11] !== eQ.tab || J[12] !== ee
          ? ((m = () => {
              let e = eL.current
              eL.current = null
              let t = eT.current,
                n = t?.closest("aside")
              if (null == n || null == t) return
              eF.current = !e && "blocks" === eQ.tab && null != eQ.block
              let a = e?.returnScrollTop ?? 0,
                r = (e) => (e ? n.querySelector(`#${CSS.escape(e)}`) : null),
                l = e && r(ee + eQ.tab + "-tab"),
                i = r(e?.returnId) ?? l
              ;(i?.focus(), (n.scrollTop = a))
              let s = n.scrollTop
              if (null == i || s >= a) return
              let o = new ResizeObserver(() => {
                ;(i.matches(":focus") && n.scrollTop === s && ((n.scrollTop = a), (s = n.scrollTop) < a)) ||
                  o.disconnect()
              })
              return (o.observe(t), () => o.disconnect())
            }),
            (J[10] = eQ.block),
            (J[11] = eQ.tab),
            (J[12] = ee),
            (J[13] = m))
          : (m = J[13]),
        J[14] !== eQ || J[15] !== ee ? ((g = [eQ, ee]), (J[14] = eQ), (J[15] = ee), (J[16] = g)) : (g = J[16]),
        (0, r.useLayoutEffect)(m, g),
        J[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((b = () => {
              let e = eF.current ? eT.current : null,
                t = e?.querySelector('tr[data-field][aria-current="true"]')
              if (!e || !t) return
              eF.current = !1
              let n = e.closest("aside")
              if (n?.scrollTop === 0 && !e.matches(":focus-within")) {
                let { top: a, bottom: r } = t.getBoundingClientRect(),
                  l = e.getBoundingClientRect().top,
                  i = n.getBoundingClientRect().bottom
                n.scrollTop = Math.max(0, (a + r - l - i) / 2)
              }
            }),
            (J[17] = b))
          : (b = J[17]),
        (0, r.useLayoutEffect)(b, [eQ, tf, td]),
        J[18] !== er
          ? ((x = function (e) {
              let t = e[e.length - 1]
              ;(er?.("blocks" === t.tab ? t.block : void 0), eA(e))
            }),
            (J[18] = er),
            (J[19] = x))
          : (x = J[19]))
      let tS = x,
        t_ = function (e, t) {
          let n = eT.current?.closest("aside")?.scrollTop
          tS([...eS, { ...e, returnId: t, returnScrollTop: n }])
        }
      J[20] !== tS || J[21] !== eQ || J[22] !== eS
        ? ((v = function () {
            ;((eL.current = eQ), tS(eS.slice(0, -1)))
          }),
          (J[20] = tS),
          (J[21] = eQ),
          (J[22] = eS),
          (J[23] = v))
        : (v = J[23])
      let tA = v
      J[24] !== Z
        ? ((y = function (e) {
            return (0, _._2)(Z, e)
          }),
          (J[24] = Z),
          (J[25] = y))
        : (y = J[25])
      let tM = y,
        tE = function (e) {
          let t = Z.runs[e]
          return (
            t?.provider ?? t?.attemptProvider ?? ev.find((t) => "connector" === t.kind && t.names.includes(e))?.provider
          )
        }
      J[26] !== Y || J[27] !== Z.runs || J[28] !== Z.states || J[29] !== Z.toolFailures || J[30] !== eb
        ? ((I = function (e) {
            let t =
              Z.toolFailures[e] ?? ("tool" === Y[e].type && "unavailable" === Z.states[e] ? "queryFailed" : void 0)
            if (null == t) return
            let n = Y[e]
            return (0, V.K)(eb, t, { action: "tool" === n.type ? n.tool : e, providerMessage: Z.runs[e]?.errorMessage })
          }),
          (J[26] = Y),
          (J[27] = Z.runs),
          (J[28] = Z.states),
          (J[29] = Z.toolFailures),
          (J[30] = eb),
          (J[31] = I))
        : (I = J[31])
      let tC = I
      J[32] !== tC || J[33] !== Z.previews || J[34] !== Z.runs || J[35] !== Z.states || J[36] !== eb || J[37] !== ed
        ? ((w = function (e) {
            let t = Z.states[e]
            if (null == t) return
            let n = Z.runs[e]
            if ("pending" === t && n?.acceptedExecution != null) {
              let t = null != n.succeededAt || null != Z.previews[e]
              return eb.formatMessage(t ? eO.keplerExecutionWithPreviousResults : eO.keplerExecutionAccepted)
            }
            return "pending" === t && n?.attemptProvider != null
              ? eb.formatMessage(null == ed ? eO.waitingForQuery : eO.retryPendingQuery, {
                  provider: n.attemptProvider,
                })
              : n?.succeededAt != null && "unavailable" === t
                ? eb.formatMessage(eO.previousResult)
                : n?.succeededAt != null && "refreshing" === t
                  ? eb.formatMessage(eO.refreshingPrevious)
                  : (tC(e) ?? eb.formatMessage(ep.lP[t]))
          }),
          (J[32] = tC),
          (J[33] = Z.previews),
          (J[34] = Z.runs),
          (J[35] = Z.states),
          (J[36] = eb),
          (J[37] = ed),
          (J[38] = w))
        : (w = J[38])
      let tN = w
      J[39] !== Y || J[40] !== Z.runs
        ? ((k = function (e) {
            if (!(0, _.gS)(Y[e])) return
            let t = Z.runs[e]?.fixedResultTime
            return null == t
              ? (0, a.jsx)(C.A, { ...eO.fixedResult })
              : (0, a.jsx)(C.A, {
                  id: "codex.dashboard.fixedResultTime",
                  defaultMessage: "Fixed result from {time, date, medium}, {time, time, short}",
                  values: { time: t },
                })
          }),
          (J[39] = Y),
          (J[40] = Z.runs),
          (J[41] = k))
        : (k = J[41])
      let tR = k,
        tz = function (e, t) {
          let n,
            r,
            l,
            i = Y[e],
            s = ee + "binding/" + e,
            o = Z.runs[e],
            d = "file" === i.type ? i.path : void 0,
            u = e4(Z, e, tk)
          if (
            ((n =
              null != d
                ? (0, a.jsx)("bdi", { dir: "ltr", children: d })
                : "refreshing" === Z.states[e]
                  ? (0, a.jsxs)("span", {
                      className: "inline-flex items-center gap-1",
                      children: [
                        (0, a.jsx)(T.y, { as: "span", className: "size-3" }),
                        null == u
                          ? (0, a.jsx)(C.A, { ...ep.lP.refreshing })
                          : (0, a.jsx)(C.A, {
                              id: "codex.dashboard.queryRefreshingElapsed",
                              defaultMessage: "Refreshing \xb7 request elapsed: {seconds, number} s",
                              values: { seconds: u },
                            }),
                      ],
                    })
                  : "pending" === Z.states[e] && null != u
                    ? (0, a.jsxs)("span", {
                        className: "flex flex-col",
                        children: [
                          (0, a.jsx)("span", { children: tN(e) }),
                          (0, a.jsx)(C.A, {
                            id: "codex.dashboard.queryRequestElapsed",
                            defaultMessage: "Request elapsed: {seconds, number} s",
                            values: { seconds: u },
                          }),
                        ],
                      })
                    : tN(e)),
            "tool" === i.type)
          ) {
            let s = "ready" === Z.states[e] && !o?.attemptProvider && !Z.toolFailures[e]
            if (
              null ==
              (n = (function (e, t, n, r) {
                var l, i
                let s = e?.sharedSnapshot,
                  o = e?.execution?.settledAt == null ? void 0 : e.execution.durationMs,
                  d = null == o ? void 0 : (0, a.jsx)(em, { durationMs: o })
                if (t && null != s) return (0, a.jsx)(ef, { snapshot: s })
                let u = r
                null != n && (t || null == u)
                  ? (u = n)
                  : t &&
                    e?.succeededAt != null &&
                    (u = (0, a.jsx)(C.A, {
                      ...eO.updatedOn,
                      values: { time: (0, a.jsx)(e6, { time: e.succeededAt }, "time") },
                    }))
                let c =
                  null == d
                    ? u
                    : ((l = u),
                      (i = d),
                      null == l
                        ? i
                        : (0, a.jsxs)("span", {
                            className: "inline-flex flex-wrap items-center gap-1",
                            children: [
                              (0, a.jsx)("span", { children: l }),
                              (0, a.jsx)("span", { "aria-hidden": "true", className: "before:content-['\xb7']" }),
                              i,
                            ],
                          }))
                return null == s
                  ? c
                  : (0, a.jsxs)("span", {
                      className: "flex flex-col",
                      children: [(0, a.jsx)("span", { children: c }), (0, a.jsx)(ef, { snapshot: s })],
                    })
              })(o, s, tR(e), n))
            ) {
              let t = eD.get(i.tool)
              n = null != t ? eb.formatMessage(eO.engineQuery, { engine: t }) : tE(e)
            }
            void 0 !== t && t
              ? (l = eb.formatMessage(eO.blockCount, { count: tx?.get(e) ?? 0 }))
              : (r = (0, a.jsx)(P.rOw, {}))
          } else
            r =
              "image" === i.type
                ? (0, a.jsx)(P.UJ6, {})
                : "json" === i.type
                  ? (0, a.jsx)(P.rOw, {})
                  : (0, a.jsx)(L.B, { fileName: Z.files[e]?.name ?? d, mimeType: Z.files[e]?.mimeType, size: 16 })
          return (0, a.jsx)(
            eJ,
            {
              id: s,
              title: tM(e),
              subtitle: n,
              icon: r,
              trailing: l,
              onSelect: () =>
                t_({ tab: "sources" !== eQ.tab && "tool" === i.type ? "queries" : "sources", binding: e }, s),
            },
            e,
          )
        },
        tP = function (e) {
          return [...(tb.get(e) ?? [])].filter((e) => Object.hasOwn(Y, e))
        },
        tO = function (e, t) {
          let n = void 0 !== t && t,
            r = ee + "block/" + e.id,
            l = eb.formatList(tP(e.id).map(tM)),
            i = n ? e.section || e.description || l : e.description || l,
            { icon: s, kind: o } = e7(e.content),
            d = (0, a.jsx)(
              eJ,
              {
                id: r,
                title: (0, a.jsxs)(a.Fragment, {
                  children: [
                    e.title,
                    o &&
                      (0, a.jsxs)(a.Fragment, {
                        children: [" ", (0, a.jsx)("span", { className: "sr-only", children: o })],
                      }),
                  ],
                }),
                subtitle: i,
                icon: s,
                related: n,
                onSelect: () => t_({ tab: "blocks", block: e.id }, r),
              },
              e.id,
            )
          return o ? (0, a.jsx)(A.m, { content: o, children: d }, e.id) : d
        }
      J[42] !== tM || J[43] !== eb
        ? ((j = function (e) {
            return "connector" === e.kind ? e.provider || tM(e.names[0]) : eb.formatMessage(eO[eP[e.kind]])
          }),
          (J[42] = tM),
          (J[43] = eb),
          (J[44] = j))
        : (j = J[44])
      let tT = j
      J[45] !== eb
        ? ((S = function (e) {
            if ("connector" === e.kind) {
              let t = eb.formatMessage(eO.queryCount, { count: e.names.length })
              return e.tables.length
                ? eb.formatMessage(eO.countPair, {
                    first: eb.formatMessage(eO.tableCount, { count: e.tables.length }),
                    second: t,
                  })
                : t
            }
            return eb.formatMessage(null == e.files ? eO.inputCount : eO.fileCount, {
              count: e.files?.size ?? e.names.length,
            })
          }),
          (J[45] = eb),
          (J[46] = S))
        : (S = J[46])
      let tD = S,
        tL = function (e) {
          return (0, a.jsxs)(a.Fragment, {
            children: [
              e.tables.map((t) => {
                let n = ee + "table/" + e.key + "/" + t.name
                return (0, a.jsx)(
                  eJ,
                  {
                    id: n,
                    title: t.name,
                    subtitle: eb.formatMessage(eO.usedByQueries, { queries: eb.formatList(t.queries.map(tM)) }),
                    icon: (0, a.jsx)(P.on4, {}),
                    onSelect: () => t_({ tab: "sources", anchor: e.names[0], table: t.name }, n),
                  },
                  t.name,
                )
              }),
              e.names.map((e) => tz(e)),
            ],
          })
        },
        tF = function (e, t) {
          if (Object.hasOwn(Y, e)) t_({ tab: "tool" === Y[e].type ? "queries" : "sources", binding: e }, t)
          else {
            let n = tu(e)
            ;(n?.kind === "table" || n?.kind === "metrics") &&
              t_({ tab: "table" === n.kind ? "tables" : "functions", node: e }, t)
          }
        },
        tU = function (e) {
          let { id: t } = e,
            n = ee + "/input/" + encodeURIComponent(t)
          return (0, a.jsx)(
            eJ,
            { id: n, title: e.title, icon: (0, a.jsx)(e_, { kind: e.kind }), onSelect: () => tF(t, n) },
            t,
          )
        },
        tB = function (e) {
          if (!eI) {
            let t = Z.blocks.filter((t) => tb.get(t.id)?.has(e))
            return t.length ? t.map((e) => tO(e, !0)) : (0, a.jsx)(e2, { children: eb.formatMessage(eO.noConsumers) })
          }
          let t = (function (e, t, n) {
            let a = new Map()
            function r(e, t) {
              let n = a.get(e)
              ;(null == n && ((n = new Map()), a.set(e, n)), n.set(JSON.stringify([t.kind, t.id, t.value]), t))
            }
            for (let { id: e, kind: n, title: a, inputs: l } of t?.nodes ?? [])
              for (let t of l) r(t, { id: e, kind: n, title: a })
            let l = new Set([e])
            for (let e of l) for (let t of a.get(e)?.values() ?? []) l.add(t.id)
            let i = new Map(
                n.map(({ id: e, title: t, section: n, sources: a }) => [
                  e,
                  { title: t + (n && n !== t ? " \xb7 " + n : ""), sources: a },
                ]),
              ),
              s = new Map()
            for (let { id: e, node: n, field: a } of t?.blocks ?? []) {
              let t = s.get(e) ?? new Map()
              ;(t.set(void 0 === a ? n : n + "." + a, n), s.set(e, t))
            }
            for (let [e, t] of s) {
              let n = i.get(e)?.title
              if (null != n)
                for (let [a, s] of t)
                  l.has(s) &&
                    (r(s, { id: e, title: t.size > 1 ? n + " \xb7 " + a : n, kind: "block", value: a }), i.delete(e))
            }
            for (let [t, { title: n, sources: a }] of i) a.includes(e) && r(e, { id: t, title: n, kind: "block" })
            let o = [],
              d = new Set([e]),
              u = new Set([e]),
              c = [{ id: e, children: a.get(e)?.values(), rows: o }]
            for (; c.length > 0;) {
              let e = c[c.length - 1],
                t = e.children?.next().value
              if (null == t) {
                ;(u.delete(e.id), c.pop())
                continue
              }
              if ("block" !== t.kind && u.has(t.id)) continue
              let n = { ...t, children: [] }
              ;(e.rows.push(n),
                "block" === t.kind ||
                  d.has(t.id) ||
                  (d.add(t.id), u.add(t.id), c.push({ id: t.id, children: a.get(t.id)?.values(), rows: n.children })))
            }
            return o
          })(e, ey ?? null, Z.blocks)
          return t.length > 0
            ? (0, a.jsx)(ej, {
                forest: t,
                idPrefix: ee + "/used-by/" + encodeURIComponent(e),
                blockIcon: (e) => e7(Z.blocks.find((t) => t.id === e)?.content).icon,
                onOpenBlock: (e, t, n) => t_({ tab: "blocks", block: e, value: n }, t),
                onOpenNode: tF,
              })
            : (0, a.jsx)(e2, {
                children: (0, a.jsx)(C.A, {
                  id: "codex.dashboard.noLineageConsumers",
                  defaultMessage: "Nothing uses this yet.",
                }),
              })
        },
        tV = eQ.tab
      if (
        (tf?.kind === "metrics"
          ? (tV = "functions")
          : tf?.kind === "table"
            ? (tV = "tables")
            : null != th && (tV = "sources"),
        tf && ey)
      ) {
        let e, t
        J[47] !== eb ? ((e = eb.formatMessage(eO.usedBy)), (J[47] = eb), (J[48] = e)) : (e = J[48])
        let n = (0, a.jsx)(e0, { title: e, children: tB(tf.id) })
        ;(J[49] !== eb ? ((t = eb.formatMessage(eO.result)), (J[49] = eb), (J[50] = t)) : (t = J[50]),
          (M = (0, a.jsxs)("div", {
            onPointerOver: eH,
            onPointerLeave: eW,
            onFocus: e$,
            onBlur: eq,
            children: [
              tf.inputs.length > 0 &&
                (0, a.jsx)(e0, {
                  title: eb.formatMessage(eO.lineageInputs),
                  children: (0, a.jsx)(eM, {
                    node: tf,
                    graph: ey,
                    isConnector: (e) => Object.hasOwn(Y, e) && "tool" === Y[e].type,
                    onOpenNode: tF,
                  }),
                }),
              (0, a.jsx)(e0, { title: t, children: (0, a.jsx)(eC, { node: tf, field: td, portalContainer: K }) }),
              tf.formula
                ? (0, a.jsx)(eZ, { source: tf.formula, inspectFormula: X, children: n }, tf.id + ":" + tf.formula)
                : n,
            ],
          })))
      } else if (null != tc && null == tp) {
        let e
        ;(J[51] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(e2, {
              children: (0, a.jsx)(C.A, {
                id: "codex.dashboard.lineageNoLongerAvailable",
                defaultMessage: "This step is no longer available.",
              }),
            })),
            (J[51] = e))
          : (e = J[51]),
          (M = e))
      } else if (null != tt && null == tg) {
        let e = tP(tt.id),
          t = [...new Set(ti.map(eV))]
            .filter((e) => !Object.hasOwn(Y, e))
            .map(tu)
            .filter(eB),
          n = e.filter((e) => "tool" === Y[e].type),
          r = e.filter((e) => "tool" !== Y[e].type)
        M = (0, a.jsxs)(a.Fragment, {
          children: [
            e1(tt.title, tt.description),
            n.length > 0 && (0, a.jsx)(e0, { title: eb.formatMessage(eO.queries), children: n.map((e) => tz(e)) }),
            r.length > 0 && (0, a.jsx)(e0, { title: eb.formatMessage(eO.sources), children: r.map((e) => tz(e)) }),
            t.length > 0 && (0, a.jsx)(e0, { title: eb.formatMessage(eO.lineageInputs), children: t.map(tU) }),
            0 === e.length && 0 === t.length && (0, a.jsx)(e2, { children: eb.formatMessage(eO.noBlockSources) }),
          ],
        })
      } else if (null != tm && tg?.type === "tool") {
        let e = tE(tm),
          t = ev.find((e) => "connector" === e.kind && e.names.includes(tm))
        M = (0, a.jsx)(
          eh,
          {
            portalContainer: K,
            panelId: ee + "query/" + tm,
            name: tm,
            title: tM(tm),
            provider: e,
            binding: tg,
            index: Z,
            status: tN(tm),
            elapsedSeconds: e4(Z, tm, tk),
            fixedResultLabel: tR(tm),
            failure: tC(tm),
            onRefreshQuery: ed,
            providerIcon: t && (0, a.jsx)(eK, { group: t }),
            usedBy: tB(tm),
          },
          tm,
        )
      } else if (null != tm && null != tg && "tool" !== tg.type) {
        let e,
          t,
          n,
          r,
          l,
          i,
          s,
          o = Z.metadata[tm],
          d = Z.previews[tm],
          u = tN(tm)
        J[52] !== tg ? ((e = (0, _.n3)(tg)), (J[52] = tg), (J[53] = e)) : (e = J[53])
        let c = e,
          p = null != c && eu === c
        J[54] !== eb || J[55] !== p
          ? ((t = p
              ? eb.formatMessage({ id: "codex.dashboard.file.openRefreshTask", defaultMessage: "Open task" })
              : eb.formatMessage({
                  id: "codex.dashboard.file.refreshWithChatGPT",
                  defaultMessage: "Refresh file with ChatGPT",
                })),
            (J[54] = eb),
            (J[55] = p),
            (J[56] = t))
          : (t = J[56])
        let h = t
        ;(J[57] !== u
          ? ((n = u && (0, a.jsx)("p", { role: "status", className: "px-4 text-sm text-secondary", children: u })),
            (J[57] = u),
            (J[58] = n))
          : (n = J[58]),
          J[59] !== tg.type || J[60] !== eb
            ? ((r = eb.formatMessage(eO[tg.type])), (J[59] = tg.type), (J[60] = eb), (J[61] = r))
            : (r = J[61]))
        let f =
          "file" === tg.type && ec
            ? ec(tm, tg.path)
            : (0, a.jsx)(R.CodeSnippet, {
                ...(function (e) {
                  switch (e.type) {
                    case "file":
                      return { content: e.path, language: "plaintext" }
                    case "image":
                      return { content: e.url, language: "plaintext" }
                    case "library":
                      return { content: e.libraryFileId, language: "plaintext" }
                    case "json":
                      return { content: JSON.stringify(e.value, null, 2), language: "json", variant: "preview" }
                  }
                })(tg),
                shouldWrapCode: !0,
                renderSvgAsImage: !1,
              })
        ;(J[62] !== f
          ? ((l = (0, a.jsx)("div", { className: "px-2", children: f })), (J[62] = f), (J[63] = l))
          : (l = J[63]),
          J[64] !== r || J[65] !== l
            ? ((i = (0, a.jsx)(e0, { title: r, children: l })), (J[64] = r), (J[65] = l), (J[66] = i))
            : (i = J[66]),
          J[67] !== eb ? ((s = eb.formatMessage(eO.usedBy)), (J[67] = eb), (J[68] = s)) : (s = J[68]),
          (M = (0, a.jsxs)(a.Fragment, {
            children: [
              (0, a.jsxs)("div", {
                className: "flex items-start justify-between gap-2 pe-4",
                children: [
                  e1(tM(tm), o?.description, o?.dateRange),
                  null != c &&
                    null != eo &&
                    (0, a.jsx)(A.m, {
                      content: h,
                      contentClassName: "z-50",
                      children: (0, a.jsx)(N.$, {
                        size: "icon",
                        color: "ghost",
                        "aria-label": h,
                        "aria-busy": p,
                        disabled: null != eu && !p,
                        onClick: () => eo(tm, p),
                        children: p ? (0, a.jsx)(T.y, { className: "size-4" }) : (0, a.jsx)(P._7Q, {}),
                      }),
                    }),
                ],
              }),
              n,
              i,
              null != d &&
                d.columns.length > 0 &&
                (0, a.jsx)("div", {
                  className: "mt-4 px-4",
                  children: (0, a.jsx)(ew, { portalContainer: K, preview: d, title: tM(tm), metadata: o }),
                }),
              (0, a.jsx)(e0, { title: s, children: tB(tm) }),
            ],
          })))
      } else if (null != tr && null != tl) {
        let e,
          t = e1(tl.name, tT(tr))
        ;(J[69] !== eb ? ((e = eb.formatMessage(eO.queriesUsingTable)), (J[69] = eb), (J[70] = e)) : (e = J[70]),
          (M = (0, a.jsxs)(a.Fragment, {
            children: [t, (0, a.jsx)(e0, { title: e, children: tl.queries.map((e) => tz(e)) })],
          })))
      } else if (null != tr)
        M = (0, a.jsxs)(a.Fragment, {
          children: [e1(tT(tr), tD(tr)), (0, a.jsx)("div", { className: "px-2 pb-2", children: tL(tr) })],
        })
      else if ("blocks" === eQ.tab) {
        let e
        if (J[71] !== Z.blocks) {
          for (let t of ((e = new Map()), Z.blocks)) {
            let n = t.section ?? "",
              a = e.get(n) ?? []
            ;(a.push(t), e.set(n, a))
          }
          ;((J[71] = Z.blocks), (J[72] = e))
        } else e = J[72]
        M = e.size
          ? Array.from(e, (e) => {
              let [t, n] = e
              return (0, a.jsx)(e0, { title: t, children: n.map((e) => tO(e)) }, t)
            })
          : (0, a.jsx)(e2, { children: eb.formatMessage(eO.emptyBlocks) })
      } else if ("functions" === eQ.tab || "tables" === eQ.tab) {
        let e = "functions" === eQ.tab ? "metrics" : "table",
          t = ey?.nodes.filter((t) => t.kind === e) ?? []
        M = t.length
          ? (0, a.jsx)("div", { className: "px-2 py-2", children: t.map(tU) })
          : (0, a.jsx)(e2, {
              children: (0, a.jsx)(C.A, {
                id: "codex.dashboard.emptyComputations",
                defaultMessage: "{kind, select, metrics {No functions declared.} other {No tables declared.}}",
                values: { kind: e },
              }),
            })
      } else if ("sources" === tV && eI) {
        let e = ev.flatMap(eU)
        ;(ex.length > 0 && e.push({ label: eO.connectors, names: ex }),
          (M = e.length
            ? (0, a.jsx)(eY, {
                children: e.map((e) => {
                  let { label: t, names: n } = e
                  return (0, a.jsx)(e0, { title: eb.formatMessage(t), children: n.map((e) => tz(e, !0)) }, t.id)
                }),
              })
            : (0, a.jsx)(e2, { children: eb.formatMessage(eO.emptySources) })))
      } else
        M =
          "queries" === eQ.tab
            ? ex.length
              ? (0, a.jsx)(e0, {
                  title: eb.formatMessage(eO.queryCount, { count: ex.length }),
                  children: ex.map((e) => tz(e, !0)),
                })
              : (0, a.jsx)(e2, { children: eb.formatMessage(eO.emptyQueries) })
            : ev.length
              ? (0, a.jsx)("div", {
                  className: "px-2 py-2",
                  children: ev.map((e) => {
                    let t = null != eE && e.names.includes(eE),
                      n = ee + "group/" + e.key
                    return (0, a.jsxs)(
                      r.Fragment,
                      {
                        children: [
                          (0, a.jsx)(eJ, {
                            id: n,
                            title: tT(e),
                            subtitle: tD(e),
                            icon: (0, a.jsx)(eK, { group: e }),
                            trailing: (function (e, t) {
                              if ("connector" !== e.kind) return
                              let n = e.names.filter((e) => {
                                  let n = t.states[e],
                                    a = t.runs[e]?.execution
                                  return "pending" === n || ("refreshing" === n && null != a && null == a.settledAt)
                                }).length,
                                r = e.names.filter((e) => "unavailable" === t.states[e]).length
                              return n > 0 && r > 0
                                ? (0, a.jsx)(C.A, {
                                    id: "codex.dashboard.connectorRunningAndFailed",
                                    defaultMessage: "{running, number} running \xb7 {failed, number} failed",
                                    values: { running: n, failed: r },
                                  })
                                : n > 0
                                  ? (0, a.jsx)(C.A, {
                                      id: "codex.dashboard.connectorRunning",
                                      defaultMessage: "{count, number} running",
                                      values: { count: n },
                                    })
                                  : r > 0
                                    ? (0, a.jsx)(C.A, {
                                        id: "codex.dashboard.connectorFailed",
                                        defaultMessage: "{count, number} failed",
                                        values: { count: r },
                                      })
                                    : void 0
                            })(e, Z),
                            expanded: t,
                            onSelect: () => eN(t ? null : e.names[0]),
                          }),
                          t && (0, a.jsx)("div", { className: "ms-6", children: tL(e) }),
                        ],
                      },
                      e.key,
                    )
                  }),
                })
              : (0, a.jsx)(e2, { children: eb.formatMessage(eO.emptySources) })
      let tq = !eX || null != tf,
        t$ = tm ?? tt?.id ?? tf?.id ?? tl?.name ?? tr?.key,
        tW = eX ? void 0 : ee + tV,
        tH = tf && eS.length + "/" + tf.id,
        tG = tq ? e5 : void 0,
        tJ = tq || void 0
      ;(J[73] !== tV || J[74] !== eb || J[75] !== tS || J[76] !== tf || J[77] !== e8
        ? ((E = tf
            ? (0, a.jsxs)(a.Fragment, {
                children: [
                  (0, a.jsx)(N.$, {
                    color: "ghost",
                    size: "compact",
                    onClick: () => tS([{ tab: tV }]),
                    children: eb.formatMessage(eO[tV]),
                  }),
                  (0, a.jsx)(P.uM3, { className: "rtl:rotate-180" }),
                  (0, a.jsx)(e_, { kind: tf.kind }),
                  (0, a.jsx)("span", { className: "truncate", children: tf.title }),
                ],
              })
            : e8),
          (J[73] = tV),
          (J[74] = eb),
          (J[75] = tS),
          (J[76] = tf),
          (J[77] = e8),
          (J[78] = E))
        : (E = J[78]),
        J[79] !== tH || J[80] !== tG || J[81] !== tJ || J[82] !== E
          ? ((z = (0, a.jsx)(
              "span",
              {
                ref: tG,
                "data-dashboard-sources-initial-focus": tJ,
                tabIndex: -1,
                className: "flex min-w-0 items-center gap-2 font-medium text-secondary outline-none",
                children: E,
              },
              tH,
            )),
            (J[79] = tH),
            (J[80] = tG),
            (J[81] = tJ),
            (J[82] = E),
            (J[83] = z))
          : (z = J[83]),
        J[84] !== tA || J[85] !== eb || J[86] !== eX || J[87] !== ee
          ? ((O =
              eX &&
              (0, a.jsx)(N.$, {
                id: ee + "back",
                "aria-label": eb.formatMessage(eO.back),
                color: "ghost",
                size: "toolbar",
                radius: "full",
                uniform: !0,
                className: "-ms-2",
                onClick: tA,
                children: (0, a.jsx)(P.z_d, { className: "rtl:rotate-180" }),
              })),
            (J[84] = tA),
            (J[85] = eb),
            (J[86] = eX),
            (J[87] = ee),
            (J[88] = O))
          : (O = J[88]))
      let tK = ee + "close"
      ;(J[89] !== eb ? ((F = eb.formatMessage(eO.close)), (J[89] = eb), (J[90] = F)) : (F = J[90]),
        J[91] !== eg ? ((U = (e) => eg(0 === e.detail)), (J[91] = eg), (J[92] = U)) : (U = J[92]),
        J[93] !== z || J[94] !== O || J[95] !== tK || J[96] !== F || J[97] !== U
          ? ((q = (0, a.jsx)(B.xx, { title: z, leading: O, closeButtonId: tK, closeLabel: F, onClose: U })),
            (J[93] = z),
            (J[94] = O),
            (J[95] = tK),
            (J[96] = F),
            (J[97] = U),
            (J[98] = q))
          : (q = J[98]),
        J[99] !== tV ||
        J[100] !== eb ||
        J[101] !== eX ||
        J[102] !== tS ||
        J[103] !== es ||
        J[104] !== ee ||
        J[105] !== ek ||
        J[106] !== e8
          ? (($ =
              !eX &&
              (0, a.jsx)(D.t, {
                className: "gap-4! px-4 pt-2",
                scrollable: !0,
                variant: "underline",
                ariaLabel: e8,
                selectedKey: tV,
                onSelect: (e) => {
                  "sources" === e && null != es ? es() : tS([{ tab: e }])
                },
                tabs: ek.map((e) => ({ key: e, name: eb.formatMessage(eO[e]), panelId: ee + e })),
              })),
            (J[99] = tV),
            (J[100] = eb),
            (J[101] = eX),
            (J[102] = tS),
            (J[103] = es),
            (J[104] = ee),
            (J[105] = ek),
            (J[106] = e8),
            (J[107] = $))
          : ($ = J[107]),
        J[108] !== q || J[109] !== $
          ? ((W = (0, a.jsxs)("div", { className: "sticky top-0 z-10 bg-surface-elevated", children: [q, $] })),
            (J[108] = q),
            (J[109] = $),
            (J[110] = W))
          : (W = J[110]))
      let tY = eX ? eS.length + "/" + t$ : void 0,
        tZ = eX ? void 0 : "tabpanel",
        tQ = tW && tW + "-tab"
      return (
        J[111] !== M || J[112] !== tY || J[113] !== tZ || J[114] !== tQ || J[115] !== tW
          ? ((H = (0, a.jsx)(
              "div",
              { ref: eT, role: tZ, id: tW, "aria-labelledby": tQ, className: "min-w-0 pb-2", children: M },
              tY,
            )),
            (J[111] = M),
            (J[112] = tY),
            (J[113] = tZ),
            (J[114] = tQ),
            (J[115] = tW),
            (J[116] = H))
          : (H = J[116]),
        J[117] !== W || J[118] !== H
          ? ((G = (0, a.jsxs)(a.Fragment, { children: [W, H] })), (J[117] = W), (J[118] = H), (J[119] = G))
          : (G = J[119]),
        G
      )
    }
    function eU(e) {
      let { kind: t, names: n } = e
      return "connector" === t ? [] : [{ label: eO[eP[t]], names: n }]
    }
    function eB(e) {
      return null != e
    }
    function eV(e) {
      return e.node
    }
    function eq(e) {
      return e8(e.currentTarget, e.relatedTarget)
    }
    function e$(e) {
      return e8(e.currentTarget, e.target)
    }
    function eW(e) {
      return e8(e.currentTarget, null)
    }
    function eH(e) {
      return e8(e.currentTarget, e.target)
    }
    function eG(e) {
      return "source" !== e.kind
    }
    function eJ(e) {
      let t,
        n,
        r,
        i,
        s,
        o,
        d,
        u,
        c,
        p,
        h,
        f,
        m,
        g,
        b = (0, l.c)(29)
      ;(b[0] !== e
        ? (({ id: r, title: d, subtitle: o, icon: n, trailing: u, expanded: t, related: s, onSelect: i, ...c } = e),
          (b[0] = e),
          (b[1] = t),
          (b[2] = n),
          (b[3] = r),
          (b[4] = i),
          (b[5] = s),
          (b[6] = o),
          (b[7] = d),
          (b[8] = u),
          (b[9] = c))
        : ((t = b[1]), (n = b[2]), (r = b[3]), (i = b[4]), (s = b[5]), (o = b[6]), (d = b[7]), (u = b[8]), (c = b[9])),
        b[10] !== s
          ? ((p = s ? (0, a.jsx)(P.Ldb, {}) : (0, a.jsx)(P.uM3, { className: "rtl:rotate-180" })),
            (b[10] = s),
            (b[11] = p))
          : (p = b[11]))
      let x = p
      b[12] !== n
        ? ((h =
            n &&
            (0, a.jsx)("span", {
              "aria-hidden": "true",
              className: "flex size-4 items-center justify-center text-secondary",
              children: n,
            })),
          (b[12] = n),
          (b[13] = h))
        : (h = b[13])
      let v = o || void 0
      return (
        b[14] !== t || b[15] !== x
          ? ((f = t ? (0, a.jsx)(P.Aq_, {}) : x), (b[14] = t), (b[15] = x), (b[16] = f))
          : (f = b[16]),
        b[17] !== f || b[18] !== u
          ? ((m = (0, a.jsxs)("span", {
              className: "flex items-center gap-2 text-xs text-secondary",
              children: [u, f],
            })),
            (b[17] = f),
            (b[18] = u),
            (b[19] = m))
          : (m = b[19]),
        b[20] !== t ||
        b[21] !== r ||
        b[22] !== i ||
        b[23] !== h ||
        b[24] !== v ||
        b[25] !== m ||
        b[26] !== d ||
        b[27] !== c
          ? ((g = (0, a.jsx)(O.fy, {
              ...c,
              id: r,
              className: "px-2! py-1.5! wrap-anywhere",
              centerContent: !0,
              title: d,
              titleWrap: !0,
              density: "compact",
              isSelected: !1,
              showDivider: !1,
              icon: h,
              secondLine: v,
              "aria-expanded": t,
              onSelect: i,
              rightText: m,
              rightTextPosition: "center",
            })),
            (b[20] = t),
            (b[21] = r),
            (b[22] = i),
            (b[23] = h),
            (b[24] = v),
            (b[25] = m),
            (b[26] = d),
            (b[27] = c),
            (b[28] = g))
          : (g = b[28]),
        g
      )
    }
    function eK(e) {
      let t,
        n = (0, l.c)(8),
        { group: r } = e
      if ("connector" === r.kind)
        switch (r.provider?.toLowerCase() ?? "") {
          case "databricks": {
            let e
            return (
              n[0] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, a.jsx)(F.A, { className: "size-5" })), (n[0] = e))
                : (e = n[0]),
              e
            )
          }
          case "snowflake": {
            let e
            return (
              n[1] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, a.jsx)($, { className: "text-link size-5" })), (n[1] = e))
                : (e = n[1]),
              e
            )
          }
          case "kepler": {
            let e
            return (
              n[2] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, a.jsx)(q.A, { className: "size-4" })), (n[2] = e))
                : (e = n[2]),
              e
            )
          }
          default: {
            let e
            return (
              n[3] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, a.jsx)(P.Dli, {})), (n[3] = e)) : (e = n[3]),
              e
            )
          }
        }
      if ("image" === r.kind) {
        let e
        return (
          n[4] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, a.jsx)(P.UJ6, {})), (n[4] = e)) : (e = n[4]),
          e
        )
      }
      if ("json" === r.kind) {
        let e
        return (
          n[5] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, a.jsx)(P.rOw, {})), (n[5] = e)) : (e = n[5]),
          e
        )
      }
      if ("csv" === r.kind) {
        let e
        return (
          n[6] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(L.B, { fileName: void 0, fileExtension: "csv", mimeType: "text/csv", size: 16 })),
              (n[6] = e))
            : (e = n[6]),
          e
        )
      }
      return (
        n[7] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, a.jsx)(P.Z1A, {})), (n[7] = t)) : (t = n[7]),
        t
      )
    }
    function eY(e) {
      let t,
        n,
        i,
        s,
        o = (0, l.c)(5),
        { children: d } = e,
        u = (0, r.useRef)(null),
        c = (0, r.useRef)(null)
      return (
        o[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = () => {
              let e = c.current
              e && !u.current?.matches(":focus-within") && u.current?.querySelector(`#${CSS.escape(e)}`)?.focus()
            }),
            (o[0] = t))
          : (t = o[0]),
        (0, r.useLayoutEffect)(t),
        o[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (e) => {
              c.current = e.target.id
            }),
            (i = () => {
              c.current = null
            }),
            (o[1] = n),
            (o[2] = i))
          : ((n = o[1]), (i = o[2])),
        o[3] !== d
          ? ((s = (0, a.jsx)("div", { ref: u, onFocus: n, onBlur: i, children: d })), (o[3] = d), (o[4] = s))
          : (s = o[4]),
        s
      )
    }
    function eZ(e) {
      let t,
        n,
        i,
        s,
        o,
        d = (0, l.c)(14),
        { source: u, inspectFormula: p, children: h } = e,
        f = (0, c.A)()
      d[0] !== p || d[1] !== u
        ? ((t = () => p?.(u) ?? { getSnapshot: () => u, subscribe: eQ }), (d[0] = p), (d[1] = u), (d[2] = t))
        : (t = d[2])
      let [m] = (0, r.useState)(t),
        g = (0, r.useSyncExternalStore)(m.subscribe, m.getSnapshot, m.getSnapshot),
        [b] = (0, r.useState)(null == g),
        x = b || void 0
      ;(d[3] !== f ? ((n = f.formatMessage(eO.lineageFormula)), (d[3] = f), (d[4] = n)) : (n = d[4]),
        d[5] !== g
          ? ((i =
              null == g
                ? (0, a.jsx)("p", {
                    role: "status",
                    className: "px-2 text-sm text-secondary",
                    children: (0, a.jsx)(C.A, {
                      id: "codex.dashboard.formattingFormula",
                      defaultMessage: "Formatting\u2026",
                    }),
                  })
                : (0, a.jsx)(R.CodeSnippet, {
                    content: g,
                    language: "javascript",
                    shouldWrapCode: !0,
                    renderSvgAsImage: !1,
                  })),
            (d[5] = g),
            (d[6] = i))
          : (i = d[6]),
        d[7] !== n || d[8] !== i
          ? ((s = (0, a.jsx)(e0, { title: n, children: i })), (d[7] = n), (d[8] = i), (d[9] = s))
          : (s = d[9]))
      let v = null != g && h
      return (
        d[10] !== x || d[11] !== s || d[12] !== v
          ? ((o = (0, a.jsxs)("div", { "data-reserve-formula-space": x, children: [s, v] })),
            (d[10] = x),
            (d[11] = s),
            (d[12] = v),
            (d[13] = o))
          : (o = d[13]),
        o
      )
    }
    function eQ() {
      return eX
    }
    function eX() {}
    function e0(e) {
      let t,
        n,
        r = (0, l.c)(5),
        { title: i, children: s } = e
      return (
        r[0] !== i
          ? ((t = i && (0, a.jsx)("h3", { className: "px-2 pb-2 text-sm font-medium text-default", children: i })),
            (r[0] = i),
            (r[1] = t))
          : (t = r[1]),
        r[2] !== s || r[3] !== t
          ? ((n = (0, a.jsxs)("section", { className: "px-2 pt-3", children: [t, s] })),
            (r[2] = s),
            (r[3] = t),
            (r[4] = n))
          : (n = r[4]),
        n
      )
    }
    function e1(e, t, n) {
      return (0, a.jsxs)("div", {
        className: "px-4 pt-2 pb-1",
        children: [
          (0, a.jsx)("h3", {
            className: "text-base font-medium wrap-anywhere outline-none",
            tabIndex: -1,
            ref: e5,
            "data-dashboard-sources-initial-focus": !0,
            children: e,
          }),
          t && (0, a.jsx)("p", { className: "mt-1 text-sm text-secondary", children: t }),
          n && (0, a.jsx)("p", { className: "mt-1 text-sm text-secondary", children: n }),
        ],
      })
    }
    function e2(e) {
      let t,
        n = (0, l.c)(2),
        { children: r } = e
      return (
        n[0] !== r
          ? ((t = (0, a.jsx)("p", { className: "px-4 py-3 text-sm text-secondary", children: r })),
            (n[0] = r),
            (n[1] = t))
          : (t = n[1]),
        t
      )
    }
    function e5(e) {
      e?.focus({ preventScroll: !0 })
    }
    function e3(e, t) {
      let n = e.runs[t]?.execution
      return ("refreshing" === e.states[t] || "pending" === e.states[t]) && n?.settledAt == null
        ? n?.dispatchedAt
        : void 0
    }
    function e4(e, t, n) {
      let a = e3(e, t)
      return null == a ? void 0 : Math.max(0, Math.floor((n - a) / 1e3))
    }
    function e6(e) {
      let t,
        n,
        r,
        i = (0, l.c)(8),
        { time: s } = e,
        o = (0, c.A)()
      return (
        i[0] !== s ? ((t = new Date(s).toISOString()), (i[0] = s), (i[1] = t)) : (t = i[1]),
        i[2] !== o || i[3] !== s
          ? ((n = o.formatDate(s, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })),
            (i[2] = o),
            (i[3] = s),
            (i[4] = n))
          : (n = i[4]),
        i[5] !== t || i[6] !== n
          ? ((r = (0, a.jsx)("time", { dateTime: t, children: n })), (i[5] = t), (i[6] = n), (i[7] = r))
          : (r = i[7]),
        r
      )
    }
    function e7(e) {
      let t,
        n = (0, a.jsx)(P.TVU, {})
      if (e?.type === "table")
        ((t = (0, a.jsx)(C.A, { id: "codex.dashboard.sourceBlockTable", defaultMessage: "Table" })),
          (n = (0, a.jsx)(P.on4, {})))
      else if (e?.type === "value")
        ((t = (0, a.jsx)(C.A, { id: "codex.dashboard.sourceBlockValue", defaultMessage: "Value" })),
          (n = (0, a.jsx)(U.A, { className: "size-4" })))
      else if (e?.type === "chart") {
        let r = eT.get(e.family ?? "") ?? "chart"
        ;((t = (0, a.jsx)(C.A, {
          id: "codex.dashboard.sourceChartKind",
          defaultMessage:
            "{family, select, line {Line chart} area {Area chart} bar {Bar chart} sparkline {Sparkline} scatter {Scatter plot} pie {Pie chart} histogram {Histogram} waterfall {Waterfall chart} heatmap {Heatmap} leaderboard {Leaderboard} rankedList {Ranked list} funnel {Funnel chart} boxPlot {Box plot} sankey {Sankey diagram} other {Chart}}",
          values: { family: r },
        })),
          (n =
            "line" === r || "sparkline" === r
              ? (0, a.jsx)(z.I, { asset: M.u })
              : "bar" === r
                ? (0, a.jsx)(P.$n1, {})
                : (0, a.jsx)(P.KM4, {})))
      }
      return { icon: n, kind: t }
    }
    function e8(e, t) {
      let n =
        t instanceof Element && e.contains(t)
          ? (t.closest("tr[data-field]")?.dataset.field ?? t.closest(".hljs-attr")?.textContent)
          : null
      for (let t of e.querySelectorAll("tr[data-field], .hljs-attr")) {
        let e = t.dataset.field ?? t.textContent
        t.classList.toggle("bg-secondary-ghost-hover", null != n && n === e)
      }
    }
    let e9 = (e) => (null == e ? void 0 : { kind: "source", id: e }),
      te = new Set([
        "pages.dashboard.refreshingForViewer",
        "copyButton.copyCode",
        "copyButton.copy",
        "copyButton.copied",
        "copyButton.copyAriaLabel",
        "copyButton.copiedAriaLabel",
        "CopyButton.copyTooltip",
        "codeSnippet.wrap.enable",
        "codeSnippet.wrap.disable",
      ]),
      tt = (0, s.i1)(
        b.u,
        (e, { get: t }) =>
          null != t(w.x, e)
            ? ""
            : Object.values(t(I.pg, e) ?? {})
                .filter((e) => null != (0, _.nK)(e))
                .map(({ name: e }) => e)
                .join(" "),
        { autoDispose: !0 },
      )
    function tn(e) {
      let [t] = e
      return t.startsWith("codex.dashboard.") || te.has(t)
    }
    function ta(e) {
      return e ?? { paintedKey: null }
    }
    function tr(e) {
      let [t, n] = e
      return [
        t,
        {
          ...(0, v.Ip)(n),
          pendingReceipt: n.pendingReceipt,
          restoring: n.restoring,
          querySource: n.querySource?.sharedKeplerResult ? { provider: "Kepler", sharedKeplerResult: !0 } : void 0,
        },
      ]
    }
    function tl(e) {
      let t,
        n,
        i,
        o,
        d,
        p,
        v,
        A,
        M,
        E,
        C,
        N,
        R,
        z,
        P,
        O,
        T,
        D,
        L,
        F,
        U,
        B,
        V = (0, l.c)(99),
        {
          active: q,
          children: $,
          connectorSetup: W,
          documentState: H,
          fileRefresh: G,
          html: J,
          onHeaderControlChange: K,
          publication: Y,
        } = e,
        Z = q && H?.dashboardVisible === !0 && !0 !== H.dashboardAnnotateMode,
        Q = (0, r.useRef)(null),
        X = (0, r.useRef)(null),
        ee = H?.dashboardDeletedBlocks
      V[0] !== ee ? ((t = new Set(Array.isArray(ee) ? ee.filter(tp) : [])), (V[0] = ee), (V[1] = t)) : (t = V[1])
      let et = t
      V[2] !== J ? ((n = (0, f.HO)(J, "dashboard")), (V[2] = J), (V[3] = n)) : (n = V[3])
      let en = n
      V[4] !== en.bindings || V[5] !== en.state
        ? ((i = "ready" === en.state ? en.bindings : {}), (V[4] = en.bindings), (V[5] = en.state), (V[6] = i))
        : (i = V[6])
      let ea = i
      V[7] !== J ? ((o = h()(() => (0, _.DS)(J).index)), (V[7] = J), (V[8] = o)) : (o = V[8])
      let er = o
      V[9] !== ea ? ((d = Object.entries(ea).filter(tc).map(tu)), (V[9] = ea), (V[10] = d)) : (d = V[10])
      let el = d
      ;(V[11] !== ea ? ((p = Object.keys(ea)), (V[11] = ea), (V[12] = p)) : (p = V[12]),
        V[13] !== er ? ((v = (e) => (0, _._2)(er(), e)), (V[13] = er), (V[14] = v)) : (v = V[14]),
        V[15] !== ea || V[16] !== el || V[17] !== p || V[18] !== v
          ? ((A = { bindings: ea, names: p, sourceTitle: v, queryNames: el }),
            (V[15] = ea),
            (V[16] = el),
            (V[17] = p),
            (V[18] = v),
            (V[19] = A))
          : (A = V[19]))
      let { bindings: ei, names: es, queryNames: eo, sourceTitle: ed } = A,
        eu = eo.length > 0,
        ec = (function (e, t, n, i, o, d) {
          let u,
            p,
            h,
            v,
            y,
            w,
            j,
            A,
            M,
            E,
            C,
            N,
            R,
            z,
            P = (0, l.c)(96),
            O = (0, c.A)(),
            T = (0, s.gh)(b.u),
            D = (0, r.useRef)(0),
            L = (0, g.I)(t),
            [F, U] = (0, r.useState)(null),
            [B, V] = (0, r.useState)(null),
            [q, $] = (0, r.useState)(null),
            W = (0, r.useId)() + q?.key,
            [H, G] = (0, r.useState)(null),
            [J, K] = (0, r.useState)(null),
            [Y, Z] = (0, r.useState)(null)
          P[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((u = (e, t) => {
                Z((n) => (null == e ? null : n?.id === e && n.refreshQuery === t ? n : { id: e, refreshQuery: t }))
              }),
              (P[0] = u))
            : (u = P[0])
          let Q = u,
            X = Y?.id,
            ee = Y?.refreshQuery,
            et = t && q?.html === e
          P[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((p = (e) => {
                let { trigger: t, focusVisible: n, returnFocus: a } = e
                ;($(null),
                  K(null),
                  V((e) => e && { ...e, returnFocus: a }),
                  t?.current?.focus({ preventScroll: !0, focusVisible: n }))
              }),
              (P[1] = p))
            : (p = P[1])
          let en = p
          null == q || et || $(null)
          let ea = (0, s._U)((et || (t && n)) && null != X ? I.pg : null, X ?? "")
          P[2] !== q || P[3] !== d?.resultTimes || P[4] !== ee || P[5] !== ea
            ? ((h = function (e) {
                let t = ea?.[e],
                  n = q?.bindings[e]
                return (
                  !!(
                    null != ee &&
                    n?.type === "tool" &&
                    (t?.querySource?.sharedKeplerResult || t?.dashboardTool == null || !(0, m.zo)(t.dashboardTool))
                  ) ||
                  (t?.name === e &&
                    (null != t.execution ||
                      null != t.succeededAt ||
                      d?.resultTimes?.some((t) => t.name === e) ||
                      null != t.lastFailure ||
                      null != t.connectorSetup ||
                      (0, k.wc)(t.toolFailure) ||
                      null != t.toolErrorMessage ||
                      null != t.queryReceipt ||
                      "submissionNeedsRecovery" === t.toolFailure))
                )
              }),
              (P[2] = q),
              (P[3] = d?.resultTimes),
              (P[4] = ee),
              (P[5] = ea),
              (P[6] = h))
            : (h = P[6])
          let er = h
          et &&
            null == q.pageQuery &&
            null != H &&
            (er(H) || (0, k.GU)(ea?.[H]?.toolFailure)) &&
            $({ ...q, pageQuery: H })
          let el = et && !q.pageVisit && !q.pageSources && null == q.pageQuery,
            ei = null != B && el,
            es = ei && B.paintedKey === q.key,
            eo = (0, x.Zj)(ei && "2200939124")
          e: {
            let e, t
            if (!et) {
              v = null
              break e
            }
            P[7] !== ea || P[8] !== ei
              ? ((e = ei && null != ea ? Object.fromEntries(Object.entries(ea).map(tr)) : ea),
                (P[7] = ea),
                (P[8] = ei),
                (P[9] = e))
              : (e = P[9])
            let n = e,
              a = ei ? void 0 : d
            ;(P[10] !== n || P[11] !== q.bindings || P[12] !== q.index || P[13] !== a
              ? ((t = (0, _.k0)(q.index, q.bindings, n, a)),
                (P[10] = n),
                (P[11] = q.bindings),
                (P[12] = q.index),
                (P[13] = a),
                (P[14] = t))
              : (t = P[14]),
              (v = t))
          }
          let ed = v
          P[15] !== e
            ? ((y = (t) => {
                $((n) => {
                  if (n?.html !== e) return n
                  let a = (0, S.Ut)(n.authored, t),
                    r = n.index.blocks.map((e) => ({ ...e, section: a.get(e.id) }))
                  return { ...n, authored: { ...n.authored, sections: a }, index: { ...n.index, blocks: r } }
                })
              }),
              (P[15] = e),
              (P[16] = y))
            : (y = P[16])
          let eu = y,
            ec = et ? q.authored : void 0
          P[17] !== e || P[18] !== ec || P[19] !== d
            ? ((w = (t) => {
                let n = (0, _.DS)(e, void 0, ec)
                return (0, _.k0)(n.index, n.bindings, t, d)
              }),
              (P[17] = e),
              (P[18] = ec),
              (P[19] = d),
              (P[20] = w))
            : (w = P[20])
          let ep = w
          P[21] !== t ||
          P[22] !== X ||
          P[23] !== i ||
          P[24] !== e ||
          P[25] !== et ||
          P[26] !== ec ||
          P[27] !== L ||
          P[28] !== ee ||
          P[29] !== T
            ? ((j = (n) => {
                let { request: a, failedSource: r, trigger: l, focusVisible: s, initialTab: o } = n
                if (et && null == a && null == r && null == o) return en({ trigger: l, focusVisible: s })
                if (!t || document.hidden) return
                let d = e9(r) ?? a?.selection ?? { kind: "all" },
                  u = ec ?? (0, S.readDashboardSourceCatalog)(e)
                if ("block" === d.kind && d.refresh) {
                  if (i.has(d.id)) return
                  let t = u.blocks.find((e) => {
                    let { id: t } = e
                    return t === d.id
                  })
                  if (null != t && null != ee) {
                    let n = (0, f.HO)(e, "dashboard")
                    if ("ready" === n.state) {
                      let e = "failed" === d.refresh && null != X ? T.get(I.pg, X) : null,
                        a = t.sources.filter((t) => {
                          if (!Object.hasOwn(n.bindings, t) || "tool" !== n.bindings[t].type) return !1
                          if ("failed" !== d.refresh) return !0
                          let a = e?.[t]?.state
                          return "unavailable" === a || "stopped" === a
                        })
                      a.length > 0 && ee(a, "guest")
                    }
                  }
                  return
                }
                let c = (0, _.DS)(e, a, u)
                if (
                  ((c.index.blocks = c.index.blocks.filter((e) => {
                    let { id: t } = e
                    return !i.has(t)
                  })),
                  ("block" === d.kind &&
                    !c.index.blocks.some((e) => {
                      let { id: t } = e
                      return t === d.id
                    })) ||
                    ("source" === d.kind && !Object.hasOwn(c.bindings, d.id)))
                )
                  return
                K("block" === d.kind ? d.id : null)
                let p = "source" === d.kind && "tool" === c.bindings[d.id].type ? d.id : void 0
                G(p ?? null)
                let h = (D.current = D.current + 1)
                ;(et || U(L ? null : h),
                  $({
                    ...c,
                    trigger: l,
                    authored: u,
                    html: e,
                    selection: d,
                    pageQuery: null != r ? p : void 0,
                    pageSources: "sources" === o,
                    key: h,
                  }))
              }),
              (P[21] = t),
              (P[22] = X),
              (P[23] = i),
              (P[24] = e),
              (P[25] = et),
              (P[26] = ec),
              (P[27] = L),
              (P[28] = ee),
              (P[29] = T),
              (P[30] = j))
            : (j = P[30])
          let eh = j
          P[31] !== o || P[32] !== ed || P[33] !== q
            ? ((A = (e, t) => {
                let n = (0, _.n3)(q?.bindings[e])
                return (
                  null != n && null != ed && null != o && o.activePath === (t ? n : null) && (o.onRefresh(n, t), !0)
                )
              }),
              (P[31] = o),
              (P[32] = ed),
              (P[33] = q),
              (P[34] = A))
            : (A = P[34])
          let ef = A
          P[35] !== B ||
          P[36] !== es ||
          P[37] !== ed ||
          P[38] !== q ||
          P[39] !== er ||
          P[40] !== et ||
          P[41] !== W ||
          P[42] !== ef ||
          P[43] !== ee ||
          P[44] !== J ||
          P[45] !== ei
            ? ((M = (e) => {
                if ("reset" === e.action) return (V(null), !0)
                if (!et || e.key !== q.key) return !1
                if ("load" === e.action) return "highlighter" === e.asset ? ei : (V(ta), !0)
                if (null == B) return !1
                if ("ready" === e.action) {
                  if (B.paintedKey === e.key) return !0
                  let t = document.getElementById(W)?.querySelector(":focus"),
                    n = t?.id.startsWith(W) ? t.id : "",
                    a = t && document.hasFocus() ? { id: n, visible: t.matches(":focus-visible") } : void 0
                  return (V({ paintedKey: e.key, focus: a }), !0)
                }
                if ("failed" === e.action) return (V(null), !0)
                if (!es) return !1
                switch (e.action) {
                  case "close":
                    if (null != e.infoBlockId && e.infoBlockId !== J) return !1
                    return (
                      en(
                        null == e.infoBlockId
                          ? { trigger: q.trigger, focusVisible: e.focusVisible }
                          : { returnFocus: { key: e.key, blockId: e.infoBlockId } },
                      ),
                      !0
                    )
                  case "selectBlock":
                    if (
                      null != e.id &&
                      !ed?.blocks.some((t) => {
                        let { id: n } = t
                        return n === e.id
                      })
                    )
                      return !1
                    return (K(e.id), !0)
                  case "selectQuery":
                    if (null != e.name && (!Object.hasOwn(q.bindings, e.name) || "tool" !== q.bindings[e.name].type))
                      return !1
                    return (G(e.name), !0)
                  case "sources":
                    return (K(null), G(null), $({ ...q, pageSources: !0, pageQuery: void 0 }), !0)
                  case "refresh":
                    if (!Object.hasOwn(q.bindings, e.name)) return !1
                    if ("file" === q.bindings[e.name].type) return ef(e.name, !0 === e.openTask)
                    if (e.openTask || null == ee || "tool" !== q.bindings[e.name].type) return !1
                    if (er(e.name)) return ($({ ...q, pageQuery: e.name }), !1)
                    return (ee(e.name, "guest"), !0)
                }
              }),
              (P[35] = B),
              (P[36] = es),
              (P[37] = ed),
              (P[38] = q),
              (P[39] = er),
              (P[40] = et),
              (P[41] = W),
              (P[42] = ef),
              (P[43] = ee),
              (P[44] = J),
              (P[45] = ei),
              (P[46] = M))
            : (M = P[46])
          let em = M,
            eg = !L && null != F
          P[47] !== eg ||
          P[48] !== o?.activePath ||
          P[49] !== B?.focus ||
          P[50] !== es ||
          P[51] !== ed ||
          P[52] !== q ||
          P[53] !== O.locale ||
          P[54] !== O.messages ||
          P[55] !== W ||
          P[56] !== L ||
          P[57] !== ee ||
          P[58] !== eo ||
          P[59] !== ei
            ? ((E =
                ei && null != ed
                  ? {
                      key: q.key,
                      entering: eg,
                      panelId: W,
                      focus: es ? B?.focus : void 0,
                      selection: q.selection,
                      index: ed,
                      reduceMotion: L,
                      canRefresh: null != ee,
                      refreshingFilePath: o?.activePath,
                      tertiaryTabLabels: eo,
                      locale: O.locale,
                      messages: Object.fromEntries(Object.entries(O.messages).filter(tn)),
                    }
                  : null),
              (P[47] = eg),
              (P[48] = o?.activePath),
              (P[49] = B?.focus),
              (P[50] = es),
              (P[51] = ed),
              (P[52] = q),
              (P[53] = O.locale),
              (P[54] = O.messages),
              (P[55] = W),
              (P[56] = L),
              (P[57] = ee),
              (P[58] = eo),
              (P[59] = ei),
              (P[60] = E))
            : (E = P[60])
          let eb = E
          ;(P[61] !== O
            ? ((C = O.formatMessage({
                id: "pages.dashboard.retryFailedCardSources",
                defaultMessage: "Update failed \xb7 Retry",
              })),
              (P[61] = O),
              (P[62] = C))
            : (C = P[62]),
            P[63] !== O || P[64] !== ee
              ? ((N =
                  null == ee
                    ? void 0
                    : O.formatMessage({ id: "pages.dashboard.refreshBlockForMe", defaultMessage: "Refresh for me" })),
                (P[63] = O),
                (P[64] = ee),
                (P[65] = N))
              : (N = P[65]))
          let ex = et ? J : null,
            ev = t && !et ? B?.returnFocus : void 0,
            ey = et ? q.pageVisit : void 0,
            eI = el ? q.key : null,
            ew = et ? H : null
          return (
            P[66] !== eg ||
            P[67] !== F ||
            P[68] !== o ||
            P[69] !== es ||
            P[70] !== ed ||
            P[71] !== q ||
            P[72] !== et ||
            P[73] !== W ||
            P[74] !== ef ||
            P[75] !== ee
              ? ((R =
                  et && !es && null != ed
                    ? (0, a.jsx)(eL, {
                        animateEntrance: eg,
                        onEnterComplete: () => U((e) => (e === F ? null : e)),
                        bindings: q.bindings,
                        index: ed,
                        panelId: W,
                        selection: e9(q.pageQuery) ?? q.selection,
                        initialTab: q.pageSources ? "sources" : void 0,
                        onNavigate: (e) => {
                          let t = { id: e, key: (D.current = D.current + 1) }
                          $((e) => e && { ...e, pageVisit: t })
                        },
                        onBlockChange: K,
                        onRefreshQuery: null == ee ? void 0 : (e) => ee(e, "host"),
                        onQueryChange: G,
                        onRefreshFile: o && ef,
                        refreshingFilePath: o?.activePath,
                        onClose: (e) => en({ trigger: q.trigger, focusVisible: e }),
                      })
                    : null),
                (P[66] = eg),
                (P[67] = F),
                (P[68] = o),
                (P[69] = es),
                (P[70] = ed),
                (P[71] = q),
                (P[72] = et),
                (P[73] = W),
                (P[74] = ef),
                (P[75] = ee),
                (P[76] = R))
              : (R = P[76]),
            P[77] !== X ||
            P[78] !== ep ||
            P[79] !== em ||
            P[80] !== es ||
            P[81] !== eb ||
            P[82] !== eh ||
            P[83] !== et ||
            P[84] !== L ||
            P[85] !== eu ||
            P[86] !== C ||
            P[87] !== N ||
            P[88] !== ex ||
            P[89] !== ev ||
            P[90] !== ey ||
            P[91] !== eI ||
            P[92] !== ew ||
            P[93] !== R ||
            P[94] !== ea
              ? ((z = {
                  dataId: X,
                  getSourceIndex: ep,
                  inspect: eh,
                  reduceMotion: L,
                  retryLabel: C,
                  refreshLabel: N,
                  setTabLabels: eu,
                  setDataSession: Q,
                  open: et,
                  updates: ea,
                  selectedBlock: ex,
                  returnFocus: ev,
                  blockReveal: ey,
                  guestAction: em,
                  guestActive: es,
                  key: eI,
                  guestView: eb,
                  selectedQuery: ew,
                  panel: R,
                }),
                (P[77] = X),
                (P[78] = ep),
                (P[79] = em),
                (P[80] = es),
                (P[81] = eb),
                (P[82] = eh),
                (P[83] = et),
                (P[84] = L),
                (P[85] = eu),
                (P[86] = C),
                (P[87] = N),
                (P[88] = ex),
                (P[89] = ev),
                (P[90] = ey),
                (P[91] = eI),
                (P[92] = ew),
                (P[93] = R),
                (P[94] = ea),
                (P[95] = z))
              : (z = P[95]),
            z
          )
        })(J, Z, null != W || eu, et, G, Y),
        ep = ec.guestView?.focus && ec.guestView.panelId
      ;(V[20] !== ep
        ? ((E = () => {
            if (ep && document.activeElement === document.body) {
              let e = Q.current?.querySelector("webview"),
                t = e ?? Q.current?.querySelector("iframe")
              ;(t?.focus({ preventScroll: !0 }), e?.send?.(u.mp, ep).catch(td))
            }
          }),
          (M = [ep]),
          (V[20] = ep),
          (V[21] = M),
          (V[22] = E))
        : ((M = V[21]), (E = V[22])),
        (0, r.useLayoutEffect)(E, M))
      let eh = es.length > 0,
        [ef, em] = (0, r.useState)(!1),
        [eg, eb] = (0, r.useState)(to),
        ex = (0, s._U)(null != W && Z && null != ec.dataId ? w.x : null, ec.dataId ?? ""),
        ev = ef || null != ex,
        ey = (0, r.useRef)(void 0),
        eI = new Map(eg),
        ew = !1,
        ek = eh
      if (null != W && Z)
        for (let [e, t] of es.entries()) {
          let n = ec.updates?.[t]
          if (((null == n || null != (0, _.nK)(n)) && (ek = !1), n?.value != null)) ew = !0
          else if (n?.state === "unavailable") {
            let t = n.connectorSetup
            null != t && eI.get(t.connectorId)?.open == null && eI.set(t.connectorId, { ...t, bindingIndex: e })
          }
        }
      let ej = [...eI.values()].some(ts),
        eS = eI.size > 0,
        e_ = W?.intent,
        eA = W?.setIntent
      V[23] !== eS ||
      V[24] !== ew ||
      V[25] !== ej ||
      V[26] !== Z ||
      V[27] !== e_ ||
      V[28] !== eA ||
      V[29] !== ek ||
      V[30] !== ev
        ? ((C = () => {
            Z &&
              ek &&
              !ev &&
              ("automatic" === e_ ? eA?.(ej && !ew ? "open" : "closed") : "open" !== e_ || eS || eA?.("closed"))
          }),
          (V[23] = eS),
          (V[24] = ew),
          (V[25] = ej),
          (V[26] = Z),
          (V[27] = e_),
          (V[28] = eA),
          (V[29] = ek),
          (V[30] = ev),
          (V[31] = C))
        : (C = V[31])
      let eM = ew,
        eE = ek
      ;(V[32] !== eS ||
      V[33] !== ej ||
      V[34] !== Z ||
      V[35] !== e_ ||
      V[36] !== eA ||
      V[37] !== ev ||
      V[38] !== eM ||
      V[39] !== eE
        ? ((N = [eS, eM, ej, Z, e_, eA, eE, ev]),
          (V[32] = eS),
          (V[33] = ej),
          (V[34] = Z),
          (V[35] = e_),
          (V[36] = eA),
          (V[37] = ev),
          (V[38] = eM),
          (V[39] = eE),
          (V[40] = N))
        : (N = V[40]),
        (0, r.useLayoutEffect)(C, N))
      let { dataId: eC, getSourceIndex: eN, inspect: eR, open: ez } = ec
      ;(V[41] !== eC ||
      V[42] !== eN ||
      V[43] !== eh ||
      V[44] !== ej ||
      V[45] !== eu ||
      V[46] !== eR ||
      V[47] !== Z ||
      V[48] !== K ||
      V[49] !== ez ||
      V[50] !== eo ||
      V[51] !== eA ||
      V[52] !== ev
        ? ((R = () => {
            if (null != K && Z && eh)
              return (
                K({
                  hasQueries: eu,
                  queryNames: eo,
                  dataId: eC,
                  getSourceIndex: eN,
                  open: ez,
                  dataButton: X,
                  toggleFromHeader: (e, t) => eR({ trigger: e, ...t }),
                  openSourcesFromHeader: (e, t) => eR({ trigger: e, initialTab: "sources", ...t }),
                  openConnectorSetup:
                    ej && null != eA
                      ? (e) => {
                          ev || ((ey.current = e), eA("open"))
                        }
                      : void 0,
                }),
                () => K(null)
              )
          }),
          (z = [eC, eN, eu, eo, eh, ej, Z, K, ez, eA, ev, eR]),
          (V[41] = eC),
          (V[42] = eN),
          (V[43] = eh),
          (V[44] = ej),
          (V[45] = eu),
          (V[46] = eR),
          (V[47] = Z),
          (V[48] = K),
          (V[49] = ez),
          (V[50] = eo),
          (V[51] = eA),
          (V[52] = ev),
          (V[53] = R),
          (V[54] = z))
        : ((R = V[53]), (z = V[54])),
        (0, r.useLayoutEffect)(R, z))
      let eP = (0, s._U)(Z && eh && null != eC ? tt : null, eC ?? ""),
        eO = ec.refreshLabel,
        eT = ec.retryLabel
      ;(V[55] !== ei || V[56] !== ec.updates
        ? ((P = Object.fromEntries(
            Object.entries(ei).flatMap((e) => {
              let [t, n] = e,
                a = ec.updates?.[t],
                r = a && (0, _.wQ)(n, a)
              return r ? [[t, r]] : []
            }),
          )),
          (V[55] = ei),
          (V[56] = ec.updates),
          (V[57] = P))
        : (P = V[57]),
        V[58] !== eP ||
        V[59] !== H ||
        V[60] !== ec.blockReveal ||
        V[61] !== ec.guestActive ||
        V[62] !== ec.guestView ||
        V[63] !== ec.key ||
        V[64] !== ec.open ||
        V[65] !== ec.reduceMotion ||
        V[66] !== ec.refreshLabel ||
        V[67] !== ec.retryLabel ||
        V[68] !== ec.returnFocus ||
        V[69] !== ec.selectedBlock ||
        V[70] !== P
          ? ((O = {
              ...H,
              dashboardSourcePanel: !0,
              dashboardRefreshingSources: eP,
              dashboardRefreshLabel: eO,
              dashboardRetryLabel: eT,
              dashboardSourceUpdates: P,
              dashboardReduceMotion: ec.reduceMotion,
              dashboardSourcesOpen: ec.open,
              dashboardSourceBlock: ec.selectedBlock,
              dashboardSourcesReturnFocus: ec.returnFocus,
              dashboardBlockReveal: ec.blockReveal,
              dashboardSourcesKey: ec.key,
              dashboardSourcesGuestActive: ec.guestActive,
              dashboardSourcesView: ec.guestView,
            }),
            (V[58] = eP),
            (V[59] = H),
            (V[60] = ec.blockReveal),
            (V[61] = ec.guestActive),
            (V[62] = ec.guestView),
            (V[63] = ec.key),
            (V[64] = ec.open),
            (V[65] = ec.reduceMotion),
            (V[66] = ec.refreshLabel),
            (V[67] = ec.retryLabel),
            (V[68] = ec.returnFocus),
            (V[69] = ec.selectedBlock),
            (V[70] = P),
            (V[71] = O))
          : (O = V[71]))
      let eD = O,
        eF = null != W
      ;(V[72] !== eh || V[73] !== eR || V[74] !== Z
        ? ((T = Z && eh ? (e) => eR({ trigger: X, failedSource: e }) : void 0),
          (V[72] = eh),
          (V[73] = eR),
          (V[74] = Z),
          (V[75] = T))
        : (T = V[75]),
        V[76] !== ed || V[77] !== ec.selectedQuery || V[78] !== ec.setDataSession || V[79] !== eF || V[80] !== T
          ? ((D = {
              setDataSession: ec.setDataSession,
              selectedQuery: ec.selectedQuery,
              sourceTitle: ed,
              handlesConnectorSetup: eF,
              inspectSource: T,
            }),
            (V[76] = ed),
            (V[77] = ec.selectedQuery),
            (V[78] = ec.setDataSession),
            (V[79] = eF),
            (V[80] = T),
            (V[81] = D))
          : (D = V[81]),
        V[82] !== q || V[83] !== H || V[84] !== eR
          ? ((L = q && (0, S.Z_)(H) ? (e) => eR({ request: e }) : void 0),
            (V[82] = q),
            (V[83] = H),
            (V[84] = eR),
            (V[85] = L))
          : (L = V[85]))
      let eU = ec.open ? ec.setTabLabels : void 0
      ;(V[86] !== $ || V[87] !== eD || V[88] !== ec.guestAction || V[89] !== L || V[90] !== eU
        ? ((F = $({
            onEmbeddedDashboardSourcesGuestAction: ec.guestAction,
            onEmbeddedDashboardSourceInspection: L,
            onEmbeddedDashboardTabLabels: eU,
            sandboxDocumentState: eD,
          })),
          (V[86] = $),
          (V[87] = eD),
          (V[88] = ec.guestAction),
          (V[89] = L),
          (V[90] = eU),
          (V[91] = F))
        : (F = V[91]),
        V[92] !== D || V[93] !== F
          ? ((U = (0, a.jsx)(y.m.Provider, { value: D, children: F })), (V[92] = D), (V[93] = F), (V[94] = U))
          : (U = V[94]))
      let eB =
        null != W &&
        (0, a.jsx)(j.J, {
          connectors: [...eI.values()].sort(ti),
          open: Z && eS && "open" === e_ && !ev,
          handingOff: ev,
          returnFocus: ey,
          onClose: () => {
            ;(eb(new Map()), W.setIntent("closed"))
          },
          onSetup: (e) => {
            let t = eI.get(e)
            t?.open != null &&
              (em(!0),
              t.open().then((n) => {
                if (n) {
                  let n = { ...t, open: void 0 }
                  eb((t) => new Map(t).set(e, n))
                }
                em(!1)
              }))
          },
        })
      return (
        V[95] !== ec.panel || V[96] !== U || V[97] !== eB
          ? ((B = (0, a.jsxs)("div", {
              ref: Q,
              className: "relative flex h-full min-h-0 flex-1 flex-col",
              children: [U, ec.panel, eB],
            })),
            (V[95] = ec.panel),
            (V[96] = U),
            (V[97] = eB),
            (V[98] = B))
          : (B = V[98]),
        B
      )
    }
    function ti(e, t) {
      return e.bindingIndex - t.bindingIndex
    }
    function ts(e) {
      return null != e.open
    }
    function to() {
      return new Map()
    }
    function td() {}
    function tu(e) {
      let [t] = e
      return t
    }
    function tc(e) {
      let [, t] = e
      return "tool" === t.type
    }
    function tp(e) {
      return "string" == typeof e
    }
    var th = n("c3f5")
    n("G5p6")
    var tf = n("Nh13"),
      tm = n("aPIw"),
      tg = n("WSqI"),
      tb = n("mBJV"),
      tx = n("iRMi"),
      tv = n("bH3R"),
      ty = n("YSOu"),
      tI = n("d0Hr"),
      tw = n("zRH2"),
      tk = n("meUz"),
      tj = n("IhIa"),
      tS = n("Wefw"),
      t_ = n("QhQG"),
      tA = n("Dgwo"),
      tM = n("Biv6"),
      tE = n("hyoK"),
      tC = n("i8Zd"),
      tN = n("RaBo"),
      tR = n("SPnB"),
      tz = n("vNSg"),
      tP = n("aqd9")
    let tO = [
      (0, a.jsx)(
        C.A,
        { id: "chatgpt.appBlock.loading.sketchingInterface", defaultMessage: "Sketching the interface" },
        "sketchingInterface",
      ),
      (0, a.jsx)(
        C.A,
        { id: "chatgpt.appBlock.loading.shapingLayout", defaultMessage: "Shaping the layout" },
        "shapingLayout",
      ),
      (0, a.jsx)(
        C.A,
        { id: "chatgpt.appBlock.loading.arrangingPieces", defaultMessage: "Arranging the pieces" },
        "arrangingPieces",
      ),
      (0, a.jsx)(
        C.A,
        { id: "chatgpt.appBlock.loading.polishingVisuals", defaultMessage: "Polishing the visuals" },
        "polishingVisuals",
      ),
      (0, a.jsx)(
        C.A,
        { id: "chatgpt.appBlock.loading.tuningInputs", defaultMessage: "Tuning the inputs" },
        "tuningInputs",
      ),
      (0, a.jsx)(
        C.A,
        { id: "chatgpt.appBlock.loading.addingInteractivity", defaultMessage: "Adding interactivity" },
        "addingInteractivity",
      ),
      (0, a.jsx)(
        C.A,
        { id: "chatgpt.appBlock.loading.wiringControls", defaultMessage: "Wiring the controls" },
        "wiringControls",
      ),
      (0, a.jsx)(
        C.A,
        { id: "chatgpt.appBlock.loading.composingInteractions", defaultMessage: "Composing the interactions" },
        "composingInteractions",
      ),
      (0, a.jsx)(
        C.A,
        { id: "chatgpt.appBlock.loading.calibratingPreview", defaultMessage: "Calibrating the preview" },
        "calibratingPreview",
      ),
      (0, a.jsx)(
        C.A,
        { id: "chatgpt.appBlock.loading.refiningDetails", defaultMessage: "Refining the details" },
        "refiningDetails",
      ),
    ]
    function tT(e) {
      let t,
        n,
        s,
        o,
        d,
        u,
        c,
        p = (0, l.c)(19),
        { isActive: h, isStreaming: f, title: m } = e,
        g = void 0 === h || h,
        [b, x] = (0, r.useState)(0)
      if (
        (p[0] !== g || p[1] !== f || p[2] !== b
          ? ((t = () => {
              if (!g || !f || b === tO.length) return
              let e = window.setTimeout(() => {
                x(tD)
              }, 2800)
              return () => window.clearTimeout(e)
            }),
            (n = [g, f, b]),
            (p[0] = g),
            (p[1] = f),
            (p[2] = b),
            (p[3] = t),
            (p[4] = n))
          : ((t = p[3]), (n = p[4])),
        (0, r.useEffect)(t, n),
        b > 0)
      )
        s = tO[b - 1]
      else if (m) {
        let e
        ;(p[5] !== m
          ? ((e = (0, a.jsx)(C.A, {
              id: "chatgpt.appBlock.loading.generatingApp",
              defaultMessage: "Generating {title}",
              values: { title: m },
            })),
            (p[5] = m),
            (p[6] = e))
          : (e = p[6]),
          (s = e))
      } else {
        let e
        ;(p[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(C.A, {
              id: "chatgpt.appBlock.loading.creatingInterface",
              defaultMessage: "Creating the interface",
            })),
            (p[7] = e))
          : (e = p[7]),
          (s = e))
      }
      let v = f ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
      p[8] !== v
        ? ((o = (0, i.A)(
            "grid transition-[grid-template-rows,opacity] duration-basic ease-out motion-reduce:transition-none",
            v,
          )),
          (p[8] = v),
          (p[9] = o))
        : (o = p[9])
      let y = !f,
        I = f && "loading-shimmer-pure-text"
      return (
        p[10] !== I
          ? ((d = (0, i.A)("text-size-chat text-secondary select-none", I)), (p[10] = I), (p[11] = d))
          : (d = p[11]),
        p[12] !== s || p[13] !== d
          ? ((u = (0, a.jsx)("div", {
              className: "min-h-0 overflow-hidden",
              children: (0, a.jsx)("div", {
                className: "pb-3",
                children: (0, a.jsx)("span", { ref: tP.d, className: d, children: s }),
              }),
            })),
            (p[12] = s),
            (p[13] = d),
            (p[14] = u))
          : (u = p[14]),
        p[15] !== o || p[16] !== y || p[17] !== u
          ? ((c = (0, a.jsx)("div", {
              className: o,
              "aria-atomic": "true",
              "aria-hidden": y,
              "aria-live": "polite",
              role: "status",
              children: u,
            })),
            (p[15] = o),
            (p[16] = y),
            (p[17] = u),
            (p[18] = c))
          : (c = p[18]),
        c
      )
    }
    function tD(e) {
      return e + 1
    }
    var tL = n("TUMj"),
      tF = n("Fl60"),
      tU = n("PxnS"),
      tB = n("vF5L"),
      tV = n("dsow"),
      tq = n("seW7"),
      t$ = n("f4ql"),
      tW = n("Ld2s"),
      tH = n("Ot7V"),
      tG = n("SGsN"),
      tJ = n("hEYZ"),
      tK = n("c94E"),
      tY = n("iIHp"),
      tZ = n("v7ut"),
      tQ = n("sF0J"),
      tX = n("LGZt"),
      t0 = n("AVkf"),
      t1 = n("qMca"),
      t2 = n("TYK1"),
      t5 = n("kjQz"),
      t3 = n("yGJW"),
      t4 = n("GaA7"),
      t6 = n("OMIV"),
      t7 = n("ripK"),
      t8 = n("mr0q"),
      t9 = n("WFY2"),
      ne = n("ijhs"),
      nt = n("dWeZ"),
      nn = n("uB7x"),
      na = n("iNGw"),
      nr = n.n(na),
      nl = n("CsaD")
    function ni(e, t) {
      return (t ?? []).filter(
        (t) =>
          void 0 !== t.value &&
          e.controls.some(
            (e) =>
              e.callback === t.callback &&
              e.currentValue === t.previousValue &&
              nl.Rf.safeParse({ controls: [{ ...e, currentValue: t.value }] }).success,
          ),
      )
    }
    function ns() {
      return { registrations: [], selectedVariants: [], selection: null, drafts: [], note: { text: "" }, isOpen: !1 }
    }
    function no(e, t) {
      if ("reset" === t.type) return ns()
      if ("reset-drafts" === t.type)
        return {
          ...e,
          drafts: [...nd(e.registrations)].flatMap(([e, t]) => {
            let n = t.annotationControls.controls.flatMap((e) =>
              null != e.currentValue && e.currentValue !== (0, nl.aJ)(e)
                ? [{ callback: e.callback, previousValue: e.currentValue, value: e.currentValue }]
                : [],
            )
            return 0 === n.length
              ? []
              : [{ registrationId: t.registrationId, targetId: e, annotationControlChanges: n }]
          }),
        }
      if ("note" === t.type) return { ...e, note: t.note }
      if ("submitted" === t.type) return e.note === t.note ? { ...e, note: { text: "" }, isOpen: !1 } : e
      if ("change" === t.type) {
        let { change: n } = t,
          a = nd(e.registrations).get(n.targetId)
        if (a?.registrationId !== n.registrationId) return e
        let r = n.annotationControlChanges.filter((e) =>
            a.annotationControls.controls.some((t) => t.callback === e.callback && t.currentValue === e.previousValue),
          ),
          l = e.drafts.filter((e) => e.registrationId !== n.registrationId || e.targetId !== n.targetId)
        return (r.length > 0 && l.push({ ...n, annotationControlChanges: r }), { ...e, drafts: l })
      }
      if ("open" === t.type || "close" === t.type) {
        let n = "open" === t.type
        return e.isOpen === n || (n && null == e.selection) ? e : { ...e, isOpen: n }
      }
      let n = t.message
      if ("variants" === n.type)
        return G()(e.selectedVariants, n.selectedVariants) ? e : { ...e, selectedVariants: n.selectedVariants }
      if ("escape" === n.type) return e.isOpen ? { ...e, isOpen: !1 } : e
      if ("select" === n.type) {
        if (e.isOpen && e.selection?.registrationId === n.registrationId && e.selection.targetId === n.targetId)
          return e
        let t = nd(e.registrations).get(n.targetId)
        return t?.registrationId !== n.registrationId
          ? e
          : { ...e, selection: { registrationId: n.registrationId, targetId: n.targetId }, isOpen: !0 }
      }
      if ("dispose" === n.type) {
        let t = e.registrations.filter((e) => e.registrationId !== n.registrationId)
        if (t.length === e.registrations.length) return e
        let a = e.drafts.filter((e) => e.registrationId !== n.registrationId)
        if (e.selection?.registrationId !== n.registrationId) return { ...e, registrations: t, drafts: a }
        let r = nd(t).entries().next().value
        return {
          ...e,
          registrations: t,
          drafts: a,
          selection: null == r ? null : { registrationId: r[1].registrationId, targetId: r[0] },
          isOpen: e.isOpen && null != r,
        }
      }
      let a = e.registrations.findIndex((e) => e.registrationId === n.registrationId)
      if (
        ("register" === n.type && -1 !== a) ||
        ("update" === n.type && -1 === a) ||
        (-1 === a && e.registrations.length >= 64)
      )
        return e
      let r = e.registrations[a],
        l =
          null == r
            ? e.drafts
            : e.drafts.flatMap((e) => {
                if (e.registrationId !== n.registrationId) return [e]
                let t = r.targets.find((t) => t.id === e.targetId),
                  a = n.targets.find((t) => t.id === e.targetId)
                if (null == t || null == a) return []
                let l = e.annotationControlChanges.filter((e) => {
                  let t = r.annotationControls.controls.find((t) => t.callback === e.callback),
                    a = n.annotationControls.controls.find((t) => t.callback === e.callback)
                  return null != a && G()(t, a)
                })
                return 0 === l.length ? [] : [{ ...e, annotationControlChanges: l }]
              }),
        i = [...e.registrations]
      if ((-1 === a ? i.push(n) : (i[a] = n), i.reduce((e, t) => e + t.targets.length, 0) > 1024)) return e
      let s = nd(i),
        o = null == e.selection ? void 0 : s.get(e.selection.targetId)
      return {
        ...e,
        registrations: i,
        drafts: l.filter((e) => s.get(e.targetId)?.registrationId === e.registrationId),
        selection:
          null != e.selection && null != o
            ? { registrationId: o.registrationId, targetId: e.selection.targetId }
            : { registrationId: s.get(n.targets[0].id)?.registrationId ?? n.registrationId, targetId: n.targets[0].id },
      }
    }
    function nd(e) {
      return new Map(e.flatMap((e) => e.targets.map((t) => [t.id, e])))
    }
    let nu = (0, r.lazy)(() =>
      Promise.all([n.e(410220), n.e(666723), n.e(869698)])
        .then(() => n("GtvO"))
        .then((e) => ({ default: e.VisualizationAnnotationEditor })),
    )
    function nc(e) {
      let t,
        n,
        i,
        o,
        d,
        u,
        p,
        h,
        f,
        m,
        g,
        x,
        v,
        y,
        I = (0, l.c)(33),
        {
          ref: w,
          document: k,
          isActive: j,
          isPreviewOpen: S,
          isVisible: _,
          sandboxApi: A,
          widgetStateIdentity: M,
          onSubmit: E,
        } = e,
        C = (0, s.gh)(b.u),
        N = (0, c.A)(),
        [R, z] = (0, r.useReducer)(no, void 0, ns),
        [P, O] = (0, r.useState)(!1)
      I[0] !== k ? ((t = Object.values(k)), (I[0] = k), (I[1] = t)) : (t = I[1])
      let T = t,
        [D, L] = (0, r.useState)(T)
      T.some((e, t) => e !== D[t]) && (L(T), z({ type: "reset" }))
      let F = (0, r.useRef)(null),
        U = j && !S,
        [B, V] = (0, r.useState)(U)
      ;(B !== U && (V(U), !U && R.isOpen && z({ type: "close" })),
        I[2] !== U || I[3] !== k || I[4] !== D || I[5] !== R.isOpen
          ? ((n = () => ({
              handleMessage: (e) => {
                let t = nn.A.safeParse(e)
                if (
                  !t.success ||
                  (!k.allowAnnotations && "variants" !== t.data.type) ||
                  ((!U || !R.isOpen) && "select" === t.data.type)
                )
                  return Promise.reject(Error("Inline visualizations cannot call tools"))
                F.current?.documentValues !== D && (F.current = { documentValues: D, counts: new Map(), total: 0 })
                let n = F.current,
                  a = t.data
                if ("register" === a.type || "update" === a.type) {
                  let e = n.counts.get(a.registrationId),
                    t = n.total - (e ?? 0) + a.targets.length
                  if (
                    ("register" === a.type && (null != e || n.counts.size >= 64)) ||
                    ("update" === a.type && null == e) ||
                    t > 1024
                  )
                    return Promise.reject(Error("Inline visualizations cannot call tools"))
                  ;(n.counts.set(a.registrationId, a.targets.length), (n.total = t))
                } else
                  "dispose" === a.type &&
                    ((n.total = n.total - (n.counts.get(a.registrationId) ?? 0)), n.counts.delete(a.registrationId))
                return (
                  z({ type: "message", message: a }),
                  Promise.resolve(
                    "register" === a.type || "update" === a.type ? { annotationControls: a.annotationControls } : {},
                  )
                )
              },
            })),
            (I[2] = U),
            (I[3] = k),
            (I[4] = D),
            (I[5] = R.isOpen),
            (I[6] = n))
          : (n = I[6]),
        (0, r.useImperativeHandle)(w, n))
      let { registrations: q, drafts: $, selection: W, isOpen: H } = R,
        G = nd(q),
        J = new Map($.map(nb)),
        K = q.flatMap((e) =>
          e.targets
            .filter((t) => G.get(t.id) === e)
            .map((t) => ({
              visible: !1 !== t.visible,
              state: (function ({ registrationId: e, target: t, annotationControls: n, annotationControlChanges: a }) {
                return {
                  id: `${encodeURIComponent(e)}:${encodeURIComponent(t.id)}`,
                  annotationControls: n,
                  annotationControlChanges: n.controls.map(
                    (e) =>
                      a?.find((t) => t.callback === e.callback) ?? {
                        callback: e.callback,
                        previousValue: e.currentValue,
                        value: (0, nl.aJ)(e),
                      },
                  ),
                  targetLabel: t.label,
                  selection: { registrationId: e, targetId: t.id },
                  selector: t.selector,
                }
              })({ ...e, target: t, annotationControlChanges: J.get(t.id)?.annotationControlChanges }),
            })),
        ),
        Y = K.filter(ng),
        Z = Y.find((e) => e.state.selection.targetId === W?.targetId) ?? Y[0]
      ;(I[7] !== U || I[8] !== $ || I[9] !== H || I[10] !== q || I[11] !== A || I[12] !== W
        ? ((i = () => {
            let e
            if (null == A) return
            let t =
              0 === q.length
                ? null
                : {
                    active: H && U,
                    selection: W,
                    changes:
                      ((e = nd(q)),
                      $.flatMap((t) => {
                        let n = e.get(t.targetId)
                        if (n?.registrationId !== t.registrationId) return []
                        let a = ni(n.annotationControls, t.annotationControlChanges)
                        return 0 === a.length ? [] : [{ ...t, annotationControlChanges: a }]
                      })),
                  }
            A.setAdditionalGlobals({ additionalGlobals: { visualizationAnnotation: t } }).catch(nm)
          }),
          (o = [A, H, W, $, q, U]),
          (I[7] = U),
          (I[8] = $),
          (I[9] = H),
          (I[10] = q),
          (I[11] = A),
          (I[12] = W),
          (I[13] = i),
          (I[14] = o))
        : ((i = I[13]), (o = I[14])),
        (0, r.useEffect)(i, o))
      let Q = K.length > 1 ? k.fragment : null
      if (I[15] !== Q) {
        let e
        ;((e = Q?.matchAll(/\sid\s*=\s*(["'])([a-z][\w-]{0,79})\1/gi)),
          (d = nr()(Array.from(e ?? [], ([, , e]) => `#${e}`))),
          (I[15] = Q),
          (I[16] = d))
      } else d = I[16]
      let X = d,
        ee = (function ({ intl: e, body: t, designChanges: n, sourceIds: a, selectedVariants: r = [] }) {
          let l = nr()(n, "targetLabel"),
            i = nr()(n, "selector"),
            s = n.flatMap((e) => {
              let { targetLabel: t, selector: n } = e,
                r = (0, nl.Mm)({
                  ...e,
                  annotationControlChanges: ni(e.annotationControls, e.annotationControlChanges),
                }).map(({ label: e, reference: t, value: n }) => ({ label: e, reference: t ?? null, value: n })),
                s = l[t] > 1 && 1 === i[n] && 1 === a[n]
              return 0 === r.length ? [] : [{ target: t, ...(s && { selector: n }), changes: r }]
            }),
            o = { edits: s, ...(r.length > 0 && { selectedVariants: r }) }
          return (
            s.some((e) => e.selector) &&
              (0, tQ.pc)(o).length > tQ.Bt &&
              (o.edits = s.map(({ target: e, changes: t }) => ({ target: e, changes: t }))),
            {
              prompt:
                t.trim() ||
                e.formatMessage({
                  id: "codex.visualization.annotationApplyChanges",
                  defaultMessage: "Apply the changes",
                }),
              context: s.length || r.length ? o : void 0,
              title: e.formatMessage({
                id: "codex.visualization.annotationChangesContext",
                defaultMessage: "Visualization changes",
              }),
            }
          )
        })({
          intl: N,
          body: R.note.text,
          designChanges: K.map(nf),
          selectedVariants: R.selectedVariants,
          sourceIds: X,
        }),
        et = Array.isArray(ee.context?.edits) && ee.context.edits.length > 0,
        en = (0, r.useEffectEvent)(() => {
          j && null != M && (0, nt.xs)(M, ee.context)
        })
      ;(I[17] !== en
        ? ((u = () => {
            en()
          }),
          (I[17] = en),
          (I[18] = u))
        : (u = I[18]),
        I[19] !== j || I[20] !== R.drafts || I[21] !== R.registrations || I[22] !== R.selectedVariants || I[23] !== M
          ? ((p = [j, M, R.drafts, R.registrations, R.selectedVariants]),
            (I[19] = j),
            (I[20] = R.drafts),
            (I[21] = R.registrations),
            (I[22] = R.selectedVariants),
            (I[23] = M),
            (I[24] = p))
          : (p = I[24]),
        (0, r.useEffect)(u, p))
      let ea = async () => {
        if (!P) {
          O(!0)
          try {
            ;(await E(ee)) && z({ type: "submitted", note: R.note })
          } catch {
            C.get(tG.Id).danger(
              N.formatMessage({
                id: "codex.visualization.annotationSubmitFailure",
                defaultMessage: "Unable to submit visualization changes",
              }),
              { errorAnalytics: { toastId: "codex.visualization.annotationSubmitFailure" } },
            )
          }
          O(!1)
        }
      }
      return _ && 0 !== K.length && (R.isOpen || 0 !== Y.length || et || 0 !== R.note.text.trim().length)
        ? (I[25] === Symbol.for("react.memo_cache_sentinel")
            ? ((x = (e) => z({ type: "note", note: { text: e } })),
              (v = () => z({ type: "open" })),
              (h = () => z({ type: "close" })),
              (f = (e) => z({ type: "message", message: { type: "select", ...e } })),
              (m = (e) => z({ type: "change", change: e })),
              (g = () => z({ type: "reset-drafts" })),
              (I[25] = h),
              (I[26] = f),
              (I[27] = m),
              (I[28] = g),
              (I[29] = x),
              (I[30] = v))
            : ((h = I[25]), (f = I[26]), (m = I[27]), (g = I[28]), (x = I[29]), (v = I[30])),
          I[31] !== ea ? ((y = () => void ea()), (I[31] = ea), (I[32] = y)) : (y = I[32]),
          (0, a.jsx)("div", {
            className: "pointer-events-none absolute inset-[var(--visualize-paint-gutter)] z-50",
            children: (0, a.jsx)(r.Suspense, {
              fallback: null,
              children: (0, a.jsx)(nu, {
                states: K.map(nh),
                visibleIds: new Set(Y.map(np)),
                selectedId: Z?.state.id ?? null,
                isOpen: R.isOpen,
                body: R.note.text,
                hasChanges: et,
                submitting: P,
                onBodyChange: x,
                onOpen: v,
                onClose: h,
                onSelect: f,
                onChange: m,
                onReset: g,
                onSubmit: y,
              }),
            }),
          }))
        : null
    }
    function np(e) {
      return e.state.id
    }
    function nh(e) {
      return e.state
    }
    function nf(e) {
      let { state: t } = e
      return t
    }
    function nm() {}
    function ng(e) {
      return e.visible
    }
    function nb(e) {
      return [e.targetId, e]
    }
    let nx = /^[A-Za-z][A-Za-z0-9_]{0,63}$/,
      nv = Function.prototype.toString.call(Object),
      ny = "__appBlockBindEntry",
      nI = (e) =>
        null != e && "object" == typeof e && !Array.isArray(e) && Object.getPrototypeOf(e) === Object.prototype
    function nw(e, t = 0, n = { value: 256 }) {
      if (((n.value -= 1), n.value < 0)) return !1
      if (null == e) return void 0 !== e
      if ("boolean" == typeof e) return !0
      if ("number" == typeof e) return Number.isFinite(e)
      if ("string" == typeof e) return e.length <= 4096
      if (t >= 8 || "object" != typeof e) return !1
      if (Array.isArray(e)) return e.every((e) => nw(e, t + 1, n))
      let a = Object.getPrototypeOf(e)
      return (
        (null == a ||
          (!!Object.prototype.hasOwnProperty.call(a, "constructor") &&
            "function" == typeof a.constructor &&
            Function.prototype.toString.call(a.constructor) === nv)) &&
        Object.entries(e).every(([e, a]) => e.length <= 4096 && nw(a, t + 1, n))
      )
    }
    function nk(e, t = 16384) {
      try {
        return JSON.stringify(e).length <= t
      } catch {
        return !1
      }
    }
    function nj(e) {
      if (!nI(e)) return { values: {}, callbacks: new Map() }
      let t = {},
        n = new Map()
      for (let [a, r] of Object.entries(e).slice(0, 32)) {
        let e
        if (nx.test(a) && nI(r)) {
          if ("callback" === r[ny] && "function" == typeof r.value) {
            n.set(a, r.value)
            continue
          }
          if ("value" === r[ny] && "string" == typeof r.value) {
            try {
              e = JSON.parse(r.value)
            } catch {
              continue
            }
            nw(e) && nk(e) && (t[a] = structuredClone(e))
          }
        }
      }
      return nk({ bindings: t, callbacks: [...n.keys()] }, 16384)
        ? { values: t, callbacks: n }
        : { values: {}, callbacks: new Map() }
    }
    var nS = n("ASxG"),
      n_ = n("YQ0J"),
      nA = n("bAhY"),
      nM = n("yi0u")
    let nE = nS.IeY(nM.Jc3),
      nC = nS.rej({ x: nS.aig().min(-1e6).max(1e6), y: nS.aig().min(-1e6).max(1e6) }),
      nN = nC.extend({ width: nS.aig().positive().max(1e6), height: nS.aig().positive().max(1e6) }),
      nR = nS.rej({
        type: nS.euz("dashboard-comment-positions"),
        revision: nS.uRe(),
        positions: nS.YOg(nC.extend({ index: nS.Whr().nonnegative() })).max(2048),
      }),
      nz = nS.gMt("type", [
        nS.rej({
          type: nS.euz("dashboard-select"),
          target: nE,
          tracking: nS.euz(!0).optional(),
          additional: nS.euz(!0).optional(),
          rect: nN,
          point: nC.optional(),
        }),
        nS.rej({ type: nS.euz("dashboard-escape") }),
        nR,
      ]),
      nP = nS.Ikc({
        selector: nS.YjP().min(1).max(1024),
        tagName: nS.YjP().regex(/^[a-z][a-z0-9-]{0,63}$/),
        label: nS.YjP().max(160).optional(),
      })
    var nO = n("DQmi")
    let nT = "Follow-up message was not confirmed",
      nD = {
        createAlreadyPendingError: () => nZ("A follow-up message is already awaiting confirmation"),
        createCanceledError: () => nZ(nT),
      },
      nL = nS.Ikc({ message: nS.YjP().optional(), name: nS.YjP().optional(), stack: nS.YjP().optional() }).catch({}),
      nF = nS.Ikc({
        reason: nS.k5n([
          "clean-exit",
          "abnormal-exit",
          "killed",
          "crashed",
          "oom",
          "launch-failed",
          "integrity-failure",
          "memory-eviction",
          "still-running",
        ]),
        exitCode: nS.aig().int().optional(),
      }),
      nU = nS.Ikc({ height: nO.dn, width: nS.aig().nonnegative() }),
      nB = nS.Ikc({
        isHovering: nS.zMY(),
        pointerType: nS.euz("touch").optional(),
        target: nP.optional(),
        eventTime: nS.aig().nonnegative().max(Number.MAX_SAFE_INTEGER),
      }),
      nV = nS.Ikc({ method: nS.k5n(["keyboard-navigation", "keyboard", "pointer"]) }),
      nq = nS.Ikc({ widgetControl: nS.euz(!0).optional(), isInteractive: nS.zMY() }),
      n$ = nS.Ikc({
        clientX: nS.aig(),
        clientY: nS.aig(),
        deltaX: nS.aig(),
        deltaY: nS.aig(),
        deltaMode: nS.KCZ([nS.euz(0), nS.euz(1), nS.euz(2)]),
        ctrlKey: nS.zMY(),
        metaKey: nS.zMY(),
        altKey: nS.zMY(),
        shiftKey: nS.zMY(),
      }),
      nW = nS.Ikc({ key: nS.k5n(["ArrowLeft", "ArrowRight", "Escape"]) }),
      nH = nS.Ikc({
        type: nS.euz("error"),
        errorSource: nS.euz("runtime"),
        error: nS.Ikc({ name: nS.YjP().nullish(), message: nS.YjP().min(1) }),
      }),
      nG = nS.Ikc({ type: nS.euz("run_complete"), wasFatalError: nS.zMY().optional() }),
      nJ = nS.Ikc({ blob: nS.Nlp(Blob), capability: nS.YjP(), name: nS.YjP().trim().min(1).max(255) }),
      nK = nS.Ikc({
        type: nS.euz("count"),
        label: nS.k5n([
          "html.preview_started",
          "html.preview_ready",
          "html.preview_startup_error",
          "html.preview_runtime_error",
          "html.preview_cdnjs_blocked",
          "html.preview_script_blocked",
        ]),
      })
    function nY() {
      return Promise.reject(Error("Inline visualizations cannot call tools"))
    }
    function nZ(e) {
      return Object.assign(Error(e), { code: -32e3 })
    }
    let nQ = nS.rej({
        capability: nS.YjP(),
        blob: nS.Nlp(Blob).refine((e) => "image/png" === e.type && e.size > 0 && e.size <= 0x1000000),
      }),
      nX = nS._H3({ session: nS.uRe(), load: nS.euz(!0).optional() }),
      n0 = nS.rej({ names: nS.YOg(nS.YjP().min(1).max(64)).max(256) }),
      n1 = nS.rej({ name: nS.YjP().min(1).max(64) })
    var n2 = n("wWR3"),
      n5 = n.n(n2),
      n3 = n("kCYE"),
      n4 = n("ex8A"),
      n6 = n("KvJy"),
      n7 = n("MrQ5"),
      n8 = n("UxN3"),
      n9 = n("VGdU"),
      ae = n("pndd"),
      at = n("nlNF"),
      an = n("Lec7"),
      aa = n("QpmX")
    let ar = (0, s.i1)(b.u, (e, { get: t }) => (null == e ? null : t(aa.yz, e)))
    function al(e) {
      var t, n
      let r,
        i,
        o,
        d,
        u,
        p,
        h,
        f,
        m,
        g,
        x,
        v,
        y,
        I,
        w,
        k,
        j,
        S,
        _ = (0, l.c)(74),
        {
          isExpanded: M,
          openMenu: E,
          isTouchMode: R,
          isVisible: z,
          issueAction: O,
          showActions: D,
          onCopyAsImage: L,
          onExpand: F,
          onMenuOpenChange: U,
          onPublishToSites: B,
          share: V,
        } = e,
        q = void 0 !== M && M,
        $ = (0, s.gh)(b.u),
        W = (0, c.A)(),
        H = (0, s._U)(t6.JW, "4070967303") && null != V,
        G = (0, s.Ul)(tR.chatGptAuthenticatedAccountId$),
        J = (0, s.Ul)(tR.o8),
        K = (0, s.Ul)(tR.kf),
        Y = "loaded" === K.status && "workspace" === K.structure
      _[0] !== G || _[1] !== H || _[2] !== Y || _[3] !== V || _[4] !== J
        ? ((r = H
            ? (0, ae.w)({ ...V, accountId: G, userId: J, desiredAccessMode: Y ? "workspace_all" : void 0 })
            : null),
          (_[0] = G),
          (_[1] = H),
          (_[2] = Y),
          (_[3] = V),
          (_[4] = J),
          (_[5] = r))
        : (r = _[5])
      let Z = r,
        Q = (0, s._U)(ar, Z)
      _[6] !== Q
        ? ((i = null != Q && ["preparing", "publishing", "unconfirmed", "sharing"].includes(Q.phase)),
          (_[6] = Q),
          (_[7] = i))
        : (i = _[7])
      let X = i,
        ee = null != Q && "url" in Q,
        et = null != Q && "confirm" !== Q.phase && "ready" !== Q.phase && !X && "account-changed" !== Q.phase
      _[8] !== W
        ? ((o = W.formatMessage({ id: "codex.visualization.expand", defaultMessage: "Expand visualization" })),
          (_[8] = W),
          (_[9] = o))
        : (o = _[9])
      let en = o
      _[10] !== W
        ? ((d = W.formatMessage({
            id: "codex.visualization.actionsAriaLabel",
            defaultMessage: "Visualization actions",
          })),
          (_[10] = W),
          (_[11] = d))
        : (d = _[11])
      let ea = d,
        er = null != Z && null != Q && "confirm" !== Q.phase && "account-changed" !== Q.phase
      _[12] !== W
        ? ((u = W.formatMessage({
            id: "codex.visualization.actionsPublished",
            defaultMessage: "View shared visualization",
          })),
          (_[12] = W),
          (_[13] = u))
        : (u = _[13])
      let el = u
      _[14] === Symbol.for("react.memo_cache_sentinel")
        ? ((p = (0, a.jsx)("span", {
            className:
              "transition-opacity duration-relaxed ease-basic motion-reduce:transition-none starting:opacity-0",
            children: (0, a.jsx)(n8.b5, { icon: { 16: P.$XR, 20: P.gXS } }),
          })),
          (_[14] = p))
        : (p = _[14])
      let ei = p
      if (X) {
        let e, t
        ;(_[15] !== W
          ? ((e = W.formatMessage({
              id: "codex.visualization.actionsPublishing",
              defaultMessage: "Publishing site\u2026",
            })),
            (_[15] = W),
            (_[16] = e))
          : (e = _[16]),
          (el = e),
          _[17] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, a.jsx)(T.y, {})), (_[17] = t)) : (t = _[17]),
          (ei = t))
      } else if (et) {
        let e, t
        ;(_[18] !== W
          ? ((e = W.formatMessage({
              id: "codex.visualization.actionsSharingNeedsAttention",
              defaultMessage: "Publishing needs attention",
            })),
            (_[18] = W),
            (_[19] = e))
          : (e = _[19]),
          (el = e),
          _[20] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, a.jsx)(P.Ko7, {})), (_[20] = t)) : (t = _[20]),
          (ei = t))
      }
      if (!(void 0 === D || D)) {
        let e
        return (
          _[21] !== O
            ? ((e = (0, a.jsx)(n9.$, { persistentAction: O, onPointerDown: as })), (_[21] = O), (_[22] = e))
            : (e = _[22]),
          e
        )
      }
      let es = z || "actions" === E || (void 0 !== R && R)
      ;(_[23] !== ee ||
      _[24] !== er ||
      _[25] !== Z ||
      _[26] !== X ||
      _[27] !== U ||
      _[28] !== B ||
      _[29] !== E ||
      _[30] !== $ ||
      _[31] !== ei ||
      _[32] !== el ||
      _[33] !== Q
        ? ((h = er
            ? (0, a.jsxs)(n7.Ab, {
                align: "end",
                contentWidth: "xs",
                open: "share" === E,
                onOpenChange: (e) => U(e ? "share" : null),
                triggerButton: (0, a.jsx)(A.m, {
                  content: el,
                  openDelay: 250,
                  children: (0, a.jsx)(N.$, {
                    "aria-label": el,
                    color: "blockAction",
                    radius: "full",
                    size: "inputIcon",
                    children: ei,
                  }),
                }),
                children: [
                  ee &&
                    (0, a.jsxs)(a.Fragment, {
                      children: [
                        "ready" === Q.phase && (0, a.jsx)(ad, { projectId: Q.projectId }),
                        "sharing" === Q.phase &&
                          (0, a.jsx)(n7.ms.SectionLabel, {
                            children: (0, a.jsx)(C.A, {
                              id: "codex.visualization.sharingWorkspace",
                              defaultMessage: "Sharing with workspace\u2026",
                            }),
                          }),
                        "sharing-failed" === Q.phase &&
                          (0, a.jsx)(n7.ms.Item, {
                            onSelect: () => void (0, aa.jl)($, Z),
                            children: (0, a.jsx)(C.A, {
                              id: "codex.visualization.recheckSharing",
                              defaultMessage: "Check workspace sharing",
                            }),
                          }),
                        (0, a.jsx)(n7.ms.Item, {
                          leftIconAsset: ty.O,
                          onClick: (e) => {
                            ;(0, aa.ay)($, Z) &&
                              (U(null),
                              (0, tH.PQ)({
                                event: e,
                                href: Q.url,
                                initiator: "mcp_app_resource",
                                openAsWebsite: !0,
                                presentationIntent: "split",
                              }))
                          },
                          children: (0, a.jsx)(C.A, {
                            id: "codex.visualization.openSite",
                            defaultMessage: "Open site",
                          }),
                        }),
                        (0, a.jsx)(n7.ms.Item, {
                          leftIconAsset: n3.T,
                          onSelect: () => {
                            ;(0, aa.ay)($, Z) &&
                              (0, n4.l)($, Q.projectId, {
                                source: tx.CodexSitesSharingSource.CODEX_SITES_SHARING_SOURCE_CONVERSATION_RESOURCE,
                                shouldOpen: () => (0, aa.ay)($, Z),
                              })
                          },
                          children: (0, a.jsx)(C.A, {
                            id: "codex.visualization.share.manage",
                            defaultMessage: "Sharing settings",
                          }),
                        }),
                      ],
                    }),
                  !ee && Q.job?.threadId != null && (0, a.jsx)(ao, { job: Q.job, isPublishing: X }),
                  !ee &&
                    Q.job?.threadId == null &&
                    (0, a.jsx)(n7.ms.Item, {
                      disabled: X || null == B,
                      leftIcon: X ? (0, a.jsx)(T.y, {}) : (0, a.jsx)(P.Ko7, {}),
                      onSelect: () => {
                        ;(0, aa.ay)($, Z) && !X && B?.()
                      },
                      children: X
                        ? (0, a.jsx)(C.A, {
                            id: "codex.visualization.share.publishing",
                            defaultMessage: "Publishing site\u2026",
                          })
                        : (0, a.jsx)(C.A, {
                            id: "codex.visualization.retryPublishing",
                            defaultMessage: "Retry publishing",
                          }),
                    }),
                ],
              })
            : null),
          (_[23] = ee),
          (_[24] = er),
          (_[25] = Z),
          (_[26] = X),
          (_[27] = U),
          (_[28] = B),
          (_[29] = E),
          (_[30] = $),
          (_[31] = ei),
          (_[32] = el),
          (_[33] = Q),
          (_[34] = h))
        : (h = _[34]),
        _[35] !== O || _[36] !== h
          ? ((t = O),
            (n = h),
            (f = null == t && null == n ? null : (0, a.jsxs)(a.Fragment, { children: [t, n] })),
            (_[35] = O),
            (_[36] = h),
            (_[37] = f))
          : (f = _[37]))
      let eo = "actions" === E
      return (
        _[38] !== U ? ((m = (e) => U(e ? "actions" : null)), (_[38] = U), (_[39] = m)) : (m = _[39]),
        _[40] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = (0, a.jsx)(n8.b5, { icon: { 16: P.l0Y, 20: P.e4G } })), (_[40] = g))
          : (g = _[40]),
        _[41] !== ea
          ? ((x = (0, a.jsx)(N.$, {
              "aria-label": ea,
              color: "blockAction",
              radius: "full",
              size: "inputIcon",
              children: g,
            })),
            (_[41] = ea),
            (_[42] = x))
          : (x = _[42]),
        _[43] !== K.status ||
        _[44] !== H ||
        _[45] !== Z ||
        _[46] !== Y ||
        _[47] !== B ||
        _[48] !== $ ||
        _[49] !== V ||
        _[50] !== Q
          ? ((v =
              H && null != B && (null == Q || "confirm" === Q.phase)
                ? (0, a.jsxs)(a.Fragment, {
                    children: [
                      (0, a.jsx)(n7.ms.Item, {
                        disabled: null != V && (null == Z || "loaded" !== K.status),
                        leftIconAsset: ty.O,
                        onSelect: () => {
                          try {
                            ;(0, t3.yy)($, tv.CodexInlineVisualizationShareClicked, {})
                          } catch {}
                          B()
                        },
                        children: Y
                          ? (0, a.jsx)(C.A, {
                              id: "codex.visualization.shareWithWorkspace",
                              defaultMessage: "Share with workspace",
                            })
                          : (0, a.jsx)(C.A, {
                              id: "codex.visualization.publishAsSite",
                              defaultMessage: "Publish as site",
                            }),
                      }),
                      (0, a.jsx)(n7.ms.Separator, {}),
                    ],
                  })
                : null),
            (_[43] = K.status),
            (_[44] = H),
            (_[45] = Z),
            (_[46] = Y),
            (_[47] = B),
            (_[48] = $),
            (_[49] = V),
            (_[50] = Q),
            (_[51] = v))
          : (v = _[51]),
        _[52] === Symbol.for("react.memo_cache_sentinel")
          ? ((y = (0, a.jsx)(C.A, { id: "codex.visualization.copyAsImage", defaultMessage: "Copy as image" })),
            (_[52] = y))
          : (y = _[52]),
        _[53] !== L
          ? ((I = (0, a.jsx)(n7.ms.Item, { leftIconAsset: tI.r, onSelect: L, children: y })), (_[53] = L), (_[54] = I))
          : (I = _[54]),
        _[55] !== H || _[56] !== B
          ? ((w =
              !H &&
              null != B &&
              (0, a.jsx)(n7.ms.Item, {
                leftIconAsset: ty.O,
                onSelect: B,
                children: (0, a.jsx)(C.A, {
                  id: "codex.visualization.publishToSites",
                  defaultMessage: "Publish to Sites\u2026",
                }),
              })),
            (_[55] = H),
            (_[56] = B),
            (_[57] = w))
          : (w = _[57]),
        _[58] !== eo || _[59] !== m || _[60] !== x || _[61] !== v || _[62] !== I || _[63] !== w
          ? ((k = (0, a.jsxs)(n7.Ab, {
              align: "end",
              contentWidth: "xs",
              open: eo,
              onOpenChange: m,
              triggerButton: x,
              children: [v, I, w],
            })),
            (_[58] = eo),
            (_[59] = m),
            (_[60] = x),
            (_[61] = v),
            (_[62] = I),
            (_[63] = w),
            (_[64] = k))
          : (k = _[64]),
        _[65] !== en || _[66] !== q || _[67] !== F
          ? ((j =
              null == F
                ? null
                : (0, a.jsx)(a.Fragment, {
                    children: (0, a.jsx)(A.m, {
                      content: en,
                      openDelay: 250,
                      children: (0, a.jsx)(N.$, {
                        "aria-label": en,
                        "aria-expanded": q,
                        "aria-haspopup": "dialog",
                        color: "blockAction",
                        radius: "full",
                        size: "inputIcon",
                        onClick: F,
                        children: (0, a.jsx)(n8.b5, { icon: { 16: P.Zdv, 20: P.Zji } }),
                      }),
                    }),
                  })),
            (_[65] = en),
            (_[66] = q),
            (_[67] = F),
            (_[68] = j))
          : (j = _[68]),
        _[69] !== es || _[70] !== f || _[71] !== k || _[72] !== j
          ? ((S = (0, a.jsxs)(n9.$, { "data-visible": es, persistentAction: f, onPointerDown: ai, children: [k, j] })),
            (_[69] = es),
            (_[70] = f),
            (_[71] = k),
            (_[72] = j),
            (_[73] = S))
          : (S = _[73]),
        S
      )
    }
    function ai(e) {
      return e.stopPropagation()
    }
    function as(e) {
      return e.stopPropagation()
    }
    function ao(e) {
      let t,
        r,
        i,
        o,
        d = (0, l.c)(11),
        { job: u, isPublishing: c } = e,
        p = (0, s.gh)(b.u)
      return (
        d[0] !== c ? ((t = c ? (0, a.jsx)(T.y, {}) : (0, a.jsx)(P.Ko7, {})), (d[0] = c), (d[1] = t)) : (t = d[1]),
        d[2] !== u || d[3] !== p
          ? ((r = () =>
              void (async function (e, t) {
                if (!(0, aa.ay)(e, t)) return
                let a = e.get(at.x2)
                try {
                  let { openVisualizationPublishingChat: r } = await n.e(810994).then(() => n("Ht41"))
                  if (e.get(at.x2) !== a) return
                  await r(e, t)
                  return
                } catch {}
                if (e.get(at.x2) !== a) return
                let r = (0, aa.lP)(e, t)
                r?.attemptId === t.attemptId && (0, an.H)(e, r)
              })(p, u)),
            (d[2] = u),
            (d[3] = p),
            (d[4] = r))
          : (r = d[4]),
        d[5] !== c
          ? ((i = c
              ? (0, a.jsx)(C.A, { id: "codex.visualization.share.publishing", defaultMessage: "Publishing site\u2026" })
              : (0, a.jsx)(C.A, {
                  id: "codex.visualization.openPublishingChat",
                  defaultMessage: "Open publishing chat",
                })),
            (d[5] = c),
            (d[6] = i))
          : (i = d[6]),
        d[7] !== t || d[8] !== r || d[9] !== i
          ? ((o = (0, a.jsx)(n7.ms.Item, { leftIcon: t, onSelect: r, children: i })),
            (d[7] = t),
            (d[8] = r),
            (d[9] = i),
            (d[10] = o))
          : (o = d[10]),
        o
      )
    }
    function ad(e) {
      let t,
        n,
        r = (0, l.c)(6),
        { projectId: i } = e,
        { data: o } = (0, s._U)(n6.ox, i)
      r[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, a.jsx)(C.A, { id: "codex.visualization.published", defaultMessage: "Published" })), (r[0] = t))
        : (t = r[0])
      let d = t
      switch (o?.access_mode) {
        case "workspace_all": {
          let e
          ;(r[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(C.A, {
                id: "codex.visualization.sharedWithWorkspace",
                defaultMessage: "Shared with workspace",
              })),
              (r[1] = e))
            : (e = r[1]),
            (d = e))
          break
        }
        case "public": {
          let e
          ;(r[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(C.A, { id: "codex.visualization.sharedPublicly", defaultMessage: "Shared publicly" })),
              (r[2] = e))
            : (e = r[2]),
            (d = e))
          break
        }
        case "custom":
        case "admins_only": {
          let e
          ;(r[3] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(C.A, {
                id: "codex.visualization.restrictedAccess",
                defaultMessage: "Restricted access",
              })),
              (r[3] = e))
            : (e = r[3]),
            (d = e))
        }
      }
      return (
        r[4] !== d ? ((n = (0, a.jsx)(n7.ms.SectionLabel, { children: d })), (r[4] = d), (r[5] = n)) : (n = r[5]),
        n
      )
    }
    var au = n("idAu")
    function ac(e) {
      let t,
        n,
        r,
        i,
        s,
        o,
        d,
        u,
        c,
        p,
        h,
        f,
        m,
        g = (0, l.c)(26),
        { browserDestination: b, onCancel: x, onConfirm: v, url: y } = e
      return null == y
        ? null
        : (g[0] !== x
            ? ((t = (e) => {
                e || x()
              }),
              (g[0] = x),
              (g[1] = t))
            : (t = g[1]),
          g[2] !== v
            ? ((n = (e) => {
                ;(e.preventDefault(), v())
              }),
              (g[2] = v),
              (g[3] = n))
            : (n = g[3]),
          g[4] === Symbol.for("react.memo_cache_sentinel")
            ? ((r = (0, a.jsx)(K.L3, {
                children: (0, a.jsx)(C.A, {
                  id: "codex.visualization.externalLinkConfirmation.title",
                  defaultMessage: "Open external link?",
                }),
              })),
              (g[4] = r))
            : (r = g[4]),
          g[5] === Symbol.for("react.memo_cache_sentinel")
            ? ((i = (0, a.jsx)(Y.OO, {
                children: (0, a.jsx)(Y.c7, {
                  title: r,
                  subtitle: (0, a.jsx)(K.rr, {
                    children: (0, a.jsx)(C.A, {
                      id: "codex.visualization.externalLinkConfirmation.description",
                      defaultMessage:
                        "This visualization wants to open a link that could share information with an external website. Only continue if you trust the destination",
                    }),
                  }),
                }),
              })),
              (g[5] = i))
            : (i = g[5]),
          g[6] !== b ? ((s = b && (0, a.jsx)("div", { children: b })), (g[6] = b), (g[7] = s)) : (s = g[7]),
          g[8] !== y ? ((o = (0, a.jsx)("div", { children: y })), (g[8] = y), (g[9] = o)) : (o = g[9]),
          g[10] !== s || g[11] !== o
            ? ((d = (0, a.jsx)(Y.OO, {
                children: (0, a.jsxs)("div", {
                  className:
                    "max-h-32 overflow-auto rounded-lg border border-default bg-primary-soft-alpha px-3 py-2 font-mono text-sm break-all text-default",
                  children: [s, o],
                }),
              })),
              (g[10] = s),
              (g[11] = o),
              (g[12] = d))
            : (d = g[12]),
          g[13] === Symbol.for("react.memo_cache_sentinel")
            ? ((u = (0, a.jsx)(C.A, {
                id: "codex.visualization.externalLinkConfirmation.cancel",
                defaultMessage: "Cancel",
              })),
              (g[13] = u))
            : (u = g[13]),
          g[14] !== x
            ? ((c = (0, a.jsx)(N.$, { color: "secondary", type: "button", onClick: x, children: u })),
              (g[14] = x),
              (g[15] = c))
            : (c = g[15]),
          g[16] === Symbol.for("react.memo_cache_sentinel")
            ? ((p = (0, a.jsx)(N.$, {
                type: "submit",
                children: (0, a.jsx)(C.A, {
                  id: "codex.visualization.externalLinkConfirmation.confirm",
                  defaultMessage: "Open link",
                }),
              })),
              (g[16] = p))
            : (p = g[16]),
          g[17] !== c
            ? ((h = (0, a.jsx)(Y.OO, { children: (0, a.jsxs)(Y.Es, { children: [c, p] }) })), (g[17] = c), (g[18] = h))
            : (h = g[18]),
          g[19] !== h || g[20] !== n || g[21] !== d
            ? ((f = (0, a.jsxs)(Y.R4, { as: "form", onSubmit: n, children: [i, d, h] })),
              (g[19] = h),
              (g[20] = n),
              (g[21] = d),
              (g[22] = f))
            : (f = g[22]),
          g[23] !== t || g[24] !== f
            ? ((m = (0, a.jsx)(K.lG, { open: !0, onOpenChange: t, children: f })),
              (g[23] = t),
              (g[24] = f),
              (g[25] = m))
            : (m = g[25]),
          m)
    }
    var ap = n("ByX5"),
      ah = n("jvxw"),
      af = n("qZc9")
    let am = nS.k5n([
        "area",
        "bar",
        "boxPlot",
        "funnel",
        "heatmap",
        "histogram",
        "horizontalBar",
        "horizontalStackedBar",
        "horizontalStackedBar100",
        "leaderboard",
        "line",
        "pie",
        "rankedList",
        "sankey",
        "scatter",
        "sparkline",
        "stackedArea",
        "stackedBar",
        "stackedBar100",
        "waterfall",
      ]),
      ag = {
        chart: nS.k5n([...am.options, "comparison"]),
        document: nS.euz("report"),
        weather: void 0,
        widget: nS.k5n(["calendar", "waterfall", "flame-chart", "stack-trace"]),
      },
      ab = nS.k5n(["data-analytics", "visualize"]),
      ax = nS
        .YjP()
        .max(64)
        .regex(/^(?:[0-9]+\.[0-9]+\.[0-9]+(?:-[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?|[0-9a-f]{64})$/),
      av = nS.KCZ([nS.PVZ([am, am]), nS.PVZ([am, am, am])]),
      ay = nS
        .rej({
          component_category: nS.k5n(["chart", "document", "weather", "widget"]),
          component_subtype: nS.YjP().optional(),
          component_producer: ab.optional(),
          component_id: ab.optional(),
          component_producer_version: ax.optional().catch(void 0),
          comparison_item_subtypes: nS.L5J().optional(),
        })
        .refine((e) => (e.component_producer ?? e.component_id) != null)
        .transform((e) => ({
          componentCategory: e.component_category,
          componentSubtype: ag[e.component_category]?.safeParse(e.component_subtype).data,
          componentProducer: e.component_producer ?? e.component_id,
          componentProducerVersion: e.component_producer_version,
          comparisonItemSubtypes:
            "chart" === e.component_category && "comparison" === e.component_subtype
              ? av.safeParse(e.comparison_item_subtypes).data
              : void 0,
        })),
      aI = /^(?:[^@:\r\n]*@|(?:https?:\/\/|file:\/\/|blob:|about:(?:blank|srcdoc))\S*:\d+(?=\r?\n|$))/,
      aw = new Set([
        "Error",
        "AggregateError",
        "EvalError",
        "RangeError",
        "ReferenceError",
        "RuntimeError",
        "SyntaxError",
        "TypeError",
        "URIError",
        "AbortError",
        "NetworkError",
        "SecurityError",
        "TimeoutError",
      ]),
      ak = [
        [
          "TypeError",
          /^(?:Cannot read properties of (?:null|undefined)\b|Cannot read property .+ of (?:null|undefined)$|(?:undefined|null) is not an object \(evaluating )/,
          "Cannot read property of null or undefined",
        ],
        ["TypeError", / is not a function$/, "Value is not a function"],
        ["TypeError", /^(?:Failed to fetch|Load failed)$/, "Network request failed"],
        ["ReferenceError", /(?: is not defined$|^Can't find variable: )/, "Variable is not defined"],
        ["SyntaxError", /^(?:Unexpected end of JSON input|JSON\.parse:|JSON Parse error:)/, "Invalid JSON"],
        ["RangeError", /^Maximum call stack size exceeded$/, "Maximum call stack size exceeded"],
        ["Error", /^Visualization script could not be loaded$/, "Visualization script could not be loaded"],
      ],
      aj = [
        [/^(?:<anonymous>|module|about:(?:blank|srcdoc))$|^(?:blob|data):/, "inline"],
        [/^https?:\/\/[^\s]+$/, "external"],
        [/^(?:codex-sandbox|app|chrome-extension):/, "sandbox"],
        [/^(?:file:\/\/|\/|[A-Za-z]:\\)|\.m?js(?:[?#].*)?$/, "script"],
        [/^(?:native|\[native code\])$/, "native"],
      ],
      aS = "Visualization script could not be loaded: ",
      a_ = new Map([
        ["cdnjs.cloudflare.com", "cdnjs"],
        ["cdn.jsdelivr.net", "jsDelivr"],
        ["esm.sh", "esm.sh"],
        ["unpkg.com", "unpkg"],
      ])
    var aA = n("aICB"),
      aM = n("vaO0"),
      aE = n("mU9E"),
      aC = n("o6lh"),
      aN = n("v0nn"),
      aR = n("To5n")
    let az = [{ path: ":locale?/codex/open-app" }]
    var aP = n("ciEf")
    let aO = (0, s.i1)(b.u, (e, { get: t }) => (t(tC.fn), (0, aC.r8)(e)))
    function aT({
      actionsRef: e,
      allowInteractions: t = !0,
      annotationsEnabled: l = !0,
      codePreviewLanguage: o,
      codePreviewStartMode: d,
      createRenderObserver: p,
      visualizationSource: h,
      file: f,
      fillContainer: m = !1,
      pageContentInset: g = !1,
      pageHeaderDensity: x,
      fragment: y,
      fragmentData: w,
      heightCacheKey: k,
      getVisualizeTurnTriggerType: j,
      hostId: _,
      isActive: A = !0,
      inert: M = !1,
      suspendGuest: E = !1,
      isWide: C = !1,
      dataDocument: N,
      dataExternalResourcesAllowed: R = !1,
      locale: P,
      loadingHeight: O,
      loadingFallback: T,
      onClick: D,
      onWheel: L,
      onDashboardGuestReady: F,
      onDashboardTextEdits: U,
      onDashboardLayoutChange: B,
      onDashboardAnnotation: V,
      onHoverTargetChange: q,
      onHeightMeasured: $,
      onStatusChange: W,
      waitForDashboardPaint: H,
      onOpenLink: J,
      onOpenResource: K,
      onDashboardSourceInspection: Y,
      onDashboardSourcesGuestAction: Z,
      onDashboardTabLabels: Q,
      readError: ee,
      repairPath: et = f,
      onSendFollowUpMessage: en,
      onSendUntrustedFollowUpMessage: ea,
      onStreamComplete: er,
      onStreamFailure: el,
      presentation: ei = "visualization",
      preview: es,
      appBlockBind: eo,
      onAppBlockBindInteraction: ed,
      appBlockTitle: eu,
      sandboxDocument: ec,
      sandboxDocumentState: ep,
      streamingHtml: eh,
      sandboxId: ef,
      sandboxScopeId: em,
      scheme: eg,
      showErrorAlert: eb = !0,
      showInlineActions: ex = !0,
      sizing: ev,
      threadId: ey,
      turnId: eI,
      title: ew,
      variant: ek,
      widgetStateIdentity: ej,
      sharedWidgetState: eS,
      shareSource: e_,
    }) {
      let eA,
        eM = (0, s.gh)(b.u),
        eE = null != ev && eg === u.cS,
        eC =
          "live" === ek
            ? tx.CodexVisualizationType.CODEX_VISUALIZATION_TYPE_LIVE
            : tx.CodexVisualizationType.CODEX_VISUALIZATION_TYPE_INLINE,
        eN = (0, s._U)(ap.M3, k),
        eR = (0, s._U)(ap.C8, ef),
        ez = (0, c.A)(),
        eP = null == ey ? null : (0, tk.JXB)(ey),
        { actions: eO } = (0, t$.KB)(eP),
        eT = (0, r.useRef)(null),
        eD = (0, r.useRef)(null),
        eL = (0, r.useRef)(null),
        eF = (0, r.useRef)(null),
        eU = (0, r.useRef)(null),
        eB = (0, r.useRef)(null),
        eV = (0, r.useRef)(null),
        eq = (0, r.useRef)(!1),
        e$ = (0, r.useRef)(!1),
        eW = (0, r.useRef)(void 0),
        eH = (0, r.useRef)(
          tv.CodexInlineVisualizationFailureReason.CODEX_INLINE_VISUALIZATION_FAILURE_REASON_UNSPECIFIED,
        ),
        eG = (0, r.useRef)(null),
        eJ = (0, r.useRef)(null),
        eK = (0, r.useRef)(null),
        [eY, eZ] = (0, r.useState)(!1),
        [eQ, eX] = (0, r.useState)(!1),
        e0 = (0, r.useRef)(null),
        [e1, e2] = (0, r.useState)(0),
        e5 = ec?.hasPaintGutter === !1 ? 0 : nO.NI,
        e3 = { "--visualize-paint-gutter": `${e5 / 2}px` },
        e4 = null != eh && !eh.isFinal,
        [e6] = (0, r.useState)(() => p?.()),
        e7 = (0, r.useRef)(null),
        e8 = t && "inline" === ek && !0,
        e9 = e8 && !e4 && (null != es || C || "app-block" === ei),
        te = (0, s._U)(t6.JW, "3067284829"),
        tt = e8 && l && te && "visualization" === ei,
        tn = "app-block" === ei && null != eo,
        ta = (0, r.useContext)(tF.b),
        tr = null != ta && "app-block" === ei,
        tl,
        ti = (0, tL.Rn)()?.messageId,
        ts = null != ta,
        to = em ?? ey ?? ef,
        td = (0, nO.UI)({
          environment: ta?.sandboxEnvironment,
          locale: P,
          scheme: eg,
          scopeId: ta ? `${ta.requestId}:${to}` : to,
        }),
        tu = {
          allowAnnotations: tt,
          allowInteractions: t,
          fragment: y,
          hasAppBlockBindings: tn,
          locale: P,
          sourceUrl: td,
          sandboxDocument: ec,
          presentation: ei,
          variant: ek,
        },
        [tc, tp] = (0, r.useState)(tu)
      ;(tc.allowAnnotations !== tt ||
        tc.allowInteractions !== t ||
        tc.fragment !== y ||
        tc.hasAppBlockBindings !== tn ||
        tc.sourceUrl !== td ||
        tc.sandboxDocument !== ec ||
        tc.presentation !== ei ||
        tc.variant !== ek) &&
        (tp(tu), tc.fragment !== y && (eZ(!1), eX(!1)))
      let th = eg === u.cS ? tc : null,
        [tC, tP] = (0, r.useState)(null),
        [tO, tD] = (0, r.useState)(null),
        [na, nr] = (0, r.useState)(!1),
        nl = eY ? `${aM.ex}${(0, tf.D)(`${ef}:retry`)}` : ef,
        ni = na || tC?.key !== nl || tC.reloadCount !== e1 || tC.content !== th ? null : tC,
        ns = ni?.element ?? null,
        no = ni?.guest ?? null,
        nd = ni?.prepared ?? null,
        nu = ni?.partition ?? null,
        np = ni?.sandboxId ?? nl,
        nh = null != th && null != eR ? (0, nO.UI)({ locale: P, scheme: eg, scopeId: eR.scopeId }) : td,
        nf = (0, r.useRef)(null),
        [{ height: nm, isInitialHeight: ng, measuredWidth: nb }, nv] = (0, r.useState)({
          height: null,
          isInitialHeight: !0,
          measuredWidth: null,
        }),
        [ny, nS] = (0, r.useState)(null),
        nM = "auto" !== eN && eN?.fragmentData.deref()?.contents === y ? eN.height : null,
        nE = ev?.height ?? Math.min(nm ?? nM ?? ev?.loadingHeight ?? O ?? nO.uT, ec?.inlineMaxHeight ?? 1e4),
        [nC, nN] = (0, r.useState)(null),
        [nR, nP] = (0, r.useState)(!1),
        nZ = es?.open ?? nR,
        n2 = (0, s.Ul)(!!nZ && tB.R5),
        n3 = nZ && !n2,
        [n4, n6] = (0, r.useState)(!1),
        [n7, n8] = (0, r.useState)(A)
      n7 !== A && (n8(A), !A && n4 && n6(!1), !A && nR && nP(!1))
      let [n9, ae] = (0, r.useState)(null),
        [at, an] = (0, r.useState)(!1),
        [aa, ar] = (0, r.useState)(null),
        ai = e9 && n3 ? "fullscreen" : "inline",
        as = (ny ?? nE) + e5,
        ao = n3 ? (ny ?? nE) : (ev?.height ?? nm),
        { cancel: ad, confirmation: am, confirm: ag, request: ab } = (0, tY.i)(nD),
        [ax, av] = (0, r.useState)(null),
        [aC, aL] = (0, r.useState)(() =>
          null == y ? (ee ?? Error("Inline visualization file exceeds the 5 MB limit")) : null,
        ),
        [aF, aU] = (0, r.useState)(null),
        aB = aF?.fragment === y ? aF.failure : null,
        aV = "boolean" == typeof ep?.dashboardEditMode,
        aq = aC ?? aB,
        a$ = ax?.fragment === y ? ax.url : null,
        aW = aa === y,
        aH = "app-block" === ei && "inline" === ek,
        aG = aH && e4 && !aW,
        aJ = A && aG,
        aK = null != tO && null != nm,
        aY = A && aK,
        aZ = aV || "live" === ek,
        aQ = aZ && aW && !aK,
        aX = "live" === ek && aQ
      ;(0, r.useLayoutEffect)(() => {
        aX && eM.set(ap.M3, k, "auto")
      }, [k, eM, aX])
      let a0 = eb && "visualization" === ei && (!aV || aW) && (null != aC || aX),
        a1 = a0 && aV && aK,
        a2 = null != y && !na && !aQ && (!E || (null != ns && aK)),
        a5 = a2 && !aG && !aK && !aW,
        a3 = N?.dashboardPageId != null && null != th && A && !aK && !aW,
        a4 = "app-block" === ei && aY && !aW,
        a6 = (0, s._U)(tU.Sl, { widgetType: "app_block", turnMessageId: ti }),
        a7 = a4 ? a6 : void 0,
        a8 = (0, s.Ul)(tN.ND),
        a9 = !t || [en, ea].includes(null),
        re = (0, s._U)(t6.JW, "4070967303") && ("visualization" === ei || ("app-block" === ei && null != e_)),
        rt = re
          ? !e4 && !a9 && (null != e_ || (null != ey && void 0 === en && void 0 === ea)) && "available" === a8
          : t && null != ey && void 0 === en && void 0 === ea && "available" === a8,
        rn = e_ ?? (null == ey ? void 0 : { kind: "codex", threadId: ey, hostId: _ ?? "local", turnId: eI }),
        ra = eh?.isFinal ? eh.html : y,
        rr = !e4 && !a9 && (null != en || null != ea || null != ey),
        rl = (0, s._U)(aO, {
          backgroundColorToken: ec?.backgroundColorToken ?? "--color-surface",
          includePageTypography: aV,
          includeReviewColors: null != V,
          includeViewerPanelColors: null != Z,
          pageHeaderDensity: n3 ? void 0 : x,
          variant: ek,
        }),
        ri = g && !n3 ? "var(--dashboard-content-inline-inset, 44px)" : void 0,
        rs = null != ri && aK,
        ro = (0, r.useRef)(null),
        rd = (0, r.useEffectEvent)(() => ({ bind: eo, onInteraction: ed })),
        ru = (0, r.useEffectEvent)(() => eh),
        rc = (0, r.useEffectEvent)((e) => er?.(e)),
        rp = (0, r.useEffectEvent)(() => N?.parsed),
        rh = (0, r.useEffectEvent)(() => H),
        rf = (0, r.useEffectEvent)(() => el?.()),
        rm = (0, r.useEffectEvent)(() => e9),
        rg = (0, r.useEffectEvent)((e) => ({
          ...rl,
          ...(null != ri && {
            "--page-content-inline-inset":
              getComputedStyle(e.parentElement ?? e)
                .getPropertyValue("--dashboard-content-inline-inset")
                .trim() || "44px",
          }),
          ...(null != V && { "--codex-dashboard-review-cursor": tw.Gz }),
          ...e3,
        })),
        rb = (0, r.useEffectEvent)((e) => {
          null != nb && nb > 0 && nb === e && !n3 && null != nm && ev?.onHeightMeasured(nm, nb)
        }),
        rx = (0, r.useEffectEvent)((e, t, n) => {
          if (t !== y || null == w) return
          if (n3) {
            if (null != eV.current) {
              let t = eV.current
              if (((eV.current = null), e === t)) return
            }
            if ((nS(e), null != nm)) return
          }
          let a = Math.min(e, ec?.inlineMaxHeight ?? 1e4)
          ;(nv((e) =>
            e.height === a && e.measuredWidth === n
              ? e
              : { height: a, isInitialHeight: null == e.height, measuredWidth: n },
          ),
            eM.set(ap.M3, k, { fragmentData: new WeakRef(w), height: a, width: n }),
            n3 || $?.(a, n),
            null != ev &&
              null != n &&
              n > 0 &&
              !n3 &&
              null != ns &&
              n === (0, ap.aX)(ns, rg(ns)) &&
              ev.onHeightMeasured(a, n))
        }),
        rv = (0, X.K)(() => {
          eM.get(tG.Id).success(
            ez.formatMessage({
              id: "codex.visualization.copyImageSuccess",
              defaultMessage: "Visualization copied as image",
            }),
          )
        }),
        ry = (0, r.useEffectEvent)((e, t) =>
          A
            ? ((0, t7.W)(e, t),
              eM
                .get(tG.Id)
                .success(
                  ez.formatMessage(
                    { id: "codex.visualization.download.success", defaultMessage: "Saved {filename} to Downloads" },
                    { filename: t },
                  ),
                ),
              Promise.resolve())
            : nY(),
        ),
        rI = (0, r.useEffectEvent)(() => {
          ;(F?.(!1), Z?.({ action: "reset" }))
        }),
        rw = (0, r.useRef)(A)
      ;(0, r.useLayoutEffect)(
        () => (
          (rw.current = A),
          () => {
            rw.current = !1
          }
        ),
        [A],
      )
      let rk = async (e, t, n, a = "visualization_follow_up") => {
          let r,
            l = () => n?.aborted || !rw.current
          if (l()) return !1
          if (a9 || (void 0 === en && void 0 === ea && null == eP)) return nY()
          let { context: i, prompt: s, title: o } = (0, tQ.tu)(e),
            d = null != en || null == eP || eP.startsWith("chatgpt:") ? null : eM.get(tM.JN, eP),
            u =
              (null != ea || null != d) &&
              ("annotation-controls" === t ||
                (await t4.appServices?.mcpAppSandbox?.consumeUserGesture((0, t0.fI)(np, ns)).catch(() => !1)) === !0)
          if (l()) return !1
          let c = s
          if (!u)
            try {
              c = await ab({ context: i, prompt: s, title: o })
            } catch (e) {
              if (e instanceof Error && e.message === nT) return !1
              throw e
            }
          if (l()) return !1
          if (null != ea)
            return (
              await ea({
                context: i,
                prompt: c,
                title: o,
                turnTrigger: a,
                untrustedAppMessage: { source: "visualization", sourceId: np, text: c, structuredContent: i },
              }),
              !0
            )
          if (null != en) return (await en({ context: i, prompt: c, title: o }), !0)
          if (null == eP) return nY()
          let p = eM.get(tM.JN, eP)
          if (null == p) throw Error("The thread is unavailable")
          let h = eM.get(t1.D0, eP),
            f = async () => {
              let e
              if (l()) return null
              let n = {
                  turnTrigger: a,
                  addedFiles: [],
                  fileAttachments: [],
                  ideContext: null,
                  imageAttachments: [],
                  prompt: c,
                  untrustedAppMessage:
                    null == d || "annotation-controls" === t
                      ? void 0
                      : { source: "visualization", sourceId: np, text: c, structuredContent: u ? i : void 0 },
                  mcpAppModelContextAttachments:
                    null != d && "annotation-controls" === t && null != i
                      ? [
                          {
                            id: null == ej ? np : (0, nt.fq)(ej),
                            kind: "context",
                            sourceName: o ?? s,
                            text: null,
                            structuredContent: i,
                            imageAttachments: [],
                            untrusted: !0,
                          },
                        ]
                      : void 0,
                  workspaceRoots: [p],
                },
                r = (e) =>
                  eO.send({ context: e, cwd: p, text: e.prompt }, { queueModeOverride: h ? "send-now" : "queue" })
              try {
                e = await r(n)
              } catch (i) {
                if ("annotation-controls" === t && i instanceof tW.e) return null
                if (null == d || !(0, tj.Yb)(i)) throw i
                if (l()) return null
                let a = (0, tV.Hh)(n)
                if (u)
                  try {
                    c = await ab({ prompt: a.prompt, title: o })
                  } catch (e) {
                    if (e instanceof Error && e.message === nT) return null
                    throw e
                  }
                if (l()) return null
                e = await r((0, tV.TW)(n, { ...a, prompt: c }))
              }
              return null != d && "sandbox" === t && null == e ? nY() : e
            }
          if (h) {
            let e = (0, tM.q8)(eM, eP)
            r = (await (0, tq.E2)({ scope: eM, managerHostId: e, hostId: _ ?? e, targetConversationId: eP }, f)) != null
          } else r = (await f()) != null
          return r
        },
        rj = (0, r.useEffectEvent)(async (e, t) => {
          await rk(e, "sandbox", t)
        }),
        rS = (0, r.useEffectEvent)((e) => {
          let n = eT.current
          t && n?.contains(n.ownerDocument.activeElement) && n.dispatchEvent(new t8.K(e))
        }),
        r_ = (0, r.useEffectEvent)((e) => {
          !t ||
            (D?.(e),
            A &&
              (a4 && e.widgetControl && !M && (0, tU.oT)(eM, a6, "widget_control"),
              (0, t3.yy)(eM, tx.CodexInlineVisualizationClicked, { threadId: ey, turnId: eI, visualizationType: eC })))
        }),
        rA = null != L,
        rM = (0, r.useEffectEvent)((e) => {
          A && !M && L?.(e)
        }),
        rE = (0, r.useEffectEvent)((e, t, n) => {
          q?.(e, t, n)
        }),
        rC = (0, r.useEffectEvent)(({ isHovering: e, pointerType: n, target: a, eventTime: r }, l) => {
          if (!A) return
          ;(an(e), n6("touch" === n))
          let i = t && !M && e && "touch" !== n ? (a ?? null) : null
          rE(i, Math.min(r, performance.timeOrigin + performance.now()), null == i ? void 0 : l)
        }),
        rN = () => {
          if (!rr || null == aq || eL.current === aq) return
          let e =
            eF.current?.failure === aq
              ? eF.current.prompt
              : ez.formatMessage(
                  {
                    id: "codex.visualization.error.fixPrompt",
                    defaultMessage: "Fix the inline visualization in {file}. It failed with {error}",
                  },
                  { error: `${aq.name}: ${aq.message}`, file: et },
                )
          ;((eL.current = aq),
            ab({ prompt: e })
              .then(async (e) => {
                eF.current = { failure: aq, prompt: e }
                let t = null != ea || eM.get(t1.D0, eP)
                if (!t && null != eP) {
                  let e = { stack: [], error: void 0, hasError: !1 }
                  try {
                    let n = (0, tM.q8)(eM, eP),
                      a = (0, tm._)(e, await (0, tA.V)(eM, n).getFollowUpContext(eP), !1)
                    t = await (0, t2.F)(eM, n, eP, a)
                  } catch (t) {
                    ;((e.error = t), (e.hasError = !0))
                  } finally {
                    ;(0, tg._)(e)
                  }
                }
                if (t) {
                  if (!(await rk({ prompt: e }, "annotation-controls", void 0, "visualization_repair")))
                    throw nD.createCanceledError()
                  return
                }
                null != en
                  ? await en({ prompt: e })
                  : null != ey &&
                    (await (0, t_.d)({
                      scope: eM,
                      turnTrigger: "visualization_repair",
                      hostId: _,
                      model: void 0,
                      prompt: e,
                      thinking: void 0,
                      threadId: ey,
                    }))
              })
              .then(() => {
                ;(eF.current?.failure === aq && (eF.current = null),
                  aL((e) => (e === aq ? null : e)),
                  aU((e) => (e?.failure === aq ? null : e)))
              })
              .catch((e) => {
                ;(eL.current === aq && (eL.current = null),
                  (e instanceof Error && e.message === nT) ||
                    t9.v.warning("visualization_repair.submit_failed", {
                      safe: { errorName: e instanceof Error ? e.name : "UnknownError" },
                      sensitive: { errorMessage: e instanceof Error ? e.message : String(e) },
                    }))
              }))
        },
        rR = (0, r.useEffectEvent)(() => {
          let e = null == th ? null : eM.get(ap.C8, ef),
            t = null == th || null != e || eY ? null : aA.visualizationSandboxBroker.claim(th.locale),
            n = e?.sandboxId ?? t?.sandboxId ?? ef
          null != th && null == e && eM.set(ap.C8, ef, { sandboxId: n, scopeId: t?.sandboxId ?? to })
          let a = eQ ? `${aM.ex}${(0, tf.D)(`${n}:retry`)}` : n
          return {
            prepared: t,
            partition: (0, tk.t$5)(a),
            sandboxId: "live" === ek && null == t ? `${aM.ex}${(0, tf.D)(crypto.randomUUID())}` : a,
          }
        })
      ;(0, r.useLayoutEffect)(() => {
        let e = eT.current
        if (!a2 || null == e) return
        "inline" === ek && ((eJ.current = performance.timeOrigin + performance.now()), (eK.current = null))
        let t = !1,
          n = null,
          a = () => {
            if (t) return
            let { prepared: a, partition: r, sandboxId: l } = rR(),
              s = a?.element ?? (0, tX.A)(eg === u.cS ? "webview" : "iframe", l, r),
              o = "bg-surface"
            ;(ec?.transparentBackground
              ? (o = "bg-transparent")
              : "live" === ek && (o = "bg-surface-elevated-secondary"),
              (s.className = (0, i.A)("invisible min-h-0 w-full overflow-hidden border-0", o)),
              (s.style.height = "code-preview" === ei ? "100%" : `${nO.uT + e5}px`),
              s.isConnected && e.isConnected && "function" == typeof e.moveBefore
                ? e.moveBefore(s, null)
                : e.appendChild(s),
              (eK.current = performance.timeOrigin + performance.now()),
              tP(
                (n = {
                  id: Symbol(),
                  element: s,
                  guest: s instanceof HTMLIFrameElement ? (0, aN.m)(s, new URL(td).origin) : s,
                  prepared: a,
                  partition: r,
                  sandboxId: l,
                  key: nl,
                  reloadCount: e1,
                  content: th,
                }),
              ))
          }
        return (
          eg === u.cS ? queueMicrotask(a) : a(),
          () => {
            ;((t = !0), (eJ.current = null), (eK.current = null))
            let e = n
            null != e &&
              (null != e.prepared
                ? e.prepared.dispose()
                : (e.element.remove(), e.element instanceof HTMLIFrameElement || e.element.destroy?.()),
              tP((t) => (t === e ? null : t)))
          }
        )
      }, [tt, td, tn, th, e5, ei, e1, ec?.transparentBackground, nl, eg, a2, ek])
      let rz = n3 && null == a$ && null == am
      ;((0, r.useLayoutEffect)(() => {
        let e = eT.current,
          t = n9?.closest('[role="dialog"]')
        if (!rz || null == n9 || !t?.isConnected || null == e) return
        let n = "function" == typeof e.showPopover && "function" == typeof e.hidePopover,
          a = () => {
            let t = n9.getBoundingClientRect(),
              n = e.currentCSSZoom || 1
            ;((e.style.position = "fixed"), (e.style.inset = "auto"))
            let a = e.offsetParent?.getBoundingClientRect()
            ;((e.style.top = `${(t.top - (a?.top ?? 0)) / n}px`),
              (e.style.left = `${(t.left - (a?.left ?? 0)) / n}px`),
              (e.style.width = `${t.width / n}px`),
              (e.style.height = `${t.height / n}px`))
          }
        ;(a(), n && (e.setAttribute("popover", "manual"), e.showPopover(), a()))
        let r = "u" < typeof ResizeObserver ? null : new ResizeObserver(a)
        ;(r?.observe(n9), window.addEventListener("resize", a), window.addEventListener("scroll", a, !0))
        let l = document.createElement("span")
        ;((l.style.position = "fixed"), (l.tabIndex = 0), (e.tabIndex = 0), e.after(l))
        let i = () => Array.from(t.querySelectorAll("button:enabled")),
          s = ({ target: n, relatedTarget: a }) => {
            if (n === e || n === l) {
              let e = i().at(n === l ? 0 : -1)
              a !== e && e?.focus({ preventScroll: !0 })
            } else n instanceof Node && !t.contains(n) && !e.contains(n) && i().at(0)?.focus()
          },
          o = (t) => {
            let { key: n, altKey: a, ctrlKey: r, metaKey: s, shiftKey: o } = t
            "Tab" !== n ||
              a ||
              r ||
              s ||
              (t.target === i().at(o ? 0 : -1) && (t.stopPropagation(), (o ? l : e).focus({ preventScroll: !0 })))
          }
        return (
          document.addEventListener("focusin", s, !0),
          t.addEventListener("keydown", o, !0),
          () => {
            ;(r?.disconnect(),
              window.removeEventListener("resize", a),
              window.removeEventListener("scroll", a, !0),
              l.remove(),
              e.removeAttribute("tabindex"),
              document.removeEventListener("focusin", s, !0),
              t.removeEventListener("keydown", o, !0),
              n && e.matches(":popover-open") && e.hidePopover(),
              n && e.removeAttribute("popover"),
              e.style.removeProperty("position"),
              (e.scrollTop = 0),
              e.style.removeProperty("inset"),
              e.style.removeProperty("top"),
              e.style.removeProperty("left"),
              e.style.removeProperty("width"),
              e.style.removeProperty("height"))
          }
        )
      }, [rz, n9]),
        (0, r.useLayoutEffect)(() => {
          null != ns &&
            (ns.style.setProperty("width", eE ? "round(100%, calc(1px / var(--codex-window-zoom)))" : ""),
            m || "code-preview" === ei || (ev?.fillContainer && !n3)
              ? (ns.style.height = "100%")
              : null != ao &&
                (ns.style.height = eE ? `round(${ao + e5}px, calc(1px / var(--codex-window-zoom)))` : `${ao + e5}px`),
            (ns.title = ew))
        }, [m, e5, ei, ev?.fillContainer, n3, ns, eE, ew, ao]),
        (0, r.useLayoutEffect)(() => {
          null != ns &&
            (ns.classList.toggle("invisible", !aK && !a3),
            ns.classList.toggle("opacity-0", a3),
            ns.classList.toggle("pointer-events-none", a3),
            (ns.inert = !aK || !A || M),
            ns.inert && rE(null),
            aK && !M ? ns.removeAttribute("aria-hidden") : ns.setAttribute("aria-hidden", "true"))
        }, [A, aK, M, a3, ns]))
      let rP = (0, r.useRef)(null)
      ;(0, r.useEffect)(() => {
        if (!E || !aK || null == ns || ns instanceof HTMLIFrameElement) return
        let e = async (e) => {
            ns.isConnected && !(await (0, t0.v7)(ns, e)) && ns.isConnected && e2((e) => e + 1)
          },
          t = Promise.resolve(rP.current).then(() => e("frozen"))
        return () => {
          rP.current = t.then(() => e("active"))
        }
      }, [E, aK, ns])
      let rO = (0, r.useEffectEvent)(() => j?.())
      ;((0, r.useEffect)(() => {
        if (!aK) return
        let e = eG.current
        ;(e?.mark("fully_loaded"), e?.end())
      }, [aK]),
        (0, r.useEffect)(() => {
          if (!A || null == aC || aa !== y || eq.current) return
          let e = eH.current
          ;(null == y &&
            (null != ee
              ? (e =
                  tv.CodexInlineVisualizationFailureReason.CODEX_INLINE_VISUALIZATION_FAILURE_REASON_FILE_READ_FAILED)
              : (e =
                  tv.CodexInlineVisualizationFailureReason.CODEX_INLINE_VISUALIZATION_FAILURE_REASON_FILE_TOO_LARGE)),
            (eq.current = !0),
            (0, t3.yy)(eM, tv.CodexInlineVisualizationFailed, {
              threadId: ey,
              turnId: eI,
              visualizationType: eC,
              failureReason: e,
            }))
        }, [aa, y, w, A, ee, aC, eM, ey, eI, eC]),
        (0, r.useEffect)(() => {
          if (!A || !aK || e$.current) return
          e$.current = !0
          let e = rO()
          ;(0, t3.yy)(eM, tx.CodexInlineVisualizationViewed, {
            threadId: ey,
            turnId: eI,
            visualizationSource: "chat_inline" === h || "page" === h ? h : void 0,
            ...eW.current,
            triggerType:
              "explicit" === e
                ? tx.CodexInlineVisualizationTriggerType.CODEX_INLINE_VISUALIZATION_TRIGGER_TYPE_EXPLICIT
                : "soft" === e
                  ? tx.CodexInlineVisualizationTriggerType.CODEX_INLINE_VISUALIZATION_TRIGGER_TYPE_SOFT
                  : "none" === e
                    ? tx.CodexInlineVisualizationTriggerType.CODEX_INLINE_VISUALIZATION_TRIGGER_TYPE_PASSIVE
                    : void 0,
            visualizationType: eC,
          })
        }, [A, aK, eM, ey, eI, h, eC]))
      let rT = (e) => {
          ;((eV.current = e && null != ny && ny !== nm ? nm : null), null != es ? es.onOpenChange(e) : nP(e))
        },
        rD = (0, r.useEffectEvent)((e) =>
          A && e9 && ("fullscreen" === e.mode || "inline" === e.mode)
            ? (rT("fullscreen" === e.mode), { mode: e.mode })
            : { mode: ai },
        ),
        rL = (e) => {
          var t
          J?.(e) !== !0 && ((t = e), (0, tH.Rh)({ href: t, initiator: "inline_visualization", source: "manual" }))
        },
        rF = { ArrowLeft: es?.onPreviousImage, ArrowRight: es?.onNextImage, Escape: () => rT(!1) },
        rU = (0, r.useEffectEvent)((e) => {
          A && n3 && rF[e]?.()
        }),
        rB = (0, r.useEffectEvent)((e, t, n) => {
          if (A && null != y) {
            if (t) return void rL(e)
            av((t) => (t?.fragment === y ? t : { fragment: y, url: e, browserDestination: n }))
          }
        }),
        rV = (0, r.useEffectEvent)((e) => A && null != y && K?.(e) === !0)
      ;(0, r.useLayoutEffect)(() => {
        A || (ad(), av(null), nN(null), an(!1))
      }, [ad, A])
      let rq = null == eS ? ej : void 0,
        r$ = rq ? (0, nt.fq)(rq) : (eS?.transportId ?? eS?.widgetId),
        rW = (0, r.useEffectEvent)(() => rq),
        rH = (0, r.useEffectEvent)(() => eS),
        rG = (0, s._U)(rq ? nt.J1 : (eS?.state ?? null), rq),
        rJ = (0, r.useRef)(null),
        rK = (0, r.useEffectEvent)((e) => {
          try {
            "1" === navigator.doNotTrack ||
              (0, tz.lG)() ||
              "allowed" !== eM.get(t3.YV).getAnalyticsAdmission() ||
              (0, t3.yy)(eM, tv.CodexInlineVisualizationRuntimeDiagnostic, {
                visualizationSource: h ?? `sandbox/${ei}`,
                ...(function (e) {
                  let { name: t, message: n } = e,
                    a =
                      "VisualizationScriptLoadError" === t && n
                        ? (function (e) {
                            if (!e.startsWith(aS)) return "Visualization script could not be loaded"
                            let t = e.slice(aS.length)
                            if (t.length > 2048) return "Visualization script could not be loaded"
                            if (t.startsWith("/")) return "Relative visualization script could not be loaded"
                            try {
                              let e = new URL(t)
                              if (
                                "https:" === e.protocol &&
                                "persistent.oaistatic.com" === e.hostname &&
                                e.pathname.startsWith("/plugins/visualize/")
                              ) {
                                if (e.pathname.startsWith("/plugins/visualize/charts/"))
                                  return "First-party chart script could not be loaded"
                                if (e.pathname.startsWith("/plugins/visualize/widgets/"))
                                  return "First-party widget script could not be loaded"
                                return "First-party visualization script could not be loaded"
                              }
                              let n = a_.get(e.hostname)
                              if ("https:" === e.protocol && null != n)
                                return `${n} visualization script could not be loaded`
                              if ("data:" === e.protocol || "blob:" === e.protocol)
                                return "Inline visualization script could not be loaded"
                              return "Other visualization script could not be loaded"
                            } catch {
                              return "Relative visualization script could not be loaded"
                            }
                          })(n)
                        : void 0,
                    r = n && n.length <= 2048 ? ak.find(([e, a]) => e === t && a.test(n)) : void 0,
                    l = a ?? r?.[2] ?? (t && t.length <= 16 && aw.has(t) ? t : "Visualization error"),
                    i = (function ({ name: e, message: t, stack: n }) {
                      if (
                        !n ||
                        n.length > 524288 ||
                        (e?.length ?? 0) + (t?.length ?? 0) > 524288 ||
                        "Unknown environment error" === e
                      )
                        return []
                      let a = Error.prototype.toString.call({ name: e, message: t }),
                        r =
                          n.startsWith(`${a}
`) ||
                          n.startsWith(`${a}\r
`)
                      if (!r && !aI.test(n)) return []
                      let l = r ? n.slice(a.length) : n,
                        i = []
                      for (let [e] of l.matchAll(/[^\r\n]+/g)) {
                        let t = e.trim()
                        ;(r ? t.startsWith("at ") : aI.test(t)) &&
                          i.push(
                            (function (e, t) {
                              let n = e.replace(/^[^@:\r\n]*@/, "")
                              if (t) {
                                let t = e.slice(3).replace(/^async /, ""),
                                  a = t.indexOf(" (")
                                n = a >= 0 && t.endsWith(")") ? t.slice(a + 2, -1) : t
                              }
                              let a =
                                  /^(.+):(\d+):(\d+)$/.exec(n) ??
                                  (/[?#]/.test(n) || /^\w+:\/\/[^/]+$/.test(n) ? null : /^(.+):(\d+)$/.exec(n)),
                                r = a?.[1] ?? n,
                                l = aj.find(([e]) => e.test(r))?.[1] ?? "unknown",
                                i = a?.slice(2) ?? []
                              if (
                                "unknown" === l ||
                                0 === i.length ||
                                i.some((e) => e.length > 5 || Number(e) >= 16384)
                              )
                                return `at ${l}`
                              let s = i.map((e) => {
                                let t = 8 * Math.floor(Number(e) / 8)
                                return `${t}-${t + 7}`
                              })
                              return `at ${l}:${s.join(":")}`
                            })(t, r),
                          )
                      }
                      return i
                    })(e)
                  return {
                    errorTitle: l,
                    ...(i.length > 0 && { errorStack: i.join("\n") }),
                    groupingKey: `v1:${(0, tf.D)([l, ...i.slice(0, 3)].join("\n"))}`,
                  }
                })(e),
              })
          } catch {}
        }),
        rY = (0, r.useEffectEvent)(() => ({ threadId: ey, turnId: eI })),
        rZ = (0, r.useEffectEvent)((e, t, n) => {
          y === t && ns === n && ("connected" === e ? F?.(!0) : W?.(e))
        }),
        rQ = (0, r.useEffectEvent)(() => ({
          allowInteractions: t,
          isActive: A,
          isSandboxReady: aK,
          inert: M,
          fragment: y,
          sandboxElement: ns,
          sandboxContainer: eT.current,
          sandboxDocumentState: ep,
          onDashboardTextEdits: U,
          onDashboardLayoutChange: B,
          onDashboardSourceInspection: Y,
          onDashboardSourcesGuestAction: Z,
          onDashboardTabLabels: Q,
          dashboardBindings: N?.parsed.state === "ready" ? N.parsed.bindings : void 0,
          dashboardSources: eD.current,
          onDashboardAnnotation: V,
        })),
        rX = (0, r.useEffectEvent)(() => ep),
        r0 = (0, r.useEffectEvent)(() => aV)
      ;((0, r.useEffect)(() => {
        let e, a, r, l, i
        if (null == y || null == ns || null == no || !eT.current?.contains(ns) || ns.getAttribute("partition") !== nu)
          return
        let s = (0, u.at)(nh)
        if (null == s) return
        let c = "inline" === ek ? (eJ.current ?? performance.timeOrigin + performance.now()) : void 0,
          p = eK.current ?? c
        ;((eJ.current = null), (eK.current = null))
        let h =
          "inline" === ek
            ? t5.y.start(
                "webview_load",
                { telemetryOwner: "desktop_client", definitionVersion: 1, surface: "inline_visualization" },
                { key: np, startedAtMs: c, traceAttributes: { "webview.surface": "inline_visualization" } },
              )
            : null
        ;(h?.mark("surface_inline_visualization"), h?.mark("rendered", { atMs: p }), (eG.current = h))
        let f = new AbortController(),
          m = eY ? e0.current : null
        e0.current = null
        let g = null,
          b = null,
          x = null,
          I = 0,
          w = null,
          k = !1,
          j = !1,
          _ = !1,
          A = null,
          M = !1,
          E = !0,
          C = !(ec?.requiresReadySignal ?? (0, aM.CI)(y)),
          N = !1,
          R = !1,
          z = null,
          O = crypto.randomUUID(),
          T = 0,
          D = rW(),
          L = rH(),
          F = L?.widgetId ?? D?.path ?? crypto.randomUUID(),
          U = null == D && null == L ? "none" : "host"
        rJ.current = (e) => {
          if (!A || e === i || (!L && !e)) return
          let t = A.setWidgetData({
            toolInput: null,
            toolOutput: null,
            toolResponseMetadata: null,
            widgetId: rH()?.widgetId ?? F,
            widgetState: e,
          })
          ;(T++, aD(t.finally(() => T--)))
        }
        let B = (e) => {
          f.signal.aborted ||
            null == g ||
            aD(g.setAdditionalGlobals({ additionalGlobals: { visualizationHoverReset: e } }))
        }
        nv((e) => (null == e.height ? e : { height: null, isInitialHeight: !0, measuredWidth: null }))
        let V = (e) => {
            if (null == m) return
            let t = (0, t0.fI)(np, ns)
            ;(t9.v.info("visualization_sandbox.guest_exit_recovery", {
              safe: { outcome: e, sameInit: null != m.initId && null != t.initId ? m.initId === t.initId : null },
              sensitive: { ...t, originalSandboxId: m.sandboxId, originalInitId: m.initId },
            }),
              (m = null))
          },
          q = () => {
            if (!f.signal.aborted && A && _ && (E && ((E = !1), rZ("connected", y, ns)), !k && !M)) {
              if (R && null != g) {
                if (null == r) {
                  let e = g,
                    t = (t) => {
                      aD(e.setAdditionalGlobals({ additionalGlobals: { dashboardPaintRequested: t } }))
                    }
                  ;((r = setTimeout(() => {
                    ;(t(!1), (R = !1), q())
                  }, 5e3)),
                    t(!0))
                }
                return
              }
              ;((M = !0), V("ready"), rZ("ready", y, ns))
            }
          },
          $ = (t, n) => {
            if (!C) {
              z = { height: t, width: n }
              return
            }
            f.signal.aborted || (rx(t, y, n), e?.onContentMeasured(), (_ = !0), q())
          },
          W = (t, n, r = t.name, l) => {
            !f.signal.aborted &&
              !k &&
              ((k = !0),
              V("failed"),
              clearTimeout(a),
              h?.fail("load_failed"),
              (eH.current = n),
              ar(y),
              aL(t),
              aU(null),
              rZ("failed", y, ns),
              e?.onFailure(
                l ??
                  (n ===
                  tv.CodexInlineVisualizationFailureReason
                    .CODEX_INLINE_VISUALIZATION_FAILURE_REASON_SANDBOX_RUNTIME_ERROR
                    ? "runtime"
                    : "sandbox_eval"),
                r,
              ),
              null == ru() || (N && C) || rf())
          },
          H = () => {
            C ||
              k ||
              null != a ||
              (a = setTimeout(() => {
                W(
                  w ?? Error("Inline visualization failed to start"),
                  tv.CodexInlineVisualizationFailureReason.CODEX_INLINE_VISUALIZATION_FAILURE_REASON_SANDBOX_TIMEOUT,
                )
              }, 3e4))
          },
          J = (e) => {
            if (!ns.isConnected || f.signal.aborted) return
            let t = nF.safeParse("details" in e ? e.details : void 0).data,
              n = null != nd || null != g,
              a = "show_reload"
            !k &&
              (n || "render-process-gone" !== e.type || t?.reason !== "clean-exit"
                ? eY || (n && "live" !== ek) || (a = "retry")
                : (a = "await_init"))
            let r = (0, t0.fI)(np, ns)
            if (
              (t9.v.warning("visualization_sandbox.guest_exit", {
                safe: {
                  eventType: e.type,
                  reason: t?.reason,
                  bridgeConnected: n,
                  widgetReady: M,
                  prewarmed: null != nd,
                  isRetry: eY,
                  action: a,
                },
                sensitive: { ...r, ...rY(), exitCode: t?.exitCode },
              }),
              "await_init" === a)
            ) {
              m = m ?? r
              return
            }
            if (((E = !1), rI(), "retry" === a)) {
              ;((e0.current = m ?? r), h?.fail("load_failed"), f.abort(), aU(null), eZ(!0))
              return
            }
            let l = Error("The visualization renderer stopped")
            ;((l.name = "VisualizationRendererStopped"),
              k
                ? aL(l)
                : W(
                    l,
                    tv.CodexInlineVisualizationFailureReason
                      .CODEX_INLINE_VISUALIZATION_FAILURE_REASON_SANDBOX_RUNTIME_ERROR,
                  ),
              tD(null),
              rE(null),
              f.abort())
          }
        ns instanceof HTMLIFrameElement ||
          (ns.addEventListener("render-process-gone", J, { signal: f.signal }),
          ns.addEventListener("destroyed", J, { signal: f.signal }))
        let K = (e) => {
            if (f.signal.aborted || k) return
            let t = nL.parse(e),
              { message: n, name: a, stack: r } = t,
              l = (0, tf.D)(JSON.stringify([a, n, r])),
              i = performance.now()
            if (x?.fingerprint === l && i - x.at < 1e3) return
            ;((x = { fingerprint: l, at: i }),
              I < 32 &&
                ((I += 1),
                t9.v.warning("visualization_sandbox.runtime_failed", {
                  safe: { sandboxId: np },
                  sensitive: { errorName: a, errorMessage: n, errorStack: r },
                }),
                rK(t)))
            let s = Error(n ?? "Inline visualization failed")
            if (((s.name = a ?? "InlineVisualizationError"), "visualization" === ei)) {
              ;((w = s), r0() || aU({ fragment: y, failure: s }))
              return
            }
            W(
              s,
              tv.CodexInlineVisualizationFailureReason.CODEX_INLINE_VISUALIZATION_FAILURE_REASON_SANDBOX_RUNTIME_ERROR,
            )
          },
          Y = (function ({
            downloadCapability: e,
            notifyImageCopied: t,
            frame: a,
            renderedFragment: r,
            getContext: l,
            isUnavailable: i,
            consumeNativeGesture: s,
            copyNativeChart: o,
          }) {
            function d() {
              if (i()) return
              let e = l()
              if (
                !a.ownerDocument.hidden &&
                e.fragment === r &&
                e.allowInteractions &&
                e.isActive &&
                !e.inert &&
                a.isConnected &&
                a === e.sandboxElement &&
                e.sandboxContainer?.contains(a) === !0
              )
                return e
            }
            function u() {
              let e = d()
              return (
                e?.isSandboxReady === !0 &&
                !a.inert &&
                e.sandboxDocumentState?.dashboardVisible === !0 &&
                !0 !== e.sandboxDocumentState.dashboardAnnotateMode
              )
            }
            function c(e) {
              let t = d(),
                n = t?.sandboxDocumentState
              return t?.isSandboxReady !== !0 ||
                a.inert ||
                n?.dashboardVisible !== !0 ||
                !0 !== n.dashboardSourcePanel ||
                !0 !== n.dashboardSourcesOpen ||
                n.dashboardSourcesKey !== e ||
                !0 === n.dashboardAnnotateMode
                ? void 0
                : t.onDashboardSourcesGuestAction
            }
            function p(e) {
              let t = d(),
                n = t?.sandboxDocumentState
              return (
                t?.isSandboxReady === !0 &&
                !a.inert &&
                n?.dashboardVisible === !0 &&
                n.dashboardTextSession === e.session &&
                null != t.onDashboardTextEdits &&
                (e.load ? !0 === n.dashboardEditMode : t.onDashboardTextEdits(e))
              )
            }
            return (r, h) => {
              if ("__codex_dashboard_copy_image__" === r)
                return (async function (n) {
                  let r = nQ.safeParse(n)
                  if (!r.success || r.data.capability !== e || !u()) return nY()
                  let { blob: l } = r.data,
                    i = !1
                  try {
                    if (null != o) {
                      let e = new Uint8Array(await l.arrayBuffer())
                      i = u() && (await o(e)) === !0
                    } else
                      (await (0, S.qZ)(a, null)) &&
                        u() &&
                        (await navigator.clipboard.write([new ClipboardItem({ "image/png": l })]), (i = !0))
                  } catch {
                    return { structuredContent: { copied: !1 }, content: [] }
                  }
                  return i ? (t(), { structuredContent: { copied: !0 }, content: [] }) : nY()
                })(h)
              if ("__codex_dashboard_sources__" === r) {
                let e = S.A$.safeParse(h)
                if (!e.success) return nY()
                let t = c(e.data.key)
                if (null == t) return nY()
                let r = e.data
                return "load" === r.action
                  ? ("highlighter" === r.asset
                      ? n
                          .e(543796)
                          .then(() => n("VUgp"))
                          .then(({ loadDashboardHighlighter: e }) => ({ script: e() }))
                      : n
                          .e(460101)
                          .then(() => n("Zjz9"))
                          .then(({ loadDashboardSourcesGuest: e }) => e())
                    ).then((e) => (c(r.key)?.(r) !== !0 ? nY() : { structuredContent: e, content: [] }))
                  : "ready" === r.action
                    ? new Promise((e) => {
                        ;(0, nA.n)(window, e)
                      }).then(() => (c(r.key)?.(r) === !0 ? {} : nY()))
                    : "refresh" === r.action
                      ? (0, S.qZ)(a, s).then((e) => (e && c(r.key)?.(r) === !0 ? {} : nY()))
                      : t(r)
                        ? Promise.resolve({})
                        : nY()
              }
              if ("__codex_dashboard_source_demand__" === r || "__codex_dashboard_refresh__" === r) {
                let e = d(),
                  t = e?.sandboxDocumentState,
                  n = e?.dashboardBindings
                if (
                  t?.dashboardVisible !== !0 ||
                  e?.isSandboxReady !== !0 ||
                  a.inert ||
                  null == e.dashboardSources ||
                  null == n
                )
                  return nY()
                if ("__codex_dashboard_refresh__" === r) {
                  let t = n1.safeParse(h)
                  return t.success
                    ? Promise.resolve({
                        structuredContent: { requested: e.dashboardSources.requestDashboardRefresh(t.data.name) },
                        content: [],
                      })
                    : nY()
                }
                let l = n0.safeParse(h)
                return l.success && l.data.names.every((e) => Object.hasOwn(n, e))
                  ? (e.dashboardSources.setDashboardDemand(l.data.names), Promise.resolve({}))
                  : nY()
              }
              if ("__codex_dashboard_text_edits__" === r) {
                let e = nX.safeParse(h)
                return e.success && p(e.data)
                  ? e.data.load
                    ? n
                        .e(569669)
                        .then(() => n("a2lN"))
                        .then(({ dashboardTextAssets: t }) =>
                          p(e.data) ? { structuredContent: t, content: [] } : nY(),
                        )
                    : Promise.resolve({})
                  : nY()
              }
              if ("__codex_dashboard_layout_change__" === r) {
                let e = d(),
                  t = e?.sandboxDocumentState,
                  n = n_.I.safeParse(h)
                return e?.isSandboxReady !== !0 ||
                  a.inert ||
                  t?.dashboardVisible !== !0 ||
                  !0 !== t.dashboardEditMode ||
                  !n.success ||
                  n.data.resetKey !== t.dashboardLayoutResetKey ||
                  e.onDashboardLayoutChange?.(n.data.layout) !== !0
                  ? nY()
                  : Promise.resolve({})
              }
              if ("__codex_dashboard_source_tab_labels__" === r) {
                let e = d(),
                  t = e?.sandboxDocumentState,
                  n = S.ou.safeParse(h)
                return t?.dashboardVisible === !0 &&
                  !0 === t.dashboardSourcesOpen &&
                  e?.onDashboardTabLabels != null &&
                  n.success
                  ? (e.onDashboardTabLabels(n.data.labels), Promise.resolve({}))
                  : nY()
              }
              if (r === S.DS)
                return (0, S.hG)({
                  args: h,
                  frame: a,
                  consumeNativeGesture: s,
                  getHandler: () => {
                    let e = d(),
                      t = e?.sandboxDocumentState
                    return !a.inert && t?.dashboardSourcePanel === !0 && (0, S.Z_)(t)
                      ? e?.onDashboardSourceInspection
                      : void 0
                  },
                }).then((e) => (e ? {} : nY()))
              if (r !== nn.g) return
              if (i()) return nY()
              let f = l(),
                m = f.onDashboardAnnotation
              if (null == m) return
              let g = nz.safeParse(h)
              if (!g.success) return
              if (!d() || !f.isSandboxReady) return nY()
              let b = f.sandboxDocumentState
              if ("dashboard-comment-positions" === g.data.type) {
                let e = a.parentElement,
                  t = b?.dashboardCommentAnchors,
                  { positions: n, revision: r } = g.data,
                  { clientWidth: l, clientHeight: i } = a
                return !e ||
                  !Array.isArray(t) ||
                  b?.dashboardVisible === !1 ||
                  r !== b?.dashboardCommentRevision ||
                  n.length > t.length ||
                  new Set(n.map(({ index: e }) => e)).size !== n.length ||
                  n.some(({ index: e, x: n, y: a }) => e >= t.length || n < 0 || n > l || a < 0 || a > i)
                  ? nY()
                  : (m({ ...g.data, host: e }), Promise.resolve({}))
              }
              if (b?.dashboardAnnotateMode !== !0) return nY()
              if ("dashboard-escape" === g.data.type) m(null)
              else {
                let e = (function (e, t) {
                  let n = t.parentElement
                  if (null == n) return null
                  let a = () => {
                      var n, a, r
                      let l, i, s, o, d, u, c, p, h
                      return (
                        (n = t),
                        (a = e.rect),
                        (r = e.point),
                        (l = n.getBoundingClientRect()),
                        (i = n.clientWidth > 0 ? l.width / n.clientWidth : 1),
                        (s = n.clientHeight > 0 ? l.height / n.clientHeight : 1),
                        (o = l.left + a.x * i),
                        (d = l.top + a.y * s),
                        (u = Math.max(0, l.left, o)),
                        (p = new DOMRect(
                          u,
                          (c = Math.max(0, l.top, d)),
                          Math.max(0, Math.min(window.innerWidth, l.right, o + a.width * i) - u),
                          Math.max(0, Math.min(window.innerHeight, l.bottom, d + a.height * s) - c),
                        )),
                        (h =
                          null == r
                            ? { x: p.right, y: p.top }
                            : {
                                x: Math.max(u, Math.min(p.right, l.left + r.x * i)),
                                y: Math.max(c, Math.min(p.bottom, l.top + r.y * s)),
                              }),
                        { rect: p, point: h }
                      )
                    },
                    r = { contextElement: n, getBoundingClientRect: () => a().rect, getEditorPoint: () => a().point },
                    { width: l, height: i } = r.getBoundingClientRect()
                  return l > 0 && i > 0
                    ? {
                        target: e.target,
                        anchor: r,
                        ...(e.tracking && { tracking: !0 }),
                        ...(e.additional && !e.tracking && { additional: !0 }),
                      }
                    : null
                })(g.data, a)
                if (null == e) return nY()
                m(e)
              }
              return Promise.resolve({})
            }
          })({
            notifyImageCopied: rv,
            downloadCapability: O,
            frame: ns,
            renderedFragment: y,
            getContext: rQ,
            isUnavailable: () => null != tl || f.signal.aborted,
            copyNativeChart:
              eg === u.cS ? (e) => t4.appServices?.mcpAppSandbox?.copyDashboardChart((0, t0.fI)(np, ns), e) : null,
            consumeNativeGesture:
              eg === u.cS ? () => t4.appServices?.mcpAppSandbox?.consumeUserGesture((0, t0.fI)(np, ns)) : null,
          }),
          Z = {
            hostApiHandlers: {
              notifyAppBlockMessage:
                tn || tl
                  ? (e) => {
                      let t = b?.handleMessage(e)
                      tl &&
                        (t
                          ? tl.record(ti, "interaction", { method: "AppBlock.bind", payload: e })
                          : (tl.hostRequest(ti, "AppBlock.notifyAppBlockMessage", [e]),
                            tl.markUnsupported("AppBlock request did not match a binding callback")))
                    }
                  : void 0,
              callMcp: (...e) => (tl?.hostRequest(ti, "WebSandbox.callMcp", e), nY()),
              callTool: (n, i) => {
                if ("__codex_component_rendered__" === n) {
                  if (f.signal.aborted) return Promise.resolve({})
                  let t = ay.safeParse(i).data
                  return (
                    e$.current || null != eW.current || (eW.current = t),
                    t?.componentCategory === "chart" &&
                      "data-analytics" === t.componentProducer &&
                      e?.onDataChartRendered?.(),
                    Promise.resolve({})
                  )
                }
                if (null != l && n === l)
                  return f.signal.aborted || !rw.current ? nY() : (e?.onPrintRequested?.(), Promise.resolve({}))
                if ("__codex_dashboard_painted__" === n)
                  return (null != r && (clearTimeout(r), (R = !1), q()), Promise.resolve({}))
                if (n === aM.Uf)
                  return (
                    (C = !0),
                    clearTimeout(a),
                    e?.onDocumentReady?.(),
                    e?.onReady("running_code"),
                    null != z && $(z.height, z.width),
                    Promise.resolve({})
                  )
                if (tl && (n === nn.g || n === aM.Pi)) return (tl.hostRequest(ti, "WebSandbox.callTool", [n, i]), nY())
                let s = Y(n, i)
                if (null != s) return s
                if (n === nn.g) return f.signal.aborted ? nY() : (nf.current?.handleMessage(i) ?? nY())
                if (n === aM.Pi) {
                  let e = nJ.safeParse(i)
                  if (!t || !e.success || e.data.capability !== O) return nY()
                  if (eg === u.cS) {
                    let t = t4.appServices?.mcpAppSandbox
                    return null == t
                      ? nY()
                      : t
                          .consumeUserGesture((0, t0.fI)(np, ns))
                          .then((t) => (!t || f.signal.aborted ? nY() : ry(e.data.blob, e.data.name)))
                  }
                  return ry(e.data.blob, e.data.name)
                }
                if (
                  (tl && (n === aM.dF || n === aM.n_) && tl.record(ti, "interaction", { method: n, args: i }),
                  n === aM.dF)
                ) {
                  let { method: e } = nV.parse(i)
                  return (rS(e), Promise.resolve({}))
                }
                if (n === aM.n_) return (r_(nq.parse(i)), nN(null), Promise.resolve({}))
                if (n === aM._G) {
                  let e = n$.safeParse(i)
                  return rA && e.success ? (rM(e.data), Promise.resolve({})) : nY()
                }
                if (n === aM.Tg) {
                  let e = nW.safeParse(i)
                  return (e.success && rU(e.data.key), Promise.resolve({}))
                }
                if (n === aM.j3) {
                  let e = nB.safeParse(i)
                  return f.signal.aborted || !e.success ? nY() : (rC(e.data, B), Promise.resolve({}))
                }
                if (n === aM.kr) {
                  let e = nU.safeParse(i)
                  return e.success ? ((j = !0), $(e.data.height, e.data.width), Promise.resolve({})) : nY()
                }
                return n !== aM.$t
                  ? (tl &&
                      (tl.hostRequest(ti, "WebSandbox.callTool", [n, i]),
                      tl.markUnsupported("Unknown AppBlock host request")),
                    nY())
                  : (K(i), Promise.resolve({}))
              },
              notifyBackgroundColor: () => {},
              notifyEnvironmentError: K,
              notifyIntrinsicHeight: (e) => {
                if (j) return
                let t = nO.dn.safeParse(e)
                t.success && $(t.data, null)
              },
              notifyIntrinsicWidth: () => {},
              notifyNavigation: () => {},
              notifySecurityPolicyViolation: (e) => {
                tl &&
                  (tl.record(ti, "state", { kind: "sandbox_csp_violation", payload: e }),
                  tl.markUnsupported("Blocked sandbox request has no completion evidence"))
              },
              openExternal: (e) => {
                tl
                  ? tl.hostRequest(ti, "WebSandbox.openExternal", [e])
                  : t &&
                    (function ({
                      payload: e,
                      sandboxId: t,
                      sandboxElement: n,
                      scheme: a,
                      signal: r,
                      openResource: l,
                      openExternal: i,
                    }) {
                      let s = (function (e) {
                        let t = t0.eL.safeParse(e)
                        if (!t.success) return null
                        let { href: n } = t.data,
                          a = new URL(n),
                          r = a.search.slice(1).split("&"),
                          l = r.filter(
                            (e) => new URLSearchParams(e).keys().next().value?.toLowerCase() !== "utm_source",
                          )
                        return (
                          l.length !== r.length && ((a.search = l.join("&")), (n = a.href)),
                          {
                            href: n,
                            url: a,
                            openAppAction: (function (e) {
                              if ("https://chatgpt.com" !== e.origin || null == (0, aR.ue)(az, e.pathname)) return null
                              let t = (0, tk.H_$)(e.searchParams)
                              return null == t ? null : new URL(t)
                            })(a),
                          }
                        )
                      })(e)
                      if (null == s) return
                      let o =
                        a === u.cS
                          ? t4.appServices?.mcpAppSandbox?.consumeUserGesture((0, t0.fI)(t, n))
                          : Promise.resolve(!0)
                      null != o &&
                        o
                          .catch(() => !1)
                          .then((e) =>
                            !e || r.aborted || l(s.href)
                              ? null
                              : (async function ({ href: e, url: t, openAppAction: n }, a) {
                                  let r = n ?? ("codex:" === t.protocol ? t : null)
                                  if (null == r) return (0, aP.p)(e).catch(() => !1)
                                  let l =
                                    (!r.searchParams.has("threadAccess") && (0, tk.kh9)(r)) ||
                                    (await t4.appServices?.visualizations
                                      ?.isNavigationOnlyLink(n?.href ?? e)
                                      .catch(() => !1)) === !0
                                  return l && null != n ? (0, aP.p)(e, a).catch(() => !1) : l
                                })(s, r),
                          )
                          .then((e) => {
                            null == e ||
                              r.aborted ||
                              i(s.href, e, s.openAppAction?.searchParams.get("browserUrl") ?? null)
                          })
                    })({
                      payload: e,
                      sandboxId: np,
                      sandboxElement: ns,
                      scheme: eg,
                      signal: f.signal,
                      openResource: rV,
                      openExternal: rB,
                    })
              },
              requestDisplayMode: (e) =>
                tl ? (tl.hostRequest(ti, "WebSandbox.requestDisplayMode", [e]), { mode: "inline" }) : rD(e),
              sendFollowUpMessage: (e) =>
                tl ? (tl.hostRequest(ti, "WebSandbox.sendFollowUpMessage", [e]), nY()) : rj(e, f.signal),
              sendInstrument: (e) => {
                let t = nK.safeParse(e)
                t.success &&
                  "code-preview" === ei &&
                  (0, t3.yy)(eM, tb.Zuf, {
                    category: t.data.label,
                    previewHost: "apps",
                    previewLanguage: o,
                    startMode: d ?? "visible",
                  })
              },
              updateWidgetState: (e, n) => {
                if (tl) return (tl.hostRequest(ti, "WebSandbox.updateWidgetState", [e, n]), { ok: !1, retryable: !1 })
                let a = rH(),
                  r = null == L ? F : a?.widgetId
                if (!t || (a?.modelContentOnly === !0 && !rw.current) || f.signal.aborted || e !== r)
                  return { ok: !1, retryable: !1 }
                if (null != L) {
                  if (null == a || (a.transportId ?? a.widgetId) !== r$) return { ok: !1, retryable: !1 }
                  let e = (0, nt.Lj)(n)
                  if (!e.ok) return { ok: !1, code: e.reason, retryable: !1 }
                  if (a.modelContentOnly && !Object.hasOwn(n ?? {}, "modelContent"))
                    return a.updatePrivate &&
                      !rQ().inert &&
                      Object.hasOwn(n ?? {}, "privateContent") &&
                      rw.current &&
                      !document.hidden
                      ? a
                          .updatePrivate(e.state.privateContent)
                          .then((e) => (e ? { ok: !0 } : { ok: !1, code: "storage_unavailable", retryable: !1 }))
                      : { ok: !1, code: "invalid_state", retryable: !1 }
                  let t = !0 === a.modelContentOnly ? { modelContent: e.state.modelContent } : e.state
                  return a.update(t) ? void 0 : { ok: !1, code: "storage_unavailable", retryable: !1 }
                }
                if (null == D) return { ok: !1, retryable: !1 }
                let l = (0, nt.h0)(D, n)
                if (!l.ok) return { ok: !1, code: l.reason, retryable: !1 }
                0 === T && (i = eM.get(nt.J1, D))
              },
            },
            onSkybridgeCacheState: (e) => {
              h?.mark(`skybridge_cache_${e}`, { traceAttributes: { "webview.skybridge_cache_state": e } })
            },
            origin: s,
            sandboxId: np,
            signal: f.signal,
            sourceUrl: nh,
            webview: no,
          },
          Q = ru()
        return (
          (e = e6?.onRunStart({ content: Q?.html ?? y, isStreaming: null != Q, signal: f.signal })),
          t && !tl && e?.onPrintRequested != null && (l = `__codex_html_preview_print_${crypto.randomUUID()}`),
          (null == nd ? (0, t0.DC)(Z) : nd.activate(Z))
            .then(async (n) => {
              let a
              if (f.signal.aborted) return
              ;(h?.mark("sandbox_ready"),
                (g = n),
                eg === u.cS && eM.set(ap._q, !0),
                tn &&
                  (ro.current = b =
                    (function ({ getState: e, sandboxApi: t, signal: n }) {
                      let a,
                        r = crypto.randomUUID(),
                        l = o(),
                        i = l,
                        s = Promise.resolve()
                      function o() {
                        let { bind: t } = e(),
                          { values: n, callbacks: a } = nj(t)
                        return {
                          protocol: "app-block-messenger",
                          version: 1,
                          bridgeId: r,
                          bindings: n,
                          callbacks: [...a.keys()],
                        }
                      }
                      function d(e = !1) {
                        s = s
                          .then(async () => {
                            if (n.aborted) return
                            let a = o()
                            ;(!e && G()(a, i)) ||
                              (await t.setAdditionalGlobals({ additionalGlobals: { __appBlockMessenger: a } }), (i = a))
                          })
                          .catch((e) => {
                            n.aborted ||
                              t9.v.warning("app_block.binding_update_failed", { safe: {}, sensitive: { error: e } })
                          })
                      }
                      return (
                        n.addEventListener("abort", () => clearTimeout(a), { once: !0 }),
                        {
                          initialBridge: l,
                          sandboxApi: t,
                          sync: d,
                          handleMessage: function (t) {
                            if (n.aborted) return !1
                            let l =
                                nI(t) &&
                                "app-block-messenger" === t.protocol &&
                                1 === t.version &&
                                t.bridgeId === r &&
                                "binding:call" === t.type &&
                                "string" == typeof t.name &&
                                nx.test(t.name) &&
                                Array.isArray(t.args) &&
                                nw(t.args) &&
                                nk(t.args)
                                  ? {
                                      protocol: "app-block-messenger",
                                      version: 1,
                                      bridgeId: r,
                                      type: "binding:call",
                                      name: t.name,
                                      args: structuredClone(t.args),
                                    }
                                  : null,
                              { bind: i, onInteraction: s } = e()
                            if (null == l) return !1
                            let o = nj(i).callbacks.get(l.name)
                            if (null == o) return !1
                            let u = () => {
                              n.aborted || (clearTimeout(a), (a = setTimeout(() => d(!0), 0)))
                            }
                            try {
                              ;(null != s && s(), Promise.resolve(o(...l.args)).then(u, u))
                            } catch {
                              u()
                            }
                            return !0
                          },
                        }
                      )
                    })({ getState: rd, sandboxApi: n, signal: f.signal })))
              let r = ec?.updateHtml
              null != r &&
                (e7.current = (function ({
                  sandboxApi: e,
                  updateHtml: t,
                  signal: n,
                  hasFailed: a,
                  renderRun: r,
                  onComplete: l,
                  onError: i,
                }) {
                  let s = Promise.resolve(),
                    o = !1,
                    d = null,
                    u = (u) => {
                      s = s.then(async () => {
                        if (!(n.aborted || a()) && !o && d === u) {
                          if (document.hidden) {
                            ;((d = null), c.cancel())
                            return
                          }
                          try {
                            await t(e, u)
                          } catch (e) {
                            if (n.aborted) return
                            ;((o = !0), c.cancel(), i(e instanceof Error ? e : Error("Sandbox stream update failed")))
                            return
                          }
                          !(n.aborted || a()) && (r?.onContentUpdated(u), u.isFinal && ((o = !0), l(u.html)))
                        }
                      })
                    },
                    c = n5()(u, 100)
                  return (
                    n.addEventListener("abort", () => c.cancel(), { once: !0 }),
                    {
                      api: e,
                      pause() {
                        ;((d = null), c.cancel())
                      },
                      update(e) {
                        a() ||
                          o ||
                          d?.isFinal === !0 ||
                          (!e.isFinal && d?.html === e.html) ||
                          ((d = e), e.isFinal ? (c.cancel(), u(e)) : c(e))
                      },
                    }
                  )
                })({
                  sandboxApi: n,
                  updateHtml: r,
                  signal: f.signal,
                  hasFailed: () => k,
                  renderRun: e,
                  onComplete: (e) => {
                    ;((N = !0), H(), rc(e))
                  },
                  onError: (e) => {
                    W(
                      e,
                      tv.CodexInlineVisualizationFailureReason
                        .CODEX_INLINE_VISUALIZATION_FAILURE_REASON_SANDBOX_RUNTIME_ERROR,
                      e.name,
                      "stream_update",
                    )
                  },
                }))
              let s = rg(ns),
                o = rp(),
                d = eD.current,
                c = o?.state === "ready" ? o.bindings : void 0
              R = !0 === rh() && Object.values(c ?? {}).some((e) => "file" === e.type)
              let p = (0, ap.aX)(ns, s),
                m = L && rH()
              for await (let r of ((i = D && eM.get(nt.J1, D)),
              (0, nO.bN)({
                appBlockMessenger: b?.initialBridge,
                allowAnnotations: tt,
                allowInteractions: t,
                disableExternalNavigation: ts,
                document: ec,
                documentState: rX(),
                dataBindings: null != o ? (c ?? {}) : void 0,
                getInitialDashboardData: () => {
                  let e = rQ()
                  return r0() && null != d && e.dashboardSources === d && e.sandboxElement === ns && e.fragment === y
                    ? (0, v.tg)(n, d.getInitialDashboardUpdates())
                    : null
                },
                waitForDashboardPaint: R,
                canExpand: rm(),
                printRequestTool: l,
                downloadCapability: t ? O : void 0,
                fragment: o?.fragment ?? y,
                locale: P,
                lockDocumentOverflow: "live" === ek,
                forwardWheel: rA,
                maxHeight: 1e4,
                maxWidth: p,
                sandboxApi: n,
                signal: f.signal,
                styles: "code-preview" === ei ? "" : void 0,
                styleVariables: s,
                widgetId: m?.widgetId ?? F,
                widgetState: i ?? m?.state ?? null,
                widgetStatePersistence: U,
              }))) {
                if (tr) {
                  let e = nH.safeParse(r)
                  if (e.success) {
                    let { name: t, message: n } = e.data.error
                    a = (t && !n.startsWith("Uncaught ") && !n.startsWith(`${t}:`) ? `${t}: ${n}` : n).slice(0, 512)
                  }
                }
                let t = nG.safeParse(r)
                ;(t.success &&
                  (t.data.wasFatalError
                    ? W(
                        w ?? Error("Inline visualization failed while running", { cause: a }),
                        tv.CodexInlineVisualizationFailureReason
                          .CODEX_INLINE_VISUALIZATION_FAILURE_REASON_SANDBOX_RUNTIME_ERROR,
                        "fatal_runtime_error",
                      )
                    : (C && e?.onReady("run_complete"), e?.onComplete())),
                  !A &&
                    t0._e.safeParse(r).success &&
                    ((A = n), null == Q && H(), tD(n), q(), C && e?.onReady("running_code")))
              }
              f.signal.aborted ||
                A ||
                W(
                  w ?? Error("Inline visualization failed before rendering"),
                  tv.CodexInlineVisualizationFailureReason
                    .CODEX_INLINE_VISUALIZATION_FAILURE_REASON_SANDBOX_INITIALIZATION_FAILED,
                )
            })
            .catch((e) => {
              if (!f.signal.aborted) {
                let t = e instanceof Error && "TimeoutError" === e.name
                if ((t && h?.fail("timeout"), !eY && (t || (null != nd && null == g)))) {
                  ;(t || h?.fail("load_failed"), (e0.current = m), f.abort(), eX(!0), eZ(!0))
                  return
                }
                ;(t9.v.warning("visualization_sandbox.init_failed", {
                  safe: { errorName: e instanceof Error ? e.name : "UnknownError" },
                  sensitive: { errorMessage: e instanceof Error ? e.message : String(e) },
                }),
                  W(
                    (0, aE.H)(e, null == g && r0()),
                    t
                      ? tv.CodexInlineVisualizationFailureReason
                          .CODEX_INLINE_VISUALIZATION_FAILURE_REASON_SANDBOX_TIMEOUT
                      : tv.CodexInlineVisualizationFailureReason
                          .CODEX_INLINE_VISUALIZATION_FAILURE_REASON_SANDBOX_INITIALIZATION_FAILED,
                  ))
              }
            }),
          () => {
            ;(f.abort(),
              (eW.current = void 0),
              rI(),
              rE(null),
              clearTimeout(a),
              clearTimeout(r),
              ro.current === b && (ro.current = null),
              e7.current?.api === g && (e7.current = null),
              h?.abort("navigation_away"),
              eG.current === h && (eG.current = null),
              (rJ.current = null),
              tD((e) => (e === g ? null : e)),
              null != nd
                ? nd.dispose()
                : (null != g && aD(g.requestMcpAppsResourceTeardown({ timeoutMs: 500 })), no.removeAttribute("src")))
          }
        )
      }, [tt, t, o, d, tl, ti, y, rA, rv, eY, ts, tn, tr, P, nd, ei, e6, ec, ns, no, np, nu, eg, eM, nh, ek, r$]),
        (0, r.useEffect)(() => {
          let e = ro.current
          e?.sandboxApi === tO && e.sync()
        }, [eo, tO]),
        (0, r.useEffect)(() => {
          if (null == tO || null == ep) return
          let e = N?.dashboardPageId != null,
            t = () => {
              aD(
                tO.setAdditionalGlobals({
                  additionalGlobals: {
                    sandboxDocumentState: ep,
                    ...(e
                      ? { dashboardSourceDemandReady: A && aK && !M && "visible" === document.visibilityState }
                      : {}),
                  },
                }),
              )
            }
          if ((t(), e))
            return (
              document.addEventListener("visibilitychange", t),
              () => document.removeEventListener("visibilitychange", t)
            )
        }, [N?.dashboardPageId, M, A, aK, tO, ep]),
        (0, r.useEffect)(() => {
          rJ.current?.(rG)
        }, [tO, eS?.widgetId, rG]),
        (0, r.useEffect)(() => {
          let e = e7.current
          if (e?.api !== tO || null == eh) return
          let t = () => {
            !A || document.hidden ? e.pause() : e.update(eh)
          }
          return (
            t(),
            document.addEventListener("visibilitychange", t),
            () => document.removeEventListener("visibilitychange", t)
          )
        }, [A, tO, eh]),
        (0, r.useEffect)(() => {
          if (!A || null == tO || null == ns || (n3 && (null == n9 || !n9.isConnected))) return
          let e = (0, ap.Po)({
            sandboxElement: ns,
            contentBounds: rs ? eU.current : null,
            getStyleVariables: () => rg(ns),
            onSize: (e, t, n) => {
              ;(aD(
                (0, nO.I9)({
                  canExpand: e9,
                  contentWidth: e,
                  displayMode: ai,
                  locale: P,
                  maxHeight: 1e4,
                  sandboxApi: tO,
                  styleVariables: t,
                  theme: (0, nO.Mk)(),
                }),
              ),
                n && rb(e))
            },
          })
          return (ec?.updateDisplayMode != null && aD(ec.updateDisplayMode(tO, ai)), e)
        }, [e9, ai, A, n3, P, n9, e5, rs, ri, tO, ec, ns, rl, ek]))
      let r1 = () => (0, ap.jX)(np, ns, n3 ? eB.current : eU.current),
        r2 = (0, X.K)(async () => {
          let e = t4.appServices?.visualizations?.captureImage,
            t = r1()
          if (!aY || null == e || null == t) throw Error("Visualization image is unavailable")
          return e(t)
        }),
        r5 = (0, X.K)(() => {
          let e = null == ey ? null : (0, tk.JXB)(ey),
            t =
              null == e || null == _ || null == eI
                ? void 0
                : eM.get(tE.M, { hostId: _, threadId: e })?.find((e) => eM.get(tE.RN, e) === eI),
            n = null == t ? null : (0, tE.od)(eM, t)
          ;(0, tS.l)(eM, {
            action: tx.CodexVisualContentAction.CODEX_VISUAL_CONTENT_ACTION_COPY_AS_IMAGE,
            inputMessageId: null == n ? void 0 : (0, tK.yR)(n),
            messageId: null == n ? void 0 : (0, tK.Sv)(n),
            surface: tx.CodexVisualContentSurface.CODEX_VISUAL_CONTENT_SURFACE_INLINE_VISUALIZATION,
            threadId: ey,
            turnId: eI,
          })
          let a = t4.appServices?.visualizations?.copyImage,
            r = r1()
          null != a &&
            null != r &&
            a(r).then(rv, () => {
              eM.get(tG.Id).danger(
                ez.formatMessage({
                  id: "codex.visualization.copyImageFailure",
                  defaultMessage: "Unable to copy visualization as image",
                }),
                { errorAnalytics: { toastId: "codex.visualization.copyImageFailure" } },
              )
            })
        }),
        r3 = aY && "code-preview" !== ei && "inline" === ek,
        r4 = r3 && t4.appServices?.visualizations?.copyImage != null,
        r6 = r3 && t4.appServices?.visualizations?.captureImage != null,
        r7 = aY && e9,
        r8 = (0, X.K)(() => rT(!0))
      ;(0, r.useImperativeHandle)(
        e,
        () =>
          r4 || r6 || r7
            ? { captureImage: r6 ? r2 : void 0, copyAsImage: r4 ? r5 : void 0, expand: r7 ? r8 : void 0 }
            : null,
        [r6, r4, r7, r2, r5, r8],
      )
      let r9 = () => {
          ;(async () => {
            if (!re) {
              if (null == y || null == ey) return
              let { publishVisualizationToSites: e } = await n.e(46619).then(() => n("P98G"))
              return e({ scope: eM, file: f, fragment: y, hostId: _, intl: ez, threadId: ey })
            }
            if (null == ra || null == rn) return
            let e = eM.get(tR.kf),
              t = eM.get(tR.chatGptAuthenticatedAccountId$),
              a = eM.get(tR.o8)
            if ("loaded" !== e.status || null == t || null == a) return
            let { shareVisualizationToSites: r } = await Promise.all([n.e(992177), n.e(873597)]).then(() => n("UPPB"))
            if (eM.get(t6.JW, "4070967303") && eM.get(tR.chatGptAuthenticatedAccountId$) === t && eM.get(tR.o8) === a)
              return r({
                scope: eM,
                file: f,
                fragment: ra,
                intl: ez,
                source: rn,
                desiredAccessMode: "workspace" === e.structure ? "workspace_all" : void 0,
              })
          })().catch((e) => {
            ;(t9.v.warning("visualization_sites_handoff.failed", {
              safe: { errorName: e instanceof Error ? e.name : "UnknownError" },
            }),
              eM
                .get(tG.Id)
                .danger(
                  re
                    ? ez.formatMessage({
                        id: "codex.visualization.shareFailure",
                        defaultMessage: "Unable to share visualization",
                      })
                    : ez.formatMessage({
                        id: "codex.visualization.publishToSitesFailure",
                        defaultMessage: "Unable to send visualization to Sites",
                      }),
                  { errorAnalytics: { toastId: "codex.visualization.publishToSitesFailure" } },
                ))
          })
        },
        le = m || "code-preview" === ei,
        lt = (aX || a1) && ev?.height == null ? "auto" : nE + e5,
        ln = (0, I.m7)(N)
      ;(le ? (lt = "100%") : ev?.fillContainer && (lt = `calc(100% + ${e5}px)`),
        (0, r.useEffect)(() => {
          "app-block" === ei &&
            tl?.record(ti, "state", {
              kind: "app_block",
              appBlockId: ef,
              previewId: ef,
              code: y,
              isReady: aK,
              hasFailed: aW,
              isStreaming: e4,
            })
        }, [tl, ti, y, ef, aK, aW, e4, ei]),
        tr && (eA = aW ? "failed" : aK ? "ready" : "pending"))
      let la = () => {
          ;(ar(null), aL(null), aU(null), (eq.current = !1), (e0.current = null), eZ(!1), e2((e) => e + 1))
        },
        lr =
          eb && !aV && "visualization" === ei && null != aq
            ? (0, a.jsx)(
                au.i,
                {
                  failure: aq,
                  portalContainer: n3 ? eT.current : void 0,
                  allowReload: null != y,
                  severity: null == aC ? "warning" : "error",
                  onReload: null == y ? void 0 : la,
                  onFix: rr ? rN : void 0,
                },
                "issue",
              )
            : null
      return (0, a.jsxs)(a.Fragment, {
        children: [
          (0, a.jsx)(tZ.McpAppFollowUpConfirmationDialog, {
            confirmation:
              A && null != am
                ? { context: am.context, onCancel: ad, onConfirm: ag, prompt: am.prompt, title: am.title }
                : null,
          }),
          (0, a.jsx)(ac, {
            url: A ? a$ : null,
            browserDestination: ax?.browserDestination,
            onCancel: () => av(null),
            onConfirm: () => {
              null != a$ && (av(null), rL(a$))
            },
          }),
          aH ? (0, a.jsx)(tT, { isActive: A, isStreaming: aG, title: eu }) : null,
          (0, a.jsxs)("div", {
            ref: a7 ? (e) => (0, tU.bh)(eM, a7, e) : void 0,
            "data-app-block-preview": tr ? "true" : void 0,
            "data-internal-render-app-block-state": eA,
            "data-internal-render-app-block-error":
              "failed" === eA && aC
                ? ("string" == typeof aC.cause ? aC.cause : `${aC.name}: ${aC.message}`).slice(0, 512)
                : void 0,
            "data-app-block-ready-timeout":
              tr &&
              aW &&
              eH.current ===
                tv.CodexInlineVisualizationFailureReason.CODEX_INLINE_VISUALIZATION_FAILURE_REASON_SANDBOX_TIMEOUT
                ? "true"
                : void 0,
            className: (0, i.A)(
              "relative isolate",
              le || aX
                ? "h-full w-full"
                : "!-m-[var(--visualize-paint-gutter)] w-[calc(100%+var(--visualize-paint-gutter)*2)]",
              ln && "grid grid-cols-1 has-[[data-visualization-consent]]:overflow-y-clip",
              !le &&
                "inline" === ek &&
                ng &&
                ev?.height == null &&
                "motion-safe:transition-[height] motion-safe:duration-relaxed motion-safe:ease-out",
            ),
            style: {
              ...e3,
              ...(ep?.dashboardAnnotateMode === !0 && { "--cursor-interaction": tw.Gz }),
              height: ln ? void 0 : lt,
            },
            children: [
              (0, a.jsxs)("div", {
                ref: eT,
                className: (0, i.A)(
                  "relative h-full w-full",
                  a1 ? "flex min-h-12 flex-col" : "flow-root",
                  n3
                    ? "pointer-events-auto m-0 overflow-x-hidden overflow-y-auto overscroll-contain border-0 p-0"
                    : "overflow-hidden",
                  ln && "col-start-1 row-start-1",
                  aJ && "loading-shimmer-mask",
                ),
                style: ln ? { height: lt } : void 0,
                "aria-busy": aJ,
                role: "group",
                onPointerDown: n3 ? (e) => e.stopPropagation() : void 0,
                onKeyDown: (e) => {
                  n3 &&
                    !e.defaultPrevented &&
                    !e.altKey &&
                    !e.ctrlKey &&
                    !e.metaKey &&
                    !e.shiftKey &&
                    !e.nativeEvent.isComposing &&
                    (0, tJ.yw)(e.target) &&
                    ("ArrowLeft" === e.key || "ArrowRight" === e.key) &&
                    (e.preventDefault(), e.stopPropagation(), rF[e.key]?.())
                },
                children: [
                  n3
                    ? (0, a.jsx)("div", {
                        ref: eB,
                        className:
                          "pointer-events-none absolute inset-x-[var(--visualize-paint-gutter)] top-[var(--visualize-paint-gutter)]",
                        style: { height: as - e5 },
                        "data-visualization-content-bounds": !0,
                      })
                    : null,
                  a5 && (0, a.jsx)(ah.ql, { fallback: T, variant: ek }),
                  a0
                    ? (0, a.jsx)(au.H, {
                        variant: a1 ? "recovery" : "unavailable",
                        failure: aC ?? void 0,
                        indicator: aX ? lr : void 0,
                        allowReload: !0,
                        onReload: aZ && null != y ? la : void 0,
                      })
                    : null,
                  aJ
                    ? (0, a.jsx)("div", { className: "absolute inset-0 z-10 cursor-wait", "aria-hidden": "true" })
                    : null,
                  null != lr && !aX && (n3 || "live" === ek)
                    ? (0, a.jsx)("div", {
                        className:
                          "absolute end-2 top-2 z-40 mt-[var(--visualize-banner-inset,0px)] rounded-full bg-surface p-0.5",
                        onPointerDown: (e) => e.stopPropagation(),
                        children: lr,
                      })
                    : null,
                  eb && "visualization" !== ei && null != aC
                    ? (0, a.jsx)("div", {
                        className:
                          "pointer-events-none absolute inset-x-2 top-2 z-40 mt-[var(--visualize-banner-inset,0px)] flex justify-center",
                        children: (0, a.jsx)(au.H, {
                          failure: aC,
                          variant: ek,
                          onDismiss: () => aL(null),
                          onReload: la,
                          onFix: rr ? rN : void 0,
                        }),
                      })
                    : null,
                ],
              }),
              null != N
                ? (0, a.jsx)(
                    ne.m,
                    {
                      document: N,
                      livePanelThreadId: "chat_live" === h && "local" === _ && aY ? eP : null,
                      externalResourcesAllowed: R,
                      isActive: A,
                      onIdentityInvalidated: () => {
                        nr(!0)
                      },
                      sourcesRef: eD,
                      sandboxApi: na ? null : tO,
                      sandboxId: np,
                    },
                    (0, tf.D)(JSON.stringify([np, y, N.source, N.accountId, N.userId, N.requestUserId])),
                  )
                : null,
              ((aK && ("visualization" === ei || ("app-block" === ei && re))) || null != lr) && "inline" === ek
                ? (0, a.jsx)("div", {
                    ref: eU,
                    className: "pointer-events-none absolute inset-[var(--visualize-paint-gutter)] z-50",
                    style: { insetInline: ri },
                    hidden: !A || n3,
                    "data-visualization-content-bounds": !0,
                    children:
                      ex || null != lr
                        ? (0, a.jsx)(al, {
                            issueAction: lr,
                            showActions: ex && aK && !aW,
                            isExpanded: n3,
                            openMenu: nC,
                            isTouchMode: n4,
                            isVisible: at,
                            onCopyAsImage: r5,
                            onExpand: e9 ? () => rT(!0) : void 0,
                            onMenuOpenChange: nN,
                            onPublishToSites: rt ? r9 : void 0,
                            share:
                              re && rt && null != rn && null != ra ? { source: rn, file: f, fragment: ra } : void 0,
                          })
                        : null,
                  })
                : null,
              (0, a.jsx)(nc, {
                ref: nf,
                document: {
                  allowAnnotations: tt,
                  fragment: y,
                  sandboxId: np,
                  canExpand: e9,
                  locale: P,
                  presentation: ei,
                  mountId: ni?.id,
                  sourceUrl: nh,
                  variant: ek,
                },
                isActive: A,
                isPreviewOpen: n3,
                isVisible: aY && "inline" === ai,
                sandboxApi: tO,
                widgetStateIdentity: ej,
                onSubmit: (e) => rk(e, "annotation-controls"),
              }),
            ],
          }),
          n3 && null != y
            ? (0, a.jsx)(af.$, {
                onCloseAutoFocus: (e) => {
                  ;(e.preventDefault(), eU.current?.querySelector('button[aria-haspopup="dialog"]')?.focus())
                },
                ...es,
                src: "",
                alt: ew,
                modal: !1,
                open: !0,
                previewContent: (0, a.jsx)("div", {
                  ref: ae,
                  className: "relative flow-root min-h-0 w-full overflow-hidden",
                  style: { height: as },
                  "data-visualization-preview-viewport": !0,
                }),
                onOpenAutoFocus: (e) => {
                  null == es && document.activeElement === ns && e.preventDefault()
                },
                toolbarActions: [
                  {
                    ariaLabel: ez.formatMessage({
                      id: "codex.visualization.copyAsImage",
                      defaultMessage: "Copy as image",
                    }),
                    icon: (0, a.jsx)(z.I, { "aria-hidden": !1, asset: tI.r }),
                    onClick: r5,
                  },
                  ...(rt
                    ? [
                        {
                          ariaLabel: re
                            ? ez.formatMessage({
                                id: "codex.visualization.shareVisualization",
                                defaultMessage: "Share visualization\u2026",
                              })
                            : ez.formatMessage({
                                id: "codex.visualization.publishToSites",
                                defaultMessage: "Publish to Sites\u2026",
                              }),
                          icon: (0, a.jsx)(z.I, { "aria-hidden": !1, asset: ty.O }),
                          onClick: () => {
                            if (re)
                              try {
                                ;(0, t3.yy)(eM, tv.CodexInlineVisualizationShareClicked, {})
                              } catch {}
                            r9()
                          },
                        },
                      ]
                    : []),
                ],
                onOpenChange: rT,
              })
            : null,
        ],
      })
    }
    function aD(e) {
      e.catch(() => {})
    }
    var aL = n("b3Zw")
    function aF(e) {
      let t,
        n,
        i,
        o,
        d,
        u = (0, l.c)(12),
        { frameKey: c, rendererProps: p } = e,
        h = (0, s.gh)(b.u),
        f = (0, r.useId)(),
        m = (0, r.useRef)(null)
      return (
        u[0] !== c || u[1] !== f || u[2] !== h
          ? ((t = () => {
              let e = h.get(aL.vZ, c)
              return () => e.detach(f)
            }),
            (n = [h, c, f]),
            (u[0] = c),
            (u[1] = f),
            (u[2] = h),
            (u[3] = t),
            (u[4] = n))
          : ((t = u[3]), (n = u[4])),
        (0, r.useLayoutEffect)(t, n),
        u[5] !== c || u[6] !== f || u[7] !== p || u[8] !== h
          ? ((i = () => {
              m.current && h.get(aL.vZ, c).attach(f, m.current, p)
            }),
            (o = [h, c, f, p]),
            (u[5] = c),
            (u[6] = f),
            (u[7] = p),
            (u[8] = h),
            (u[9] = i),
            (u[10] = o))
          : ((i = u[9]), (o = u[10])),
        (0, r.useLayoutEffect)(i, o),
        u[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, a.jsx)("div", { className: "h-full w-full", ref: m })), (u[11] = d))
          : (d = u[11]),
        d
      )
    }
    var aU = n("HjmE"),
      aB = n("MBpz"),
      aV = n("sDfK")
    let aq = { Sandbox: aT, liveData: void 0 }
    function a$(e) {
      let t,
        n = (0, l.c)(4)
      if (null != e.sharedFrame && "u" > typeof Element && "function" == typeof Element.prototype.moveBefore) {
        let t
        return (
          n[0] !== e
            ? ((t = (0, a.jsx)(aF, { frameKey: e.sharedFrame.key, rendererProps: e })), (n[0] = e), (n[1] = t))
            : (t = n[1]),
          t
        )
      }
      return (
        n[2] !== e
          ? ((t = (0, a.jsxs)(a.Fragment, {
              children: [(0, a.jsx)(a.Fragment, { children: (0, a.jsx)(aW, { ...e, scheme: u.cS }) }), null],
            })),
            (n[2] = e),
            (n[3] = t))
          : (t = n[3]),
        t
      )
    }
    function aW(e) {
      let t,
        n,
        i,
        s,
        o,
        d = (0, l.c)(21)
      if (
        (d[0] !== e
          ? (({ embeddedActionsRef: t, embeddedHtml: n, showEmbeddedInlineActions: s, ...i } = e),
            (d[0] = e),
            (d[1] = t),
            (d[2] = n),
            (d[3] = i),
            (d[4] = s))
          : ((t = d[1]), (n = d[2]), (i = d[3]), (s = d[4])),
        null != n)
      ) {
        let e, l
        d[5] !== t || d[6] !== n || d[7] !== i || d[8] !== s
          ? ((e = (e) =>
              (0, a.jsx)(aH, { ...i, ...e, contents: n, embeddedActionsRef: t, showEmbeddedInlineActions: s })),
            (d[5] = t),
            (d[6] = n),
            (d[7] = i),
            (d[8] = s),
            (d[9] = e))
          : (e = d[9])
        let o = e
        if (null != i.embeddedDashboardSources) {
          let e,
            t = !1 !== i.isActive
          return (
            d[10] !== n ||
            d[11] !== i.embeddedDashboardSources ||
            d[12] !== i.embeddedFrameKey ||
            d[13] !== i.sandboxDocumentState ||
            d[14] !== o ||
            d[15] !== t
              ? ((e = (0, r.createElement)(
                  tl,
                  {
                    ...i.embeddedDashboardSources,
                    key: i.embeddedFrameKey,
                    html: n,
                    documentState: i.sandboxDocumentState,
                    active: t,
                  },
                  o,
                )),
                (d[10] = n),
                (d[11] = i.embeddedDashboardSources),
                (d[12] = i.embeddedFrameKey),
                (d[13] = i.sandboxDocumentState),
                (d[14] = o),
                (d[15] = t),
                (d[16] = e))
              : (e = d[16]),
            e
          )
        }
        return (d[17] !== o ? ((l = o()), (d[17] = o), (d[18] = l)) : (l = d[18]), l)
      }
      return (d[19] !== i ? ((o = (0, a.jsx)(aB.C, { ...i, runtime: aq })), (d[19] = i), (d[20] = o)) : (o = d[20]), o)
    }
    function aH(e) {
      let t,
        n,
        o,
        u,
        p,
        h,
        f,
        m,
        g,
        x,
        v,
        y,
        w = (0, l.c)(99),
        {
          allowInteractions: k,
          attributes: j,
          contents: S,
          codePreviewLanguage: _,
          codePreviewStartMode: A,
          createRenderObserver: M,
          visualizationSource: E,
          embeddedActionsRef: C,
          embeddedAnnotationsEnabled: N,
          embeddedPageContentInset: R,
          embeddedPageHeaderDensity: z,
          embeddedDashboardPreviewHtml: P,
          embeddedMaxLength: O,
          embeddedFiles: T,
          embeddedSizing: D,
          embeddedFrameKey: L,
          embeddedFillContainer: F,
          embeddedLoadingFallback: U,
          sharedWidgetState: B,
          shareSource: V,
          embeddedPreview: q,
          hostId: $,
          isActive: W,
          embeddedInert: H,
          onEmbeddedClick: G,
          onEmbeddedWheel: J,
          onEmbeddedDashboardTextEdits: K,
          onEmbeddedDashboardGuestReady: Y,
          onEmbeddedDashboardLayoutChange: Z,
          onEmbeddedDashboardAnnotation: Q,
          onEmbeddedHoverTargetChange: X,
          onEmbeddedStatusChange: ee,
          embeddedDashboardWaitForPaint: et,
          onOpenEmbeddedLink: en,
          onOpenEmbeddedResource: ea,
          onEmbeddedDashboardSourceInspection: er,
          onEmbeddedDashboardSourcesGuestAction: el,
          onEmbeddedDashboardTabLabels: ei,
          onSendFollowUpMessage: es,
          onSendUntrustedFollowUpMessage: eo,
          onStreamComplete: ed,
          onStreamFailure: eu,
          presentation: ec,
          appBlockBind: ep,
          onAppBlockBindInteraction: eh,
          appBlockTitle: ef,
          sandboxDocument: em,
          sandboxDocumentState: eg,
          streamingHtml: eb,
          scheme: ex,
          showEmbeddedErrorAlert: ev,
          showEmbeddedInlineActions: ey,
          threadId: eI,
          title: ew,
          turnId: ek,
          variant: ej,
        } = e,
        eS = void 0 === O ? aU.M : O,
        e_ = void 0 === W || W,
        eA = void 0 === ej ? "inline" : ej,
        eM = (0, s.gh)(b.u),
        eE = (0, c.A)(),
        eC = (0, r.useId)(),
        eN = P ?? S
      w[0] !== eN ? ((t = { contents: eN }), (w[0] = eN), (w[1] = t)) : (t = w[1])
      let eR = t
      w[2] !== j || w[3] !== eA
        ? ((n = "inline" === eA && "wide" === (0, th.B)(j, "mode")), (w[2] = j), (w[3] = eA), (w[4] = n))
        : (n = w[4])
      let ez = n
      if (w[5] !== j || w[6] !== S || w[7] !== eS || w[8] !== eb) {
        u = Symbol.for("react.early_return_sentinel")
        e: {
          let e = (0, th.B)(j, "path") ?? (0, th.B)(j, "file")
          if (null == e || S.length > eS || (eb?.html.length ?? 0) > eS) {
            u = null
            break e
          }
          o = d().basename(e.replaceAll("\\", "/"))
        }
        ;((w[5] = j), (w[6] = S), (w[7] = eS), (w[8] = eb), (w[9] = o), (w[10] = u))
      } else ((o = w[9]), (u = w[10]))
      if (u !== Symbol.for("react.early_return_sentinel")) return u
      let eP = o
      if (null != T) {
        let e
        ;(w[11] !== T || w[12] !== eN || w[13] !== $ || w[14] !== eM
          ? ((e = (0, I.kP)(eN, T, null != T.registerToolRefresh ? { scope: eM, hostId: $ ?? "local" } : void 0)),
            (w[11] = T),
            (w[12] = eN),
            (w[13] = $),
            (w[14] = eM),
            (w[15] = e))
          : (e = w[15]),
          (p = e))
      }
      w[19] !== L || w[20] !== eP || w[21] !== $ || w[22] !== eC || w[23] !== eI
        ? ((h = JSON.stringify(L ?? [$, eI, eP, eC])),
          (f = aM.ex),
          (m = (0, tf.D)(h)),
          (w[19] = L),
          (w[20] = eP),
          (w[21] = $),
          (w[22] = eC),
          (w[23] = eI),
          (w[24] = h),
          (w[25] = f),
          (w[26] = m))
        : ((h = w[24]), (f = w[25]), (m = w[26]))
      let eO = `${f}${m}`,
        eT = "app-block" === ec && "mb-0",
        eD = ez && aV.A.VisualizationWideBlock,
        eL = (F || "code-preview" === ec || D?.fillContainer || D?.height != null) && "h-full"
      w[27] !== eT || w[28] !== eD || w[29] !== eL
        ? ((g = (0, i.A)(aV.A.VisualizationBlock, eT, eD, eL)), (w[27] = eT), (w[28] = eD), (w[29] = eL), (w[30] = g))
        : (g = w[30])
      let eF = ez ? "true" : void 0,
        eU = ez ? "visualization" : void 0,
        eB = null == L ? (eI ?? eO) : eO
      return (
        w[31] !== eE || w[32] !== ew
          ? ((x =
              ew ??
              eE.formatMessage({ id: "codex.visualization.frame.title", defaultMessage: "Interactive visualization" })),
            (w[31] = eE),
            (w[32] = ew),
            (w[33] = x))
          : (x = w[33]),
        w[34] !== k ||
        w[35] !== ep ||
        w[36] !== ef ||
        w[37] !== h ||
        w[38] !== _ ||
        w[39] !== A ||
        w[40] !== M ||
        w[41] !== p ||
        w[42] !== C ||
        w[43] !== N ||
        w[44] !== et ||
        w[45] !== F ||
        w[46] !== H ||
        w[47] !== U ||
        w[48] !== R ||
        w[49] !== z ||
        w[50] !== q ||
        w[51] !== D ||
        w[52] !== eP ||
        w[53] !== eN ||
        w[54] !== eR ||
        w[55] !== $ ||
        w[56] !== eE.locale ||
        w[57] !== e_ ||
        w[58] !== ez ||
        w[59] !== eh ||
        w[60] !== G ||
        w[61] !== Q ||
        w[62] !== Y ||
        w[63] !== Z ||
        w[64] !== er ||
        w[65] !== el ||
        w[66] !== ei ||
        w[67] !== K ||
        w[68] !== X ||
        w[69] !== ee ||
        w[70] !== J ||
        w[71] !== en ||
        w[72] !== ea ||
        w[73] !== es ||
        w[74] !== eo ||
        w[75] !== ed ||
        w[76] !== eu ||
        w[77] !== ec ||
        w[78] !== em ||
        w[79] !== eg ||
        w[80] !== eO ||
        w[81] !== ex ||
        w[82] !== V ||
        w[83] !== B ||
        w[84] !== ev ||
        w[85] !== ey ||
        w[86] !== eb ||
        w[87] !== eB ||
        w[88] !== x ||
        w[89] !== eI ||
        w[90] !== ek ||
        w[91] !== eA ||
        w[92] !== E
          ? ((v = (0, a.jsx)(aT, {
              actionsRef: C,
              allowInteractions: k,
              annotationsEnabled: N,
              codePreviewLanguage: _,
              codePreviewStartMode: A,
              createRenderObserver: M,
              visualizationSource: E,
              file: eP,
              fillContainer: F,
              loadingFallback: U,
              fragment: eN,
              fragmentData: eR,
              heightCacheKey: h,
              hostId: $,
              isActive: e_,
              inert: H,
              isWide: ez,
              dataDocument: p,
              locale: eE.locale,
              onClick: G,
              onWheel: J,
              onDashboardTextEdits: K,
              onDashboardGuestReady: Y,
              onDashboardLayoutChange: Z,
              onDashboardAnnotation: Q,
              onHoverTargetChange: X,
              onStatusChange: ee,
              waitForDashboardPaint: et,
              onOpenLink: en,
              onOpenResource: ea,
              onDashboardSourceInspection: er,
              onDashboardSourcesGuestAction: el,
              onDashboardTabLabels: ei,
              onSendFollowUpMessage: es,
              onSendUntrustedFollowUpMessage: eo,
              onStreamComplete: ed,
              onStreamFailure: eu,
              presentation: ec,
              preview: q,
              appBlockBind: ep,
              onAppBlockBindInteraction: eh,
              appBlockTitle: ef,
              sandboxDocument: em,
              sandboxDocumentState: eg,
              streamingHtml: eb,
              readError: null,
              sandboxId: eO,
              sandboxScopeId: eB,
              scheme: ex,
              showErrorAlert: ev,
              showInlineActions: ey,
              sizing: D,
              pageContentInset: R,
              pageHeaderDensity: z,
              sharedWidgetState: B,
              shareSource: V,
              threadId: eI,
              title: x,
              turnId: ek,
              variant: eA,
            })),
            (w[34] = k),
            (w[35] = ep),
            (w[36] = ef),
            (w[37] = h),
            (w[38] = _),
            (w[39] = A),
            (w[40] = M),
            (w[41] = p),
            (w[42] = C),
            (w[43] = N),
            (w[44] = et),
            (w[45] = F),
            (w[46] = H),
            (w[47] = U),
            (w[48] = R),
            (w[49] = z),
            (w[50] = q),
            (w[51] = D),
            (w[52] = eP),
            (w[53] = eN),
            (w[54] = eR),
            (w[55] = $),
            (w[56] = eE.locale),
            (w[57] = e_),
            (w[58] = ez),
            (w[59] = eh),
            (w[60] = G),
            (w[61] = Q),
            (w[62] = Y),
            (w[63] = Z),
            (w[64] = er),
            (w[65] = el),
            (w[66] = ei),
            (w[67] = K),
            (w[68] = X),
            (w[69] = ee),
            (w[70] = J),
            (w[71] = en),
            (w[72] = ea),
            (w[73] = es),
            (w[74] = eo),
            (w[75] = ed),
            (w[76] = eu),
            (w[77] = ec),
            (w[78] = em),
            (w[79] = eg),
            (w[80] = eO),
            (w[81] = ex),
            (w[82] = V),
            (w[83] = B),
            (w[84] = ev),
            (w[85] = ey),
            (w[86] = eb),
            (w[87] = eB),
            (w[88] = x),
            (w[89] = eI),
            (w[90] = ek),
            (w[91] = eA),
            (w[92] = E),
            (w[93] = v))
          : (v = w[93]),
        w[94] !== g || w[95] !== eF || w[96] !== eU || w[97] !== v
          ? ((y = (0, a.jsx)("div", {
              className: g,
              "data-wide-markdown-block": eF,
              "data-wide-markdown-block-kind": eU,
              children: v,
            })),
            (w[94] = g),
            (w[95] = eF),
            (w[96] = eU),
            (w[97] = v),
            (w[98] = y))
          : (y = w[98]),
        y
      )
    }
  },
  qZc9(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      l = n("on57"),
      i = n("VsZQ"),
      s = n("JwGC"),
      o = n("sDfK")
    n.d(
      t,
      {},
      {
        $: function (e) {
          let t,
            n,
            d,
            u,
            c,
            p,
            h,
            f,
            m,
            g = (0, r.c)(21)
          g[0] !== e
            ? (({ previewContent: t, ...n } = e), (g[0] = e), (g[1] = t), (g[2] = n))
            : ((t = g[1]), (n = g[2]))
          let b = (0, i.A)()
          return (
            g[3] !== b
              ? ((d = b.formatMessage({
                  id: "codex.visualization.closePreview",
                  defaultMessage: "Close visualization preview",
                })),
                (g[3] = b),
                (g[4] = d))
              : (d = g[4]),
            g[5] !== b
              ? ((u = b.formatMessage({ id: "codex.visualization.preview", defaultMessage: "Visualization preview" })),
                (g[5] = b),
                (g[6] = u))
              : (u = g[6]),
            g[7] !== b
              ? ((c = b.formatMessage({
                  id: "codex.visualization.previousPreview",
                  defaultMessage: "Previous visualization",
                })),
                (g[7] = b),
                (g[8] = c))
              : (c = g[8]),
            g[9] !== b
              ? ((p = b.formatMessage({ id: "codex.visualization.nextPreview", defaultMessage: "Next visualization" })),
                (g[9] = b),
                (g[10] = p))
              : (p = g[10]),
            g[11] === Symbol.for("react.memo_cache_sentinel")
              ? ((h = (0, l.A)(
                  o.A.MarkdownRoot,
                  "m-auto flex max-h-full w-full max-w-4/5 flex-col overflow-auto rounded-2xl border border-default bg-surface p-8 shadow-2xl",
                )),
                (g[11] = h))
              : (h = g[11]),
            g[12] !== t
              ? ((f = (0, a.jsx)("div", { className: h, children: t })), (g[12] = t), (g[13] = f))
              : (f = g[13]),
            g[14] !== n || g[15] !== d || g[16] !== u || g[17] !== c || g[18] !== p || g[19] !== f
              ? ((m = (0, a.jsx)(s.C, {
                  disableOpenAnimation: !0,
                  showDownload: !1,
                  showZoomControls: !1,
                  closeAriaLabel: d,
                  dialogAriaLabel: u,
                  previousAriaLabel: c,
                  nextAriaLabel: p,
                  previewContent: f,
                  ...n,
                })),
                (g[14] = n),
                (g[15] = d),
                (g[16] = u),
                (g[17] = c),
                (g[18] = p),
                (g[19] = f),
                (g[20] = m))
              : (m = g[20]),
            m
          )
        },
      },
    )
  },
  aICB(e, t, n) {
    let a, r, l, i, s, o, d
    var u = n("Ipjf"),
      c = n("F6B1"),
      p = n("SK3E"),
      h = n("AVkf"),
      f = n("Nh13"),
      m = n("eac5"),
      g = n("vaO0"),
      b = n("DQmi")
    let x =
      ((a = null),
      (r = null),
      (l = null),
      (i = null),
      (s = () => {
        ;((a = null), (l = null), i?.(), (i = null), r?.dispose())
      }),
      (o = (e) => {
        l === e && ((l = null), d())
      }),
      (d = (e = !1) => {
        let t = a
        if (null == t || null != r || null != l || null != i) return
        let n = () => {
          if (a !== t || ((i = null), !t.container.isConnected)) return
          let e = new v(t.locale, (e) => {
            ;(o(e),
              r === e &&
                ((r = null),
                a !== t || "pool" !== t.kind || t.didRetryPreparation || ((t.didRetryPreparation = !0), d(!0))))
          })
          ;("opening" === t.kind &&
            ((e.element.className = "pointer-events-none fixed size-px overflow-hidden opacity-0"),
            (e.element.inert = !0)),
            (r = e),
            e
              .prepare(t.container)
              .catch(() => {
                e.dispose()
              })
              .finally(() => o(e)))
        }
        if ("opening" === t.kind) n()
        else if (e || null == window.requestIdleCallback || null == window.cancelIdleCallback) {
          let t = globalThis.setTimeout(n, 1e3 * !!e)
          i = () => globalThis.clearTimeout(t)
        } else {
          let e = window.requestIdleCallback(n, { timeout: 2e3 })
          i = () => window.cancelIdleCallback(e)
        }
      }),
      {
        prepareInitial(e) {
          if (a?.kind === "pool" || null != l) return
          a?.locale !== e &&
            (s(),
            (a = { kind: "opening", container: (0, p.c)(), locale: e, leases: new Set() }),
            Promise.all([n.e(88096), n.e(76604)])
              .then(() => n("bTWC"))
              .catch(() => {}))
          let t = Symbol()
          return (
            a.leases.add(t),
            d(),
            () => {
              a?.kind === "opening" && a.leases.delete(t) && 0 === a.leases.size && s()
            }
          )
        },
        start(e, t) {
          s()
          let n = { kind: "pool", container: e, locale: t, didRetryPreparation: !1 }
          return (
            (a = n),
            d(),
            () => {
              a === n && s()
            }
          )
        },
        claim(e) {
          let t = r
          return (a?.kind === "opening" &&
            ((a = null), null != t && ((t.element.className = ""), (t.element.inert = !1))),
          null == t)
            ? (d(), null)
            : t.locale !== e
              ? (t.dispose(), null)
              : ((r = null), t.isReady ? d() : (l = t), t)
        },
      })
    class v {
      locale
      onDispose
      element = document.createElement("webview")
      sandboxId = `${g.ex}${(0, f.D)(crypto.randomUUID())}`
      sourceUrl
      controller = new AbortController()
      api = null
      initialization = null
      handlers = null
      consumerSignal = null
      cacheState
      activated = !1
      disposed = !1
      constructor(e, t) {
        ;((this.locale = e),
          (this.onDispose = t),
          (this.sourceUrl = (0, b.UI)({ locale: e, scopeId: this.sandboxId, scheme: c.cS })),
          this.element.setAttribute("partition", (0, c.t$)(this.sandboxId)),
          this.element.addEventListener("render-process-gone", this.handleGuestExit),
          this.element.addEventListener("destroyed", this.handleGuestExit))
      }
      get isReady() {
        return null != this.api && !this.controller.signal.aborted
      }
      async prepare(e) {
        let t = (0, c.at)(this.sourceUrl)
        if (null == t) throw Error("Invalid visualization sandbox origin")
        ;((this.initialization = (0, h.DC)({
          hostApiHandlers: {
            callMcp: (e, t) => this.activeHandlers().callMcp(e, t),
            callTool: (e, t) => this.activeHandlers().callTool(e, t),
            notifyAppBlockMessage: (e) => this.handlers?.notifyAppBlockMessage?.(e),
            notifyBackgroundColor: (e) => this.handlers?.notifyBackgroundColor(e),
            notifyEnvironmentError: (e) => {
              null == this.handlers ? this.dispose() : this.handlers.notifyEnvironmentError(e)
            },
            notifyIntrinsicHeight: (e) => this.handlers?.notifyIntrinsicHeight(e),
            notifyIntrinsicWidth: (e) => this.handlers?.notifyIntrinsicWidth(e),
            notifyNavigation: (e) => this.handlers?.notifyNavigation(e),
            notifySecurityPolicyViolation: (e) => this.handlers?.notifySecurityPolicyViolation(e),
            openExternal: (e) => this.activeHandlers().openExternal(e),
            requestDisplayMode: (e) => this.activeHandlers().requestDisplayMode(e),
            sendFollowUpMessage: (e) => this.activeHandlers().sendFollowUpMessage(e),
            sendInstrument: (e) => this.handlers?.sendInstrument(e),
            updateWidgetState: (e, t) => this.handlers?.updateWidgetState(e, t),
          },
          onSkybridgeCacheState: (e) => {
            this.cacheState = e
          },
          origin: t,
          sandboxId: this.sandboxId,
          signal: this.controller.signal,
          sourceUrl: this.sourceUrl,
          webview: this.element,
        })),
          e.appendChild(this.element))
        let n = await this.initialization
        this.controller.signal.aborted || (this.api = n)
      }
      async activate({ hostApiHandlers: e, signal: t, onSkybridgeCacheState: n }) {
        if (null != this.consumerSignal || this.controller.signal.aborted || null == this.initialization)
          throw Error("Prepared visualization sandbox is unavailable")
        ;(t.aborted && (this.dispose(), t.throwIfAborted()),
          (this.consumerSignal = t),
          t.addEventListener("abort", this.dispose, { once: !0 }))
        try {
          let t =
            this.api ?? (await (0, m.M)((0, u._)(this.initialization, this.controller.signal), null, Date.now() + 1e4))
          if ((this.controller.signal.throwIfAborted(), null == t)) {
            let e = Error("Prepared visualization sandbox timed out")
            throw ((e.name = "TimeoutError"), e)
          }
          return ((this.activated = !0), (this.handlers = e), null != this.cacheState && n?.(this.cacheState), t)
        } catch (e) {
          throw (this.dispose(), e)
        }
      }
      dispose = () => {
        this.disposed ||
          ((this.disposed = !0),
          (this.handlers = null),
          this.activated &&
            null != this.api &&
            this.api.requestMcpAppsResourceTeardown({ timeoutMs: 500 }).catch(() => {}),
          (this.api = null),
          this.consumerSignal?.removeEventListener("abort", this.dispose),
          (this.consumerSignal = null),
          this.controller.abort(),
          this.element.removeEventListener("render-process-gone", this.handleGuestExit),
          this.element.removeEventListener("destroyed", this.handleGuestExit),
          this.element.remove(),
          this.element.destroy?.(),
          this.onDispose(this))
      }
      handleGuestExit = () => {
        this.activated || this.dispose()
      }
      activeHandlers() {
        if (null == this.handlers) throw Error("Visualization sandbox is not active")
        return this.handlers
      }
    }
    n.d(t, {}, { visualizationSandboxBroker: x })
  },
  DQmi(e, t, n) {
    var a = n("F6B1"),
      r = n("ASxG"),
      l = n("Nh13"),
      i = n("vaO0")
    n("o6lh")
    let s = r
      .aig()
      .nonnegative()
      .transform((e) => Math.min(Math.ceil(e), 1e4))
    function o({ environment: e, locale: t, scopeId: n, scheme: r }) {
      return (0, a.Qd)({
        environment:
          e ??
          ("chatgpt-staging.com" === window.location.hostname ||
          window.location.hostname.endsWith(".chatgpt-staging.com")
            ? "staging"
            : "production"),
        locale: t,
        scheme: r,
        subdomain: `codex-inline-visualization-${(0, l.D)(n)}`,
      })
    }
    async function* d({
      allowAnnotations: e = !1,
      appBlockMessenger: t,
      allowInteractions: a,
      canExpand: r,
      disableExternalNavigation: l = !1,
      downloadCapability: s,
      printRequestTool: o,
      document: u,
      documentState: m,
      fragment: g,
      dataBindings: b,
      getInitialDashboardData: x,
      waitForDashboardPaint: v,
      locale: y,
      lockDocumentOverflow: I,
      forwardWheel: w = !1,
      maxHeight: k,
      maxWidth: j,
      sandboxApi: S,
      signal: _,
      styles: A,
      styleVariables: M,
      widgetId: E = crypto.randomUUID(),
      widgetState: C = null,
      widgetStatePersistence: N = "none",
    }) {
      let R = p(),
        z = u?.csp ?? i.qD,
        P = {
          allowAnnotations: e,
          dashboard: "boolean" == typeof m?.dashboardEditMode,
          downloadCapability: s,
          dataBindings: b,
          waitForDashboardPaint: v,
          initialGlobals: {
            statePersistence: N,
            stateModelContext: "none" === N ? "none" : "untrusted",
            visualizationStyleVariables: M,
            visualizationTheme: R,
          },
          lockDocumentOverflow: I,
          forwardWheel: w,
          styles: A,
        },
        O =
          null == u
            ? (await Promise.all([n.e(88096), n.e(76604)]).then(() => n("bTWC"))).getVisualizationSandboxHtml(g, P)
            : await u.buildHtml(g, { ...P, printRequestTool: o }, y, m)
      if (!_.aborted)
        for await (let e of S.runWidgetCode({
          appBlockMessenger: t,
          csp: z,
          disableExternalNavigation: l,
          displayMode: "inline",
          expectReadySignal: u?.screenshotVegaPreview != null,
          features: i.TS,
          hostHandlesFollowUpMessageAuthorization: !0,
          html: O,
          isFirstParty: !1,
          isSidebarOpen: !1,
          isTombstone: !1,
          maxHeight: k,
          maxWidth: j,
          measureWidth: !1,
          mcpApps: {
            hostCapabilities: a ? { openLinks: {}, message: {}, sandbox: { csp: z } } : { sandbox: { csp: z } },
            hostContext: c(j, y, R, k, r, "inline"),
            hostInfo: { name: "chatgpt" },
          },
          safeArea: h(),
          screenshotVegaPreview: u?.screenshotVegaPreview,
          theme: R,
          toolInput: null,
          toolOutput: null,
          toolResponseMetadata: x?.() ?? null,
          userAgent: f(),
          viewParams: null,
          widgetId: E,
          widgetState: C,
        })) {
          if (_.aborted) return
          yield e
        }
    }
    async function u({
      canExpand: e,
      contentWidth: t,
      displayMode: n,
      locale: a,
      maxHeight: r,
      sandboxApi: l,
      styleVariables: i,
      theme: s,
    }) {
      await Promise.all([
        l.setTheme({ theme: s }),
        l.setAdditionalGlobals({
          additionalGlobals: {
            displayMode: n,
            maxHeight: r,
            maxWidth: t,
            visualizationStyleVariables: i,
            visualizationTheme: s,
          },
        }),
        l.notifyMcpAppsHostContext({ hostContext: c(t, a, s, r, e, n) }),
      ])
    }
    function c(e, t, n, a, r, l) {
      return {
        availableDisplayModes: r ? ["inline", "fullscreen"] : ["inline"],
        containerDimensions: { maxHeight: a, maxWidth: e },
        deviceCapabilities: f().capabilities,
        displayMode: l,
        locale: t,
        platform: "desktop",
        safeAreaInsets: h().insets,
        theme: n,
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        userAgent: "chatgpt",
      }
    }
    function p() {
      return "dark" === document.documentElement.dataset.theme ? "dark" : "light"
    }
    function h() {
      return { insets: { bottom: 0, left: 0, right: 0, top: 0 } }
    }
    function f() {
      let e
      return {
        capabilities: {
          hover:
            window.matchMedia?.("(any-hover: hover)")?.matches || window.matchMedia?.("(hover: hover)")?.matches || !1,
          touch:
            window.matchMedia?.("(any-pointer: coarse)")?.matches ||
            window.matchMedia?.("(pointer: coarse)")?.matches ||
            !1,
        },
        device: {
          os: (e = window.navigator.platform.toLowerCase()).includes("mac")
            ? "macos"
            : e.includes("win")
              ? "windows"
              : "unknown",
          platform: "native",
          type: "desktop",
        },
      }
    }
    n.d(t, { I9: () => u, Mk: () => p, NI: () => 10, UI: () => o, bN: () => d, dn: () => s, uT: () => 240 })
  },
  o6lh(e, t, n) {
    var a = n("mU3b")
    let r = { "--visualize-paint-gutter": "5px" },
      l = { dark: "#83c3ff", light: "#339cff" },
      i = `var(--vscode-charts-blue, light-dark(${l.light}, ${l.dark}))`,
      s = {
        dark: ["#f08fc0", "#6aa3ff", "#74d58b", "#f59a55", "#f5d45f", "#59cbc2", "#aa91ef", "#63c7e5"],
        light: ["#e879b0", "#4f8df7", "#62c87a", "#f08a42", "#f2c94c", "#43b8b0", "#9a7be8", "#4fbad9"],
      },
      o = "light-dark(rgb(255 255 255), rgb(24 24 24))"
    function d(e, t, n, a, r) {
      let l = e.getPropertyValue(n).trim()
      if (0 === l.length) return r
      t.style[a] = `var(${n})`
      let i = getComputedStyle(t)[a].trim()
      return i.length > 0 && i !== `var(${n})` && !i.includes("var(") ? i : l.includes("var(") ? r : l
    }
    function u(e) {
      let t = (e) => (e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4),
        n = t(Number.parseInt(e.slice(1, 3), 16) / 255),
        a = t(Number.parseInt(e.slice(3, 5), 16) / 255),
        r = t(Number.parseInt(e.slice(5, 7), 16) / 255),
        l = Math.cbrt(0.4122214708 * n + 0.5363325363 * a + 0.0514459929 * r),
        i = Math.cbrt(0.2119034982 * n + 0.6806995451 * a + 0.1073969566 * r),
        s = Math.cbrt(0.0883024619 * n + 0.2817188376 * a + 0.6299787005 * r),
        o = 1.9779984951 * l - 2.428592205 * i + 0.4505937099 * s,
        d = 0.0259040371 * l + 0.7827717662 * i - 0.808675766 * s
      return {
        chroma: Math.hypot(o, d),
        hue: ((180 * Math.atan2(d, o)) / Math.PI + 360) % 360,
        lightness: 0.2104542553 * l + 0.793617785 * i - 0.0040720468 * s,
      }
    }
    function c({ chroma: e, hue: t, lightness: n }) {
      let a = (t * Math.PI) / 180,
        r = e * Math.cos(a),
        l = e * Math.sin(a),
        i = (n + 0.3963377774 * r + 0.2158037573 * l) ** 3,
        s = (n - 0.1055613458 * r - 0.0638541728 * l) ** 3,
        o = (n - 0.0894841775 * r - 1.291485548 * l) ** 3,
        d = (e) => (e <= 0.0031308 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - 0.055)
      return [
        d(4.0767416621 * i - 3.3077115913 * s + 0.2309699292 * o),
        d(-1.2684380046 * i + 2.6097574011 * s - 0.3413193965 * o),
        d(-0.0041960863 * i - 0.7034186147 * s + 1.707614701 * o),
      ]
    }
    function p(e, t) {
      return Math.min(Math.abs(e - t), 360 - Math.abs(e - t))
    }
    function h(e, t, n) {
      return Math.max(t, Math.min(n, e))
    }
    n.d(
      t,
      { Kj: () => a.K },
      {
        SH: o,
        r8: function ({
          backgroundColorToken: e = "--color-surface",
          includePageTypography: t = !1,
          includeReviewColors: n = !1,
          includeViewerPanelColors: a = !1,
          pageHeaderDensity: i,
          variant: f = "inline",
        } = {}) {
          let m = getComputedStyle(document.documentElement),
            g = "dark" === document.documentElement.dataset.theme ? "dark" : "light",
            b = document.createElement("div")
          ;((b.style.display = "none"), b.setAttribute("aria-hidden", "true"), document.body.appendChild(b))
          try {
            let x,
              v,
              y,
              I,
              w,
              k,
              j,
              S,
              _,
              A,
              M,
              E,
              C,
              N,
              R,
              z,
              P,
              O,
              T,
              D,
              L,
              F,
              U,
              B,
              V,
              q,
              $,
              W,
              H,
              G,
              J,
              K,
              Y,
              Z,
              Q,
              X,
              ee,
              et,
              en,
              ea,
              er,
              el,
              ei,
              es,
              eo,
              ed,
              eu,
              ec,
              ep,
              eh,
              ef,
              em,
              eg,
              eb,
              ex = d(m, b, "--text-base", "fontSize", "14px"),
              ev = d(m, b, "--codex-chat-font-size", "fontSize", ex),
              ey = d(m, b, "--text-sm", "fontSize", "14px"),
              eI = d(m, b, "--text-sm--line-height", "lineHeight", "20px"),
              ew =
                ((x = "--color-surface-elevated-secondary"),
                (v = "light-dark(rgb(255 255 255), rgb(45 45 45))"),
                d(m, b, x, "backgroundColor", v)),
              ek = ((y = "--color-text"), (I = "light-dark(rgb(26 28 31), rgb(255 255 255))"), d(m, b, y, "color", I)),
              ej =
                ((w = "--codex-theme-accent-text"),
                (k = "light-dark(rgb(51 156 255), rgb(131 195 255))"),
                d(m, b, w, "color", k)),
              eS = (function (e, t) {
                let n = (function (e) {
                    let t = e.trim().match(/^#([\da-f]{6})(?:[\da-f]{2})?$/i)?.[1]
                    if (null != t) return `#${t.toLowerCase()}`
                    let n = e.trim().match(/^rgba?\((.*)\)$/i)?.[1],
                      a = e.trim().match(/^color\(\s*srgb\s+(.*)\)$/i)?.[1],
                      r = (n ?? a)
                        ?.split("/")[0]
                        ?.trim()
                        .split(/[,\s]+/)
                        .filter(Boolean)
                        .slice(0, 3)
                        .map(Number)
                    if (r?.length !== 3 || r.some(Number.isNaN)) return null
                    let l = null == a ? 1 : 255
                    return `#${r
                      .map((e) =>
                        Math.round(h(e * l, 0, 255))
                          .toString(16)
                          .padStart(2, "0"),
                      )
                      .join("")}`
                  })(e),
                  a = u(n ?? l[t]),
                  r = 0.96 + 0.12 * h((a.chroma - 0.06) / 0.16, 0, 1),
                  i = s[t].map(u).map((e) => ({ ...e, chroma: e.chroma * r })),
                  o = i.reduce((e, t) => (p(t.hue, a.hue) < p(e.hue, a.hue) ? t : e))
                function d(r) {
                  let s = i[r]
                  return a.chroma >= 0.04 && s === o && p(s.hue, a.hue) < p(a.hue, 25)
                    ? null == n
                      ? l[t]
                      : e
                    : (function (e) {
                        let t = { ...e }
                        for (; !c(t).every((e) => e >= -1e-4 && e <= 1.0001) && t.chroma > 0.005;) t.chroma *= 0.96
                        return `#${c(t)
                          .map((e) =>
                            Math.round(255 * h(e, 0, 1))
                              .toString(16)
                              .padStart(2, "0"),
                          )
                          .join("")}`
                      })(s)
                }
                return {
                  "--viz-series-1": d(1),
                  "--viz-series-2": d(3),
                  "--viz-series-3": d(2),
                  "--viz-series-4": d(0),
                  "--viz-series-5": d(6),
                  "--viz-series-6": d(5),
                }
              })(ej, g),
              e_ = d(m, b, "--radius-lg", "borderRadius", "10px")
            return {
              ...(t && {
                "--color-background-text-selection":
                  ((j = "--color-background-text-selection"), (S = "Highlight"), d(m, b, j, "backgroundColor", S)),
                "--font-content": m.getPropertyValue("--font-content").trim(),
                "--text-page-body": m.getPropertyValue("--text-page-body").trim(),
              }),
              ...(null != i && {
                "--page-header-clearance":
                  ((eb = "compact" === i ? "--viewer-header-height-compact" : "--viewer-header-height"),
                  d(m, b, eb, "paddingInlineStart", "0px")),
              }),
              ...(a && {
                "--color-background-secondary-ghost-hover":
                  ((_ = "--color-background-secondary-ghost-hover"), d(m, b, _, "backgroundColor", "")),
                "--color-background-viewer-control":
                  ((A = "--color-background-viewer-control"), (M = ew), d(m, b, A, "backgroundColor", M)),
                "--color-surface-elevated":
                  ((E = "--color-surface-elevated"), (C = ew), d(m, b, E, "backgroundColor", C)),
                "--color-text-secondary": ((N = "--color-text-secondary"), (R = ek), d(m, b, N, "color", R)),
              }),
              ...(n && {
                "--color-background-info-solid":
                  ((z = "--color-background-info-solid"), (P = "#339cff"), d(m, b, z, "backgroundColor", P)),
                "--color-text-info": ((O = "--color-text-info"), (T = "#339cff"), d(m, b, O, "color", T)),
              }),
              "--accent":
                ((D = "--codex-theme-accent-background-subtle"),
                (L = "light-dark(rgb(229 242 255), rgb(13 39 63))"),
                d(m, b, D, "backgroundColor", L)),
              "--accent-foreground": ej,
              "--background": "live" === f ? ew : ((F = e), (U = o), d(m, b, F, "backgroundColor", U)),
              "--border":
                ((B = "--color-border"),
                (V = "light-dark(rgb(26 28 31 / 8%), rgb(255 255 255 / 8.2%))"),
                d(m, b, B, "color", V)),
              "--border-strong":
                ((q = "--color-border-strong"),
                ($ = "light-dark(rgb(26 28 31 / 12%), rgb(255 255 255 / 12%))"),
                d(m, b, q, "color", $)),
              "--card": `color-mix(in oklab, ${ek} 5%, transparent)`,
              "--card-foreground": ek,
              "--corner-shape": m.getPropertyValue("--codex-corner-shape").trim() || "round",
              "--control-spacing": d(m, b, "--spacing-button-toolbar-inline", "paddingInlineStart", "12px"),
              "--cursor-interaction":
                getComputedStyle(document.body).getPropertyValue("--cursor-interaction").trim() || "default",
              "--destructive":
                ((W = "--color-text-warning"),
                (H = "light-dark(rgb(226 85 7), rgb(255 133 73))"),
                d(m, b, W, "color", H)),
              "--font-mono": d(
                m,
                b,
                "--font-mono",
                "fontFamily",
                'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace',
              ),
              "--font-sans": d(m, b, "--font-sans", "fontFamily", '-apple-system, system-ui, "Segoe UI", sans-serif'),
              "--font-size-base": "live" === f ? ey : ev,
              "--font-weight-normal": "live" === f ? "400" : d(m, b, "--font-ui-weight", "fontWeight", "400"),
              ...("live" === f && {
                "--font-line-height-base": eI,
                "--font-size-small": `max(11px, ${d(m, b, "--text-xs", "fontSize", "12px")})`,
                "--icon-size": "18px",
              }),
              "--foreground": ek,
              "--input":
                ((G = "--color-border-primary-outline"),
                (J = "light-dark(rgb(26 28 31 / 11.8%), color-mix(in oklab, rgb(0 0 0) 10%, transparent))"),
                d(m, b, G, "color", J)),
              "--muted": `color-mix(in srgb, ${ek} 10%, transparent)`,
              "--muted-foreground":
                ((K = "--color-codex-description"),
                (Y = "light-dark(rgb(26 28 31 / 49.4%), rgb(255 255 255 / 49.8%))"),
                d(m, b, K, "color", Y)),
              "--popover": ew,
              "--popover-foreground": ((Z = "--color-text"), (Q = ek), d(m, b, Z, "color", Q)),
              "--primary": ej,
              "--primary-foreground":
                ((X = "--color-text-inverse"),
                (ee = "light-dark(rgb(255 255 255), rgb(13 13 13))"),
                d(m, b, X, "color", ee)),
              "--radius": e_,
              "--radius-2xl": d(m, b, "--radius-2xl", "borderRadius", "16px"),
              "--radius-lg": e_,
              "--radius-md": d(m, b, "--radius-md", "borderRadius", "8px"),
              "--radius-sm": d(m, b, "--radius-sm", "borderRadius", "6px"),
              "--ring":
                ((et = "--color-ring"),
                (en = "light-dark(rgb(51 156 255), rgb(131 195 255 / 76%))"),
                d(m, b, et, "color", en)),
              "--secondary":
                ((ea = "--color-background-primary-soft-alpha"),
                (er = "light-dark(rgb(243 243 243), rgb(48 48 48))"),
                d(m, b, ea, "backgroundColor", er)),
              "--secondary-foreground": ek,
              "--blue":
                ((el = "--color-chart-blue"),
                (ei = "light-dark(rgb(51 156 255), rgb(51 156 255))"),
                d(m, b, el, "color", ei)),
              "--orange":
                ((es = "--color-chart-orange"),
                (eo = "light-dark(rgb(226 85 7), rgb(251 106 34))"),
                d(m, b, es, "color", eo)),
              "--green":
                ((ed = "--color-chart-green"),
                (eu = "light-dark(rgb(0 162 64), rgb(64 201 119))"),
                d(m, b, ed, "color", eu)),
              "--red":
                ((ec = "--color-chart-red"),
                (ep = "light-dark(rgb(224 46 42), rgb(255 103 100))"),
                d(m, b, ec, "color", ep)),
              "--purple":
                ((eh = "--color-chart-purple"),
                (ef = "light-dark(rgb(146 79 247), rgb(173 123 249))"),
                d(m, b, eh, "color", ef)),
              "--yellow":
                ((em = "--color-chart-yellow"),
                (eg = "light-dark(rgb(255 195 0), rgb(255 210 64))"),
                d(m, b, em, "color", eg)),
              ...r,
              ...eS,
            }
          } finally {
            b.remove()
          }
        },
        sh: i,
      },
    )
  },
  J4cZ(e, t, n) {
    let a = (0, n("xvF4").a)({
      name: "exclamation-mark-triangle-fill-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.007553, y: 1.857178, width: 13.984612, height: 12.176025 },
        visualBounds: { x: 1.007553, y: 1.857178, width: 13.984612, height: 12.176025 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.007553, y: 1.857178, width: 13.984612, height: 12.176025 },
        center: { x: 7.999859, y: 7.945191 },
        insets: { top: 1.857178, right: 1.007835, bottom: 1.966797, left: 1.007553 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.999859, y: 7.945191 }, foreground: { x: 7.999859, y: 7.945191 } },
      },
      capabilities: ["icon"],
      body: [
        '<path fill-rule="evenodd" clip-rule="evenodd" d="M6.2625 2.825c0.8-1.2875 2.675-1.2875 3.475 0l4.95 8.1125c0.825 1.3625-0.15 3.1-1.7375 3.1h-9.9125c-1.5875 0-2.5625-1.7375-1.725-3.1l4.95-8.1125zM8 10.05c-0.45 0-0.8125 0.375-0.8125 0.825 0 0.45 0.3625 0.8125 0.8125 0.8125 0.45 0 0.8125-0.3625 0.8125-0.8125 0-0.45-0.3625-0.825-0.8125-0.825zM8 5.8125c-0.2875 0-0.525 0.225-0.525 0.525v2.1625c0 0.2875 0.2375 0.525 0.525 0.525 0.2875 0 0.525-0.2375 0.525-0.525v-2.1625c0-0.3-0.2375-0.525-0.525-0.525z" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { P: a })
  },
}
//# sourceMappingURL=652320.b506ec544c.js.map
