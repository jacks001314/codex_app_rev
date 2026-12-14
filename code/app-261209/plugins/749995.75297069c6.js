export const __rspack_esm_ids = [749995]
export const __webpack_modules__ = {
  nOSG(e, t) {
    t.A = {
      InlineCodePane: "InlineCodePane-EYx4bd",
      inlineCodePane: "InlineCodePane-EYx4bd",
      SourceFallback: "SourceFallback-pkw6RK",
      sourceFallback: "SourceFallback-pkw6RK",
      ViewerContent: "ViewerContent-Cg8AgN",
      viewerContent: "ViewerContent-Cg8AgN",
      Comment: "Comment-dh5VVn",
      comment: "Comment-dh5VVn",
      Viewer: "Viewer-ALA646",
      viewer: "Viewer-ALA646",
      Scrollport: "Scrollport-kY3Nlm",
      scrollport: "Scrollport-kY3Nlm",
    }
  },
  iFq6(e, t, r) {
    var l = r("fo2r"),
      a = r("OWtl"),
      s = r("nvO1")
    let i = (0, l.i1)(a.u, (e, { get: t }) => t(s.rN, e)),
      n = (0, l.i1)(a.u, (e, { get: t }) => {
        if (t(i, e)) {
          let { data: r, isError: l, isLoading: a } = t(s.IB, e)
          return { data: r?.filter((t) => t.workspace_id === e), isError: l, isLoading: a }
        }
        return null
      })
    r.d(t, {}, { l: n, w: i })
  },
  YIB6(e, t, r) {
    var l = r("D1a9"),
      a = r("g6BY"),
      s = r("nOSG")
    let i = l.cr.define([
      { tag: a._A.comment, class: s.A.Comment },
      { tag: a._A.meta, class: "text-codex-syntax-name" },
      { tag: [a._A.keyword, a._A.definitionKeyword, a._A.modifier, a._A.operator], class: "text-codex-syntax-keyword" },
      { tag: [a._A.heading, a._A.contentSeparator], class: "text-codex-syntax-attribute" },
      { tag: a._A.deleted, class: "text-codex-syntax-error" },
      { tag: [a._A.bool, a._A.null, a._A.atom, a._A.self, a._A.number], class: "text-codex-syntax-literal" },
      { tag: [a._A.string, a._A.regexp, a._A.special(a._A.string)], class: "text-codex-syntax-string" },
      {
        tag: [a._A.standard(a._A.variableName), a._A.standard(a._A.propertyName), a._A.className],
        class: "text-codex-syntax-literal",
      },
      {
        tag: [
          a._A.variableName,
          a._A.special(a._A.variableName),
          a._A.typeName,
          a._A.function(a._A.variableName),
          a._A.definition(a._A.variableName),
        ],
        class: "text-codex-syntax-variable",
      },
      { tag: a._A.attributeName, class: "text-codex-syntax-attribute" },
      {
        tag: [a._A.labelName, a._A.tagName, a._A.definition(a._A.tagName), a._A.angleBracket],
        class: "text-codex-syntax-name",
      },
      { tag: [a._A.link, a._A.url], class: "text-codex-syntax-name underline" },
      { tag: [a._A.invalid, a._A.escape], class: "text-codex-syntax-error underline" },
    ])
    r.d(t, {}, { h: i })
  },
  mgWT(e, t, r) {
    var l = r("Eq25")
    let a = () =>
        r
          .e(798603)
          .then(() => r("FPNN"))
          .then((e) => d(e.shell)),
      s = {
        bash: a,
        zsh: a,
        swift: () =>
          r
            .e(576272)
            .then(() => r("pPUJ"))
            .then((e) => d(e.swift)),
        css: () =>
          r
            .e(88385)
            .then(() => r("jMGu"))
            .then((e) => e.css()),
        html: () =>
          Promise.all([r.e(877652), r.e(490915), r.e(685166)])
            .then(() => r("jx1G"))
            .then((e) => e.html()),
        javascript: () =>
          Promise.all([r.e(877652), r.e(490915)])
            .then(() => r("W1q6"))
            .then((e) => e.javascript({ jsx: !0, typescript: !1 })),
        typescript: () =>
          Promise.all([r.e(877652), r.e(490915)])
            .then(() => r("W1q6"))
            .then((e) => e.javascript({ jsx: !0, typescript: !0 })),
        json: () =>
          r
            .e(681333)
            .then(() => r("zC4G"))
            .then((e) => e.json()),
        python: () =>
          Promise.all([r.e(712708), r.e(894805)])
            .then(() => r("csEL"))
            .then((e) => e.python()),
        sql: () =>
          Promise.all([r.e(712708), r.e(788683)])
            .then(() => r("H8sT"))
            .then((e) => e.sql()),
        go: () =>
          Promise.all([r.e(712708), r.e(863895)])
            .then(() => r("WMXD"))
            .then((e) => e.go()),
        yaml: () =>
          r
            .e(284994)
            .then(() => r("S8oS"))
            .then((e) => e.yaml()),
        java: () =>
          Promise.all([r.e(652809), r.e(18272)])
            .then(() => r("y2nb"))
            .then((e) => e.java()),
        rust: () =>
          Promise.all([r.e(644049), r.e(682360)])
            .then(() => r("aKEY"))
            .then((e) => e.rust()),
        cpp: () =>
          r
            .e(279069)
            .then(() => r("ti6D"))
            .then((e) => e.cpp()),
        php: () =>
          Promise.all([r.e(877652), r.e(490915), r.e(968296)])
            .then(() => r("PzRQ"))
            .then((e) => e.php()),
        xml: () =>
          r
            .e(883815)
            .then(() => r("R2qw"))
            .then((e) => e.xml()),
        vue: () =>
          Promise.all([r.e(877652), r.e(490915), r.e(470470)])
            .then(() => r("NvfO"))
            .then((e) => e.vue()),
        ruby: () =>
          r
            .e(348295)
            .then(() => r("NJ1J"))
            .then((e) => d(e.ruby)),
        haskell: () =>
          r
            .e(776169)
            .then(() => r("FfQP"))
            .then((e) => d(e.haskell)),
        kotlin: () =>
          r
            .e(777107)
            .then(() => r("jwCX"))
            .then((e) => d(e.kotlin)),
        csharp: () =>
          r
            .e(777107)
            .then(() => r("jwCX"))
            .then((e) => d(e.csharp)),
        vb: () =>
          r
            .e(156475)
            .then(() => r("Kyj0"))
            .then((e) => d(e.vb)),
        c: () =>
          r
            .e(777107)
            .then(() => r("jwCX"))
            .then((e) => d(e.c)),
        objectivec: () =>
          r
            .e(777107)
            .then(() => r("jwCX"))
            .then((e) => d(e.objectiveC)),
        r: () =>
          r
            .e(873055)
            .then(() => r("aYRy"))
            .then((e) => d(e.r)),
        lua: () =>
          r
            .e(585707)
            .then(() => r("uFDv"))
            .then((e) => d(e.lua)),
        dart: () =>
          r
            .e(777107)
            .then(() => r("jwCX"))
            .then((e) => d(e.dart)),
        scala: () =>
          r
            .e(777107)
            .then(() => r("jwCX"))
            .then((e) => d(e.scala)),
        perl: () =>
          r
            .e(427280)
            .then(() => r("qUgp"))
            .then((e) => d(e.perl)),
        commonlisp: () =>
          r
            .e(878328)
            .then(() => r("kLa7"))
            .then((e) => d(e.commonLisp)),
        clojure: () =>
          r
            .e(490485)
            .then(() => r("FXFX"))
            .then((e) => d(e.clojure)),
        ocaml: () =>
          r
            .e(62785)
            .then(() => r("j11Z"))
            .then((e) => d(e.oCaml)),
        powershell: () =>
          r
            .e(376912)
            .then(() => r("Cwth"))
            .then((e) => d(e.powerShell)),
        verilog: () =>
          r
            .e(949351)
            .then(() => r("Jpn8"))
            .then((e) => d(e.verilog)),
        dockerfile: () =>
          r
            .e(973595)
            .then(() => r("xdPb"))
            .then((e) => d(e.dockerFile)),
      },
      i = (0, l.x)(() =>
        Promise.all([r.e(544355), r.e(883697)])
          .then(() => r("agJ3"))
          .catch(() => null),
      ),
      n = new Map(),
      o = new Map()
    async function d(e) {
      let { LanguageSupport: t, StreamLanguage: l } = await Promise.resolve().then(() => r("D1a9"))
      return new t(l.define(e))
    }
    r.d(
      t,
      {},
      {
        AN: function (e) {
          if (n.has(e)) return Promise.resolve(n.get(e) ?? null)
          let t = o.get(e)
          if (null != t) return t
          if (!Object.hasOwn(s, e)) return Promise.resolve(null)
          let r = Promise.resolve(s[e]())
            .then((t) => (n.set(e, t), t))
            .catch(() => null)
            .finally(() => {
              o.delete(e)
            })
          return (o.set(e, r), r)
        },
        M_: function (e) {
          return n.get(e) ?? null
        },
        hl: function (e) {
          return Object.hasOwn(s, e)
        },
        r5: i,
      },
    )
  },
  CtJU(e, t, r) {
    var l = r("alUj"),
      a = r("niyd"),
      s = r("on57")
    r.d(
      t,
      {},
      {
        l: function (e) {
          let t,
            r,
            i,
            n,
            o = (0, a.c)(13),
            { align: d, children: c, className: u, icon: p, label: f, spacing: h } = e,
            m = "relaxed" === (void 0 === h ? "default" : h) ? "py-3 last:pb-0" : "py-row-y",
            g = "center" === (void 0 === d ? "center" : d) && "[@container_(min-width:24rem)]:items-center"
          return (
            o[0] !== u || o[1] !== m || o[2] !== g
              ? ((t = (0, s.A)(
                  "grid min-h-[var(--height-token-row)] grid-cols-1 items-start gap-x-3 gap-y-0.5 text-[length:var(--detail-row-font-size,var(--text-base))] leading-5 [@container_(min-width:24rem)]:grid-cols-[var(--detail-property-label-width,120px)_minmax(0,1fr)]",
                  m,
                  g,
                  u,
                )),
                (o[0] = u),
                (o[1] = m),
                (o[2] = g),
                (o[3] = t))
              : (t = o[3]),
            o[4] !== p || o[5] !== f
              ? ((r = (0, l.jsxs)("dt", {
                  className: "flex min-w-0 items-center gap-2 wrap-anywhere text-codex-description",
                  children: [p, f],
                })),
                (o[4] = p),
                (o[5] = f),
                (o[6] = r))
              : (r = o[6]),
            o[7] !== c
              ? ((i = (0, l.jsx)("dd", {
                  className: "m-0 flex min-w-0 items-center wrap-anywhere text-default",
                  children: c,
                })),
                (o[7] = c),
                (o[8] = i))
              : (i = o[8]),
            o[9] !== t || o[10] !== r || o[11] !== i
              ? ((n = (0, l.jsxs)("div", { className: t, children: [r, i] })),
                (o[9] = t),
                (o[10] = r),
                (o[11] = i),
                (o[12] = n))
              : (n = o[12]),
            n
          )
        },
      },
    )
  },
  hlym(e, t, r) {
    var l = r("tO3J")
    r.d(
      t,
      {},
      {
        k: function (e, t) {
          e.defaultPrevented ||
            !(0, l.eg)(e.nativeEvent, "CmdOrCtrl+S") ||
            (e.target instanceof Node &&
              e.currentTarget.contains(e.target) &&
              (e.preventDefault(), e.stopPropagation(), e.repeat || t()))
        },
      },
    )
  },
  EGS2(e, t, r) {
    var l = r("OFP1"),
      a = r("Kwur"),
      s = r("Gdjn"),
      i = r("rS3J"),
      n = r("Q8aV"),
      o = r("svjy"),
      d = r("ripK"),
      c = r("j5ZC"),
      u = r("TlTE"),
      p = r("Wjli")
    r.d(
      t,
      {},
      {
        OD: async function (e, t, r) {
          let a = (0, u.l4)(t, { workAllowed: "allowed" === e.get(l.lN).status, workOnly: r })
          if (null == a) return !1
          if (t.id === u.x1) return (0, c.fV)(e, { workOnly: "tpp" === a })
          let d = e.get(p.Jp)
          return (
            null != d &&
            !0 === e.get(p.Zf) &&
            null == (0, u.sV)(t, e.get(p.YE)) &&
            !!(0, u.eN)(t, e.get(p.Vq)) &&
            (!!(t.enabled || e.query.getData(p.rR, "installed")?.some((e) => e.id === t.id)) ||
              !!(await (0, p.eJ)(e, t, !0))) &&
            e.get(p.Jp)?.accountId === d.accountId &&
            e.get(p.Jp)?.userId === d.userId &&
            !0 === e.get(p.Zf) &&
            ("tpp" !== a || "allowed" === e.get(l.lN).status) &&
            ((0, n.startNewConversation)(e, {
              codexAppMode: "tpp" === a ? "work" : "chat",
              prefillChatGptSystemHints: ["reason"],
              prefillPrompt:
                (0, i.xR)(`@${(0, u.Fj)(t)}`, (0, s.z6)(t.id, d)) +
                " " +
                e
                  .get(o.g)
                  .formatMessage(
                    {
                      id: "browserSkills.tryPrompt",
                      defaultMessage:
                        "I just added the \u201C{name}\u201D skill. Let's explore what it does with an example. Make up a realistic user prompt and then use the full Skill end to end.",
                      description: "Prompt prefilled when the user tries a skill in a new conversation",
                    },
                    { name: (0, u.Fj)(t) },
                  ),
            }),
            !0)
          )
        },
        _d: async function (e, t) {
          let r = e.get(p.Jp)
          if (null == r || !0 !== e.get(p.Zf) || !t.sediment_id || t.permissions?.can_export === !1) return
          let l = await a.Request.getResponse("/hazelnuts/{hazelnut_id}/export", {
              additionalHeaders: { "ChatGPT-Account-ID": r.accountId },
              parameters: { path: { hazelnut_id: t.id } },
            }),
            s = await l.blob()
          e.get(p.Jp)?.accountId === r.accountId && e.get(p.Jp)?.userId === r.userId && (0, d.W)(s, `${t.name}.zip`)
        },
        hp: async function (e, t) {
          let r = e.get(p.Jp)
          if (
            null == r ||
            !0 !== e.get(p.Zf) ||
            (t.permissions?.can_delete !== !0 && (null == r.userId || t.creator_id !== r.userId))
          )
            throw Error("Skill deletion is unavailable")
          await a.Request.safeDelete("/hazelnuts/{hazelnut_id}", {
            additionalHeaders: { "ChatGPT-Account-ID": r.accountId },
            parameters: { path: { hazelnut_id: t.id } },
          })
          let l = ["browser-skills", r.accountId, r.userId]
          ;(await e.queryClient.cancelQueries({ queryKey: l }),
            e.queryClient.setQueriesData({ queryKey: [...l, "collection"] }, (e) => e?.filter((e) => e.id !== t.id)),
            e.queryClient.removeQueries({ queryKey: [...l, "detail", t.id] }))
        },
      },
    )
  },
  j5ZC(e, t, r) {
    var l = r("MVHH"),
      a = r("ASxG"),
      s = r("OFP1"),
      i = r("Kwur"),
      n = r("Gdjn"),
      o = r("rS3J"),
      d = r("Q8aV"),
      c = r("svjy"),
      u = r("yGJW"),
      p = r("eShZ"),
      f = r("TlTE"),
      h = r("Wjli")
    async function m(e, { prompt: t, isCurrent: r, workOnly: l } = {}) {
      let a = e.get(h.Jp)
      if (null == a || !e.get(h.Vq) || r?.() === !1) return !1
      let i = (await e.query.getOrFetch(h.rR, "installed")).find((e) => e.id === f.x1)
      if (null == i) return !1
      let u = (0, f.l4)(i, { workAllowed: "allowed" === e.get(s.lN).status, workOnly: l })
      if (
        null == u ||
        r?.() === !1 ||
        null != (0, f.sV)(i, e.get(h.YE)) ||
        !e.get(h.Vq) ||
        e.get(h.Jp)?.accountId !== a.accountId ||
        e.get(h.Jp)?.userId !== a.userId
      )
        return !1
      let p = (0, o.xR)("@skill-creator", (0, n.z6)(i.id, a)),
        g = !1
      return (
        (0, d.startNewConversation)(e, {
          onNavigate: () => {
            g = !0
          },
          codexAppMode: "tpp" === u ? "work" : "chat",
          prefillChatGptSystemHints: ["reason"],
          prefillPrompt:
            null == t
              ? e
                  .get(c.g)
                  .formatMessage(
                    {
                      id: "browserSkills.createChatPrompt",
                      defaultMessage:
                        "Use {skillCreator} to help me create a skill. Keep it conversational, and start by asking what the skill should do.",
                    },
                    { skillCreator: p },
                  )
              : e.get(c.g).formatMessage(t, { skillCreator: p }),
        }),
        g
      )
    }
    function g(e) {
      if (!(e instanceof p.FetchError) || 409 !== e.status) return null
      try {
        let { detail: t } = a
          .Ikc({
            detail: a.Ikc({
              code: a.euz("hazelnut_duplicate_name"),
              resolution: a.k5n(["UPDATE_EXISTING", "FORCE_CREATE"]).optional(),
              updateable: a.zMY().optional(),
            }),
          })
          .parse(JSON.parse(e.message))
        return t.resolution ?? (t.updateable ? "UPDATE_EXISTING" : null)
      } catch {
        return null
      }
    }
    r.d(
      t,
      {},
      {
        Z: async function (e, t, { applyResolution: r = !1, createdWithChat: a = !1 } = {}) {
          let s = e.get(h.Jp),
            n = a && !r
          if (null == s || !e.get(n ? h.Vq : h.oo)) return { status: "error", reason: "permission" }
          if (!/\.(zip|skill)$/i.test(t.name) && "skill.md" !== t.name.toLowerCase())
            return { status: "error", reason: "type" }
          if (t.size > e.get(h.bi)) return { status: "error", reason: "size" }
          let o = new FormData()
          ;(o.append("file", t),
            n && o.append("created_with_chat", "true"),
            r && (o.append("apply_resolution", "true"), o.append("force_update", "true")))
          try {
            let { hazelnuts: t } = await i.Request.safePost("/hazelnuts/uploads/create", {
              additionalHeaders: { "ChatGPT-Account-ID": s.accountId },
              requestBody: o,
              expectedErrorStatuses: [400, 401, 403, 409, 413, 422],
            })
            if (0 === t.length) return { status: "error", reason: "empty" }
            let r = await Promise.all(
                t.map(async (t) => {
                  if (
                    null != t.permissions ||
                    e.get(h.Jp)?.accountId !== s.accountId ||
                    e.get(h.Jp)?.userId !== s.userId
                  )
                    return t
                  try {
                    return await i.Request.safeGet("/hazelnuts/{hazelnut_id}", {
                      additionalHeaders: { "ChatGPT-Account-ID": s.accountId },
                      expectedErrorStatuses: [401, 403, 404],
                      parameters: { path: { hazelnut_id: t.id }, query: { include_permissions: !0 } },
                    })
                  } catch {
                    return t
                  }
                }),
              ),
              a = ["browser-skills", s.accountId, s.userId]
            for (let t of (await e.queryClient.cancelQueries({ queryKey: a }),
            e.queryClient.setQueriesData({ queryKey: [...a, "collection"] }, (e) =>
              e?.map((e) => r.find((t) => t.id === e.id) ?? e),
            ),
            ["created", "installed"])) {
              let l = r.filter((e) => "created" === t || e.enabled)
              e.queryClient.setQueryData([...a, "collection", t], (e) => [
                ...(e?.filter((e) => !r.some((t) => t.id === e.id)) ?? []),
                ...l,
              ])
            }
            for (let t of r)
              e.queryClient.setQueryData([...a, "detail", t.id], t, null == t.permissions ? { updatedAt: 0 } : void 0)
            if (e.get(h.Jp)?.accountId !== s.accountId || e.get(h.Jp)?.userId !== s.userId)
              return { status: "accountChanged" }
            return ((0, u.yy)(e, l.b7, { hazelnutId: t[0].id }), { status: "complete", skills: r })
          } catch (e) {
            if (e instanceof p.FetchError) {
              if (401 === e.status || 403 === e.status) return { status: "error", reason: "permission" }
              if (413 === e.status) return { status: "error", reason: "size" }
              if (409 === e.status && !r) {
                let t = g(e)
                if (null != t) return { status: "conflict", resolution: t }
              }
            }
            return { status: "error", reason: "failed" }
          }
        },
        bM: g,
        fV: m,
        startSkillCreatorChat: function (e, t, r) {
          return m(e, { prompt: t, isCurrent: r })
        },
      },
    )
  },
  gGkp(e, t, r) {
    var l = r("alUj"),
      a = r("niyd"),
      s = r("Uokk"),
      i = r("ygO2"),
      n = r("fUne"),
      o = r("mUDD")
    r.d(
      t,
      {},
      {
        w: function (e) {
          let t,
            r,
            d,
            c,
            u,
            p,
            f,
            h,
            m,
            g,
            b = (0, a.c)(23),
            { resolution: y, disabled: x, onCancel: w, onConfirm: k } = e
          return (
            b[0] !== k
              ? ((t = (e) => {
                  ;(e.preventDefault(), e.stopPropagation(), k())
                }),
                (b[0] = k),
                (b[1] = t))
              : (t = b[1]),
            b[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((r = (0, l.jsx)(n.L3, {
                  children: (0, l.jsx)(s.A, {
                    id: "browserSkills.duplicateTitle",
                    defaultMessage: "Skill already exists",
                  }),
                })),
                (b[2] = r))
              : (r = b[2]),
            b[3] !== y
              ? ((d = (0, l.jsx)(o.OO, {
                  children: (0, l.jsx)(o.c7, {
                    title: r,
                    subtitle: (0, l.jsx)(n.rr, {
                      children:
                        "UPDATE_EXISTING" === y
                          ? (0, l.jsx)(s.A, {
                              id: "browserSkills.uploadReplacePrompt",
                              defaultMessage:
                                "A skill with this name already exists. Replace the first skill you own with this name?",
                            })
                          : (0, l.jsx)(s.A, {
                              id: "browserSkills.uploadCreateAnywayPrompt",
                              defaultMessage: "A skill with this name already exists. Create this skill anyway?",
                            }),
                    }),
                  }),
                })),
                (b[3] = y),
                (b[4] = d))
              : (d = b[4]),
            b[5] === Symbol.for("react.memo_cache_sentinel")
              ? ((c = (0, l.jsx)(s.A, { id: "browserSkills.uploadCancel", defaultMessage: "Cancel" })), (b[5] = c))
              : (c = b[5]),
            b[6] !== w
              ? ((u = (0, l.jsx)(i.$, { type: "button", color: "outline", onClick: w, children: c })),
                (b[6] = w),
                (b[7] = u))
              : (u = b[7]),
            b[8] !== y
              ? ((p =
                  "UPDATE_EXISTING" === y
                    ? (0, l.jsx)(s.A, { id: "browserSkills.uploadReplace", defaultMessage: "Replace existing" })
                    : (0, l.jsx)(s.A, { id: "browserSkills.uploadCreateAnyway", defaultMessage: "Create anyway" })),
                (b[8] = y),
                (b[9] = p))
              : (p = b[9]),
            b[10] !== x || b[11] !== p
              ? ((f = (0, l.jsx)(i.$, { type: "submit", color: "primary", disabled: x, children: p })),
                (b[10] = x),
                (b[11] = p),
                (b[12] = f))
              : (f = b[12]),
            b[13] !== u || b[14] !== f
              ? ((h = (0, l.jsx)(o.OO, { children: (0, l.jsxs)(o.Es, { children: [u, f] }) })),
                (b[13] = u),
                (b[14] = f),
                (b[15] = h))
              : (h = b[15]),
            b[16] !== t || b[17] !== d || b[18] !== h
              ? ((m = (0, l.jsxs)(o.R4, { as: "form", size: "viewport", onSubmit: t, children: [d, h] })),
                (b[16] = t),
                (b[17] = d),
                (b[18] = h),
                (b[19] = m))
              : (m = b[19]),
            b[20] !== w || b[21] !== m
              ? ((g = (0, l.jsx)(n.lG, { open: !0, variant: "chatgpt", onOpenChange: w, children: m })),
                (b[20] = w),
                (b[21] = m),
                (b[22] = g))
              : (g = b[22]),
            g
          )
        },
      },
    )
  },
  EOSE(e, t, r) {
    r.d(t, { BrowserSkillEditor: () => es })
    var l = r("alUj"),
      a = r("niyd"),
      s = r("fo2r"),
      i = r("AApV"),
      n = r("VsZQ"),
      o = r("Uokk"),
      d = r("H5Qk"),
      c = r("To5n"),
      u = r("tZ5S"),
      p = r("NycP"),
      f = r("ygO2"),
      h = r("CtJU"),
      m = r("bVeK"),
      g = r("RNul"),
      b = r("zLIa"),
      y = r("SGsN"),
      x = r("bWX0"),
      w = r("OWtl"),
      k = r("ZEx5"),
      _ = r("WGha"),
      v = r("EGS2"),
      j = r("j5ZC"),
      S = r("gGkp"),
      A = r("TlTE"),
      I = r("OZHl"),
      C = r("Wjli"),
      M = r("MVHH"),
      P = r("AUdp"),
      q = r("Kwur"),
      D = r("yGJW"),
      E = r("eShZ"),
      N = r("mv2N")
    let z = (0, s.vU)(w.u, (e, { get: t }) => {
      let r = t(C.Jp)
      return {
        queryKey: ["browser-skills", r?.accountId, r?.userId, "editor", e],
        enabled: null != r && !0 === t(C.Zf),
        staleTime: 0,
        refetchOnMount: !0,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
        queryFn: async ({ signal: t }) => {
          if (null == r) throw Error("Skills account unavailable")
          let l = await q.Request.safeGet("/hazelnuts/{hazelnut_id}", {
              additionalHeaders: { "ChatGPT-Account-ID": r.accountId },
              parameters: { path: { hazelnut_id: e }, query: { include_permissions: !0 } },
              expectedErrorStatuses: [403, 404],
              signal: t,
            }),
            a = Object.keys(l.files).find((e) => "skill.md" === e.toLowerCase())
          if (null == a || l.permissions?.can_read === !1) throw Error("Skill instructions unavailable")
          let { skill: s, bytes: i } = await (0, N.M)(r.accountId, l, a, t),
            n = new TextDecoder()
              .decode(i)
              .replace(/^\uFEFF/, "")
              .replace(/^---\s*\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, ""),
            o = await Promise.all(
              Object.entries(s.files)
                .filter(([e]) => e !== a)
                .map(async ([e, l]) => ({
                  id: e,
                  path: e,
                  source: s.sediment_id
                    ? { kind: "stored", reference: { file_id: s.sediment_id, path: e, range: l } }
                    : {
                        kind: "local",
                        file: new File([(await (0, N.M)(r.accountId, s, e, t)).bytes], e.split("/").at(-1) ?? e),
                      },
                })),
            )
          return { skill: s, draft: { name: s.name, description: s.description, instructions: n, files: o } }
        },
      }
    })
    function T(e) {
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e.name) || e.name.length > 64) return "name"
      if (!e.instructions.trim()) return "instructions"
      if (e.description.length > 500) return "description"
      let t = new Set(["skill.md"])
      for (let { path: r } of e.files) {
        let e = r.split("/")
        if (
          !r.trim() ||
          r !== r.trim() ||
          /[\\:]/.test(r) ||
          Array.from(r).some((e) => 32 > e.charCodeAt(0)) ||
          e.some((e) => !e || "." === e || ".." === e) ||
          t.has(r.toLowerCase())
        )
          return "paths"
        t.add(r.toLowerCase())
      }
      return null
    }
    function R(e) {
      return (
        "text" === e.source.kind ||
        /\.(md|txt|json|yaml|yml|toml|csv|ts|tsx|js|jsx|py|sh|css|html|xml|svg|sql|r)$/i.test(e.path)
      )
    }
    async function F(e, t, r, l) {
      if ("local" === t.source.kind) return t.source.file
      if ("text" === t.source.kind) return new Blob([t.source.content])
      let a = e.get(C.Jp)
      if (null == a || null == r) throw Error("Skill file unavailable")
      let { bytes: s } = await (0, N.M)(a.accountId, r, t.source.reference.path, l)
      return new Blob([s])
    }
    var O = r("MrQ5"),
      G = r("i7fz"),
      U = r("V7pv"),
      J = r("ripK"),
      L = r("kcrg")
    function W(e) {
      let t,
        r,
        d,
        c,
        u,
        p,
        h,
        g,
        b,
        y,
        x,
        w,
        k,
        _ = (0, a.c)(86),
        { files: v, skill: j, disabled: S, selectedId: A, onChange: I, onSelect: M } = e,
        P = (0, n.A)(),
        q = (0, s.Ul)(C.oo),
        D = (0, i.useRef)(null),
        E = (0, i.useRef)(null),
        [N, z] = (0, i.useState)(!1),
        [T, R] = (0, i.useState)(K),
        [F, G] = (0, i.useState)(null),
        [J, W] = (0, i.useState)(null)
      if (
        _[0] !== q ||
        _[1] !== T ||
        _[2] !== S ||
        _[3] !== F ||
        _[4] !== J ||
        _[5] !== v ||
        _[6] !== P ||
        _[7] !== I ||
        _[8] !== M ||
        _[9] !== A ||
        _[10] !== j ||
        _[11] !== N
      ) {
        let e, a, s, i, n, w, k, C, K, B, Z, H, Y, X, ee, et, er
        _[23] !== F ? ((e = (e) => e.id === F), (_[23] = F), (_[24] = e)) : (e = _[24])
        let el = v.find(e),
          ea = (e) => {
            if (S || !el) return null
            let t = el.path.split("/").at(-1),
              r = e ? `${e}/${t}` : t
            return !r || v.some((e) => e.path.toLowerCase() === r.toLowerCase()) ? null : r
          },
          es = (e, t) => {
            if (null != F) {
              if ((e.stopPropagation(), null == ea(t))) {
                e.dataTransfer.dropEffect = "none"
                return
              }
              ;(e.preventDefault(), (e.dataTransfer.dropEffect = "move"), W(t))
            }
          },
          ei = (e, t) => {
            if (null == F) return
            ;(e.preventDefault(), e.stopPropagation())
            let r = ea(t)
            ;(null != r &&
              (I(v.map((e) => (e.id === F ? { ...e, path: r } : e))), R((e) => new Set([...e].filter((e) => e !== t)))),
              G(null),
              W(null))
          }
        _[25] !== q || _[26] !== S || _[27] !== v || _[28] !== I
          ? ((a = (e, t) => {
              if (!e || S || !q) return
              let r = Array.from(e)
              r.some($)
                ? z(!0)
                : (z(!1),
                  I([
                    ...v,
                    ...r.map((e) => ({
                      id: crypto.randomUUID(),
                      path: t ? e.webkitRelativePath.split("/").slice(1).join("/") : e.name,
                      source: { kind: "local", file: e },
                    })),
                  ]))
            }),
            (_[25] = q),
            (_[26] = S),
            (_[27] = v),
            (_[28] = I),
            (_[29] = a))
          : (a = _[29])
        let en = a
        ;((b = "flex flex-col gap-3"),
          _[30] === Symbol.for("react.memo_cache_sentinel")
            ? ((s = (0, l.jsx)("h2", {
                className: "text-base font-medium select-none",
                children: (0, l.jsx)(o.A, { id: "browserSkills.editor.files", defaultMessage: "Files" }),
              })),
              (_[30] = s))
            : (s = _[30]),
          _[31] === Symbol.for("react.memo_cache_sentinel")
            ? ((i = (0, l.jsx)(m.WgN, {})),
              (n = (0, l.jsx)(o.A, { id: "browserSkills.editor.upload", defaultMessage: "Upload" })),
              (_[31] = i),
              (_[32] = n))
            : ((i = _[31]), (n = _[32])),
          _[33] !== S
            ? ((w = (0, l.jsxs)(f.$, {
                type: "button",
                color: "outline",
                size: "dialog",
                disabled: S,
                children: [i, n],
              })),
              (_[33] = S),
              (_[34] = w))
            : (w = _[34]),
          _[35] !== v || _[36] !== I || _[37] !== M
            ? ((k = () => {
                let e = "untitled.txt",
                  t = 1
                for (; v.some((t) => t.path.toLowerCase() === e);) e = `untitled-${t++}.txt`
                let r = { id: crypto.randomUUID(), path: e, source: { kind: "text", content: "" } }
                ;(I([...v, r]), M(r))
              }),
              (_[35] = v),
              (_[36] = I),
              (_[37] = M),
              (_[38] = k))
            : (k = _[38]),
          _[39] === Symbol.for("react.memo_cache_sentinel")
            ? ((C = (0, l.jsx)(o.A, { id: "browserSkills.editor.newFile", defaultMessage: "New text file" })),
              (_[39] = C))
            : (C = _[39]),
          _[40] !== k
            ? ((K = (0, l.jsx)(O.ms.Item, { onSelect: k, children: C })), (_[40] = k), (_[41] = K))
            : (K = _[41]),
          _[42] !== q
            ? ((B = q
                ? (0, l.jsxs)(l.Fragment, {
                    children: [
                      (0, l.jsx)(O.ms.Item, {
                        onSelect: () => D.current?.click(),
                        children: (0, l.jsx)(o.A, {
                          id: "browserSkills.editor.addFiles",
                          defaultMessage: "Upload files",
                        }),
                      }),
                      (0, l.jsx)(O.ms.Item, {
                        onSelect: () => E.current?.click(),
                        children: (0, l.jsx)(o.A, {
                          id: "browserSkills.editor.addFolder",
                          defaultMessage: "Upload folder",
                        }),
                      }),
                    ],
                  })
                : null),
              (_[42] = q),
              (_[43] = B))
            : (B = _[43]),
          _[44] !== w || _[45] !== K || _[46] !== B
            ? ((y = (0, l.jsxs)("div", {
                className: "flex items-center justify-between gap-2",
                children: [s, (0, l.jsxs)(O.Ab, { align: "end", triggerButton: w, children: [K, B] })],
              })),
              (_[44] = w),
              (_[45] = K),
              (_[46] = B),
              (_[47] = y))
            : (y = _[47]),
          _[48] !== P ? ((Z = P.formatMessage(Q.fileInput)), (_[48] = P), (_[49] = Z)) : (Z = _[49]),
          _[50] !== en
            ? ((H = (e) => {
                ;(en(e.target.files, !1), (e.target.value = ""))
              }),
              (_[50] = en),
              (_[51] = H))
            : (H = _[51]),
          _[52] !== Z || _[53] !== H
            ? ((x = (0, l.jsx)("input", {
                ref: D,
                hidden: !0,
                type: "file",
                multiple: !0,
                "aria-label": Z,
                onChange: H,
              })),
              (_[52] = Z),
              (_[53] = H),
              (_[54] = x))
            : (x = _[54]),
          _[55] === Symbol.for("react.memo_cache_sentinel")
            ? ((Y = (e) => {
                ;((E.current = e), e?.setAttribute("webkitdirectory", ""))
              }),
              (_[55] = Y))
            : (Y = _[55]),
          _[56] !== P ? ((X = P.formatMessage(Q.folderInput)), (_[56] = P), (_[57] = X)) : (X = _[57]),
          _[58] !== en
            ? ((ee = (e) => {
                ;(en(e.target.files, !0), (e.target.value = ""))
              }),
              (_[58] = en),
              (_[59] = ee))
            : (ee = _[59]),
          _[60] !== X || _[61] !== ee
            ? ((r = (0, l.jsx)("input", {
                ref: Y,
                hidden: !0,
                type: "file",
                multiple: !0,
                "aria-label": X,
                onChange: ee,
              })),
              (_[60] = X),
              (_[61] = ee),
              (_[62] = r))
            : (r = _[62]),
          _[63] !== N
            ? ((d = N
                ? (0, l.jsx)("p", {
                    role: "alert",
                    children: (0, l.jsx)(o.A, {
                      id: "browserSkills.editor.fileTooLarge",
                      defaultMessage: "Choose files no larger than 25 MB each",
                    }),
                  })
                : null),
              (_[63] = N),
              (_[64] = d))
            : (d = _[64]),
          (t = "flex min-h-0 flex-col"),
          (c = (e) => es(e, "")),
          _[65] === Symbol.for("react.memo_cache_sentinel")
            ? ((u = (e) => {
                ;(e.relatedTarget instanceof Node && e.currentTarget.contains(e.relatedTarget)) || W(null)
              }),
              (_[65] = u))
            : (u = _[65]),
          (p = (e) => ei(e, "")),
          _[66] === Symbol.for("react.memo_cache_sentinel")
            ? ((et = (0, l.jsx)(m.Z1A, {})), (_[66] = et))
            : (et = _[66]))
        let eo = null == A || "" === J
        ;(_[67] !== M ? ((er = () => M(null)), (_[67] = M), (_[68] = er)) : (er = _[68]),
          _[69] !== eo || _[70] !== er
            ? ((h = (0, l.jsx)(U.H, { label: "SKILL.md", icon: et, isActive: eo, onPress: er })),
              (_[69] = eo),
              (_[70] = er),
              (_[71] = h))
            : (h = _[71]),
          (g = (0, L.n)(v, T).map((e) =>
            "folder" === e.kind
              ? (0, l.jsx)(
                  U.H,
                  {
                    label: (0, l.jsxs)("span", {
                      className: "flex items-center gap-2",
                      children: [(0, l.jsx)(m.efV, {}), e.name],
                    }),
                    ariaLabel: e.path,
                    ariaExpanded: !T.has(e.path),
                    icon: T.has(e.path) ? (0, l.jsx)(m.uM3, {}) : (0, l.jsx)(m.Aq_, {}),
                    indentLevel: e.depth,
                    isActive: J === e.path,
                    onPress: () =>
                      R((t) => {
                        let r = new Set(t)
                        return (r.has(e.path) ? r.delete(e.path) : r.add(e.path), r)
                      }),
                    onDragOver: (t) => es(t, e.path),
                    onDrop: (t) => ei(t, e.path),
                  },
                  `folder:${e.path}`,
                )
              : (0, l.jsx)(
                  V,
                  {
                    file: e.file,
                    depth: e.depth,
                    skill: j,
                    disabled: S,
                    selected: A === e.file.id,
                    onSelect: () => M(e.file),
                    onDragStart: (t) => {
                      ;(G(e.file.id),
                        (t.dataTransfer.effectAllowed = "move"),
                        t.dataTransfer.setData("text/plain", e.file.path))
                    },
                    onDragEnd: () => {
                      ;(G(null), W(null))
                    },
                    onChange: (t) => I(v.map((r) => (r.id === e.file.id ? t : r))),
                    onRemove: () => {
                      ;(A === e.file.id && M(null), I(v.filter((t) => t.id !== e.file.id)))
                    },
                  },
                  e.file.id,
                ),
          )),
          (_[0] = q),
          (_[1] = T),
          (_[2] = S),
          (_[3] = F),
          (_[4] = J),
          (_[5] = v),
          (_[6] = P),
          (_[7] = I),
          (_[8] = M),
          (_[9] = A),
          (_[10] = j),
          (_[11] = N),
          (_[12] = t),
          (_[13] = r),
          (_[14] = d),
          (_[15] = c),
          (_[16] = u),
          (_[17] = p),
          (_[18] = h),
          (_[19] = g),
          (_[20] = b),
          (_[21] = y),
          (_[22] = x))
      } else
        ((t = _[12]),
          (r = _[13]),
          (d = _[14]),
          (c = _[15]),
          (u = _[16]),
          (p = _[17]),
          (h = _[18]),
          (g = _[19]),
          (b = _[20]),
          (y = _[21]),
          (x = _[22]))
      return (
        _[72] !== t || _[73] !== c || _[74] !== u || _[75] !== p || _[76] !== h || _[77] !== g
          ? ((w = (0, l.jsxs)("div", { className: t, onDragOver: c, onDragLeave: u, onDrop: p, children: [h, g] })),
            (_[72] = t),
            (_[73] = c),
            (_[74] = u),
            (_[75] = p),
            (_[76] = h),
            (_[77] = g),
            (_[78] = w))
          : (w = _[78]),
        _[79] !== r || _[80] !== d || _[81] !== w || _[82] !== b || _[83] !== y || _[84] !== x
          ? ((k = (0, l.jsxs)("section", { className: b, children: [y, x, r, d, w] })),
            (_[79] = r),
            (_[80] = d),
            (_[81] = w),
            (_[82] = b),
            (_[83] = y),
            (_[84] = x),
            (_[85] = k))
          : (k = _[85]),
        k
      )
    }
    function $(e) {
      return e.size > 0x1900000
    }
    function K() {
      return new Set()
    }
    function V(e) {
      let t,
        r,
        d,
        c,
        u,
        p,
        h = (0, a.c)(25),
        {
          file: g,
          depth: y,
          skill: x,
          disabled: k,
          selected: _,
          onSelect: v,
          onChange: j,
          onRemove: S,
          onDragStart: A,
          onDragEnd: I,
        } = e,
        M = (0, s.gh)(w.u),
        P = (0, n.A)(),
        [q, D] = (0, i.useState)(!1),
        [E, N] = (0, i.useState)(!1),
        [z, T] = (0, i.useState)(!1),
        R = (0, i.useRef)(null)
      ;(h[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = () => () => R.current?.abort()), (r = []), (h[0] = t), (h[1] = r))
        : ((t = h[0]), (r = h[1])),
        (0, i.useEffect)(t, r),
        h[2] !== g || h[3] !== M || h[4] !== x
          ? ((d = () => {
              let e = M.get(C.Jp)
              if (null == e || null != R.current) return
              let t = new AbortController()
              ;((R.current = t),
                N(!0),
                T(!1),
                F(M, g, x, t.signal)
                  .then((r) => {
                    t.signal.aborted ||
                      M.get(C.Jp)?.accountId !== e.accountId ||
                      M.get(C.Jp)?.userId !== e.userId ||
                      (0, J.W)(r, g.path.split("/").at(-1) ?? g.path)
                  })
                  .catch(() => {
                    t.signal.aborted || T(!0)
                  })
                  .finally(() => {
                    ;((R.current = null), N(!1))
                  }))
            }),
            (h[2] = g),
            (h[3] = M),
            (h[4] = x),
            (h[5] = d))
          : (d = h[5]))
      let L = d
      return (
        h[6] !== y ||
        h[7] !== k ||
        h[8] !== L ||
        h[9] !== g ||
        h[10] !== P ||
        h[11] !== j ||
        h[12] !== I ||
        h[13] !== A ||
        h[14] !== S ||
        h[15] !== v ||
        h[16] !== E ||
        h[17] !== q ||
        h[18] !== _
          ? ((c = q
              ? (0, l.jsx)(b.pd, {
                  autoFocus: !0,
                  value: g.path,
                  disabled: k,
                  "aria-label": P.formatMessage(Q.filePath),
                  onChange: (e) => j({ ...g, path: e.target.value }),
                  onBlur: () => D(!1),
                  onKeyPress: G.u,
                  onKeyDown: (e) => {
                    ;(0, G.X)(e.nativeEvent) ||
                      (("Enter" === e.key || "Escape" === e.key) && (e.preventDefault(), e.stopPropagation(), D(!1)))
                  },
                })
              : (0, l.jsx)(U.H, {
                  label: g.path.split("/").at(-1),
                  ariaLabel: g.path,
                  icon: (0, l.jsx)(m.Z1A, {}),
                  indentLevel: y,
                  isActive: _,
                  onPress: v,
                  draggable: !k,
                  onDragStart: A,
                  onDragEnd: I,
                  actions: (0, l.jsx)("div", {
                    className: "pointer-events-auto",
                    role: "presentation",
                    onClick: H,
                    onKeyDown: Z,
                    onPointerDown: B,
                    children: (0, l.jsxs)(O.Ab, {
                      align: "end",
                      triggerButton: (0, l.jsx)(f.$, {
                        type: "button",
                        color: "ghostActive",
                        size: "iconCircle",
                        disabled: E,
                        "aria-label": P.formatMessage(Q.fileActions, { path: g.path }),
                        children: (0, l.jsx)(m.l0Y, {}),
                      }),
                      children: [
                        k
                          ? null
                          : (0, l.jsx)(O.ms.Item, {
                              leftIcon: (0, l.jsx)(m.aRI, {}),
                              onSelect: () => D(!0),
                              children: (0, l.jsx)(o.A, {
                                id: "browserSkills.editor.renameFile",
                                defaultMessage: "Rename",
                              }),
                            }),
                        (0, l.jsx)(O.ms.Item, {
                          leftIcon: (0, l.jsx)(m.EYt, {}),
                          onSelect: L,
                          children: (0, l.jsx)(o.A, {
                            id: "browserSkills.editor.downloadFile",
                            defaultMessage: "Download",
                          }),
                        }),
                        k
                          ? null
                          : (0, l.jsx)(O.ms.Item, {
                              leftIcon: (0, l.jsx)(m.zwW, {}),
                              onSelect: S,
                              children: (0, l.jsx)(o.A, {
                                id: "browserSkills.editor.removeFile",
                                defaultMessage: "Remove",
                              }),
                            }),
                      ],
                    }),
                  }),
                })),
            (h[6] = y),
            (h[7] = k),
            (h[8] = L),
            (h[9] = g),
            (h[10] = P),
            (h[11] = j),
            (h[12] = I),
            (h[13] = A),
            (h[14] = S),
            (h[15] = v),
            (h[16] = E),
            (h[17] = q),
            (h[18] = _),
            (h[19] = c))
          : (c = h[19]),
        h[20] !== z
          ? ((u = z
              ? (0, l.jsx)("p", {
                  role: "alert",
                  children: (0, l.jsx)(o.A, {
                    id: "browserSkills.editor.readFileFailed",
                    defaultMessage: "Couldn't open this file. Try again.",
                  }),
                })
              : null),
            (h[20] = z),
            (h[21] = u))
          : (u = h[21]),
        h[22] !== c || h[23] !== u
          ? ((p = (0, l.jsxs)(l.Fragment, { children: [c, u] })), (h[22] = c), (h[23] = u), (h[24] = p))
          : (p = h[24]),
        p
      )
    }
    function B(e) {
      return e.stopPropagation()
    }
    function Z(e) {
      ;("Enter" === e.key || " " === e.key) && e.stopPropagation()
    }
    function H(e) {
      return e.stopPropagation()
    }
    let Q = (0, d.YK)({
      fileInput: { id: "browserSkills.editor.fileInput", defaultMessage: "Supporting files" },
      folderInput: { id: "browserSkills.editor.folderInput", defaultMessage: "Supporting folder" },
      filePath: { id: "browserSkills.editor.filePath", defaultMessage: "File path" },
      fileActions: { id: "browserSkills.editor.fileActions", defaultMessage: "Actions for {path}" },
    })
    var Y = r("fUne"),
      X = r("mUDD"),
      ee = r("FrrB"),
      et = r("hlym"),
      er = r("odCE")
    function el(e) {
      let t,
        r,
        s,
        i,
        n,
        d,
        c,
        u,
        p,
        h = (0, a.c)(21),
        { title: g, actions: b, children: y, onClose: x, onSubmit: w } = e
      return (
        h[0] !== w
          ? ((t = (e) => {
              ;(e.preventDefault(), w?.())
            }),
            (r = w ? (e) => (0, et.k)(e, w) : void 0),
            (h[0] = w),
            (h[1] = t),
            (h[2] = r))
          : ((t = h[1]), (r = h[2])),
        h[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, l.jsx)(m.z_d, {})),
            (i = (0, l.jsx)(o.A, { id: "browserSkills.editor.back", defaultMessage: "Back" })),
            (h[3] = s),
            (h[4] = i))
          : ((s = h[3]), (i = h[4])),
        h[5] !== x
          ? ((n = (0, l.jsxs)(f.$, {
              type: "button",
              color: "ghostActive",
              size: "dialog",
              onClick: x,
              children: [s, i],
            })),
            (h[5] = x),
            (h[6] = n))
          : (n = h[6]),
        h[7] !== g
          ? ((d = (0, l.jsx)(Y.L3, { className: "sr-only", children: g })), (h[7] = g), (h[8] = d))
          : (d = h[8]),
        h[9] !== b || h[10] !== n || h[11] !== d
          ? ((c = (0, l.jsxs)("header", {
              className:
                "flex items-center justify-between gap-3 border-b border-default bg-surface-secondary px-3 py-3",
              children: [n, d, b],
            })),
            (h[9] = b),
            (h[10] = n),
            (h[11] = d),
            (h[12] = c))
          : (c = h[12]),
        h[13] !== y || h[14] !== t || h[15] !== r || h[16] !== c
          ? ((u = (0, l.jsxs)(X.R4, {
              className: "bg-surface text-default",
              as: "form",
              size: "full",
              variant: "chatgpt",
              onSubmit: t,
              onKeyDown: r,
              children: [c, y],
            })),
            (h[13] = y),
            (h[14] = t),
            (h[15] = r),
            (h[16] = c),
            (h[17] = u))
          : (u = h[17]),
        h[18] !== x || h[19] !== u
          ? ((p = (0, l.jsx)(Y.lG, {
              open: !0,
              unstyledContent: !0,
              viewportSized: !0,
              showDialogClose: !1,
              contentClassName: "h-full w-full",
              onOpenChange: x,
              children: u,
            })),
            (h[18] = x),
            (h[19] = u),
            (h[20] = p))
          : (p = h[20]),
        p
      )
    }
    function ea(e) {
      let t,
        r,
        s,
        i,
        n,
        d = (0, a.c)(11),
        { failure: c, onClose: u, onRetry: p } = e
      return (
        d[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, l.jsx)(o.A, { id: "browserSkills.editor.title", defaultMessage: "Skill editor" })), (d[0] = t))
          : (t = d[0]),
        d[1] !== c
          ? ((r = c
              ? (0, l.jsx)("p", {
                  role: "alert",
                  children:
                    "access" === c
                      ? (0, l.jsx)(o.A, {
                          id: "browserSkills.editor.accessDenied",
                          defaultMessage: "Skills aren't available for this account",
                        })
                      : (0, l.jsx)(o.A, {
                          id: "browserSkills.editor.loadFailed",
                          defaultMessage: "Couldn't load this skill for editing",
                        }),
                })
              : (0, l.jsx)(er.j, {
                  children: (0, l.jsx)(o.A, {
                    id: "browserSkills.editor.loading",
                    defaultMessage: "Loading skill\u2026",
                  }),
                })),
            (d[1] = c),
            (d[2] = r))
          : (r = d[2]),
        d[3] !== p
          ? ((s = p
              ? (0, l.jsx)(f.$, {
                  type: "button",
                  color: "secondary",
                  onClick: p,
                  children: (0, l.jsx)(o.A, { id: "browserSkills.editor.retry", defaultMessage: "Retry" }),
                })
              : null),
            (d[3] = p),
            (d[4] = s))
          : (s = d[4]),
        d[5] !== r || d[6] !== s
          ? ((i = (0, l.jsx)(ee.A, { layout: "page", title: null, description: r, actions: s })),
            (d[5] = r),
            (d[6] = s),
            (d[7] = i))
          : (i = d[7]),
        d[8] !== u || d[9] !== i
          ? ((n = (0, l.jsx)(el, { title: t, onClose: u, children: i })), (d[8] = u), (d[9] = i), (d[10] = n))
          : (n = d[10]),
        n
      )
    }
    function es() {
      let e,
        t,
        r = (0, a.c)(13),
        { skillId: i } = (0, c.g)(),
        n = (0, s.Ul)(C.Jp),
        o = (0, s.Ul)(C.Zf),
        d = (0, c.Zp)()
      r[0] !== d
        ? ((e = () => {
            d("/skills", { state: { initialTab: "skills" } })
          }),
          (r[0] = d),
          (r[1] = e))
        : (e = r[1])
      let u = e
      if (!0 !== o || null == n) {
        let e,
          a = null == o ? void 0 : "access"
        ;(r[2] !== u || r[3] !== a
          ? ((e = (0, l.jsx)(ea, { failure: a, onClose: u })), (r[2] = u), (r[3] = a), (r[4] = e))
          : (e = r[4]),
          (t = e))
      } else if (i) {
        let e,
          a = `${n.accountId}:${n.userId}:${i}`
        ;(r[5] !== u || r[6] !== i || r[7] !== a
          ? ((e = (0, l.jsx)(ei, { skillId: i, onClose: u }, a)), (r[5] = u), (r[6] = i), (r[7] = a), (r[8] = e))
          : (e = r[8]),
          (t = e))
      } else {
        let e,
          a,
          s = `${n.accountId}:${n.userId}`
        ;(r[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = { name: "", description: "", instructions: "", files: [] }), (r[9] = e))
          : (e = r[9]),
          r[10] !== u || r[11] !== s
            ? ((a = (0, l.jsx)(en, { initialDraft: e, onClose: u }, s)), (r[10] = u), (r[11] = s), (r[12] = a))
            : (a = r[12]),
          (t = a))
      }
      return t
    }
    function ei(e) {
      let t,
        r,
        i = (0, a.c)(11),
        { skillId: n, onClose: o } = e,
        { data: d, isError: c, isFetching: u, refetch: p } = (0, s._U)(z, n)
      if (d && !u && !c) {
        let e
        return (
          i[0] !== d.draft || i[1] !== d.skill || i[2] !== o
            ? ((e = (0, l.jsx)(en, { skill: d.skill, initialDraft: d.draft, onClose: o })),
              (i[0] = d.draft),
              (i[1] = d.skill),
              (i[2] = o),
              (i[3] = e))
            : (e = i[3]),
          e
        )
      }
      let f = c ? "load" : void 0
      return (
        i[4] !== c || i[5] !== p ? ((t = c ? () => void p() : void 0), (i[4] = c), (i[5] = p), (i[6] = t)) : (t = i[6]),
        i[7] !== o || i[8] !== f || i[9] !== t
          ? ((r = (0, l.jsx)(ea, { failure: f, onClose: o, onRetry: t })),
            (i[7] = o),
            (i[8] = f),
            (i[9] = t),
            (i[10] = r))
          : (r = i[10]),
        r
      )
    }
    function en(e) {
      let t,
        r,
        d,
        N,
        O,
        G,
        U,
        J,
        L,
        $,
        K,
        V,
        B,
        Z,
        H,
        Q,
        Y,
        X,
        ee,
        et,
        er,
        ea,
        es,
        ei,
        en,
        ef,
        eh,
        em,
        eg,
        eb,
        ey,
        ex,
        ew,
        ek,
        e_,
        ev,
        ej,
        eS,
        eA,
        eI,
        eC,
        eM,
        eP,
        eq,
        eD,
        eE = (0, a.c)(160),
        { skill: eN, initialDraft: ez, onClose: eT } = e,
        eR = (0, s.gh)(w.u),
        eF = (0, n.A)(),
        eO = (0, c.Zp)(),
        eG = (0, s.Ul)(C.Jp),
        eU = (0, s.Ul)(C.Vq),
        eJ = (0, i.useContext)(c.hf),
        [eL, eW] = (0, i.useState)(ez),
        [e$, eK] = (0, i.useState)(ez),
        [eV, eB] = (0, i.useState)(!1),
        [eZ, eH] = (0, i.useState)(!1),
        [eQ, eY] = (0, i.useState)(!1),
        [eX, e0] = (0, i.useState)(!1),
        [e1, e2] = (0, i.useState)(!1),
        [e4, e5] = (0, i.useState)(null),
        [e3, e7] = (0, i.useState)(!1),
        e8 = (0, i.useId)(),
        [e6, e9] = (0, i.useState)(null)
      if (eE[0] !== e$.files || eE[1] !== e6?.id) {
        let e
        ;(eE[4] !== e6?.id ? ((e = (e) => e.id === e6?.id), (eE[4] = e6?.id), (eE[5] = e)) : (e = eE[5]),
          (r = null != (t = e$.files.find(e)) && "svg" === (0, x.Zo)(t.path)),
          (eE[0] = e$.files),
          (eE[1] = e6?.id),
          (eE[2] = t),
          (eE[3] = r))
      } else ((t = eE[2]), (r = eE[3]))
      let te = r,
        tt = (0, i.useRef)(null),
        tr = (0, i.useRef)(null),
        tl = (0, i.useRef)(!1)
      eE[6] !== eU || eE[7] !== eG?.userId || eE[8] !== eN
        ? ((d = eN ? (0, A.wu)(eN, eG?.userId) : eU), (eE[6] = eU), (eE[7] = eG?.userId), (eE[8] = eN), (eE[9] = d))
        : (d = eE[9])
      let ta = d
      eE[10] !== e$ ? ((N = T(e$)), (eE[10] = e$), (eE[11] = N)) : (N = eE[11])
      let ts = N,
        ti = e$.description.length > 500,
        tn = ts ?? (e1 ? "save" : null)
      eE[12] !== eL.description ||
      eE[13] !== eL.files ||
      eE[14] !== eL.instructions ||
      eE[15] !== eL.name ||
      eE[16] !== e$.description ||
      eE[17] !== e$.files ||
      eE[18] !== e$.instructions ||
      eE[19] !== e$.name
        ? ((O =
            e$.name !== eL.name ||
            e$.description !== eL.description ||
            e$.instructions !== eL.instructions ||
            e$.files.length !== eL.files.length ||
            e$.files.some((e, t) => e.path !== eL.files[t].path || e.source !== eL.files[t].source)),
          (eE[12] = eL.description),
          (eE[13] = eL.files),
          (eE[14] = eL.instructions),
          (eE[15] = eL.name),
          (eE[16] = e$.description),
          (eE[17] = e$.files),
          (eE[18] = e$.instructions),
          (eE[19] = e$.name),
          (eE[20] = O))
        : (O = eE[20])
      let to = O,
        td = to || eV
      eE[21] !== eR || eE[22] !== eN
        ? ((G = (e) => {
            if ((tt.current?.abort(), null == e)) return void e9(null)
            if ("text" === e.source.kind || !R(e))
              return void e9({ id: e.id, status: "ready", content: "text" === e.source.kind ? e.source.content : null })
            let t = new AbortController()
            ;((tt.current = t),
              e9({ id: e.id, content: null, status: "loading" }),
              F(eR, e, eN, t.signal)
                .then(ec)
                .then((r) => {
                  t.signal.aborted || e9({ id: e.id, content: r, status: "ready" })
                })
                .catch(() => {
                  t.signal.aborted || e9({ id: e.id, content: null, status: "error" })
                }))
          }),
          (eE[21] = eR),
          (eE[22] = eN),
          (eE[23] = G))
        : (G = eE[23])
      let tc = G
      ;(eE[24] === Symbol.for("react.memo_cache_sentinel")
        ? ((U = () => () => {
            ;(tr.current?.abort(), tt.current?.abort())
          }),
          (J = []),
          (eE[24] = U),
          (eE[25] = J))
        : ((U = eE[24]), (J = eE[25])),
        (0, i.useEffect)(U, J),
        eE[26] !== td
          ? ((L = () => {
              if (td)
                return (
                  window.addEventListener("beforeunload", ed),
                  () => window.removeEventListener("beforeunload", ed)
                )
            }),
            ($ = [td]),
            (eE[26] = td),
            (eE[27] = L),
            (eE[28] = $))
          : ((L = eE[27]), ($ = eE[28])),
        (0, i.useEffect)(L, $),
        eE[29] !== td || eE[30] !== eT
          ? ((K = () => {
              td ? e7(!0) : eT()
            }),
            (eE[29] = td),
            (eE[30] = eT),
            (eE[31] = K))
          : (K = eE[31]))
      let tu = K
      eE[32] !== ta ||
      eE[33] !== e$ ||
      eE[34] !== eF ||
      eE[35] !== eO ||
      eE[36] !== eR ||
      eE[37] !== eN ||
      eE[38] !== ts
        ? ((V = (e) => {
            let t = void 0 !== e && e
            if (!ta || null != tr.current || (e2(!1), ts)) return
            let r = new AbortController()
            ;((tr.current = r),
              eB(!0),
              e5(null),
              (async function (e, t, r, l, a) {
                let s,
                  i = e.get(C.Jp)
                if (null == i || !0 !== e.get(C.Zf) || (r ? !(0, A.wu)(r, i.userId) : !e.get(C.Vq)) || null != T(t))
                  throw Error("Skill draft cannot be saved")
                let n = {
                    id: r?.id,
                    name: t.name,
                    display_name: r?.display_name,
                    description: t.description,
                    instructions: t.instructions,
                    apply_resolution: l,
                    files: [],
                    file_contents: [],
                  },
                  o = () => e.get(C.Jp)?.accountId === i.accountId && e.get(C.Jp)?.userId === i.userId
                if (t.files.some(({ source: e }) => "local" === e.kind) && !e.get(C.oo))
                  throw Error("Skill upload permission required")
                n.file_contents = t.files.flatMap(({ path: e, source: t }) =>
                  "text" === t.kind ? [{ path: e, content: t.content }] : [],
                )
                let d = await Promise.all(
                  t.files.map(async ({ path: t, source: r }) => {
                    if ((a.throwIfAborted(), !o() || "text" === r.kind)) return null
                    if ("stored" === r.kind) return { ...r.reference, path: t }
                    let { uploads: l } = await q.Request.safePost("/hazelnuts/draft/uploads", {
                        additionalHeaders: { "ChatGPT-Account-ID": i.accountId },
                        requestBody: {
                          files: [{ filename: r.file.name, content_type: r.file.type || "application/octet-stream" }],
                        },
                        signal: a,
                      }),
                      s = l[0]
                    if (null == s) throw Error("Skill upload unavailable")
                    return o() &&
                      (await (0, P.uploadChatGptFileBytes)(e, {
                        file: r.file,
                        fileId: s.file_id,
                        fileName: r.file.name,
                        contentType: r.file.type || "application/octet-stream",
                        uploadUrl: s.upload_url,
                        signal: a,
                      }),
                      o())
                      ? (await q.Request.safePost("/hazelnuts/uploads/finish", {
                          additionalHeaders: { "ChatGPT-Account-ID": i.accountId },
                          requestBody: { file_id: s.file_id },
                          signal: a,
                        }),
                        { file_id: s.file_id, path: t })
                      : null
                  }),
                )
                if (((n.files = d.filter((e) => null != e)), a.throwIfAborted(), !o())) return null
                try {
                  s = await q.Request.safePost("/hazelnuts/draft", {
                    additionalHeaders: { "ChatGPT-Account-ID": i.accountId },
                    requestBody: n,
                    expectedErrorStatuses: [400, 401, 403, 404, 409, 413, 422],
                    signal: a,
                  })
                } catch (c) {
                  if (
                    !(c instanceof E.FetchError) ||
                    404 !== c.status ||
                    !r?.sediment_id ||
                    !t.files.some(({ source: e }) => "stored" === e.kind && e.reference.file_id === r.sediment_id)
                  )
                    throw c
                  if ((a.throwIfAborted(), !o())) return null
                  let e = await q.Request.safeGet("/hazelnuts/{hazelnut_id}", {
                    additionalHeaders: { "ChatGPT-Account-ID": i.accountId },
                    parameters: { path: { hazelnut_id: r.id }, query: { include_permissions: !0 } },
                    expectedErrorStatuses: [403, 404],
                    signal: a,
                  })
                  if ((a.throwIfAborted(), !o())) return null
                  if (
                    !e.sediment_id ||
                    e.sediment_id === r.sediment_id ||
                    e.permissions?.can_read === !1 ||
                    !(0, A.wu)(e, i.userId)
                  )
                    throw c
                  let l = d.map((l, a) => {
                    let { source: s } = t.files[a]
                    if ("stored" !== s.kind || s.reference.file_id !== r.sediment_id) return l
                    let i = e.files[s.reference.path]
                    if (null == i) throw c
                    return { file_id: e.sediment_id, path: t.files[a].path, range: i }
                  })
                  s = await q.Request.safePost("/hazelnuts/draft", {
                    additionalHeaders: { "ChatGPT-Account-ID": i.accountId },
                    requestBody: { ...n, files: l.filter((e) => null != e) },
                    expectedErrorStatuses: [400, 401, 403, 404, 409, 413, 422],
                    signal: a,
                  })
                }
                let c = s.hazelnuts[0]
                if (null == c) throw Error("Skill save returned no skill")
                let u = { ...c, permissions: c.permissions ?? r?.permissions },
                  p = ["browser-skills", i.accountId, i.userId]
                for (let t of (await e.queryClient.cancelQueries({ queryKey: p }),
                e.queryClient.setQueriesData({ queryKey: [...p, "collection"] }, (e) =>
                  e?.map((e) => (e.id === u.id ? u : e)),
                ),
                ["created", "installed"]))
                  ("created" === t ? u.creator_id === i.userId : u.enabled) &&
                    e.queryClient.setQueryData([...p, "collection", t], (e) => [
                      ...(e?.filter((e) => e.id !== u.id) ?? []),
                      u,
                    ])
                return (e.queryClient.setQueryData([...p, "detail", u.id], u),
                await e.queryClient.invalidateQueries({ queryKey: [...p, "editor", u.id], refetchType: "none" }),
                o())
                  ? ((0, D.yy)(e, r ? M.Qz : M.kI, { hazelnutId: u.id }), u)
                  : null
              })(eR, e$, eN, t, r.signal)
                .then((e) => {
                  if (null == e || r.signal.aborted) return
                  let t = {
                    ...e$,
                    name: e.name,
                    description: e.description,
                    files: e$.files.map((t) =>
                      "text" !== t.source.kind && e.sediment_id && e.files[t.path]
                        ? {
                            ...t,
                            source: {
                              kind: "stored",
                              reference: { file_id: e.sediment_id, path: t.path, range: e.files[t.path] },
                            },
                          }
                        : t,
                    ),
                  }
                  ;(eK(t),
                    eW(t),
                    eR.query.setData(z, e.id, { skill: e, draft: t }),
                    eR
                      .get(y.Id)
                      .success(eF.formatMessage({ id: "browserSkills.editor.saved", defaultMessage: "Skill saved" })),
                    e.id !== eN?.id &&
                      ((tl.current = !0),
                      eO(`/skills/editor/${encodeURIComponent(e.id)}`, {
                        replace: !0,
                        state: { initialTab: "skills" },
                      })))
                })
                .catch((e) => {
                  if (r.signal.aborted) return
                  let l = t ? null : (0, j.bM)(e)
                  l ? e5(l) : e2(!0)
                })
                .finally(() => {
                  ;((tr.current = null), eB(!1))
                }))
          }),
          (eE[32] = ta),
          (eE[33] = e$),
          (eE[34] = eF),
          (eE[35] = eO),
          (eE[36] = eR),
          (eE[37] = eN),
          (eE[38] = ts),
          (eE[39] = V))
        : (V = eE[39])
      let tp = V,
        tf = e$.instructions
      ;(t && (tf = "text" === t.source.kind ? t.source.content : (e6?.content ?? "")),
        eE[40] !== eT
          ? ((B = () => {
              ;((tl.current = !0), tr.current?.abort(), eT())
            }),
            (eE[40] = eT),
            (eE[41] = B))
          : (B = eE[41]))
      let th = B,
        tm = !ta || eV
      ;(eE[42] !== eN
        ? ((Z = eN
            ? (0, l.jsx)(o.A, { id: "browserSkills.editor.editTitle", defaultMessage: "Edit skill" })
            : (0, l.jsx)(o.A, { id: "browserSkills.editor.createTitle", defaultMessage: "Create skill" })),
          (eE[42] = eN),
          (eE[43] = Z))
        : (Z = eE[43]),
        eE[44] !== eG?.isWorkspace || eE[45] !== eV || eE[46] !== eN
          ? ((H =
              eN && eG?.isWorkspace
                ? (0, l.jsxs)(f.$, {
                    type: "button",
                    color: "outline",
                    size: "dialogAction",
                    disabled: eV,
                    onClick: () => e0(!0),
                    children: [
                      (0, l.jsx)(m._Ui, {}),
                      (0, l.jsx)(o.A, { id: "browserSkills.share", defaultMessage: "Share" }),
                    ],
                  })
                : null),
            (eE[44] = eG?.isWorkspace),
            (eE[45] = eV),
            (eE[46] = eN),
            (eE[47] = H))
          : (H = eE[47]))
      let tg = eV || !eN?.sediment_id || eN.permissions?.can_export === !1
      ;(eE[48] !== eZ || eE[49] !== eR || eE[50] !== eN
        ? ((Q = () => {
            eN &&
              !eZ &&
              (eH(!0),
              eY(!1),
              (0, v._d)(eR, eN)
                .catch(() => eY(!0))
                .finally(() => eH(!1)))
          }),
          (eE[48] = eZ),
          (eE[49] = eR),
          (eE[50] = eN),
          (eE[51] = Q))
        : (Q = eE[51]),
        eE[52] === Symbol.for("react.memo_cache_sentinel")
          ? ((Y = (0, l.jsx)(m.EYt, {})),
            (X = (0, l.jsx)(o.A, { id: "browserSkills.editor.downloadSkill", defaultMessage: "Download skill" })),
            (eE[52] = Y),
            (eE[53] = X))
          : ((Y = eE[52]), (X = eE[53])),
        eE[54] !== eZ || eE[55] !== tg || eE[56] !== Q
          ? ((ee = (0, l.jsxs)(f.$, {
              type: "button",
              color: "outline",
              size: "dialogAction",
              loading: eZ,
              disabled: tg,
              onClick: Q,
              children: [Y, X],
            })),
            (eE[54] = eZ),
            (eE[55] = tg),
            (eE[56] = Q),
            (eE[57] = ee))
          : (ee = eE[57]))
      let tb = tm || null != ts || (null != eN && !to)
      ;(eE[58] !== eN
        ? ((et = eN
            ? (0, l.jsx)(o.A, { id: "browserSkills.editor.save", defaultMessage: "Save changes" })
            : (0, l.jsx)(o.A, { id: "browserSkills.editor.create", defaultMessage: "Create" })),
          (eE[58] = eN),
          (eE[59] = et))
        : (et = eE[59]),
        eE[60] !== eV || eE[61] !== tb || eE[62] !== et
          ? ((er = (0, l.jsx)(f.$, {
              type: "submit",
              color: "primary",
              size: "dialogAction",
              loading: eV,
              disabled: tb,
              children: et,
            })),
            (eE[60] = eV),
            (eE[61] = tb),
            (eE[62] = et),
            (eE[63] = er))
          : (er = eE[63]),
        eE[64] !== H || eE[65] !== ee || eE[66] !== er
          ? ((ea = (0, l.jsxs)("div", {
              className: "flex flex-wrap items-center justify-end gap-2",
              children: [H, ee, er],
            })),
            (eE[64] = H),
            (eE[65] = ee),
            (eE[66] = er),
            (eE[67] = ea))
          : (ea = eE[67]),
        eE[68] !== tp ? ((es = () => tp()), (eE[68] = tp), (eE[69] = es)) : (es = eE[69]))
      let ty = t?.id ?? null
      return (
        eE[70] !== e$
          ? ((ei = (e) => {
              ;(eK({ ...e$, files: e }), e5(null))
            }),
            (eE[70] = e$),
            (eE[71] = ei))
          : (ei = eE[71]),
        eE[72] !== e$.files || eE[73] !== tm || eE[74] !== tc || eE[75] !== eN || eE[76] !== ty || eE[77] !== ei
          ? ((en = (0, l.jsx)("aside", {
              className: "w-full shrink-0 border-e border-default bg-surface-secondary p-5 md:w-80 md:overflow-y-auto",
              children: (0, l.jsx)(W, {
                selectedId: ty,
                onSelect: tc,
                files: e$.files,
                skill: eN,
                disabled: tm,
                onChange: ei,
              }),
            })),
            (eE[72] = e$.files),
            (eE[73] = tm),
            (eE[74] = tc),
            (eE[75] = eN),
            (eE[76] = ty),
            (eE[77] = ei),
            (eE[78] = en))
          : (en = eE[78]),
        eE[79] !== ta
          ? ((ef = ta
              ? null
              : (0, l.jsx)("p", {
                  role: "alert",
                  children: (0, l.jsx)(o.A, {
                    id: "browserSkills.editor.readOnly",
                    defaultMessage: "You don't have permission to edit this skill",
                  }),
                })),
            (eE[79] = ta),
            (eE[80] = ef))
          : (ef = eE[80]),
        eE[81] !== ti || eE[82] !== e$ || eE[83] !== tm || eE[84] !== e8 || eE[85] !== eF || eE[86] !== t
          ? ((eh =
              null == t
                ? (0, l.jsx)(k.t, {
                    dividers: !1,
                    children: (0, l.jsxs)("dl", {
                      className: "@container p-4",
                      children: [
                        (0, l.jsx)(h.l, {
                          label: (0, l.jsx)("label", {
                            htmlFor: `${e8}-name`,
                            children: (0, l.jsx)(o.A, { id: "browserSkills.editor.name", defaultMessage: "Name" }),
                          }),
                          children: (0, l.jsx)(b.pd, {
                            id: `${e8}-name`,
                            autoFocus: !0,
                            value: e$.name,
                            placeholder: eF.formatMessage({
                              id: "browserSkills.editor.namePlaceholder",
                              defaultMessage: "your-skill-name",
                            }),
                            maxLength: 64,
                            disabled: tm,
                            onChange: (e) => {
                              ;(eK({ ...e$, name: e.target.value }), e5(null))
                            },
                          }),
                        }),
                        (0, l.jsx)(h.l, {
                          label: (0, l.jsx)("label", {
                            htmlFor: `${e8}-description`,
                            children: (0, l.jsx)(o.A, {
                              id: "browserSkills.editor.description",
                              defaultMessage: "Description",
                            }),
                          }),
                          children: (0, l.jsxs)("div", {
                            className: "flex w-full flex-col gap-2",
                            children: [
                              (0, l.jsx)(b.TM, {
                                id: `${e8}-description`,
                                variant: "settings",
                                autoResize: !0,
                                rows: 1,
                                maxLength: 500,
                                value: e$.description,
                                "aria-invalid": ti,
                                "aria-describedby": `${e8}-description-count${ti ? ` ${e8}-description-error` : ""}`,
                                placeholder: eF.formatMessage({
                                  id: "browserSkills.editor.descriptionPlaceholder",
                                  defaultMessage: "Describe what the skill does",
                                }),
                                disabled: tm,
                                onChange: (e) => eK({ ...e$, description: e.target.value }),
                              }),
                              (0, l.jsx)("p", {
                                id: `${e8}-description-count`,
                                className: "text-xs text-secondary",
                                children: (0, l.jsx)(o.A, {
                                  id: "browserSkills.editor.descriptionCharacterCount",
                                  defaultMessage: "{count, number} / {limit, number} characters",
                                  values: { count: e$.description.length, limit: 500 },
                                }),
                              }),
                              ti
                                ? (0, l.jsx)("p", {
                                    id: `${e8}-description-error`,
                                    role: "alert",
                                    children: (0, l.jsx)(o.A, { ...ep.description, values: { limit: 500 } }),
                                  })
                                : null,
                            ],
                          }),
                        }),
                      ],
                    }),
                  })
                : null),
            (eE[81] = ti),
            (eE[82] = e$),
            (eE[83] = tm),
            (eE[84] = e8),
            (eE[85] = eF),
            (eE[86] = t),
            (eE[87] = eh))
          : (eh = eE[87]),
        eE[88] === Symbol.for("react.memo_cache_sentinel")
          ? ((em = (0, l.jsx)("h2", {
              className: "sr-only",
              children: (0, l.jsx)(o.A, { id: "browserSkills.editor.instructions", defaultMessage: "Instructions" }),
            })),
            (eE[88] = em))
          : (em = eE[88]),
        eE[89] !== t || eE[90] !== e6?.status
          ? ((eg = t && e6?.status === "loading" ? (0, l.jsx)(g.y, {}) : null),
            (eE[89] = t),
            (eE[90] = e6?.status),
            (eE[91] = eg))
          : (eg = eE[91]),
        eE[92] !== tc || eE[93] !== t || eE[94] !== e6?.status
          ? ((eb =
              t && e6?.status === "error"
                ? (0, l.jsxs)("div", {
                    role: "alert",
                    children: [
                      (0, l.jsx)(o.A, {
                        id: "browserSkills.editor.fileLoadFailed",
                        defaultMessage: "Couldn't load this file",
                      }),
                      (0, l.jsx)(f.$, {
                        type: "button",
                        color: "secondary",
                        onClick: () => tc(t),
                        children: (0, l.jsx)(o.A, { id: "browserSkills.editor.retry", defaultMessage: "Retry" }),
                      }),
                    ],
                  })
                : null),
            (eE[92] = tc),
            (eE[93] = t),
            (eE[94] = e6?.status),
            (eE[95] = eb))
          : (eb = eE[95]),
        eE[96] !== t
          ? ((ey =
              t && !R(t)
                ? (0, l.jsx)("p", {
                    className: "text-secondary",
                    children: (0, l.jsx)(o.A, {
                      id: "browserSkills.editor.downloadToView",
                      defaultMessage: "Use the file menu to download and view this file",
                    }),
                  })
                : null),
            (eE[96] = t),
            (eE[97] = ey))
          : (ey = eE[97]),
        eE[98] !== tf || eE[99] !== te || eE[100] !== t || eE[101] !== e6?.status
          ? ((ex =
              te && e6?.status === "ready"
                ? (0, l.jsx)("div", {
                    className: "flex flex-1 items-center justify-center overflow-auto p-3 text-sm",
                    children: (0, l.jsx)(
                      p.t,
                      {
                        className: "max-h-96 w-full",
                        alt: t.path,
                        svgString: tf,
                        onError: () => {
                          e9({ id: t.id, content: null, status: "error" })
                        },
                      },
                      t.id,
                    ),
                  })
                : null),
            (eE[98] = tf),
            (eE[99] = te),
            (eE[100] = t),
            (eE[101] = e6?.status),
            (eE[102] = ex))
          : (ex = eE[102]),
        eE[103] !== ta ||
        eE[104] !== e$ ||
        eE[105] !== tm ||
        eE[106] !== tf ||
        eE[107] !== eF ||
        eE[108] !== te ||
        eE[109] !== eV ||
        eE[110] !== t ||
        eE[111] !== e6
          ? ((ew =
              te || (null != t && (e6?.status !== "ready" || null == e6.content))
                ? null
                : (0, l.jsx)("div", {
                    className: "min-h-0 flex-1",
                    inert: tm,
                    children: (0, l.jsx)(
                      u.ChatGptCodeBlockEditor,
                      {
                        code: tf,
                        placeholder:
                          null == t
                            ? eF.formatMessage({
                                id: "browserSkills.editor.instructionsPlaceholder",
                                defaultMessage: "Write skill instructions\u2026",
                              })
                            : void 0,
                        language: null == t ? "markdown" : t.path.split(".").at(-1),
                        wrapLines: !0,
                        onBlur: eo,
                        onChange: (e) => {
                          ta &&
                            !eV &&
                            eK(
                              null == t
                                ? { ...e$, instructions: e }
                                : {
                                    ...e$,
                                    files: e$.files.map((r) =>
                                      r.id === t.id ? { ...r, source: { kind: "text", content: e } } : r,
                                    ),
                                  },
                            )
                        },
                      },
                      t?.id ?? "SKILL.md",
                    ),
                  })),
            (eE[103] = ta),
            (eE[104] = e$),
            (eE[105] = tm),
            (eE[106] = tf),
            (eE[107] = eF),
            (eE[108] = te),
            (eE[109] = eV),
            (eE[110] = t),
            (eE[111] = e6),
            (eE[112] = ew))
          : (ew = eE[112]),
        eE[113] !== eg || eE[114] !== eb || eE[115] !== ey || eE[116] !== ex || eE[117] !== ew
          ? ((ek = (0, l.jsxs)("section", {
              className: "flex min-h-0 flex-1 flex-col gap-2",
              children: [em, eg, eb, ey, ex, ew],
            })),
            (eE[113] = eg),
            (eE[114] = eb),
            (eE[115] = ey),
            (eE[116] = ex),
            (eE[117] = ew),
            (eE[118] = ek))
          : (ek = eE[118]),
        eE[119] !== tn || eE[120] !== t
          ? ((e_ =
              tn && ("description" !== tn || null != t)
                ? (0, l.jsx)("p", { role: "alert", children: (0, l.jsx)(o.A, { ...ep[tn], values: { limit: 500 } }) })
                : null),
            (eE[119] = tn),
            (eE[120] = t),
            (eE[121] = e_))
          : (e_ = eE[121]),
        eE[122] !== eQ
          ? ((ev = eQ
              ? (0, l.jsx)("p", {
                  role: "alert",
                  children: (0, l.jsx)(o.A, {
                    id: "browserSkills.editor.downloadFailed",
                    defaultMessage: "Couldn't download this skill. Try again.",
                  }),
                })
              : null),
            (eE[122] = eQ),
            (eE[123] = ev))
          : (ev = eE[123]),
        eE[124] !== ef || eE[125] !== eh || eE[126] !== ek || eE[127] !== e_ || eE[128] !== ev
          ? ((ej = (0, l.jsxs)("main", {
              className: "flex min-w-0 flex-1 flex-col gap-4 p-5 md:overflow-y-auto",
              children: [ef, eh, ek, e_, ev],
            })),
            (eE[124] = ef),
            (eE[125] = eh),
            (eE[126] = ek),
            (eE[127] = e_),
            (eE[128] = ev),
            (eE[129] = ej))
          : (ej = eE[129]),
        eE[130] !== en || eE[131] !== ej
          ? ((eS = (0, l.jsxs)("div", {
              className: "flex min-h-0 flex-1 flex-col overflow-y-auto md:flex-row md:overflow-hidden",
              children: [en, ej],
            })),
            (eE[130] = en),
            (eE[131] = ej),
            (eE[132] = eS))
          : (eS = eE[132]),
        eE[133] !== tu || eE[134] !== Z || eE[135] !== ea || eE[136] !== es || eE[137] !== eS
          ? ((eA = (0, l.jsx)(el, { title: Z, actions: ea, onClose: tu, onSubmit: es, children: eS })),
            (eE[133] = tu),
            (eE[134] = Z),
            (eE[135] = ea),
            (eE[136] = es),
            (eE[137] = eS),
            (eE[138] = eA))
          : (eA = eE[138]),
        eE[139] !== eX || eE[140] !== eN
          ? ((eI = eX && eN ? (0, l.jsx)(I.V, { skill: eN, onClose: () => e0(!1) }) : null),
            (eE[139] = eX),
            (eE[140] = eN),
            (eE[141] = eI))
          : (eI = eE[141]),
        eE[142] !== ta || eE[143] !== e4 || eE[144] !== tp || eE[145] !== eV
          ? ((eC = e4
              ? (0, l.jsx)(S.w, {
                  resolution: e4,
                  disabled: eV || !ta,
                  onCancel: () => e5(null),
                  onConfirm: () => tp(!0),
                })
              : null),
            (eE[142] = ta),
            (eE[143] = e4),
            (eE[144] = tp),
            (eE[145] = eV),
            (eE[146] = eC))
          : (eC = eE[146]),
        eE[147] === Symbol.for("react.memo_cache_sentinel") ? ((eM = () => e7(!1)), (eE[147] = eM)) : (eM = eE[147]),
        eE[148] !== e3 || eE[149] !== th
          ? ((eP = (0, l.jsx)(_.D, { open: e3, onCancel: eM, onConfirm: th })),
            (eE[148] = e3),
            (eE[149] = th),
            (eE[150] = eP))
          : (eP = eE[150]),
        eE[151] !== eJ || eE[152] !== td
          ? ((eq = eJ
              ? (0, l.jsx)(eu, { shouldBlock: () => !tl.current && td, onDiscard: () => tr.current?.abort() })
              : null),
            (eE[151] = eJ),
            (eE[152] = td),
            (eE[153] = eq))
          : (eq = eE[153]),
        eE[154] !== eA || eE[155] !== eI || eE[156] !== eC || eE[157] !== eP || eE[158] !== eq
          ? ((eD = (0, l.jsxs)(l.Fragment, { children: [eA, eI, eC, eP, eq] })),
            (eE[154] = eA),
            (eE[155] = eI),
            (eE[156] = eC),
            (eE[157] = eP),
            (eE[158] = eq),
            (eE[159] = eD))
          : (eD = eE[159]),
        eD
      )
    }
    function eo() {}
    function ed(e) {
      e.preventDefault()
    }
    function ec(e) {
      return e.text()
    }
    function eu(e) {
      let t,
        r = (0, a.c)(3),
        { shouldBlock: s, onDiscard: i } = e,
        n = (0, c.KP)(s)
      return (
        r[0] !== n || r[1] !== i
          ? ((t =
              "blocked" === n.state
                ? (0, l.jsx)(_.D, {
                    open: !0,
                    onCancel: () => n.reset(),
                    onConfirm: () => {
                      ;(i(), n.proceed())
                    },
                  })
                : null),
            (r[0] = n),
            (r[1] = i),
            (r[2] = t))
          : (t = r[2]),
        t
      )
    }
    let ep = (0, d.YK)({
      name: {
        id: "browserSkills.editor.invalidName",
        defaultMessage: "Use up to 64 lowercase letters, numbers, and single hyphens between words",
      },
      instructions: {
        id: "browserSkills.editor.missingInstructions",
        defaultMessage: "Add instructions before saving",
      },
      description: {
        id: "browserSkills.editor.descriptionLimit",
        defaultMessage: "Description must be {limit, number} characters or fewer",
      },
      paths: {
        id: "browserSkills.editor.invalidPaths",
        defaultMessage: "Give each file a unique relative path. SKILL.md is reserved for instructions.",
      },
      save: {
        id: "browserSkills.editor.saveFailed",
        defaultMessage: "Couldn't save this skill. Your edits are still here; try again.",
      },
    })
  },
  kcrg(e, t, r) {
    let { compare: l } = new Intl.Collator(void 0, { numeric: !0, sensitivity: "base" })
    r.d(
      t,
      {},
      {
        n: function (e, t) {
          let r = new Map([["", []]])
          for (let t of e) {
            let e = t.path.split("/")
            e.pop()
            let l = ""
            for (let [t, a] of e.entries()) {
              let e = l ? `${l}/${a}` : a
              ;(r.has(e) || (r.set(e, []), r.get(l)?.push({ kind: "folder", path: e, name: a, depth: t })), (l = e))
            }
            r.get(l)?.push({ kind: "file", file: t, depth: e.length })
          }
          let a = [],
            s = (e) => {
              let i = r.get(e) ?? []
              for (let e of (i.sort((e, t) =>
                "folder" === e.kind
                  ? "folder" === t.kind
                    ? l(e.name, t.name)
                    : -1
                  : "file" === t.kind
                    ? l(e.file.path, t.file.path)
                    : 1,
              ),
              i))
                (a.push(e), "folder" !== e.kind || t.has(e.path) || s(e.path))
            }
          return (s(""), a)
        },
      },
    )
  },
  mv2N(e, t, r) {
    var l = r("fo2r"),
      a = r("Kwur"),
      s = r("OWtl"),
      i = r("eShZ"),
      n = r("VDGE"),
      o = r("Wjli")
    let d = (0, l.vU)(s.u, ({ skill: e, path: t }, { get: r }) => {
      let l = r(o.Jp)
      return {
        queryKey: ["browser-skills", l?.accountId, l?.userId, "file", e.id, e.sediment_id, e.check_sum_hash, t],
        enabled: null != l && !0 === r(o.Zf) && e.permissions?.can_read !== !1,
        staleTime: 3e5,
        queryFn: async ({ signal: r }) => {
          if (null == l) throw Error("Skills account unavailable")
          let { bytes: a } = await c(l.accountId, e, t, r)
          return new TextDecoder().decode(a)
        },
      }
    })
    async function c(e, t, r, l) {
      try {
        return { skill: t, bytes: await u(e, t, r, l) }
      } catch (n) {
        if (!t.sediment_id || !(n instanceof i.FetchError) || 404 !== n.status) throw n
        l?.throwIfAborted()
        let s = await a.Request.safeGet("/hazelnuts/{hazelnut_id}", {
          additionalHeaders: { "ChatGPT-Account-ID": e },
          expectedErrorStatuses: [403, 404],
          parameters: { path: { hazelnut_id: t.id }, query: { include_permissions: !0 } },
          signal: l,
        })
        if (!s.sediment_id || s.sediment_id === t.sediment_id || s.permissions?.can_read === !1 || null == s.files[r])
          throw n
        return { skill: s, bytes: await u(e, s, r, l) }
      }
    }
    async function u(e, t, r, l) {
      if (!t.sediment_id)
        return (
          await n._n
            .getInstance()
            .fetch(`/hazelnuts/${encodeURIComponent(t.id)}/files/download`, {
              method: "POST",
              headers: { ...(0, a.Zj)(), "ChatGPT-Account-ID": e, "Content-Type": "application/json" },
              body: JSON.stringify({ path: r }),
              signal: l,
            })
        ).arrayBuffer()
      let s = t.files[r]
      if (null == s) throw Error("Skill file is missing")
      if (0 === s.length) return new ArrayBuffer(0)
      let { download_url: i } = await a.Request.safePost("/hazelnuts/{hazelnut_id}/files/get_download_link", {
        additionalHeaders: { "ChatGPT-Account-ID": e },
        parameters: { path: { hazelnut_id: t.id } },
        requestBody: { file_id: t.sediment_id },
        expectedErrorStatuses: [403, 404],
        signal: l,
      })
      if (!i) throw Error("Skill download URL is missing")
      let o = await n._n
          .getInstance()
          .fetch(i, { headers: { Range: `bytes=${s.start}-${s.start + s.length - 1}` }, signal: l }),
        d = await o.arrayBuffer()
      if (206 === o.status) {
        let e = o.headers.get("Content-Range")
        if (null != e) {
          let t = /^bytes (\d+)-(\d+)\/(?:\d+|\*)$/iu.exec(e)
          if (null == t || Number(t[1]) !== s.start || Number(t[2]) !== s.start + s.length - 1)
            throw Error("Mismatched skill file range")
        }
      } else if (200 === o.status) d = d.slice(s.start, s.start + s.length)
      else throw Error("Unexpected skill file response")
      if (d.byteLength !== s.length) throw Error("Incomplete skill file")
      return d
    }
    r.d(t, {}, { A: d, M: c })
  },
  TlTE(e, t, r) {
    let l = "system_699a14cbc6e4819181b9a89478de1733"
    function a(e, t) {
      if (!(Date.parse(e.updated_at) > Date.parse(t.enabledFrom)) || "approved" === e.safety_check_status) return null
      let r = e.safety_scan?.risk_score
      return null == r || Number.isNaN(r)
        ? null
        : r >= t.blockedScore
          ? "blocked"
          : r >= t.warningScore
            ? "needsReview"
            : null
    }
    function s(e, t) {
      return !e.surfaces?.length || e.surfaces.includes(t)
    }
    function i(e, t) {
      return e.id !== l || t
    }
    r.d(
      t,
      {},
      {
        Dc: s,
        Fj: function (e) {
          return e.display_name?.trim() || e.name
        },
        K: function (e, t, r, l) {
          return e.enabled && e.permissions?.can_read !== !1 && s(e, t) && i(e, r) && null == a(e, l)
        },
        eN: i,
        l4: function (e, { workAllowed: t, workOnly: r }) {
          return t && s(e, "tpp") ? "tpp" : !r && s(e, "chat") ? "chat" : null
        },
        pk: function (e, t) {
          return !t || s(e, "tpp")
        },
        sV: a,
        wu: function (e, t) {
          return (
            !e.id.startsWith("system_") && (e.permissions?.can_write ?? (null != e.creator_id && e.creator_id === t))
          )
        },
        x1: l,
      },
    )
  },
  OZHl(e, t, r) {
    var l = r("alUj"),
      a = r("niyd"),
      s = r("fo2r"),
      i = r("AApV"),
      n = r("VsZQ"),
      o = r("Uokk"),
      d = r("iFq6"),
      c = r("Kwur"),
      u = r("OAko"),
      p = r("ygO2"),
      f = r("mUDD"),
      h = r("bVeK"),
      m = r("RNul"),
      g = r("AOG7"),
      b = r("OWtl"),
      y = r("Q81u"),
      x = r("iJG7"),
      w = r("eB97"),
      k = r("ENs9"),
      _ = r("wuZu"),
      v = r("FGv0"),
      j = r("TlTE"),
      S = r("Wjli")
    function A(e) {
      return !e.success
    }
    function I(e) {
      return e.target
    }
    function C(e) {
      return { id: `group:${e.id}`, label: e.name, target: { principal_type: "group", principal_id: e.id } }
    }
    function M(e) {
      return { id: `group:${e.id}`, label: e.name, target: { principal_type: "group", principal_id: e.id } }
    }
    function P(e) {
      return {
        id: `user:${e.account_user_id}`,
        colorKey: e.account_user_id,
        label: e.name || e.email || e.account_user_id,
        secondaryLabel: e.email ?? void 0,
        target: { principal_type: "user", principal_id: e.account_user_id },
      }
    }
    r.d(
      t,
      {},
      {
        V: function (e) {
          let t,
            r,
            q,
            D,
            E,
            N,
            z,
            T,
            R,
            F,
            O,
            G,
            U,
            J,
            L,
            W,
            $,
            K,
            V = (0, a.c)(96),
            { skill: B, onClose: Z } = e,
            H = (0, s.gh)(b.u),
            Q = (0, n.A)(),
            Y = (0, s.Ul)(S.Jp),
            X = (0, s.Ul)(S.R),
            { data: ee } = (0, u.YL)(),
            { data: et, isError: er, refetch: el } = (0, s._U)(S.WT, B.id),
            { data: ea } = (0, s._U)(S.n1, B.id)
          V[0] !== et?.principals ||
          V[1] !== et?.principals.find ||
          V[2] !== B.creator_id ||
          V[3] !== B.creator_name ||
          V[4] !== ea?.creator_name
            ? ((t =
                et?.principals.find((e) => "user" === e.principal_type && e.principal_id === B.creator_id)?.name ||
                ea?.creator_name ||
                B.creator_name),
              (V[0] = et?.principals),
              (V[1] = et?.principals.find),
              (V[2] = B.creator_id),
              (V[3] = B.creator_name),
              (V[4] = ea?.creator_name),
              (V[5] = t))
            : (t = V[5])
          let es = t,
            [ei, en] = (0, i.useState)("")
          V[6] === Symbol.for("react.memo_cache_sentinel") ? ((r = []), (V[6] = r)) : (r = V[6])
          let [eo, ed] = (0, i.useState)(r),
            [ec, eu] = (0, i.useState)(!1),
            [ep, ef] = (0, i.useState)(!1),
            [eh, em] = (0, i.useState)(!1),
            [eg, eb] = (0, i.useState)(null),
            ey = et?.workspace_access_state ?? "restricted",
            ex = X.individuals && B.permissions?.can_share === !0,
            ew = X.workspace && B.permissions?.can_share_workspace === !0,
            ek = X.enableWorkspace && B.permissions?.can_enable_share === !0,
            e_ = ex && "restricted" === ey,
            ev = e_ ? ei : "",
            { data: ej, isError: eS } = (0, g.Nv)(ev),
            { data: eA, isError: eI } = (0, g.Nc)(ev),
            { data: eC, isError: eM } = (0, s._U)(d.l, Y?.accountId ?? "", { enabled: e_ }) ?? {},
            eP = ee?.id === Y?.accountId ? ee?.name : void 0
          V[7] !== e_ ||
          V[8] !== et ||
          V[9] !== eA ||
          V[10] !== ev ||
          V[11] !== eo ||
          V[12] !== B.creator_id ||
          V[13] !== eC ||
          V[14] !== eM ||
          V[15] !== ej
            ? ((q =
                null == ej && null == eA && null == eC
                  ? void 0
                  : [
                      ...(ej?.map(P) ?? []),
                      ...(eA?.map(M) ?? []),
                      ...(e_ && !eM
                        ? (eC ?? [])
                            .filter(
                              (e) =>
                                !eA?.some((t) => t.id === e.id) &&
                                e.name.toLocaleLowerCase().includes(ev.trim().toLocaleLowerCase()),
                            )
                            .map(C)
                        : []),
                    ].filter(
                      (e) =>
                        !eo.some((t) => t.id === e.id) &&
                        ("user" !== e.target.principal_type || e.target.principal_id !== B.creator_id) &&
                        !et?.principals.some(
                          (t) =>
                            t.principal_type === e.target.principal_type && t.principal_id === e.target.principal_id,
                        ),
                    )),
              (V[7] = e_),
              (V[8] = et),
              (V[9] = eA),
              (V[10] = ev),
              (V[11] = eo),
              (V[12] = B.creator_id),
              (V[13] = eC),
              (V[14] = eM),
              (V[15] = ej),
              (V[16] = q))
            : (q = V[16])
          let eq = q
          V[17] !== Y || V[18] !== ec || V[19] !== H
            ? ((D = async (e) => {
                if (
                  !ec &&
                  null != Y &&
                  !0 === H.get(S.Zf) &&
                  H.get(S.Jp)?.accountId === Y.accountId &&
                  H.get(S.Jp)?.userId === Y.userId
                ) {
                  ;(eu(!0), ef(!1))
                  try {
                    await e()
                  } catch {
                    ef(!0)
                  }
                  eu(!1)
                }
              }),
              (V[17] = Y),
              (V[18] = ec),
              (V[19] = H),
              (V[20] = D))
            : (D = V[20])
          let eD = D,
            eE = Y?.accountId ?? ""
          V[21] !== eE ? ((E = { "ChatGPT-Account-ID": eE }), (V[21] = eE), (V[22] = E)) : (E = V[22])
          let eN = E
          V[23] !== B.id ? ((N = { hazelnut_id: B.id }), (V[23] = B.id), (V[24] = N)) : (N = V[24])
          let ez = N
          V[25] !== e_ || V[26] !== eN || V[27] !== ez || V[28] !== el || V[29] !== eD || V[30] !== eo
            ? ((z = () => {
                e_ &&
                  0 !== eo.length &&
                  eD(async () => {
                    let e = await c.Request.safePost("/hazelnuts/{hazelnut_id}/share", {
                      additionalHeaders: eN,
                      parameters: { path: ez },
                      requestBody: { targets: eo.map(I) },
                    })
                    await el()
                    let t = e.attempts.filter(A)
                    if (
                      (ed(
                        eo.filter((e) =>
                          t.some(
                            (t) =>
                              t.principal_type === e.target.principal_type && t.principal_id === e.target.principal_id,
                          ),
                        ),
                      ),
                      t.length > 0)
                    )
                      throw Error("Some skill invitations failed")
                  })
              }),
              (V[25] = e_),
              (V[26] = eN),
              (V[27] = ez),
              (V[28] = el),
              (V[29] = eD),
              (V[30] = eo),
              (V[31] = z))
            : (z = V[31])
          let eT = z
          V[32] !== eP
            ? ((T = (e) =>
                "restricted" === e
                  ? (0, l.jsx)(o.A, { id: "browserSkills.sharing.invited", defaultMessage: "Only those invited" })
                  : "enabled" === e
                    ? eP
                      ? (0, l.jsx)(o.A, {
                          id: "browserSkills.sharing.enabled",
                          defaultMessage: "Installed for everyone at {workspaceName}",
                          values: { workspaceName: eP },
                        })
                      : (0, l.jsx)(o.A, {
                          id: "browserSkills.sharing.enabledFallback",
                          defaultMessage: "Installed for everyone in your workspace",
                        })
                    : eP
                      ? (0, l.jsx)(o.A, {
                          id: "browserSkills.sharing.workspace",
                          defaultMessage: "Anyone at {workspaceName}",
                          values: { workspaceName: eP },
                        })
                      : (0, l.jsx)(o.A, {
                          id: "browserSkills.sharing.workspaceFallback",
                          defaultMessage: "Anyone in your workspace",
                        })),
              (V[32] = eP),
              (V[33] = T))
            : (T = V[33])
          let eR = T,
            eF = !ew && !ek,
            eO = null == et || er
          return (
            V[34] !== B ? ((R = (0, j.Fj)(B)), (V[34] = B), (V[35] = R)) : (R = V[35]),
            V[36] !== R
              ? ((F = (0, l.jsx)(o.A, {
                  id: "browserSkills.sharing.namedSkillTitle",
                  defaultMessage: "Share {name}",
                  values: { name: R },
                })),
                (V[36] = R),
                (V[37] = F))
              : (F = V[37]),
            V[38] === Symbol.for("react.memo_cache_sentinel")
              ? ((O = (0, l.jsx)(o.A, { id: "browserSkills.sharing.cancel", defaultMessage: "Cancel" })), (V[38] = O))
              : (O = V[38]),
            V[39] !== Z || V[40] !== ec
              ? ((G = (0, l.jsx)(
                  p.$,
                  { type: "button", color: "secondary", size: "detailAction", disabled: ec, onClick: Z, children: O },
                  "cancel",
                )),
                (V[39] = Z),
                (V[40] = ec),
                (V[41] = G))
              : (G = V[41]),
            V[42] !== e_ ||
            V[43] !== eh ||
            V[44] !== ec ||
            V[45] !== eD ||
            V[46] !== eo.length ||
            V[47] !== eO ||
            V[48] !== B.id
              ? ((U =
                  eo.length > 0
                    ? (0, l.jsx)(
                        p.$,
                        {
                          type: "submit",
                          color: "primary",
                          size: "detailAction",
                          loading: ec,
                          disabled: !e_ || eO,
                          children: (0, l.jsx)(o.A, { id: "browserSkills.sharing.invite", defaultMessage: "Invite" }),
                        },
                        "invite",
                      )
                    : (0, l.jsxs)(
                        p.$,
                        {
                          type: "button",
                          color: "primary",
                          size: "detailAction",
                          disabled: ec,
                          onClick: () =>
                            void eD(async () => {
                              let e = new URL("/skills", window.location.origin)
                              if ((e.searchParams.set("skill_id", B.id), !(await (0, v.y2)(e.toString()))))
                                throw Error("Could not copy skill link")
                              em(!0)
                            }),
                          children: [
                            (0, l.jsx)(h.DIB, {}),
                            eh
                              ? (0, l.jsx)(o.A, { id: "browserSkills.sharing.copied", defaultMessage: "Link copied" })
                              : (0, l.jsx)(o.A, { id: "browserSkills.sharing.copy", defaultMessage: "Copy link" }),
                          ],
                        },
                        "copy-link",
                      )),
                (V[42] = e_),
                (V[43] = eh),
                (V[44] = ec),
                (V[45] = eD),
                (V[46] = eo.length),
                (V[47] = eO),
                (V[48] = B.id),
                (V[49] = U))
              : (U = V[49]),
            V[50] !== G || V[51] !== U ? ((J = [G, U]), (V[50] = G), (V[51] = U), (V[52] = J)) : (J = V[52]),
            V[53] !== ep || V[54] !== er || V[55] !== el
              ? ((L =
                  ep || er
                    ? (0, l.jsxs)(f.OO, {
                        children: [
                          (0, l.jsx)("p", {
                            role: "alert",
                            children: (0, l.jsx)(o.A, {
                              id: "browserSkills.sharing.error",
                              defaultMessage: "Couldn't update or load sharing. Please try again.",
                            }),
                          }),
                          er
                            ? (0, l.jsx)(p.$, {
                                onClick: () => void el(),
                                children: (0, l.jsx)(o.A, { id: "browserSkills.retry", defaultMessage: "Retry" }),
                              })
                            : null,
                        ],
                      })
                    : null),
                (V[53] = ep),
                (V[54] = er),
                (V[55] = el),
                (V[56] = L))
              : (L = V[56]),
            V[57] !== et || V[58] !== er
              ? ((W = null != et || er ? null : (0, l.jsx)(f.OO, { children: (0, l.jsx)(m.y, {}) })),
                (V[57] = et),
                (V[58] = er),
                (V[59] = W))
              : (W = V[59]),
            V[60] !== ey ||
            V[61] !== ek ||
            V[62] !== ex ||
            V[63] !== ew ||
            V[64] !== es ||
            V[65] !== et ||
            V[66] !== eI ||
            V[67] !== eN ||
            V[68] !== Y?.accountId ||
            V[69] !== Y?.userId ||
            V[70] !== Q ||
            V[71] !== eq ||
            V[72] !== ez ||
            V[73] !== ec ||
            V[74] !== eg ||
            V[75] !== ei ||
            V[76] !== el ||
            V[77] !== eR ||
            V[78] !== eD ||
            V[79] !== H ||
            V[80] !== eo ||
            V[81] !== eO ||
            V[82] !== B.creator_id ||
            V[83] !== eM ||
            V[84] !== eS ||
            V[85] !== eF
              ? (($ = eO
                  ? null
                  : (0, l.jsxs)(l.Fragment, {
                      children: [
                        (0, l.jsx)(f.OO, {
                          children: (0, l.jsx)(k.X, {
                            ariaLabel: Q.formatMessage({
                              id: "browserSkills.sharing.people",
                              defaultMessage: "Add people or groups",
                            }),
                            placeholder: Q.formatMessage({
                              id: "browserSkills.sharing.people",
                              defaultMessage: "Add people or groups",
                            }),
                            emptyMessage: (0, l.jsx)(o.A, {
                              id: "browserSkills.sharing.noMatches",
                              defaultMessage: "No people or groups found",
                            }),
                            disabled: !ex || ec || "restricted" !== ey,
                            query: ei,
                            options: eq,
                            searchFailed: eS || eI || eM,
                            selectedOptions: eo,
                            portalContainer: eg,
                            onQueryChange: en,
                            onSelectOption: (e) => ed([...eo, e]),
                            onRemoveOption: (e) => ed(eo.filter((t) => t.id !== e.id)),
                            getRemoveLabel: (e) =>
                              Q.formatMessage(
                                { id: "browserSkills.sharing.removeRecipient", defaultMessage: "Remove {name}" },
                                { name: e.label },
                              ),
                          }),
                        }),
                        (0, l.jsxs)(x.p, {
                          children: [
                            (0, l.jsx)(y.d, {
                              disabled: ec || eF,
                              value: ey,
                              renderLabel: eR,
                              options: [
                                {
                                  value: "restricted",
                                  icon: (0, l.jsx)(h.$Rp, {}),
                                  disabled: !ew && "restricted" !== ey,
                                },
                                { value: "discoverable", icon: (0, l.jsx)(h.MEe, {}), disabled: !ew },
                                { value: "enabled", icon: (0, l.jsx)(h.TlE, {}), hidden: !ek },
                              ],
                              onChange: (e) => {
                                ;("enabled" !== e || ek) &&
                                  ("enabled" === e || ew) &&
                                  eD(async () => {
                                    ;(await c.Request.safePost("/hazelnuts/{hazelnut_id}/workspace-access", {
                                      additionalHeaders: eN,
                                      parameters: { path: ez },
                                      requestBody: { state: e },
                                    }),
                                      "restricted" !== e && ed([]),
                                      await Promise.all([
                                        el(),
                                        H.queryClient.invalidateQueries({
                                          queryKey: ["browser-skills", Y?.accountId, Y?.userId, "collection"],
                                        }),
                                      ]))
                                  })
                              },
                            }),
                            !ex && eF
                              ? (0, l.jsx)("p", {
                                  className: "text-sm text-codex-description",
                                  children: (0, l.jsx)(o.A, {
                                    id: "browserSkills.sharing.disabled",
                                    defaultMessage: "Sharing is disabled by workspace settings",
                                  }),
                                })
                              : null,
                            (0, l.jsx)(_.h, {
                              colorKey: B.creator_id,
                              label: es || B.creator_id,
                              secondaryLabel: (0, l.jsx)(o.A, {
                                id: "browserSkills.sharing.owner",
                                defaultMessage: "Owner",
                              }),
                              trailingContent: null,
                            }),
                            et.principals
                              .filter(
                                (e) =>
                                  ("user" === e.principal_type || "group" === e.principal_type) &&
                                  ("user" !== e.principal_type || e.principal_id !== B.creator_id),
                              )
                              .map((e) =>
                                (0, l.jsx)(
                                  _.h,
                                  {
                                    colorKey: "user" === e.principal_type ? e.principal_id : void 0,
                                    label: e.name,
                                    trailingContent: ex
                                      ? (0, l.jsx)(p.$, {
                                          color: "ghost",
                                          disabled: ec,
                                          onClick: () => {
                                            let t = e.principal_type
                                            ;("user" === t || "group" === t) &&
                                              eD(async () => {
                                                if (
                                                  !(
                                                    await c.Request.safeDelete("/hazelnuts/{hazelnut_id}/share", {
                                                      additionalHeaders: eN,
                                                      parameters: { path: ez },
                                                      requestBody: { principal_type: t, principal_id: e.principal_id },
                                                    })
                                                  ).success
                                                )
                                                  throw Error("Could not remove skill access")
                                                await el()
                                              })
                                          },
                                          children: (0, l.jsx)(o.A, {
                                            id: "browserSkills.sharing.remove",
                                            defaultMessage: "Remove",
                                          }),
                                        })
                                      : null,
                                  },
                                  `${e.principal_type}:${e.principal_id}`,
                                ),
                              ),
                          ],
                        }),
                      ],
                    })),
                (V[60] = ey),
                (V[61] = ek),
                (V[62] = ex),
                (V[63] = ew),
                (V[64] = es),
                (V[65] = et),
                (V[66] = eI),
                (V[67] = eN),
                (V[68] = Y?.accountId),
                (V[69] = Y?.userId),
                (V[70] = Q),
                (V[71] = eq),
                (V[72] = ez),
                (V[73] = ec),
                (V[74] = eg),
                (V[75] = ei),
                (V[76] = el),
                (V[77] = eR),
                (V[78] = eD),
                (V[79] = H),
                (V[80] = eo),
                (V[81] = eO),
                (V[82] = B.creator_id),
                (V[83] = eM),
                (V[84] = eS),
                (V[85] = eF),
                (V[86] = $))
              : ($ = V[86]),
            V[87] !== eT ||
            V[88] !== Z ||
            V[89] !== ec ||
            V[90] !== F ||
            V[91] !== J ||
            V[92] !== L ||
            V[93] !== W ||
            V[94] !== $
              ? ((K = (0, l.jsxs)(w.I, {
                  title: F,
                  onClose: Z,
                  onPortalContainerChange: eb,
                  isDismissalDisabled: ec,
                  onSubmit: eT,
                  footer: J,
                  children: [L, W, $],
                })),
                (V[87] = eT),
                (V[88] = Z),
                (V[89] = ec),
                (V[90] = F),
                (V[91] = J),
                (V[92] = L),
                (V[93] = W),
                (V[94] = $),
                (V[95] = K))
              : (K = V[95]),
            K
          )
        },
      },
    )
  },
  Wjli(e, t, r) {
    var l = r("fo2r"),
      a = r("ASxG"),
      s = r("OiCI"),
      i = r("SPnB"),
      n = r("OFP1"),
      o = r("Kwur"),
      d = r("OWtl"),
      c = r("OMIV"),
      u = r("TlTE")
    let p = (0, l.un)(d.u, ({ get: e }) => (e(c.RS) ? null : (e(c.M9)?.getDynamicConfig("3553340571") ?? null))),
      f = (0, l.un)(d.u, ({ get: e }) => {
        let t = e(c.RS) ? null : e(c.M9)?.getDynamicConfig("73506792"),
          r = a.aig().int().positive().safeParse(t?.get("max_skill_upload_bytes"))
        return r.success ? r.data : 0x1900000
      }),
      h = (0, l.un)(d.u, ({ get: e }) => {
        let t = e(i.PO),
          r = e(s.tT)
        return t.authLoading ||
          t.accountLoading ||
          "chatgpt" !== t.authMethod ||
          null == r ||
          t.accountId !== r ||
          t.authenticatedAccountId !== r
          ? null
          : { accountId: r, userId: t.userId, isWorkspace: "workspace" === t.accountStructure }
      }),
      m = (0, l.un)(d.u, ({ get: e }) => {
        let t = e(p),
          r = e(h)
        if (null == t || null == r) return null
        if (!t.get("enable_api", !1)) return !1
        if (!r.isWorkspace) return !0
        let l = e(c.JW, "1355972088")
        if (l && !t.get("skills_rbac_enabled", !1)) return !0
        let { data: a, isLoading: s, isError: i } = e(n.Jk, r.accountId)
        return s
          ? null
          : l
            ? !i && null != a && a.permissions?.includes("chatgpt.workspace.skills.access") === !0
            : (a?.beta_settings.skills ?? !0)
      }),
      g = (0, l.un)(d.u, ({ get: e }) => {
        let t = e(p),
          r = a.KCZ([a.aig(), a.YjP()]).transform(Number).pipe(a.aig())
        return {
          enabledFrom: t?.get("enable_safety_filter_date", "") ?? "",
          warningScore: r.catch(2).parse(t?.get("hazelnut_min_warning_safety_score")),
          blockedScore: r.catch(5).parse(t?.get("hazelnut_min_blocked_safety_score")),
        }
      }),
      b = (0, l.un)(d.u, ({ get: e }) => {
        if (!0 !== e(m)) return !1
        let t = e(h),
          r = e(p)
        return (
          !(t?.isWorkspace && e(c.JW, "1355972088") && r?.get("skills_rbac_enabled", !1) && e(c.JW, "2711242789")) ||
          e(n.Jk, t.accountId).data?.permissions?.includes("chatgpt.workspace.skills.create") === !0
        )
      }),
      y = (0, l.un)(d.u, ({ get: e }) => {
        if (!0 !== e(m)) return !1
        let t = e(h),
          r = e(p)
        return (
          !(
            t?.isWorkspace &&
            r?.get("enable_additional_rbac_permissions", !1) &&
            e(c.JW, "1355972088") &&
            r.get("skills_rbac_enabled", !1)
          ) || e(n.Jk, t.accountId).data?.permissions?.includes("chatgpt.workspace.skills.upload") === !0
        )
      }),
      x = (0, l.un)(d.u, ({ get: e }) => e(h)?.isWorkspace === !0 && e(p)?.get("skills_rbac_enabled", !1) === !0),
      w = (0, l.vU)(d.u, (e, { get: t }) => {
        let r = t(h),
          l = "workspace-shared" === e || "shared-personal" === e
        return {
          queryKey: ["browser-skills", r?.accountId, r?.userId, "collection", e],
          enabled: !0 === t(m) && null != r && (!l || r.isWorkspace) && ("shared-personal" !== e || t(x)),
          staleTime: 3e5,
          queryFn: async () => {
            if (null == r) throw Error("Skills account unavailable")
            return (
              await o.Request.safeGet("/hazelnuts", {
                additionalHeaders: { "ChatGPT-Account-ID": r.accountId },
                parameters: { query: { scope: e, include_permissions: "workspace-shared" !== e } },
              })
            ).hazelnuts
          },
        }
      }),
      k = (0, l.i1)(d.u, (e, { get: t }) => {
        if (!t(b)) return null
        let r = t(w, "installed"),
          l = r.data?.find(({ id: e }) => e === u.x1)
        return r.isSuccess &&
          null != l &&
          l.enabled &&
          (0, u.Dc)(l, "work" === e ? "tpp" : "chat") &&
          null == (0, u.sV)(l, t(g))
          ? l
          : null
      }),
      _ = (0, l.i1)(d.u, (e, { get: t }) => {
        let r = t(k, e)
        return null == r || t(w, "installed").isFetching ? null : r
      }),
      v = (0, l.vU)(d.u, (e, { get: t }) => {
        let r = t(h)
        return {
          queryKey: ["browser-skills", r?.accountId, r?.userId, "detail", e],
          enabled: !0 === t(m) && null != r,
          staleTime: 3e5,
          refetchOnMount: !0,
          queryFn: () => {
            if (null == r) throw Error("Skills account unavailable")
            return o.Request.safeGet("/hazelnuts/{hazelnut_id}", {
              additionalHeaders: { "ChatGPT-Account-ID": r.accountId },
              expectedErrorStatuses: [403, 404],
              parameters: { path: { hazelnut_id: e }, query: { include_permissions: !0 } },
            })
          },
        }
      }),
      j = (0, l.un)(d.u, ({ get: e }) => {
        let t = e(h),
          r = e(p),
          l = e(c.JW, "1355972088"),
          a = t?.isWorkspace ? e(n.Jk, t.accountId).data?.permissions : void 0,
          s = !l || a?.includes("chatgpt.workspace.skills.share") === !0,
          i =
            s &&
            (!l ||
              !r?.get("enable_additional_rbac_permissions", !1) ||
              a?.includes("chatgpt.workspace.skills.share_workspace") === !0)
        return {
          individuals: t?.isWorkspace === !0 && r?.get("skills_rbac_enabled", !1) === !0 && s,
          workspace: t?.isWorkspace === !0 && i,
          enableWorkspace:
            t?.isWorkspace === !0 && i && (!l || a?.includes("chatgpt.workspace.skills.access_share") === !0),
        }
      }),
      S = (0, l.un)(d.u, ({ get: e }) => {
        let t = e(m)
        if (!0 !== t) return t
        let r = e(h)
        return (
          !!r?.isWorkspace && (e(c.JW, "1355972088") && e(n.Jk, r.accountId).isPending ? null : e(b) && e(j).workspace)
        )
      }),
      A = (0, l.vU)(d.u, (e, { get: t }) => {
        let r = t(h)
        return {
          queryKey: ["browser-skills", r?.accountId, r?.userId, "shares", e],
          enabled: r?.isWorkspace === !0 && !0 === t(m),
          staleTime: 6e4,
          queryFn: () => {
            if (null == r) throw Error("Skills account unavailable")
            return o.Request.safeGet("/hazelnuts/{hazelnut_id}/share", {
              additionalHeaders: { "ChatGPT-Account-ID": r.accountId },
              parameters: { path: { hazelnut_id: e } },
            })
          },
        }
      })
    r.d(
      t,
      {},
      {
        F_: S,
        Jp: h,
        PB: _,
        R: j,
        Vq: b,
        WT: A,
        YE: g,
        Zf: m,
        bi: f,
        eJ: async function (e, t, r) {
          let l = e.get(h)
          if (null == l || !0 !== e.get(m) || (!r && t.id.startsWith("system_"))) return !1
          let a = r && null == t.permissions ? await e.query.getOrFetch(v, t.id) : t
          await o.Request.safePost("/hazelnuts/{hazelnut_id}/status", {
            additionalHeaders: { "ChatGPT-Account-ID": l.accountId },
            parameters: { path: { hazelnut_id: t.id } },
            requestBody: { enabled: r },
          })
          let s = ["browser-skills", l.accountId, l.userId]
          return (
            await e.queryClient.cancelQueries({ queryKey: s }),
            e.queryClient.setQueriesData({ queryKey: [...s, "collection"] }, (e) =>
              e?.map((e) => (e.id === t.id ? { ...e, enabled: r } : e)),
            ),
            e.queryClient.setQueryData([...s, "collection", "installed"], (e) =>
              r ? [...(e?.filter((e) => e.id !== t.id) ?? []), { ...a, enabled: r }] : e?.filter((e) => e.id !== t.id),
            ),
            e.queryClient.setQueryData([...s, "detail", t.id], (e) => (null == e ? void 0 : { ...e, enabled: r })),
            e.get(h)?.accountId === l.accountId && e.get(h)?.userId === l.userId
          )
        },
        h9: x,
        hx: async function (e, t) {
          let r = e.get(h)
          if (null == r || !0 !== e.get(m)) return
          let l = await o.Request.safePatch("/hazelnuts/{hazelnut_id}", {
              additionalHeaders: { "ChatGPT-Account-ID": r.accountId },
              parameters: { path: { hazelnut_id: t.id } },
              requestBody: { safety_check_status: "approved" },
            }),
            a = ["browser-skills", r.accountId, r.userId]
          ;(await e.queryClient.cancelQueries({ queryKey: a }),
            e.queryClient.setQueriesData({ queryKey: [...a, "collection"] }, (e) =>
              e?.map((e) => (e.id === t.id ? l : e)),
            ),
            e.queryClient.setQueryData([...a, "detail", t.id], l))
        },
        n1: v,
        oo: y,
        rR: w,
        sy: k,
      },
    )
  },
  odCE(e, t, r) {
    var l = r("alUj"),
      a = r("niyd"),
      s = r("Uokk"),
      i = r("RNul")
    r.d(
      t,
      {},
      {
        j: function (e) {
          let t,
            r,
            n,
            o = (0, a.c)(5),
            { children: d } = e
          return (
            o[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, l.jsx)(i.y, { className: "icon-xs shrink-0 text-secondary" })), (o[0] = t))
              : (t = o[0]),
            o[1] !== d
              ? ((r =
                  void 0 === d
                    ? (0, l.jsx)(s.A, { id: "settings.panel.loading", defaultMessage: "Loading settings\u2026" })
                    : d),
                (o[1] = d),
                (o[2] = r))
              : (r = o[2]),
            o[3] !== r
              ? ((n = (0, l.jsxs)("div", {
                  className: "flex items-center gap-2 py-2 text-sm text-secondary",
                  role: "status",
                  children: [t, (0, l.jsx)("span", { className: "text-balance", children: r })],
                })),
                (o[3] = r),
                (o[4] = n))
              : (n = o[4]),
            n
          )
        },
      },
    )
  },
  bZug(e, t, r) {
    r.d(
      t,
      {},
      {
        r: "flex flex-col [&>*:not(:last-child)]:relative [&>*:not(:last-child)]:after:pointer-events-none [&>*:not(:last-child)]:after:absolute [&>*:not(:last-child)]:after:inset-x-4 [&>*:not(:last-child)]:after:bottom-0 [&>*:not(:last-child)]:after:h-px [&>*:not(:last-child)]:after:bg-border [&>*:not(:last-child)]:after:content-['']",
        s: "flex flex-col [&>*:not(:last-child)]:border-b [&>*:not(:last-child)]:border-border",
      },
    )
  },
  ZEx5(e, t, r) {
    r.d(t, { t: () => n })
    var l = r("alUj"),
      a = r("niyd"),
      s = r("on57"),
      i = r("bZug")
    function n(e) {
      let t,
        r,
        n,
        o = (0, a.c)(18),
        {
          children: d,
          className: c,
          contentOverflow: u,
          extendPanelRows: p,
          dividers: f,
          variant: h,
          decoration: m,
        } = e,
        g = void 0 !== p && p,
        b = void 0 === f || f,
        y = void 0 === h ? "default" : h,
        x = "overview" === y || "overviewRecommendation" === y,
        w = "default" === y || "boxed" === y,
        k = "flat" === y || "rows" === y ? i.s : i.r,
        _ = x ? "overview" : void 0
      return (
        o[0] !== c ||
        o[1] !== u ||
        o[2] !== m ||
        o[3] !== b ||
        o[4] !== g ||
        o[5] !== w ||
        o[6] !== x ||
        o[7] !== k ||
        o[8] !== y
          ? ((t = (0, s.A)(
              b ? k : "flex flex-col",
              "[--settings-row-padding-inline:initial]",
              (x || "recommendation" === y) && "rounded-[20px]",
              !x && "recommendation" !== y && "flat" !== y && "rows" !== y && "outlinedLarge" !== y && "rounded-2xl",
              "outlinedLarge" === y && "rounded-[30px] border border-default bg-transparent",
              "daybreak" === m && "daybreak-VsXdEH",
              "visible" === u ? "overflow-visible" : "overflow-hidden",
              w &&
                "border border-default [--settings-surface-background:initial] group-data-[density=compact]/settings:border-0 group-data-[density=compact]/settings:ring-1 group-data-[density=compact]/settings:ring-inset group-data-[density=compact]/settings:ring-border",
              "default" === y && [
                "[[data-settings-panel]_&]:rounded-none [[data-settings-panel]_&]:border-0 [[data-settings-panel]_&]:ring-0 [[data-settings-panel]_&]:[--settings-surface-background:transparent]",
                g
                  ? "[[data-settings-panel]_&]:-mx-4 [[data-settings-panel]_&>*]:rounded-xl"
                  : "[[data-settings-panel]_&]:[--settings-row-padding-inline:0px]",
                null == u && "[[data-settings-panel]_&]:overflow-visible",
                !g && b && "[[data-settings-panel]_&>*:not(:last-child)]:after:inset-x-0",
              ],
              x && [
                "group/settings-surface ring-1 ring-inset ring-border/80",
                b &&
                  "[&>*:not(:last-child)]:after:origin-bottom [&>*:not(:last-child)]:after:scale-y-50 [&>*:not(:last-child)]:after:opacity-80",
              ],
              "overview" === y && "bg-surface-card",
              "overviewRecommendation" === y &&
                "light:bg-[var(--color-background-security-recommendation,var(--color-surface-secondary))] dark:bg-transparent",
              "metered" === y && "ring-1 ring-inset ring-border-subtle",
              "secondary" === y && "bg-surface-secondary/92",
              "muted" === y && "bg-(--color-background-neutral-soft-alpha)/50 dark:bg-background-neutral-soft-alpha",
              "form" === y &&
                "border border-subtle bg-surface dark:bg-surface-secondary/92 group-data-[density=form]/settings:border-default group-data-[density=form]/settings:bg-transparent dark:group-data-[density=form]/settings:bg-transparent group-data-[density=form]/settings:[&>*:not(:last-child)]:after:inset-x-5 group-data-[density=form]/settings:[&>*:not(:last-child)]:after:h-px group-data-[density=form]/settings:[&>*:not(:last-child)]:after:bg-border-subtle",
              "outlined" === y && "border border-subtle bg-transparent",
              "flat" === y &&
                "relative bg-transparent before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-border before:content-[''] after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-border after:content-['']",
              "input" === y && "border border-primary-outline bg-primary-soft",
              "recommendation" === y && "border border-default bg-secondary-soft dark:bg-transparent",
              c,
            )),
            (o[0] = c),
            (o[1] = u),
            (o[2] = m),
            (o[3] = b),
            (o[4] = g),
            (o[5] = w),
            (o[6] = x),
            (o[7] = k),
            (o[8] = y),
            (o[9] = t))
          : (t = o[9]),
        o[10] !== w || o[11] !== y
          ? ((r =
              w || "metered" === y
                ? {
                    backgroundColor: w
                      ? "var(--settings-surface-background, var(--color-background-panel, var(--color-background-neutral-soft-alpha)))"
                      : "var(--color-background-panel, var(--color-background-neutral-soft-alpha))",
                  }
                : void 0),
            (o[10] = w),
            (o[11] = y),
            (o[12] = r))
          : (r = o[12]),
        o[13] !== d || o[14] !== _ || o[15] !== t || o[16] !== r
          ? ((n = (0, l.jsx)("div", { "data-typography": _, className: t, style: r, children: d })),
            (o[13] = d),
            (o[14] = _),
            (o[15] = t),
            (o[16] = r),
            (o[17] = n))
          : (n = o[17]),
        n
      )
    }
  },
  FGv0(e, t, r) {
    var l = r("GaA7"),
      a = r("WFY2")
    let s = "text/plain"
    async function i(e) {
      try {
        return (await l.appServices.clipboard.writeText(e), !0)
      } catch (e) {
        a.v.warning("chatgpt_conversation_share_clipboard_write_failed", {
          safe: { method: "host" },
          sensitive: { error: e },
        })
      }
      let t = window.navigator.clipboard
      if (null == t) return !1
      let r = globalThis.ClipboardItem
      if (null != r && "function" == typeof t.write) {
        let l = new Blob([e], { type: s })
        try {
          return (await t.write([new r({ [s]: l })]), !0)
        } catch (e) {
          a.v.warning("chatgpt_conversation_share_clipboard_write_failed", {
            safe: { method: "clipboard-item" },
            sensitive: { error: e },
          })
        }
      }
      if ("function" != typeof t.writeText) return !1
      try {
        return (await t.writeText(e), !0)
      } catch (e) {
        return (
          a.v.warning("chatgpt_conversation_share_clipboard_write_failed", {
            safe: { method: "write-text" },
            sensitive: { error: e },
          }),
          !1
        )
      }
    }
    r.d(
      t,
      {},
      {
        Xm: async function (e, t) {
          let r = await e
          return (t?.throwIfAborted(), i(r))
        },
        y2: i,
      },
    )
  },
  Eq25(e, t, r) {
    r.d(
      t,
      {},
      {
        x: function (e) {
          let t, r
          return (...l) => {
            let a = t
            return (
              (a && a.length === l.length && l.every((e, t) => Object.is(e, a[t]))) || ((r = e(...l)), (t = l)),
              r
            )
          }
        },
      },
    )
  },
  WGha(e, t, r) {
    var l = r("alUj"),
      a = r("niyd"),
      s = r("Uokk"),
      i = r("ygO2"),
      n = r("fUne"),
      o = r("mUDD")
    r.d(
      t,
      {},
      {
        D: function (e) {
          let t,
            r,
            d,
            c,
            u,
            p,
            f,
            h,
            m,
            g,
            b = (0, a.c)(18),
            { onCancel: y, onConfirm: x, open: w } = e
          return w
            ? (b[0] !== y
                ? ((t = (e) => {
                    e || y()
                  }),
                  (b[0] = y),
                  (b[1] = t))
                : (t = b[1]),
              b[2] !== x
                ? ((r = (e) => {
                    ;(e.preventDefault(), x())
                  }),
                  (b[2] = x),
                  (b[3] = r))
                : (r = b[3]),
              b[4] === Symbol.for("react.memo_cache_sentinel")
                ? ((d = (0, l.jsx)(n.L3, {
                    children: (0, l.jsx)(s.A, {
                      id: "codex.writingBlock.confirmCloseTitle",
                      defaultMessage: "Close editor?",
                    }),
                  })),
                  (b[4] = d))
                : (d = b[4]),
              b[5] === Symbol.for("react.memo_cache_sentinel")
                ? ((c = (0, l.jsx)(o.OO, {
                    children: (0, l.jsx)(o.c7, {
                      title: d,
                      subtitle: (0, l.jsx)(n.rr, {
                        children: (0, l.jsx)(s.A, {
                          id: "codex.writingBlock.confirmClosePendingEdits",
                          defaultMessage: "You have pending edits - are you sure you want to close?",
                        }),
                      }),
                    }),
                  })),
                  (b[5] = c))
                : (c = b[5]),
              b[6] === Symbol.for("react.memo_cache_sentinel")
                ? ((u = (0, l.jsx)(s.A, { id: "codex.writingBlock.confirmCloseCancel", defaultMessage: "Cancel" })),
                  (b[6] = u))
                : (u = b[6]),
              b[7] !== y
                ? ((p = (0, l.jsx)(i.$, { color: "outline", onClick: y, type: "button", children: u })),
                  (b[7] = y),
                  (b[8] = p))
                : (p = b[8]),
              b[9] === Symbol.for("react.memo_cache_sentinel")
                ? ((f = (0, l.jsx)(i.$, {
                    color: "primary",
                    type: "submit",
                    children: (0, l.jsx)(s.A, {
                      id: "codex.writingBlock.confirmCloseConfirm",
                      defaultMessage: "Close",
                    }),
                  })),
                  (b[9] = f))
                : (f = b[9]),
              b[10] !== p
                ? ((h = (0, l.jsx)(o.OO, { children: (0, l.jsxs)(o.Es, { children: [p, f] }) })),
                  (b[10] = p),
                  (b[11] = h))
                : (h = b[11]),
              b[12] !== r || b[13] !== h
                ? ((m = (0, l.jsxs)(o.R4, { as: "form", onSubmit: r, children: [c, h] })),
                  (b[12] = r),
                  (b[13] = h),
                  (b[14] = m))
                : (m = b[14]),
              b[15] !== t || b[16] !== m
                ? ((g = (0, l.jsx)(n.lG, { open: !0, onOpenChange: t, size: "compact", children: m })),
                  (b[15] = t),
                  (b[16] = m),
                  (b[17] = g))
                : (g = b[17]),
              g)
            : null
        },
      },
    )
  },
}
//# sourceMappingURL=749995.75297069c6.js.map
