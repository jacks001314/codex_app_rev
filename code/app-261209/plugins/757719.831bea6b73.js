export const __rspack_esm_ids = [757719]
export const __webpack_modules__ = {
  sfaI(e, t, l) {
    l.d(t, { z: () => o })
    var n = l("alUj"),
      a = l("on57"),
      i = l("OdeM"),
      s = l("AApV")
    let r = (0, s.createContext)(null),
      o = ({
        onChange: e,
        children: t,
        className: l,
        direction: o = "row",
        variant: u = "default",
        disabled: d = !1,
        __isWidget: c,
        ...p
      }) => {
        let g = (0, s.useMemo)(() => ({ disabled: d, direction: o, variant: u }), [d, o, u])
        return (0, n.jsx)(r, {
          value: g,
          children: (0, n.jsx)(i.Root, {
            className: (0, a.A)("RadioGroup-fkMQdw", l),
            "data-direction": o,
            "data-variant": u,
            orientation: "list" === u ? "vertical" : void 0,
            "data-w-component": c ? "radio-group" : void 0,
            onValueChange: e,
            disabled: d,
            ...p,
            children: t,
          }),
        })
      }
    o.Item = ({ value: e, disabled: t = !1, id: l, required: o, children: u, className: d, block: c = !1, ...p }) => {
      let { disabled: g, variant: m } = (() => {
          let e = (0, s.use)(r)
          if (!e) throw Error("RadioGroup components must be wrapped in <RadioGroup />")
          return e
        })(),
        h = g || t,
        f = (0, s.useId)(),
        y = l ?? `${e}-${f}`
      return (0, n.jsx)("div", {
        className: "RadioOptionWrapper-aW73V1",
        "data-variant": m,
        ...p,
        children: (0, n.jsxs)("label", {
          htmlFor: y,
          className: (0, a.A)("RadioLabel-chizhP", d),
          "data-disabled": h ? "" : void 0,
          "data-block": c ? "" : void 0,
          "data-variant": m,
          onMouseDown: (e) => {
            !e.defaultPrevented && e.detail > 1 && e.preventDefault()
          },
          children: [
            (0, n.jsx)("div", {
              className: "RadioIndicatorWrapper-i_xgPq",
              children: (0, n.jsx)(i.Item, {
                id: y,
                value: e,
                disabled: h,
                required: o,
                className: "RadioItem-rLIJpS",
                children: (0, n.jsx)(i.Indicator, { className: "RadioIndicator-kXNlsn" }),
              }),
            }),
            u,
          ],
        }),
      })
    }
  },
  qV5G(e, t, l) {
    var n = l("OiCI"),
      a = l("SPnB")
    ;(l("Ot7V"),
      l.d(
        t,
        {},
        {
          N: function (e, t) {
            return !1
          },
          k: function (e, t, l) {
            let i = t?.redirectAfterNavigation
            if (null != i && i.accountId === e.get(n.vh) && i.userId === e.get(a.o8))
              return "pending" === l ? (i.pendingState ?? i.state) : "success" === l ? i.state : i.failureState
          },
        },
      ))
  },
  IBgA(e, t, l) {
    var n = l("niyd"),
      a = l("V6y6"),
      i = l("wBBm"),
      s = l("fo2r"),
      r = l("H5Qk"),
      o = l("VsZQ"),
      u = l("VVkm"),
      d = l("Dgwo"),
      c = l("HUHI"),
      p = l("OiCI"),
      g = l("SGsN"),
      m = l("B81s"),
      h = l("sLlu"),
      f = l("OWtl"),
      y = l("kfGJ"),
      b = l("WFY2")
    let I = (0, r.YK)({
      enableSuccess: { id: "apps.enable.success", defaultMessage: "{appName} app enabled" },
      disableSuccess: { id: "apps.disable.success", defaultMessage: "{appName} app disabled" },
      updateError: { id: "apps.update.error", defaultMessage: "Failed to update app" },
    })
    l.d(
      t,
      {},
      {
        J: function (e) {
          let t,
            l,
            r,
            v,
            x,
            A,
            _,
            S,
            k = (0, n.c)(35),
            w = e?.hostId ?? y.fI,
            C = (0, s.gh)(f.u)
          ;(0, s.Ul)(p.vh)
          let j = (0, a.jE)(),
            P = (0, h.B)(),
            T = (0, o.A)(),
            E
          k[0] !== w || k[1] !== E ? ((t = (0, c.iC)(w, E)), (k[0] = w), (k[1] = E), (k[2] = t)) : (t = k[2])
          let M = t
          k[3] !== M || k[4] !== w || k[5] !== P
            ? ((l = async () => {
                ;(await P([...m.tP, w]),
                  await Promise.all([P((0, u.T9)(w)), P(M), P([...m.Sn, w]), P(m.Kj), P(["user-saved-config"])]))
              }),
              (k[3] = M),
              (k[4] = w),
              (k[5] = P),
              (k[6] = l))
            : (l = k[6])
          let U = l
          ;(k[7] !== w || k[8] !== j || k[9] !== C
            ? ((r = async (e) => {
                let { appId: t, enabled: l } = e,
                  n = await (0, m.dG)(C, j, w)
                if (
                  "okOverridden" ===
                  (
                    await (0, d.V)(C, w).sendRequest("config/batchWrite", {
                      edits: (function ({ appId: e, enabled: t }) {
                        return [{ keyPath: `apps.${e}.enabled`, value: t, mergeStrategy: "upsert" }]
                      })({ appId: t, enabled: l }),
                      filePath: n?.filePath ?? null,
                      expectedVersion: n?.expectedVersion ?? null,
                      reloadUserConfig: !0,
                    })
                  ).status
                )
                  throw Error("App setting is overridden by project configuration")
              }),
              (k[7] = w),
              (k[8] = j),
              (k[9] = C),
              (k[10] = r))
            : (r = k[10]),
            k[11] !== M || k[12] !== j
              ? ((v = async (e) => {
                  let { appId: t, enabled: l } = e
                  await j.cancelQueries({ queryKey: M })
                  let n = j.getQueryData(M)
                  return (
                    n &&
                      j.setQueryData(
                        M,
                        n.map((e) => (e.id !== t || e.isEnabled === l ? e : { ...e, isEnabled: l })),
                      ),
                    { previousApps: n }
                  )
                }),
                (k[11] = M),
                (k[12] = j),
                (k[13] = v))
              : (v = k[13]),
            k[14] !== M || k[15] !== T || k[16] !== P || k[17] !== j || k[18] !== C
              ? ((x = async (e, t, l) => {
                  let { appId: n, appName: a, enabled: i } = t
                  if (i && l?.previousApps?.find((e) => e.id === n)?.isEnabled === !1) {
                    await P(M)
                    let e = j.getQueryData(M)?.find((e) => e.id === n)
                    if (e?.isEnabled === !1) throw Error("App remains disabled after updating its configuration")
                  }
                  let s = a ?? j.getQueryData(M)?.find((e) => e.id === n)?.name ?? n
                  C.get(g.Id).success(T.formatMessage(i ? I.enableSuccess : I.disableSuccess, { appName: s }))
                }),
                (k[14] = M),
                (k[15] = T),
                (k[16] = P),
                (k[17] = j),
                (k[18] = C),
                (k[19] = x))
              : (x = k[19]),
            k[20] !== M || k[21] !== T || k[22] !== j || k[23] !== C
              ? ((A = (e, t, l) => {
                  ;(b.v.error("Failed to update app enablement", { safe: {}, sensitive: { error: e } }),
                    C.get(g.Id).danger(T.formatMessage(I.updateError), {
                      errorAnalytics: { toastId: "appsAvailability.onError.updateError" },
                    }),
                    l?.previousApps && j.setQueryData(M, l.previousApps))
                }),
                (k[20] = M),
                (k[21] = T),
                (k[22] = j),
                (k[23] = C),
                (k[24] = A))
              : (A = k[24]),
            k[25] !== U || k[26] !== r || k[27] !== v || k[28] !== x || k[29] !== A
              ? ((_ = { mutationFn: r, onMutate: v, onSuccess: x, onError: A, onSettled: U }),
                (k[25] = U),
                (k[26] = r),
                (k[27] = v),
                (k[28] = x),
                (k[29] = A),
                (k[30] = _))
              : (_ = k[30]))
          let N = (0, i.n)(_),
            R = N.isPending ? (N.variables?.appId ?? null) : null
          return (
            k[31] !== N.isPending || k[32] !== N.mutateAsync || k[33] !== R
              ? ((S = { setAppEnabled: N.mutateAsync, isUpdating: N.isPending, updatingAppId: R }),
                (k[31] = N.isPending),
                (k[32] = N.mutateAsync),
                (k[33] = R),
                (k[34] = S))
              : (S = k[34]),
            S
          )
        },
      },
    )
  },
  iCOy(e, t, l) {
    l.d(t, {}, { m: function (e) {} })
  },
  m15V(e, t, l) {
    var n = l("fo2r"),
      a = l("OWtl")
    let i = (0, n.bD)(a.u, (e) => null)
    l.d(t, {}, { v: i })
  },
  z0fI(e, t, l) {
    var n = l("alUj"),
      a = l("niyd"),
      i = l("Uokk"),
      s = l("MM0V"),
      r = l("Wdu7"),
      o = l("hZax")
    function u(e) {
      return "knowledge_file" === e.type
    }
    function d(e) {
      return "profile_picture" === e.type
    }
    function c(e) {
      let t,
        l,
        s,
        r = (0, a.c)(12),
        { file: o, files: u, issues: d } = e
      if (r[0] !== o || r[1] !== u || r[2] !== d) {
        let e
        ;((t = d?.filter(
          (e) => "knowledge_file" === e.resource.type && null != o.file_id && e.resource.id === o.file_id,
        )),
          r[5] !== o || r[6] !== u
            ? ((e = u?.find((e) => e.file_id === o.file_id)), (r[5] = o), (r[6] = u), (r[7] = e))
            : (e = r[7]))
        let n = e
        ;((l =
          t?.find(m)?.resource.name || (n?.file_response_type === "full_file_response" ? n.name : void 0) || o.file_id),
          (r[0] = o),
          (r[1] = u),
          (r[2] = d),
          (r[3] = t),
          (r[4] = l))
      } else ((t = r[3]), (l = r[4]))
      let c = l
      return (
        r[8] !== o || r[9] !== t?.[0]?.message || r[10] !== c
          ? ((s = (0, n.jsx)("li", {
              className: "wrap-anywhere text-default select-text",
              children: c
                ? (0, n.jsx)(i.A, {
                    id: "chatgptConversations.gpts.migration.referenceFileCopyErrorWithFilename",
                    defaultMessage: "<strong>{filename}</strong> \u2014 {message}",
                    values: { filename: c, message: t?.[0]?.message || o.message, strong: g },
                  })
                : (0, n.jsx)(i.A, {
                    id: "chatgptConversations.gpts.migration.unnamedReferenceFileCopyErrorWithLabel",
                    defaultMessage: "<strong>Reference file</strong> \u2014 {message}",
                    values: { message: t?.[0]?.message || o.message, strong: p },
                  }),
            })),
            (r[8] = o),
            (r[9] = t?.[0]?.message),
            (r[10] = c),
            (r[11] = s))
          : (s = r[11]),
        s
      )
    }
    function p(e) {
      return (0, n.jsx)("strong", { children: e })
    }
    function g(e) {
      return (0, n.jsx)("strong", { children: e })
    }
    function m(e) {
      return e.resource.name
    }
    l.d(
      t,
      {},
      {
        Z: function (e) {
          let t,
            l,
            p,
            g,
            m,
            h,
            f = (0, a.c)(23),
            { failedFiles: y, files: b, issues: I, migrationSucceeded: v } = e,
            x = (0, o.Fj)("2513446768")
          f[0] !== x ? ((t = x.get("disable_gpt_updates", !1)), (f[0] = x), (f[1] = t)) : (t = f[1])
          let A = t
          f[2] !== y ? ((l = y.filter(d)), (f[2] = y), (f[3] = l)) : (l = f[3])
          let _ = l
          if (f[4] !== y || f[5] !== b || f[6] !== A || f[7] !== I || f[8] !== v || f[9] !== _.length) {
            let e,
              t = y.filter(u)
            if (v) {
              let t
              ;(f[13] === Symbol.for("react.memo_cache_sentinel")
                ? ((t = (0, n.jsx)(i.A, {
                    id: "chatgptConversations.gpts.migration.referenceCopyWarningAfterSuccess",
                    defaultMessage:
                      "Your plugin was created without these files. Open your plugin and choose Edit plugin to add them.",
                  })),
                  (f[13] = t))
                : (t = f[13]),
                (e = t))
            } else if (A) {
              let t
              ;(f[14] === Symbol.for("react.memo_cache_sentinel")
                ? ((t = (0, n.jsx)(i.A, {
                    id: "chatgptConversations.gpts.migration.referenceCopyFailedReadonlyDescription",
                    defaultMessage: "Your plugin wasn\u2019t created. Try again later.",
                  })),
                  (f[14] = t))
                : (t = f[14]),
                (e = t))
            } else {
              let t
              ;(f[15] === Symbol.for("react.memo_cache_sentinel")
                ? ((t = (0, n.jsx)(i.A, {
                    id: "chatgptConversations.gpts.migration.referenceCopyFailedDescription",
                    defaultMessage:
                      "Your plugin wasn\u2019t created. Try again, or fix these files and republish the GPT.",
                  })),
                  (f[15] = t))
                : (t = f[15]),
                (e = t))
            }
            ;((p = "flex flex-col gap-3 text-start text-sm"),
              f[16] !== v || f[17] !== _.length
                ? ((g =
                    _.length > 0
                      ? (0, n.jsx)(s.l, {
                          type: "warning",
                          variant: "callout",
                          layout: "vertical",
                          role: "alert",
                          content: (0, n.jsx)("p", {
                            className: "select-none",
                            children: v
                              ? (0, n.jsx)(i.A, {
                                  id: "chatgptConversations.gpts.migration.profileCopyFailedAfterSuccess",
                                  defaultMessage:
                                    "Your plugin was created, but we couldn\u2019t copy the GPT\u2019s profile picture. To add a logo, open your plugin and choose Edit plugin.",
                                })
                              : (0, n.jsx)(i.A, {
                                  id: "chatgptConversations.gpts.migration.profileCopyFailedBeforeSuccess",
                                  defaultMessage:
                                    "We couldn\u2019t copy the GPT\u2019s profile picture. After migration succeeds, open your plugin and choose Edit plugin to add a logo.",
                                }),
                          }),
                        })
                      : null),
                  (f[16] = v),
                  (f[17] = _.length),
                  (f[18] = g))
                : (g = f[18]),
              (m =
                t.length > 0
                  ? (0, n.jsx)(r.F, {
                      level: "danger",
                      children: (0, n.jsxs)("div", {
                        className: "flex flex-col gap-1 text-sm",
                        children: [
                          (0, n.jsx)("h3", {
                            className: "font-semibold text-default select-none",
                            children: (0, n.jsx)(i.A, {
                              id: "chatgptConversations.gpts.migration.referenceCopyFailed",
                              defaultMessage:
                                "{count, plural, one {A reference file couldn\u2019t be synced} other {Reference files couldn\u2019t be synced}}",
                              values: { count: t.length },
                            }),
                          }),
                          (0, n.jsx)("p", { className: "text-secondary select-none", children: e }),
                          (0, n.jsx)("ul", {
                            className: "flex list-disc flex-col gap-1 ps-5",
                            children: t.map((e, t) => (0, n.jsx)(c, { file: e, files: b, issues: I }, t)),
                          }),
                        ],
                      }),
                    })
                  : null),
              (f[4] = y),
              (f[5] = b),
              (f[6] = A),
              (f[7] = I),
              (f[8] = v),
              (f[9] = _.length),
              (f[10] = p),
              (f[11] = g),
              (f[12] = m))
          } else ((p = f[10]), (g = f[11]), (m = f[12]))
          return (
            f[19] !== p || f[20] !== g || f[21] !== m
              ? ((h = (0, n.jsxs)("div", { className: p, children: [g, m] })),
                (f[19] = p),
                (f[20] = g),
                (f[21] = m),
                (f[22] = h))
              : (h = f[22]),
            h
          )
        },
      },
    )
  },
  w8VL(e, t, l) {
    let n = (0, l("H5Qk").YK)({
      description: {
        id: "chatgptConversations.gpts.migration.skippedFiles.description.unavailable",
        defaultMessage:
          "{count, plural, one {Your plugin was created without a knowledge file that is no longer available.} other {Your plugin was created without # knowledge files that are no longer available.}} You can add replacement files in Edit plugin.",
      },
    })
    l.d(t, {}, { o: n })
  },
  iJ7F(e, t, l) {
    var n = l("alUj"),
      a = l("niyd"),
      i = l("Uokk"),
      s = l("H5Qk"),
      r = l("MM0V"),
      o = l("w8VL")
    l.d(
      t,
      {},
      {
        G: function (e) {
          let t,
            l,
            u,
            d = (0, a.c)(7),
            { count: c, filenames: p } = e
          return (
            d[0] !== c
              ? ((t = (0, n.jsx)("p", { children: (0, n.jsx)(i.A, { ...o.o.description, values: { count: c } }) })),
                (d[0] = c),
                (d[1] = t))
              : (t = d[1]),
            d[2] !== p
              ? ((l =
                  null != p &&
                  p.length > 0 &&
                  (0, n.jsx)("p", {
                    children: (0, n.jsx)("strong", {
                      className: "font-medium select-text",
                      children: (0, n.jsx)(s.dT, { value: p, type: "conjunction" }),
                    }),
                  })),
                (d[2] = p),
                (d[3] = l))
              : (l = d[3]),
            d[4] !== t || d[5] !== l
              ? ((u = (0, n.jsx)(r.l, {
                  type: "warning",
                  variant: "callout",
                  layout: "vertical",
                  role: "alert",
                  content: (0, n.jsxs)("div", {
                    className: "flex flex-col gap-1 wrap-anywhere select-none",
                    children: [t, l],
                  }),
                })),
                (d[4] = t),
                (d[5] = l),
                (d[6] = u))
              : (u = d[6]),
            u
          )
        },
      },
    )
  },
  bxoL(e, t, l) {
    l.d(
      t,
      {},
      {
        w: function (e) {
          return {
            id: e.id,
            name: e.name,
            description: e.description,
            logoUrl: e.iconUrl,
            logoUrlDark: e.iconUrlDark,
            iconAssets: null,
            iconDarkAssets: null,
            distributionChannel: e.distributionChannel,
            branding: null,
            appMetadata: null,
            labels: null,
            installUrl: e.installUrl,
            isAccessible: !1,
            isEnabled: !0,
            pluginDisplayNames: e.pluginDisplayNames ?? [],
          }
        },
      },
    )
  },
  uoRg(e, t, l) {
    var n = l("niyd"),
      a = l("fo2r"),
      i = l("AApV"),
      s = l("Sd8U"),
      r = l("lICN")
    let o = (0, a.vP)(s.PR, () => null)
    l.d(
      t,
      {},
      {
        O: o,
        o: function (e, t) {
          let l,
            a,
            s = (0, n.c)(4)
          ;(s[0] !== t || s[1] !== e
            ? ((l = () => (
                (0, r.Q)(e),
                e.set(o, t),
                () => {
                  e.get(o) === t && e.set(o, null)
                }
              )),
              (a = [e, t]),
              (s[0] = t),
              (s[1] = e),
              (s[2] = l),
              (s[3] = a))
            : ((l = s[2]), (a = s[3])),
            (0, i.useLayoutEffect)(l, a))
        },
      },
    )
  },
  Y3OQ(e, t, l) {
    var n = l("ho10"),
      a = l("OiCI"),
      i = l("YWcr"),
      s = l("qXzS"),
      r = l("Q8aV"),
      o = l("Epxj"),
      u = l("dN0a"),
      d = l("qbxq"),
      c = l("I1cu"),
      p = l("uoRg"),
      g = l("WBiY")
    function m(e) {
      if (e.attachment?.content?.some((e) => !(0, d.Fn)(e)))
        throw Error("App draft attachments must be visible to the user")
    }
    function h(e, t, l) {
      if ((m(t), e.get(c.$F) || null != e.get(s.B) || !(0, g.q6)(e, t.text, l)))
        throw Error("The composer is unavailable")
      ;("replace" === l && ((0, g.iJ)(e), (0, c.U0)(e, { keepMcpAppAttachments: !0 })),
        (0, c.Kk)(e, (e) => {
          ;("replace" === l &&
            (e.mcpAppModelContextAttachments = e.mcpAppModelContextAttachments.filter((e) => "context" === e.kind)),
            null != t.attachment && e.mcpAppModelContextAttachments.push(t.attachment))
        }),
        (0, u.gm)(e, { prefersReducedMotion: !0 }))
    }
    l.d(
      t,
      {},
      {
        LW: "openai/composer/start-source-plugin-draft",
        cL: function (e, t, l) {
          if (t.view.isDestroyed || !t.view.editable) throw Error("The composer is unavailable")
          let a = (0, i.GL)(l)
          ;((0, n.flushSync)(() => {
            ;(h(e, { text: "", attachment: void 0 }, "replace"), t.insertMentionAtSelection(a))
          }),
            t.focus())
        },
        gN: function (e, t) {
          ;(m(t),
            (0, r.startNewConversation)(e, {
              freshDraft: !0,
              selectChat: !0,
              prefillPrompt: t.text,
              prefillMcpAppAttachments: null == t.attachment ? [] : [t.attachment],
            }))
        },
        hm: function (e, t, l) {
          let n = e.get(o.qF, { accountId: e.get(a.Sk), hostId: o.h4, roots: void 0 }).data,
            i = n?.filter(
              (e) =>
                e.plugin.id === t &&
                e.plugin.installed &&
                e.plugin.enabled &&
                "DISABLED_BY_ADMIN" !== e.plugin.availability &&
                e.appIds?.includes(l),
            ),
            s = e.get(p.O)?.mentionPlugin
          if (i?.length !== 1 || null == s) throw Error("The plugin is unavailable in this composer")
          s(i[0])
        },
        n9: h,
      },
    )
  },
  WBiY(e, t, l) {
    var n = l("HVBu"),
      a = l.n(n),
      i = l("fo2r"),
      s = l("meUz"),
      r = l("Biv6"),
      o = l("SPnB"),
      u = l("dsow"),
      d = l("g7mF"),
      c = l("Sd8U"),
      p = l("WFY2"),
      g = l("f4ql"),
      m = l("uoRg")
    let h = (0, i.vP)(c.PR, () => [])
    function f(e, t) {
      return t.visuallyHidden ? { ...e, isVisuallyHidden: !0 } : e
    }
    l.d(
      t,
      {},
      {
        getMcpAppSubmit: function (e, t) {
          if (null == e) return null
          let l = e.get(m.O)?.submit
          if (null != l) {
            var n, i
            let a,
              r,
              d =
                ((n = e),
                (i = l),
                (a = n.get(o.chatGptAuthenticatedAccountId$)),
                (r = n.get(o.o8)),
                (e) => e(m.O)?.submit === i && e(o.chatGptAuthenticatedAccountId$) === a && e(o.o8) === r)
            return async (n, a, i, r, o) => {
              i?.throwIfAborted()
              let c = n.untrustedAppMessage?.sourceId,
                g = e.get(m.O)?.isBusy == null ? void 0 : Symbol()
              null != g &&
                (e.set(h, (e) => [...e, g]), p.v.info("Queued app message for composer", { safe: { mcpAppId: c } }))
              try {
                let y = await (0, u.VR)({
                  context: f(n, a),
                  signal: i,
                  requestConfirmation: r,
                  send: async (n) => {
                    if (e.get(m.O)?.submit !== l) throw new DOMException("Composer was closed", "AbortError")
                    return (
                      null != g &&
                        (await (async function (e, t, l, n) {
                          let a = (e) => e(h)[0] === n && e(m.O)?.isBusy !== !0
                          do {
                            let n = (0, s.udX)(),
                              i = e.watch(({ get: e }) => {
                                ;(!t(e) || a(e)) && n.resolve(void 0)
                              })
                            try {
                              await (null == l ? n.promise : (0, s._qC)(n.promise, l))
                            } finally {
                              ;(i(), n.resolve(void 0))
                            }
                            if ((l?.throwIfAborted(), !t(e.get)))
                              throw new DOMException("Composer was closed", "AbortError")
                          } while (!a(e.get))
                        })(e, d, i, g)),
                      t?.(),
                      p.v.info("Submitting app message", { safe: { mcpAppId: c } }),
                      l(n, a, i, void 0, o)
                    )
                  },
                })
                return (
                  null != y &&
                    p.v.info("sent" === y.status ? "Sent app message" : "Queued app message", {
                      safe: {
                        mcpAppId: c,
                        messageId: y.messageId,
                        serverAccepted: "queued" === y.status ? y.serverAccepted : void 0,
                      },
                    }),
                  y
                )
              } catch (t) {
                let e = i?.aborted === !0 || (t instanceof DOMException && "AbortError" === t.name)
                throw (
                  p.v[e ? "info" : "warning"](e ? "Cancelled app message submission" : "Failed to submit app message", {
                    safe: { mcpAppId: c },
                    sensitive: { error: t },
                  }),
                  t
                )
              } finally {
                null != g && e.set(h, (e) => e.filter((e) => e !== g))
              }
            }
          }
          if ("local" !== e.value.kind || null == e.value.conversationId) return null
          let c = e.value.conversationId,
            y = e.get(r.JN, c)
          return null == y
            ? null
            : async (l, n, i, s) => {
                let o = l.untrustedAppMessage?.sourceId,
                  m = e.get(r.qX, c),
                  h = f(l, n),
                  b = h.isVisuallyHidden ? void 0 : a()((0, d.I)(e, m, c, i))
                try {
                  let l = await (0, u.VR)({
                    context: h,
                    signal: i,
                    requestConfirmation: s,
                    send: (l) => (
                      t?.(),
                      p.v.info("Submitting app message", { safe: { mcpAppId: o } }),
                      (0, g.at)(e, m, c, { context: l, cwd: y, text: l.prompt }, { queueModeOverride: "queue" }, b)
                    ),
                  })
                  return (
                    null != l &&
                      (b?.(),
                      p.v.info("sent" === l.status ? "Sent app message" : "Queued app message", {
                        safe: {
                          mcpAppId: o,
                          messageId: l.messageId,
                          serverAccepted: "queued" === l.status ? l.serverAccepted : void 0,
                        },
                      })),
                    l
                  )
                } catch (t) {
                  let e = i?.aborted === !0 || (t instanceof DOMException && "AbortError" === t.name)
                  throw (
                    p.v[e ? "info" : "warning"](
                      e ? "Cancelled app message submission" : "Failed to submit app message",
                      { safe: { mcpAppId: o }, sensitive: { error: t } },
                    ),
                    t
                  )
                }
              }
        },
        iJ: function (e) {
          e.get(m.O)?.clearDraftAttachments()
        },
        q6: function (e, t, l) {
          return e.get(m.O)?.updatePrompt?.(t, l) ?? !1
        },
        qX: function (e) {
          return e?.get(m.O)?.newThreadDestination
        },
      },
    )
  },
  UtcH(e, t, l) {
    var n = l("alUj"),
      a = l("niyd"),
      i = l("MdJ0"),
      s = l("on57"),
      r = l("AApV"),
      o = l("VsZQ"),
      u = l("HOLv"),
      d = l("ygO2")
    l.d(
      t,
      {},
      {
        V: function (e) {
          let t,
            l,
            c,
            p,
            g,
            m = (0, a.c)(17),
            { ancestors: h, current: f, textSm: y } = e,
            b = (0, o.A)()
          m[0] !== b
            ? ((t = b.formatMessage({ id: "toolbarBreadcrumb.label", defaultMessage: "Breadcrumb" })),
              (m[0] = b),
              (m[1] = t))
            : (t = m[1])
          let I = y ? "text-sm" : "text-base"
          if (
            (m[2] !== I
              ? ((l = (0, s.$)("flex min-w-0 items-center gap-1 text-codex-description", I)), (m[2] = I), (m[3] = l))
              : (l = m[3]),
            m[4] !== h || m[5] !== y)
          ) {
            let e
            ;(m[7] !== y
              ? ((e = (e, t) => {
                  let { id: l, ...a } = e,
                    o =
                      "content" in a
                        ? a.content
                        : (0, n.jsx)("span", { className: "min-w-0 truncate", children: a.label }),
                    c = o
                  if (!("content" in a)) {
                    let { label: e, ...t } = a,
                      l = { className: (0, s.$)("min-w-0", y && "text-sm"), color: "ghost", size: "toolbar" }
                    c =
                      null != t.to
                        ? (0, n.jsx)(d.z, { ...t, ...l, children: o })
                        : (0, n.jsx)(d.$, { ...l, onClick: t.onClick, children: o })
                  }
                  return (0, n.jsxs)(
                    r.Fragment,
                    { children: [t > 0 ? (0, n.jsx)(u.I, { className: "shrink-0", asset: i.q }) : null, c] },
                    l,
                  )
                }),
                (m[7] = y),
                (m[8] = e))
              : (e = m[8]),
              (c = h.map(e)),
              (m[4] = h),
              (m[5] = y),
              (m[6] = c))
          } else c = m[6]
          return (
            m[9] !== h.length || m[10] !== f
              ? ((p =
                  null != f
                    ? (0, n.jsxs)(n.Fragment, {
                        children: [
                          h.length > 0 ? (0, n.jsx)(u.I, { className: "shrink-0", asset: i.q }) : null,
                          (0, n.jsx)("span", {
                            "aria-current": "page",
                            className:
                              "flex h-token-button-composer min-w-0 flex-auto items-center truncate px-2 text-default",
                            children: f,
                          }),
                        ],
                      })
                    : null),
                (m[9] = h.length),
                (m[10] = f),
                (m[11] = p))
              : (p = m[11]),
            m[12] !== t || m[13] !== l || m[14] !== c || m[15] !== p
              ? ((g = (0, n.jsxs)("nav", { "aria-label": t, className: l, children: [c, p] })),
                (m[12] = t),
                (m[13] = l),
                (m[14] = c),
                (m[15] = p),
                (m[16] = g))
              : (g = m[16]),
            g
          )
        },
      },
    )
  },
  g7mF(e, t, l) {
    var n = l("fo2r"),
      a = l("E8Sp"),
      i = l("Biv6"),
      s = l("SPnB"),
      r = l("nlNF"),
      o = l("OWtl")
    let u = (0, n.T1)(o.u, () => [])
    l.d(
      t,
      {},
      {
        I: function (e, t, l, n) {
          let o = e.get(s.chatGptAuthenticatedAccountId$),
            d = e.get(s.o8),
            { shellRootId: c } = e.value
          return () => {
            if (
              n?.aborted ||
              e.get(s.chatGptAuthenticatedAccountId$) !== o ||
              e.get(s.o8) !== d ||
              e.get(a.mV) !== c ||
              e.get(i.qX, l) !== t
            )
              return
            let p = e
              .get(u, void 0)
              .findLast(
                (t) =>
                  t.threadId === l &&
                  t.scope.value.shellRootId === c &&
                  (t.isCurrent?.() ?? ((0, r.Hj)(t.scope) || (null == e.get(r.x2) && t.scope.node === e.node))),
              )
            p?.expand()
          }
        },
        N: function (e, t, l, n) {
          if (null != t && null != l)
            return (a) => {
              if (null == a) return
              let i = e.get(u, void 0),
                s = { scope: e, threadId: t, expand: l, isCurrent: n }
              return (
                i.push(s),
                () => {
                  let e = i.indexOf(s)
                  ;-1 !== e && i.splice(e, 1)
                }
              )
            }
        },
      },
    )
  },
  eP0O(e, t, l) {
    var n = l("niyd"),
      a = l("fo2r"),
      i = l("ndjw")
    function s(e) {
      let t,
        l = (0, n.c)(2)
      return (
        l[0] !== e ? ((t = null == e ? void 0 : { hostId: e }), (l[0] = e), (l[1] = t)) : (t = l[1]),
        (0, a._U)(i.d7, t)
      )
    }
    l.d(
      t,
      {},
      {
        A: s,
        m: function (e) {
          return s(e).data?.homeDirectory
        },
      },
    )
  },
  JHD7(e, t, l) {
    var n = l("alUj"),
      a = l("niyd"),
      i = l("on57"),
      s = l("ho10"),
      r = l("FgVF"),
      o = l("EAcR"),
      u = l("qwxA")
    l.d(
      t,
      {},
      {
        N: function (e) {
          let t,
            l,
            d,
            c,
            p,
            g,
            m,
            h,
            f,
            y,
            b = (0, a.c)(20)
          ;(b[0] !== e
            ? (({ children: t, className: l, contentContainer: d, contentOverride: c, ...p } = e),
              (b[0] = e),
              (b[1] = t),
              (b[2] = l),
              (b[3] = d),
              (b[4] = c),
              (b[5] = p))
            : ((t = b[1]), (l = b[2]), (d = b[3]), (c = b[4]), (p = b[5])),
            b[6] !== p ? ((g = (0, n.jsx)(o.T, { ...p })), (b[6] = p), (b[7] = g)) : (g = b[7]))
          let I = g
          b[8] !== d || b[9] !== I
            ? ((m = null == d ? I : (0, s.createPortal)(I, d)), (b[8] = d), (b[9] = I), (b[10] = m))
            : (m = b[10])
          let v = m
          ;(b[11] !== l ? ((h = (0, i.A)("relative h-full min-h-0", l)), (b[11] = l), (b[12] = h)) : (h = b[12]),
            b[13] !== p.mcpAppId
              ? ((f = (0, n.jsx)(u.j3, { isInlineRequested: !0, mcpAppId: p.mcpAppId })),
                (b[13] = p.mcpAppId),
                (b[14] = f))
              : (f = b[14]))
          let x = void 0 === c ? v : c
          return (
            b[15] !== t || b[16] !== h || b[17] !== f || b[18] !== x
              ? ((y = (0, n.jsxs)(r.G, { className: h, children: [f, t, x] })),
                (b[15] = t),
                (b[16] = h),
                (b[17] = f),
                (b[18] = x),
                (b[19] = y))
              : (y = b[19]),
            y
          )
        },
      },
    )
  },
  DzH2(e, t, l) {
    var n = l("alUj"),
      a = l("niyd"),
      i = l("bTvG"),
      s = l("iRMi"),
      r = l("fo2r"),
      o = l("Haiv"),
      u = l("SqAt"),
      d = l("Uokk"),
      c = l("To5n"),
      p = l("Q8aV"),
      g = l("Sqyk"),
      m = l("gBBC"),
      h = l("OWtl"),
      f = l("ndjw"),
      y = l("JXcQ"),
      b = l("LJmc"),
      I = l("jEyg"),
      v = l("JZ8t"),
      x = l("R4kT"),
      A = l("nMfq"),
      _ = l("i6ck"),
      S = l("v70x"),
      k = l("H7Ld"),
      w = l("ugfi")
    function C() {}
    l.d(
      t,
      {},
      {
        J: function (e) {
          let t,
            l,
            j,
            P,
            T,
            E,
            M,
            U,
            N,
            R,
            O,
            L,
            D = (0, a.c)(57),
            { manageTo: q, menuVariant: F, hostId: G, isDisabledByAdmin: W, plugin: z, onManage: B } = e,
            $ = (0, r.gh)(h.u),
            V = (0, c.Zp)(),
            H = (0, p.p8)(),
            { source: Y, searchQueryNormalized: K } = (0, S.JW)()
          D[0] !== G ? ((t = { hostId: G }), (D[0] = G), (D[1] = t)) : (t = D[1])
          let { pendingUninstallPluginId: J, uninstallPlugin: Q } = (0, w.XV)(t)
          D[2] !== z.plugin ? ((l = (0, A._)(z.plugin)), (D[2] = z.plugin), (D[3] = l)) : (l = D[3])
          let X = l
          D[4] !== z ? ((j = (0, o.V)(z)), (D[4] = z), (D[5] = j)) : (j = D[5])
          let Z = j,
            ee = J === z.plugin.id,
            et = z.plugin.remotePluginId ?? z.plugin.shareContext?.remotePluginId,
            el = (0, r._U)(v.V, G)
          D[6] !== el || D[7] !== G || D[8] !== z
            ? ((P = el ? (0, I.$W)(z, G) : null), (D[6] = el), (D[7] = G), (D[8] = z), (D[9] = P))
            : (P = D[9])
          let en = P
          D[10] !== G || D[11] !== z.requiresLocalExecutor
            ? ((T = (0, x.b)(G, z.requiresLocalExecutor)), (D[10] = G), (D[11] = z.requiresLocalExecutor), (D[12] = T))
            : (T = D[12])
          let ea = T
          D[13] !== ea || D[14] !== et
            ? ((E = ea && null != et ? (0, I.y4)(et) : null), (D[13] = ea), (D[14] = et), (D[15] = E))
            : (E = D[15])
          let ei = E ?? en,
            es = ei ?? q
          return (
            D[16] !== ei || D[17] !== V || D[18] !== B
              ? ((M = null == ei ? B : () => void V(ei)), (D[16] = ei), (D[17] = V), (D[18] = B), (D[19] = M))
              : (M = D[19]),
            D[20] !== W || D[21] !== ea || D[22] !== z || D[23] !== Z || D[24] !== $ || D[25] !== Y || D[26] !== H
              ? ((U =
                  !z.plugin.enabled || W || ea
                    ? void 0
                    : () => {
                        ;((0, S.zy)($, {
                          plugin: z.plugin,
                          source: Y,
                          surface: s.CodexPluginMarketplaceSurface.CODEX_PLUGIN_MARKETPLACE_SURFACE_DIRECTORY,
                          target: s.CodexPluginClickTarget.CODEX_PLUGIN_CLICK_TARGET_TRY_IN_TASK,
                        }),
                          H({
                            activeProject: (0, m.QO)($.get(f.Gt)),
                            ...(0, k.D3)({
                              defaultPrompt: (0, k.Dy)(z.plugin.interface?.defaultPrompt),
                              pluginDisplayName: Z,
                              plugin: z,
                            }),
                            startInSidebar: !0,
                          }))
                      }),
                (D[20] = W),
                (D[21] = ea),
                (D[22] = z),
                (D[23] = Z),
                (D[24] = $),
                (D[25] = Y),
                (D[26] = H),
                (D[27] = U))
              : (U = D[27]),
            D[28] !== z || D[29] !== Z || D[30] !== $ || D[31] !== K || D[32] !== Y || D[33] !== Q
              ? ((N = () => {
                  Q({
                    marketplaceAnalytics: {
                      chatgpt: (0, g.F)(
                        $,
                        K
                          ? i.do.CHATGPT_PLUGIN_MARKETPLACE_SURFACE_DIRECTORY_SEARCH
                          : i.do.CHATGPT_PLUGIN_MARKETPLACE_SURFACE_DIRECTORY,
                      ),
                      plugin: z.plugin,
                      source: Y,
                      surface: s.CodexPluginMarketplaceSurface.CODEX_PLUGIN_MARKETPLACE_SURFACE_DIRECTORY,
                    },
                    marketplaceName: z.marketplaceName,
                    pluginDisplayName: Z,
                    pluginId: z.plugin.id,
                    pluginName: z.plugin.name,
                    requestPluginId: (0, u.RQ)(z),
                  }).catch(C)
                }),
                (D[28] = z),
                (D[29] = Z),
                (D[30] = $),
                (D[31] = K),
                (D[32] = Y),
                (D[33] = Q),
                (D[34] = N))
              : (N = D[34]),
            D[35] !== X || D[36] !== z.plugin.installPolicySource
              ? ((R = X
                  ? (0, n.jsx)(_.k, { source: z.plugin.installPolicySource })
                  : (0, n.jsx)(d.A, { id: "plugins.card.uninstallMenuItem", defaultMessage: "Uninstall" })),
                (D[35] = X),
                (D[36] = z.plugin.installPolicySource),
                (D[37] = R))
              : (R = D[37]),
            D[38] !== F ||
            D[39] !== z.canonicalAppId ||
            D[40] !== z.ownership ||
            D[41] !== z.plugin.shareContext ||
            D[42] !== z.plugin.source.type ||
            D[43] !== z.servicePlugin ||
            D[44] !== Z ||
            D[45] !== et
              ? ((O =
                  "remote" === z.plugin.source.type && null != et
                    ? (0, n.jsx)(y.B, {
                        variant: F,
                        pluginId: et,
                        canonicalAppId: z.canonicalAppId,
                        pluginDisplayName: Z,
                        ownership: z.ownership ?? null,
                        shareContext: z.plugin.shareContext,
                        isWorkspacePlugin:
                          null != z.servicePlugin
                            ? "WORKSPACE" === z.servicePlugin.scope
                            : null != z.plugin.shareContext,
                        shareUrl: z.servicePlugin?.share_url ?? z.plugin.shareContext?.shareUrl ?? null,
                        sourceGizmoId:
                          z.servicePlugin?.scope === "WORKSPACE" ? (z.servicePlugin.source_gizmo_id ?? void 0) : void 0,
                      })
                    : null),
                (D[38] = F),
                (D[39] = z.canonicalAppId),
                (D[40] = z.ownership),
                (D[41] = z.plugin.shareContext),
                (D[42] = z.plugin.source.type),
                (D[43] = z.servicePlugin),
                (D[44] = Z),
                (D[45] = et),
                (D[46] = O))
              : (O = D[46]),
            D[47] !== X ||
            D[48] !== ee ||
            D[49] !== F ||
            D[50] !== N ||
            D[51] !== R ||
            D[52] !== O ||
            D[53] !== es ||
            D[54] !== M ||
            D[55] !== U
              ? ((L = (0, n.jsx)(b.W, {
                  menuVariant: F,
                  isUninstallDisabled: X,
                  isUninstalling: ee,
                  manageTo: es,
                  onManage: M,
                  onTryInChat: U,
                  onUninstall: N,
                  uninstallMenuLabel: R,
                  children: O,
                })),
                (D[47] = X),
                (D[48] = ee),
                (D[49] = F),
                (D[50] = N),
                (D[51] = R),
                (D[52] = O),
                (D[53] = es),
                (D[54] = M),
                (D[55] = U),
                (D[56] = L))
              : (L = D[56]),
            L
          )
        },
      },
    )
  },
  JXcQ(e, t, l) {
    l.d(t, { B: () => R })
    var n = l("alUj"),
      a = l("niyd"),
      i = l("wBBm"),
      s = l("fo2r"),
      r = l("Uokk"),
      o = l("PlGU"),
      u = l("h6fL"),
      d = l("OAko"),
      c = l("ygO2"),
      p = l("MrQ5"),
      g = l("bVeK"),
      m = l("YjEp"),
      h = l("jaeI"),
      f = l("OWtl"),
      y = l("hZax"),
      b = l("meUz"),
      I = l("OiCI"),
      v = l("SPnB"),
      x = l("Kwur"),
      A = l("X6Vn"),
      _ = l("SGsN"),
      S = l("svjy"),
      k = l("ErV6"),
      w = l("fuoI"),
      C = l("JzMC"),
      j = l("OMIV"),
      P = l("nvO1"),
      T = l("sMz9"),
      E = l("kK7d"),
      M = l("YuLS")
    async function U(e, t, n, a, i) {
      if (!N(e, t, n)) return
      let s = e.get(S.g)
      try {
        let r, o, u
        ;(((0, j.ie)(e, "2325605103") && null != t.canonicalAppId) || t.pluginId.startsWith("plugin_asdk_app_")) &&
          (o = x.Request.safeGet("/sites/mcp/plugins/{plugin_id}/sharing-info", {
            additionalHeaders: { "ChatGPT-Account-Id": n, "x-openai-use-sheep": "1" },
            parameters: { path: { plugin_id: t.pluginId } },
            expectedErrorStatuses: [403, 404],
          }).then(
            (e) => {
              r = e.project_id
            },
            () => {},
          ))
        let d = { accountId: n, pluginId: t.pluginId },
          c = a
        if (null != i) {
          if (
            ((0, w.n)(e, i.input),
            (c = (await e.get(m.Tx, d).refetch({ throwOnError: !0 })).data),
            (0, w.n)(e, i.input),
            !(0, m.VU)(c) || (0, k.Gy)(i.preview.baseline, c))
          )
            throw Error("Plugin sharing changed before review")
        } else null == c && (c = await e.query.getOrFetch(m.Tx, d))
        if (null == c) return
        if (null == c.principals) throw Error("Plugin share principals are unavailable")
        e.get(P.rN, n) && (await e.query.fetch(P.IB, n))
        let { PluginShareDialog: p } = await Promise.all([l.e(704837), l.e(239343), l.e(757714)]).then(() => l("dgqS"))
        if (!N(e, t, n)) return
        ;(null != i && (0, w.n)(e, i.input),
          (0, A.qf)(e, p, {
            enforceAccessPermissions: !0,
            siteSharingReady: o,
            getSiteProjectId: () => (N(e, t, n) ? r : void 0),
            pluginDisplayName: t.pluginDisplayName,
            canShareToWorkspace: c.can_share_to_workspace ?? null,
            initialCanPublishToWorkspace: c.can_publish_to_workspace,
            initialDiscoverability: c.discoverability,
            originalAudienceDraft: i?.preview.draft,
            sourceGizmoId: t.sourceGizmoId,
            initialSharePrincipals: c.principals.map((e) => ({ ...e, role: e.role ?? "reader" })),
            onCopyLink: async () =>
              N(e, t, n)
                ? {
                    didCopy: await (0, T.lW)(
                      (0, M.T9)(
                        t.shareUrl ?? new URL(`/plugins/${encodeURIComponent(t.pluginId)}?open_in_app`, b.WaA).href,
                      ),
                    ),
                  }
                : (e
                    .get(_.Id)
                    .danger(
                      s.formatMessage({
                        id: "plugins.detail.copyShareLinkError",
                        defaultMessage: "Couldn't copy share link",
                        description: "Error shown when copying a plugin share link fails",
                      }),
                      { errorAnalytics: { toastId: "plugins.detail.copyShareLinkError" } },
                    ),
                  { didCopy: !1 }),
            onSaveShareTargets: async (l, a) => {
              let r = a ?? (l.some((e) => "workspace" === e.principal_type) ? "UNLISTED" : "PRIVATE"),
                o = !1,
                u = !1
              try {
                if (!N(e, t, n)) throw Error("The plugin sharing account changed")
                if (null != i) {
                  ;(0, w.n)(e, i.input)
                  let t = await (0, m.p5)(d)
                  if (
                    ((0, w.n)(e, i.input),
                    e.query.setData(m.Tx, d, t),
                    (o = null == t || !(0, m.VU)(t) || (0, k.Gy)(i.preview.baseline, t)) || null == t)
                  )
                    throw Error("Plugin sharing changed during review")
                  if ((u = (0, k.sA)(i.preview.baseline.principals, l, i.input.userId)))
                    throw Error("Your own plugin access cannot be changed here")
                  if (
                    ((0, k.Sv)(i.preview.baseline.principals, l, i.input.userId) && !0 !== t.can_share_to_workspace) ||
                    (r !== i.preview.baseline.discoverability &&
                      ("LISTED" === r || "LISTED" === i.preview.baseline.discoverability) &&
                      !0 !== t.can_publish_to_workspace)
                  )
                    throw ((o = !0), Error("Plugin sharing permissions changed during review"))
                }
                let a = await E.CodexRequest.safePut("/ps/plugins/{plugin_id}/shares", {
                  surface: "plugin_management",
                  additionalHeaders: { "ChatGPT-Account-Id": n },
                  expectedIdentity:
                    null == t.originalAudienceUserId ? void 0 : { accountId: n, userId: t.originalAudienceUserId },
                  assertRequestCurrent:
                    null == t.originalAudienceUserId
                      ? void 0
                      : () => {
                          if (!N(e, t, n)) throw Error("The plugin sharing account changed")
                        },
                  retry: null == t.originalAudienceUserId ? void 0 : "never",
                  parameters: { path: { plugin_id: t.pluginId } },
                  requestBody: { targets: l, discoverability: r },
                  expectedErrorStatuses: [400, 403, 404, 409, 422],
                })
                return (
                  await (0, C.Zi)(e.queryClient),
                  e.query.setData(m.Tx, { accountId: n, pluginId: t.pluginId }, { ...c, ...a }),
                  { principals: a.principals.map((e) => ({ ...e, role: e.role ?? "reader" })) }
                )
              } catch (l) {
                let t
                throw (
                  (t = u
                    ? s.formatMessage({
                        id: "plugins.migration.selfShareChanged",
                        defaultMessage:
                          "Your own plugin access can't be changed here. Remove or undo that change to continue",
                        description:
                          "Error when the reviewed GPT audience would add or change the current user's own plugin access, which the sharing endpoint does not allow",
                      })
                    : o
                      ? s.formatMessage({
                          id: "plugins.migration.sharingChanged",
                          defaultMessage: "Plugin access changed. Close this dialog and review the audience again",
                          description:
                            "Error preventing an original-audience draft from replacing plugin access that changed after it was loaded",
                        })
                      : s.formatMessage({
                          id: "plugins.management.shareFailed",
                          defaultMessage: "Couldn't save plugin sharing. Try again",
                          description: "Error after changing plugin sharing permissions fails",
                        })),
                  e.get(_.Id).danger(t, { errorAnalytics: { toastId: "plugins.management.shareFailed" } }),
                  l
                )
              }
            },
          }),
          (u = e.watch((e) => {
            ;(0, A.oY)(e, p) ? N(e, t, n) || ((0, A.Oo)(e, p), u?.()) : u?.()
          })))
      } catch {
        N(e, t, n) &&
          e
            .get(_.Id)
            .danger(
              s.formatMessage({
                id: "plugins.detail.loadSharingError",
                defaultMessage: "Couldn't load plugin sharing",
                description: "Error shown when plugin sharing settings cannot load",
              }),
              { errorAnalytics: { toastId: "plugins.detail.loadSharingError" } },
            )
      }
    }
    function N(e, t, l) {
      return (
        e.get(I.tT) === l &&
        (null == t.originalAudienceUserId ||
          (e.get(v.chatGptAuthenticatedAccountId$) === l &&
            e.get(v.chatGptAuthenticatedUserId$) === t.originalAudienceUserId))
      )
    }
    function R(e) {
      let t,
        b,
        I,
        v,
        x,
        k,
        C,
        j,
        P,
        T,
        E,
        M,
        R,
        O = (0, a.c)(48)
      O[0] !== e
        ? (({ isWorkspacePlugin: t, ownership: b, shareContext: v, variant: k, sharesRetryPluginId: x, ...I } = e),
          (O[0] = e),
          (O[1] = t),
          (O[2] = b),
          (O[3] = I),
          (O[4] = v),
          (O[5] = x),
          (O[6] = k))
        : ((t = O[1]), (b = O[2]), (I = O[3]), (v = O[4]), (x = O[5]), (k = O[6]))
      let L = void 0 === k ? "default" : k,
        D = (0, s.gh)(f.u),
        { accountId: q, userId: F } = (0, u.As)()
      O[7] === Symbol.for("react.memo_cache_sentinel") ? ((C = { preview: !1 }), (O[7] = C)) : (C = O[7])
      let { data: G } = (0, d.YL)(void 0, C),
        W = (0, y.Zj)("782250190"),
        z = (0, y.Zj)("2160578039")
      O[8] !== G || O[9] !== q ? ((j = (0, h.o_)(G, q)), (O[8] = G), (O[9] = q), (O[10] = j)) : (j = O[10])
      let B = j,
        $ =
          b?.creatorAccountUserId != null
            ? b.creatorAccountUserId === ("USER" === b.scope ? F : G?.account_user_id)
            : v?.creatorAccountUserId != null &&
              (v.creatorAccountUserId === G?.account_user_id || v.creatorAccountUserId === F),
        V = z && null != I.sourceGizmoId && b?.scope === "WORKSPACE" && b.workspaceId === q && ($ || (0, o.R)(G)),
        H = (0, y.Zj)(!!V && "695603346")
      O[11] !== q || O[12] !== I.pluginId
        ? ((P = { accountId: q, pluginId: I.pluginId }), (O[11] = q), (O[12] = I.pluginId), (O[13] = P))
        : (P = O[13])
      let Y = B && void 0 === x
      O[14] !== Y ? ((T = { enabled: Y }), (O[14] = Y), (O[15] = T)) : (T = O[15])
      let { data: K, isError: J, refetch: Q } = (0, s._U)(m.Tx, P, T)
      O[16] !== W || O[17] !== $ || O[18] !== B || O[19] !== t || O[20] !== K
        ? ((E =
            B &&
            null != K &&
            ($ || (0, m.VU)(K)) &&
            (W || (t && "LISTED" === K.discoverability)) &&
            (!0 === K.can_share_to_workspace || (t && K.can_publish_to_workspace))),
          (O[16] = W),
          (O[17] = $),
          (O[18] = B),
          (O[19] = t),
          (O[20] = K),
          (O[21] = E))
        : (E = O[21])
      let X = E
      O[22] !== q || O[23] !== X || O[24] !== H || O[25] !== I || O[26] !== D || O[27] !== K || O[28] !== F
        ? ((M = {
            mutationFn: async () => {
              X &&
                null != K &&
                null != q &&
                (await (async function (e, t, n, a) {
                  let i
                  if (null == t.sourceGizmoId || null == t.originalAudienceUserId) return U(e, t, n, a)
                  let s = {
                      accountId: n,
                      userId: t.originalAudienceUserId,
                      pluginId: t.pluginId,
                      sourceGizmoId: t.sourceGizmoId,
                    },
                    { PluginMigrationShareDialog: r } = await l
                      .e(622462)
                      .then(() => l("lXDU"))
                      .catch((t) => {
                        throw (
                          e
                            .get(_.Id)
                            .danger(
                              e
                                .get(S.g)
                                .formatMessage({
                                  id: "plugins.detail.loadSharingError",
                                  defaultMessage: "Couldn't load plugin sharing",
                                  description: "Error shown when plugin sharing settings cannot load",
                                }),
                              { errorAnalytics: { toastId: "plugins.detail.loadSharingError" } },
                            ),
                          t
                        )
                      })
                  if (!N(e, t, n)) return
                  let o = !1,
                    u = {
                      ...s,
                      onAlreadyShared: async (l) => {
                        if (o) return
                        ;(0, A.Oo)(e, r)
                        let i = e.query.getData(m.Tx, { accountId: n, pluginId: t.pluginId }) ?? a
                        await U(
                          e,
                          t,
                          n,
                          null == i
                            ? void 0
                            : { ...i, principals: l.baseline.principals, discoverability: l.baseline.discoverability },
                        )
                      },
                      onStartOver: () => {
                        o || ((0, A.Oo)(e, r), U(e, t, n))
                      },
                      onReview: (l) => {
                        o || ((0, A.Oo)(e, r), U(e, t, n, a, { preview: l, input: s }))
                      },
                    },
                    d = () => {
                      o = !0
                    }
                  ;((0, A.qf)(e, r, { ...u, checkingAudience: !0 }, { onDispose: d }),
                    (i = e.watch((e) => {
                      ;(0, A.oY)(e, r) ? N(e, t, n) || ((0, A.Oo)(e, r), i?.()) : i?.()
                    })))
                  let c = await e.query.fetch(w.g, s).catch(() => null)
                  if (!o && N(e, t, n)) {
                    if (c?.matchesCurrentAudience) return u.onAlreadyShared(c)
                    ;((0, A.qf)(e, r, u, { onDispose: d }), (o = !1))
                  }
                })(D, H && null != F ? { ...I, originalAudienceUserId: F } : I, q, K))
            },
          }),
          (O[22] = q),
          (O[23] = X),
          (O[24] = H),
          (O[25] = I),
          (O[26] = D),
          (O[27] = K),
          (O[28] = F),
          (O[29] = M))
        : (M = O[29])
      let { mutate: Z, isPending: ee } = (0, i.n)(M)
      if (!B) return null
      if ("banner" === L) {
        let e
        if (J) {
          let e, t, l
          return (
            O[30] !== Q ? ((e = () => void Q()), (O[30] = Q), (O[31] = e)) : (e = O[31]),
            O[32] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, n.jsx)(r.A, {
                  id: "plugins.management.retry",
                  defaultMessage: "Couldn't load controls. Retry",
                })),
                (O[32] = t))
              : (t = O[32]),
            O[33] !== e
              ? ((l = (0, n.jsx)(c.$, { color: "secondary", size: "dialog", onClick: e, children: t })),
                (O[33] = e),
                (O[34] = l))
              : (l = O[34]),
            l
          )
        }
        return (
          O[35] !== X || O[36] !== ee || O[37] !== Z
            ? ((e = X
                ? (0, n.jsx)(c.$, {
                    color: "secondary",
                    size: "dialog",
                    disabled: ee,
                    loading: ee,
                    onClick: () => Z(),
                    children: (0, n.jsx)(r.A, { id: "plugins.migration.shareButton", defaultMessage: "Share plugin" }),
                  })
                : null),
              (O[35] = X),
              (O[36] = ee),
              (O[37] = Z),
              (O[38] = e))
            : (e = O[38]),
          e
        )
      }
      let et = "sidebar" === L ? g.T7p : g._Ui
      if (J) {
        let e
        return (
          O[39] !== I.pluginId || O[40] !== Q || O[41] !== x
            ? ((e =
                x === I.pluginId
                  ? null
                  : (0, n.jsx)(p.ms.Item, {
                      onSelect: (e) => {
                        ;(e.preventDefault(), Q())
                      },
                      children: (0, n.jsx)(r.A, {
                        id: "plugins.management.retry",
                        defaultMessage: "Couldn't load controls. Retry",
                      }),
                    })),
              (O[39] = I.pluginId),
              (O[40] = Q),
              (O[41] = x),
              (O[42] = e))
            : (e = O[42]),
          e
        )
      }
      return (
        O[43] !== et || O[44] !== X || O[45] !== ee || O[46] !== Z
          ? ((R = X
              ? (0, n.jsx)(p.ms.Item, {
                  leftIcon: (0, n.jsx)(et, {}),
                  disabled: ee,
                  onSelect: () => Z(),
                  children: (0, n.jsx)(r.A, { id: "plugins.management.shareMenuItem", defaultMessage: "Share" }),
                })
              : null),
            (O[43] = et),
            (O[44] = X),
            (O[45] = ee),
            (O[46] = Z),
            (O[47] = R))
          : (R = O[47]),
        R
      )
    }
  },
  m0u5(e, t, l) {
    var n = l("alUj"),
      a = l("niyd"),
      i = l("meUz"),
      s = l("Uokk"),
      r = l("To5n"),
      o = l("UtcH")
    l("G5p6")
    var u = l("sPQc")
    l.d(
      t,
      {},
      {
        W: function (e) {
          let t,
            l,
            d,
            c,
            p,
            g,
            m,
            h,
            f,
            y,
            b,
            I,
            v,
            x = (0, a.c)(40),
            { editorParentHref: A, hostId: _, pluginTitle: S } = e,
            { search: k } = (0, r.zy)()
          x[0] !== A || x[1] !== S || x[2] !== k
            ? ((t = null == A && null != S && "settings" === new URLSearchParams(k).get("breadcrumb")),
              (x[0] = A),
              (x[1] = S),
              (x[2] = k),
              (x[3] = t))
            : (t = x[3])
          let w = t
          if (x[4] !== A || x[5] !== _ || x[6] !== w || x[7] !== k) {
            let e,
              t = (0, i.EDN)(k)
            ;("local" !== _ && t.set("hostId", _),
              (c =
                null == (d = w || null != A ? null : t.get("category"))
                  ? null
                  : (0, n.jsx)(u.E, { categorySlug: d, hostId: _ })),
              (p = { pathname: "/plugins", search: t.toString() }),
              t.delete("category"))
            let a = new URLSearchParams()
            ;(t.has("hostId") && a.set("hostId", _),
              (l = o.V),
              (h = !0),
              x[15] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, n.jsx)(s.A, { id: "plugins.detail.breadcrumb.root", defaultMessage: "Plugins" })),
                  (x[15] = e))
                : (e = x[15]))
            let r = t.toString()
            ;(x[16] !== r
              ? ((g = { id: "plugins", label: e, to: { pathname: "/plugins", search: r } }), (x[16] = r), (x[17] = g))
              : (g = x[17]),
              (m = w
                ? [
                    {
                      id: "plugin-settings",
                      label: (0, n.jsx)(s.A, { id: "plugins.detail.breadcrumb.settings", defaultMessage: "Settings" }),
                      to: { pathname: "/settings/plugins-settings", search: a.toString() },
                    },
                  ]
                : []),
              (x[4] = A),
              (x[5] = _),
              (x[6] = w),
              (x[7] = k),
              (x[8] = l),
              (x[9] = d),
              (x[10] = c),
              (x[11] = p),
              (x[12] = g),
              (x[13] = m),
              (x[14] = h))
          } else ((l = x[8]), (d = x[9]), (c = x[10]), (p = x[11]), (g = x[12]), (m = x[13]), (h = x[14]))
          return (
            x[18] !== d || x[19] !== c || x[20] !== p || x[21] !== S
              ? ((f = null == d || null == S ? [] : [{ id: "plugin-category", label: c, to: p }]),
                (x[18] = d),
                (x[19] = c),
                (x[20] = p),
                (x[21] = S),
                (x[22] = f))
              : (f = x[22]),
            x[23] !== A || x[24] !== S
              ? ((y = null == A ? [] : [{ id: "plugin-detail", label: S, to: A }]),
                (x[23] = A),
                (x[24] = S),
                (x[25] = y))
              : (y = x[25]),
            x[26] !== g || x[27] !== m || x[28] !== f || x[29] !== y
              ? ((b = [g, ...m, ...f, ...y]), (x[26] = g), (x[27] = m), (x[28] = f), (x[29] = y), (x[30] = b))
              : (b = x[30]),
            x[31] !== c || x[32] !== A || x[33] !== S
              ? ((I =
                  null == A
                    ? (S ?? c)
                    : (0, n.jsx)(s.A, { id: "plugins.editor.breadcrumb.edit", defaultMessage: "Edit" })),
                (x[31] = c),
                (x[32] = A),
                (x[33] = S),
                (x[34] = I))
              : (I = x[34]),
            x[35] !== l || x[36] !== h || x[37] !== b || x[38] !== I
              ? ((v = (0, n.jsx)(l, { textSm: h, ancestors: b, current: I })),
                (x[35] = l),
                (x[36] = h),
                (x[37] = b),
                (x[38] = I),
                (x[39] = v))
              : (v = x[39]),
            v
          )
        },
      },
    )
  },
  afRh(e, t, l) {
    l.d(t, { ManagePluginDetailPage: () => lL, PluginDetailPage: () => lx })
    var n = l("alUj"),
      a = l("AApV"),
      i = l("niyd"),
      s = l("bTvG"),
      r = l("iRMi"),
      o = l("mfKi"),
      u = l("ylgz"),
      d = l("Qj3r"),
      c = l("wBBm"),
      p = l("fo2r"),
      g = l("meUz"),
      m = l("CjTC"),
      h = l("SqAt"),
      f = l("H5Qk"),
      y = l("VsZQ"),
      b = l("Uokk"),
      I = l("To5n"),
      v = l("OHD8k"),
      x = l("MCtJ"),
      A = l("Xjxo"),
      _ = l("oo2L"),
      S = l("qV5G"),
      k = l("JAom"),
      w = l("LQko"),
      C = l("IBgA"),
      j = l("hOO0"),
      P = l("HUHI"),
      T = l("pDRe"),
      E = l("uc7r"),
      M = l("yxN2"),
      U = l("OiCI"),
      N = l("SPnB"),
      R = l("OFP1"),
      O = l("PlGU"),
      L = l("h6fL"),
      D = l("iCOy"),
      q = l("OAko"),
      F = l("YWcr"),
      G = l("rS3J"),
      W = l("FvYa"),
      z = l("ygO2"),
      B = l("MrQ5"),
      $ = l("Ot7V"),
      V = l("bVeK"),
      H = l("X6Vn"),
      Y = l("SGsN"),
      K = l("GKsW"),
      J = l("IIEq"),
      Q = l("jWaO"),
      X = l("eP0O"),
      Z = l("yrds"),
      ee = l("rO8L"),
      et = l("Vyeu"),
      el = l("Q8aV"),
      en = l("w31X"),
      ea = l("TL6G"),
      ei = l("Wv1R"),
      es = l("YLck"),
      er = l("BQbE"),
      eo = l("tvcH"),
      eu = l("bxoL"),
      ed = l("i7gm"),
      ec = l("aEel"),
      ep = l("Bbed"),
      eg = l("k7G6"),
      em = l("Epxj"),
      eh = l("ueue"),
      ef = l("OWtl"),
      ey = l("JzMC"),
      eb = l("ecE5"),
      eI = l("a6Zv")
    let ev = (0, ep._)(() =>
      l
        .e(127589)
        .then(() => l("hVYU"))
        .then((e) => e.PersonalMcpTemplateSetupDialog),
    )
    function ex(e) {
      let t,
        l,
        s,
        r,
        o = (0, i.c)(12),
        { options: u, children: d } = e,
        [c, p] = (0, a.useState)(u?.key),
        [g, m] = (0, a.useState)(null),
        [h, f] = (0, a.useState)(null)
      ;(c !== u?.key && (p(u?.key), m(null), f(null)),
        o[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (e) => {
              m(e.currentTarget)
            }),
            (o[0] = t))
          : (t = o[0]))
      let y = t
      return (
        o[1] !== d || o[2] !== h || o[3] !== u
          ? ((l = d(
              null == u
                ? void 0
                : {
                    header: (0, n.jsx)(z.$, {
                      "aria-haspopup": "dialog",
                      color: "primary",
                      disabled: null != h,
                      focusRing: "inset",
                      loading: h?.phase === "starting",
                      size: "toolbar",
                      type: "button",
                      onClick: y,
                      children: (0, n.jsx)(b.A, {
                        id: "plugins.personal-template.setupAction",
                        defaultMessage: "Set up {pluginName}",
                        values: { pluginName: u.pluginName },
                      }),
                    }),
                    row: (0, n.jsx)(ec.D, {
                      disabled: null != h,
                      icon: (0, n.jsx)(V.sqn, { "aria-hidden": !0, className: "text-secondary" }),
                      onClick: y,
                      presentation: "row",
                      title: (0, n.jsx)(b.A, {
                        id: "plugins.personal-template.newSetupAction",
                        defaultMessage: "New {pluginName} setup",
                        values: { pluginName: u.pluginName },
                      }),
                    }),
                  },
            )),
            (o[1] = d),
            (o[2] = h),
            (o[3] = u),
            (o[4] = l))
          : (l = o[4]),
        o[5] !== h || o[6] !== u || o[7] !== g
          ? ((s =
              null != u
                ? (0, n.jsx)(
                    eA,
                    { options: u, trigger: g, connection: h, setConnection: f, closeSetup: () => m(null) },
                    u.key,
                  )
                : null),
            (o[5] = h),
            (o[6] = u),
            (o[7] = g),
            (o[8] = s))
          : (s = o[8]),
        o[9] !== l || o[10] !== s
          ? ((r = (0, n.jsxs)(n.Fragment, { children: [l, s] })), (o[9] = l), (o[10] = s), (o[11] = r))
          : (r = o[11]),
        r
      )
    }
    function eA(e) {
      let t,
        l,
        s,
        r,
        o,
        u,
        d,
        c,
        g,
        m,
        h,
        f = (0, i.c)(55),
        { options: v, trigger: x, connection: A, setConnection: S, closeSetup: w } = e,
        { plugin: C, pluginName: j, setup: P, identity: T, replacementTriggerRef: E, onAccessDenied: M } = v,
        R = (0, p.gh)(ef.u),
        O = (0, I.Zp)(),
        L = (0, y.A)(),
        D = (0, a.useRef)(null),
        { clearPendingAppConnect: q, markAppConnectOAuthPending: F } = (0, k.ZN)()
      ;(f[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = () => () => {
            let e = D.current
            ;((D.current = null), e?.abort())
          }),
          (l = []),
          (f[0] = t),
          (f[1] = l))
        : ((t = f[0]), (l = f[1])),
        (0, a.useLayoutEffect)(t, l))
      let G = (0, p.Ul)(U.Sk),
        W = (0, p.Ul)(N.chatGptAuthenticatedUserId$)
      f[2] !== T || f[3] !== x
        ? ((s = null != x ? T : { accountId: null, userId: null }), (f[2] = T), (f[3] = x), (f[4] = s))
        : (s = f[4])
      let { data: z } = (0, p._U)(eo.km, s)
      f[5] !== T.userId || f[6] !== z
        ? ((r = (z?.id === T.userId && z.first_name?.trim()) || void 0), (f[5] = T.userId), (f[6] = z), (f[7] = r))
        : (r = f[7])
      let B = r,
        V = (0, eI.Y)()
      f[8] !== C.summary ? ((o = (0, eh.zY)(C.summary)), (f[8] = C.summary), (f[9] = o)) : (o = f[9])
      let { logoPath: H, logoDarkPath: K } = o,
        J = !0 === V ? (K ?? H) : H
      f[10] !== T.accountId || f[11] !== T.userId || f[12] !== R
        ? ((u = () => R.get(U.Sk) === T.accountId && R.get(N.chatGptAuthenticatedUserId$) === T.userId),
          (f[10] = T.accountId),
          (f[11] = T.userId),
          (f[12] = R),
          (f[13] = u))
        : (u = f[13])
      let Q = u
      f[14] !== R.queryClient
        ? ((d = () => {
            ;(0, ey.Zi)(R.queryClient).catch(eS)
          }),
          (f[14] = R.queryClient),
          (f[15] = d))
        : (d = f[15])
      let X = d
      f[16] !== q ||
      f[17] !== T ||
      f[18] !== L ||
      f[19] !== Q ||
      f[20] !== F ||
      f[21] !== O ||
      f[22] !== j ||
      f[23] !== X ||
      f[24] !== R ||
      f[25] !== S
        ? ((c = (e) => {
            let t = new AbortController(),
              { signal: l } = t
            ;((D.current = t), S({ receipt: e, phase: "starting" }))
            let n = R.watch((e) => {
                let { get: l } = e,
                  n = l(U.Sk),
                  a = l(N.chatGptAuthenticatedUserId$)
                ;(n !== T.accountId || a !== T.userId) && t.abort()
              }),
              a = () => !l.aborted && Q(),
              i = null,
              s = !1
            ;(async function ({ scope: e, connectorId: t, identity: l, signal: n }) {
              let [a] = await (0, er.lX)(e.queryClient, {
                ...(0, er.Ny)({ accountId: l.accountId, appId: t, enabled: !0 }),
                staleTime: 0,
              })
              return (n.throwIfAborted(),
              a?.mustShowInstallationInterstitial === !1 &&
                !1 === a.requiresLinkParams &&
                a.supportedAuthTypes?.some((e) => "OAUTH" === e))
                ? { id: a.id, name: a.name, status: a.status, supported_auth: [{ type: "OAUTH" }] }
                : null
            })({ scope: R, connectorId: e.connectorId, identity: T, signal: l })
              .then(async (t) => {
                if (null == t || !a()) return
                let n = { id: e.connectorId, name: j, installUrl: null }
                "oauth-started" ===
                  (
                    await (0, _.CI)({
                      scope: R,
                      queryClient: R.queryClient,
                      app: n,
                      connector: t,
                      appConnectOptions: { connectorId: n.id, oauthReferrer: "plugin_details" },
                      authTypeOverride: "OAUTH",
                      allowBrowserFallback: !1,
                      expectedIdentity: T,
                      signal: l,
                      onOAuthStarted: (t, l) => {
                        a() &&
                          (i = F({
                            app: n,
                            hostId: em.h4,
                            appConnectOptions: { connectorId: n.id, successToastName: j },
                            oauthReferrer: "plugin_details",
                            oauthFlowCorrelationId: l?.oauthFlowCorrelationId,
                            redirectUrl: t,
                            returnTo: (0, eg.l$)(e.pluginId),
                          }))
                      },
                      openInBrowser: (e) => {
                        a() &&
                          null != i &&
                          (s = (0, $.E0)({
                            disposition: void 0,
                            href: e,
                            initiator: "open_in_browser_bridge",
                            openTarget: "external-browser",
                          }))
                      },
                    })
                  ).kind &&
                  s &&
                  a() &&
                  ((D.current = null), R.get(Y.Id).info((0, _.oH)({ intl: L })), X(), (0, eg.Uz)(e.pluginId, O))
              })
              .catch(e_)
              .finally(() => {
                ;(n(),
                  s || null == i || q({ oauthState: i, hostId: em.h4 }),
                  D.current === t && ((D.current = null), t.abort(), S({ receipt: e, phase: "consent" })))
              })
          }),
          (f[16] = q),
          (f[17] = T),
          (f[18] = L),
          (f[19] = Q),
          (f[20] = F),
          (f[21] = O),
          (f[22] = j),
          (f[23] = X),
          (f[24] = R),
          (f[25] = S),
          (f[26] = c))
        : (c = f[26])
      let Z = c
      return (
        f[27] !== w ||
        f[28] !== Z ||
        f[29] !== B ||
        f[30] !== T ||
        f[31] !== Q ||
        f[32] !== J ||
        f[33] !== M ||
        f[34] !== j ||
        f[35] !== E ||
        f[36] !== R ||
        f[37] !== P ||
        f[38] !== x
          ? ((g =
              null != x
                ? (0, n.jsx)(ek, {
                    children: (0, n.jsx)(ev, {
                      identity: T,
                      setup: P,
                      pluginName: j,
                      firstName: B,
                      logoUrl: J,
                      onAccessDenied: () => {
                        ;(R.get(Y.Id).danger(
                          (0, n.jsx)(b.A, {
                            id: "plugins.personal-template.accessDenied",
                            defaultMessage: "This account doesn't have access to create a plugin from this template",
                          }),
                          { errorAnalytics: { toastId: "plugins.personal-template.accessDenied" } },
                        ),
                          M())
                      },
                      onCreated: (e) => {
                        Q() && (w(), Z(e))
                      },
                      onClose: () => {
                        ;(w(), (x.isConnected ? x : E?.current)?.focus())
                      },
                    }),
                  })
                : null),
            (f[27] = w),
            (f[28] = Z),
            (f[29] = B),
            (f[30] = T),
            (f[31] = Q),
            (f[32] = J),
            (f[33] = M),
            (f[34] = j),
            (f[35] = E),
            (f[36] = R),
            (f[37] = P),
            (f[38] = x),
            (f[39] = g))
          : (g = f[39]),
        f[40] !== A ||
        f[41] !== G ||
        f[42] !== W ||
        f[43] !== T ||
        f[44] !== Q ||
        f[45] !== J ||
        f[46] !== O ||
        f[47] !== C.description ||
        f[48] !== j ||
        f[49] !== X ||
        f[50] !== S
          ? ((m =
              A?.phase === "consent" && G === T.accountId && W === T.userId
                ? (0, n.jsx)(ew, {
                    created: A.receipt,
                    identity: T,
                    isCurrentActor: Q,
                    pluginName: j,
                    pluginDescription: C.description,
                    logoUrl: J,
                    onClose: () => {
                      ;(S(null), Q() && (X(), (0, eg.Uz)(A.receipt.pluginId, O)))
                    },
                  })
                : null),
            (f[40] = A),
            (f[41] = G),
            (f[42] = W),
            (f[43] = T),
            (f[44] = Q),
            (f[45] = J),
            (f[46] = O),
            (f[47] = C.description),
            (f[48] = j),
            (f[49] = X),
            (f[50] = S),
            (f[51] = m))
          : (m = f[51]),
        f[52] !== g || f[53] !== m
          ? ((h = (0, n.jsxs)(n.Fragment, { children: [g, m] })), (f[52] = g), (f[53] = m), (f[54] = h))
          : (h = f[54]),
        h
      )
    }
    function e_() {}
    function eS() {}
    function ek(e) {
      let t,
        l,
        s,
        r = (0, i.c)(6),
        { children: o } = e,
        [u, d] = (0, a.useState)(null)
      return (
        r[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (e) => {
              null != e && d(e)
            }),
            (r[0] = t))
          : (t = r[0]),
        r[1] !== o || r[2] !== u
          ? ((l = null != u && (0, n.jsx)(es.b, { radixPortalContainer: u, children: o })),
            (r[1] = o),
            (r[2] = u),
            (r[3] = l))
          : (l = r[3]),
        r[4] !== l
          ? ((s = (0, n.jsx)(ed.s, {
              container: document.body,
              children: (0, n.jsx)("div", { className: "relative z-50", ref: t, children: l }),
            })),
            (r[4] = l),
            (r[5] = s))
          : (s = r[5]),
        s
      )
    }
    function ew(e) {
      let t,
        l,
        a,
        s,
        r,
        o,
        u,
        d,
        c,
        p,
        g = (0, i.c)(35),
        { created: m, identity: h, isCurrentActor: f, pluginName: y, pluginDescription: b, logoUrl: I, onClose: v } = e
      g[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { hostId: em.h4 }), (g[0] = t)) : (t = g[0])
      let { handleAppConnectOAuthStarted: x, handleAppConnected: A } = (0, M.t)(t)
      g[1] !== m.pluginId ? ((l = (0, eg.l$)(m.pluginId)), (g[1] = m.pluginId), (g[2] = l)) : (l = g[2])
      let _ = l
      g[3] !== m.connectorId || g[4] !== y
        ? ((a = { connectorId: m.connectorId, successToastName: y }), (g[3] = m.connectorId), (g[4] = y), (g[5] = a))
        : (a = g[5])
      let S = a,
        k = b ?? "",
        w = I ?? null
      return (
        g[6] !== m.connectorId || g[7] !== y || g[8] !== k || g[9] !== w
          ? ((s = (0, eu.w)({
              id: m.connectorId,
              name: y,
              description: k,
              iconUrl: w,
              iconUrlDark: null,
              distributionChannel: null,
              installUrl: null,
              pluginDisplayNames: [],
              toolSummaries: null,
            })),
            (g[6] = m.connectorId),
            (g[7] = y),
            (g[8] = k),
            (g[9] = w),
            (g[10] = s))
          : (s = g[10]),
        g[11] !== f ? ((r = () => Promise.resolve(f())), (g[11] = f), (g[12] = r)) : (r = g[12]),
        g[13] !== _
          ? ((o = () => ({ returnTo: _, resumeTarget: { kind: "apps-tab" } })), (g[13] = _), (g[14] = o))
          : (o = g[14]),
        g[15] !== S || g[16] !== x || g[17] !== f
          ? ((u = (e) => {
              f() && x({ ...e, appConnectOptions: S })
            }),
            (g[15] = S),
            (g[16] = x),
            (g[17] = f),
            (g[18] = u))
          : (u = g[18]),
        g[19] !== m.connectorId || g[20] !== A || g[21] !== f
          ? ((d = () => {
              f() && A(m.connectorId)
            }),
            (g[19] = m.connectorId),
            (g[20] = A),
            (g[21] = f),
            (g[22] = d))
          : (d = g[22]),
        g[23] !== v
          ? ((c = (e) => {
              e || v()
            }),
            (g[23] = v),
            (g[24] = c))
          : (c = g[24]),
        g[25] !== S ||
        g[26] !== h ||
        g[27] !== _ ||
        g[28] !== d ||
        g[29] !== c ||
        g[30] !== s ||
        g[31] !== r ||
        g[32] !== o ||
        g[33] !== u
          ? ((p = (0, n.jsx)(eb.Z, {
              appDetailsPath: _,
              appConnectOptions: S,
              oauthReferrer: "plugin_details",
              authTypeOverride: "OAUTH",
              app: s,
              hostId: em.h4,
              expectedIdentity: h,
              allowBrowserFallback: !1,
              beforeConnect: r,
              getOAuthResumeContext: o,
              onOAuthStarted: u,
              onConnected: d,
              onOpenChange: c,
            })),
            (g[25] = S),
            (g[26] = h),
            (g[27] = _),
            (g[28] = d),
            (g[29] = c),
            (g[30] = s),
            (g[31] = r),
            (g[32] = o),
            (g[33] = u),
            (g[34] = p))
          : (p = g[34]),
        p
      )
    }
    var eC = l("RIvt"),
      ej = l("H7Ld"),
      eP = l("k6nk")
    function eT(e) {
      var t, l, s, r, o, u, d
      let c,
        p,
        g,
        m,
        h,
        f = (0, i.c)(31),
        {
          children: y,
          canTry: I,
          canSetUp: v,
          showUnavailableReason: x,
          templateName: A,
          icon: _,
          inventory: S,
          instances: k,
          metadata: w,
          isMetadataPending: C,
          readInventory: j,
          onPromptClick: P,
          startNewConversation: T,
        } = e,
        [E, M] = (0, a.useState)(null)
      f[0] !== I || f[1] !== k || f[2] !== S || f[3] !== w
        ? ((c =
            !I ||
            ((t = S),
            (l = k),
            (s = w),
            !(null != t && (l.length > 1 || (!t.hasNextPage && l.some(({ pluginId: e }) => s.has(e))))))),
          (f[0] = I),
          (f[1] = k),
          (f[2] = S),
          (f[3] = w),
          (f[4] = c))
        : (c = f[4])
      let U = c,
        N = U ? null : E
      ;(U && null != E && M(null),
        f[5] !== w || f[6] !== P || f[7] !== j || f[8] !== T
          ? ((p = (e, t, l) => {
              let n = j()
              if (null == n) return
              let a = (0, eC.jq)(n.data)
              if (a.length > 1) {
                ;(P(t), M({ prompt: e, trigger: l.currentTarget }))
                return
              }
              let [i] = a
              if (null == i || n.hasNextPage) return
              let s = w.get(i.pluginId)
              null != s && (P(t), T((0, ej.zg)(i, s, e)))
            }),
            (f[5] = w),
            (f[6] = P),
            (f[7] = j),
            (f[8] = T),
            (f[9] = p))
          : (p = f[9]))
      let R = p
      return (
        f[10] !== v || f[11] !== y || f[12] !== k.length || f[13] !== S || f[14] !== U || f[15] !== R || f[16] !== x
          ? ((g = y({
              isBlocked: U,
              blockedTooltip:
                ((r = v),
                (o = x),
                (u = S),
                (d = k.length),
                r && 0 === d && u?.isSuccess === !0 && u.data?.pages[0] != null
                  ? (0, n.jsx)(b.A, {
                      id: "plugins.personal-template.prompt.setupRequired",
                      defaultMessage: "Set up to try",
                    })
                  : o
                    ? void 0
                    : null),
              onActivatePrompt: R,
            })),
            (f[10] = v),
            (f[11] = y),
            (f[12] = k.length),
            (f[13] = S),
            (f[14] = U),
            (f[15] = R),
            (f[16] = x),
            (f[17] = g))
          : (g = f[17]),
        f[18] !== N ||
        f[19] !== _ ||
        f[20] !== k ||
        f[21] !== S ||
        f[22] !== C ||
        f[23] !== w ||
        f[24] !== j ||
        f[25] !== T ||
        f[26] !== A
          ? ((m =
              null != N
                ? (0, n.jsx)(eE, {
                    templateName: A,
                    icon: _,
                    inventory: S,
                    instances: k,
                    metadata: w,
                    isMetadataPending: C,
                    readInventory: j,
                    selection: N,
                    onClose: () => M(null),
                    startNewConversation: T,
                  })
                : null),
            (f[18] = N),
            (f[19] = _),
            (f[20] = k),
            (f[21] = S),
            (f[22] = C),
            (f[23] = w),
            (f[24] = j),
            (f[25] = T),
            (f[26] = A),
            (f[27] = m))
          : (m = f[27]),
        f[28] !== g || f[29] !== m
          ? ((h = (0, n.jsxs)(n.Fragment, { children: [g, m] })), (f[28] = g), (f[29] = m), (f[30] = h))
          : (h = f[30]),
        h
      )
    }
    function eE(e) {
      let t,
        l,
        s,
        r,
        o,
        u,
        d,
        c = (0, i.c)(30),
        {
          templateName: p,
          icon: g,
          inventory: m,
          instances: h,
          metadata: f,
          isMetadataPending: y,
          readInventory: b,
          selection: I,
          onClose: v,
          startNewConversation: x,
        } = e,
        A = (0, a.useRef)(null),
        _ = (0, a.useRef)(!1)
      c[0] !== b
        ? ((t = () => {
            let e = A.current?.signal,
              t = b()
            null != e && null != t && (0, eC.Rf)(t, () => !e.aborted && null != b())
          }),
          (c[0] = b),
          (c[1] = t))
        : (t = c[1])
      let S = t,
        k = (0, a.useEffectEvent)(S)
      if (
        (c[2] !== k
          ? ((l = () => {
              let e = new AbortController()
              return (
                (A.current = e),
                k(),
                () => {
                  ;(e.abort(), (A.current = null))
                }
              )
            }),
            (c[2] = k),
            (c[3] = l))
          : (l = c[3]),
        c[4] === Symbol.for("react.memo_cache_sentinel") ? ((s = []), (c[4] = s)) : (s = c[4]),
        (0, a.useLayoutEffect)(l, s),
        c[5] !== h || c[6] !== f || c[7] !== v || c[8] !== b || c[9] !== I || c[10] !== x)
      ) {
        let e
        ;(c[12] !== f || c[13] !== v || c[14] !== b || c[15] !== I || c[16] !== x
          ? ((e = (e) => {
              let t = f.get(e.pluginId)
              return {
                id: e.pluginId,
                name: e.name ?? t?.displayName ?? e.pluginId,
                disabled: null == t,
                onSelect: () => {
                  if (null == t) return
                  let l = (0, eC.jq)(b()?.data).find((t) => {
                    let { pluginId: l } = t
                    return l === e.pluginId
                  })
                  null != l && (v(), x((0, ej.zg)(l, t, I.prompt)))
                },
              }
            }),
            (c[12] = f),
            (c[13] = v),
            (c[14] = b),
            (c[15] = I),
            (c[16] = x),
            (c[17] = e))
          : (e = c[17]),
          (r = h.map(e)),
          (c[5] = h),
          (c[6] = f),
          (c[7] = v),
          (c[8] = b),
          (c[9] = I),
          (c[10] = x),
          (c[11] = r))
      } else r = c[11]
      let w = m?.isFetchingNextPage === !0 || y,
        C = m?.isFetchNextPageError ? S : void 0
      return (
        c[18] !== v
          ? ((o = () => {
              ;((_.current = !0), v())
            }),
            (c[18] = v),
            (c[19] = o))
          : (o = c[19]),
        c[20] !== I
          ? ((u = (e) => {
              ;(e.preventDefault(), _.current && I.trigger.focus({ preventScroll: !0 }))
            }),
            (c[20] = I),
            (c[21] = u))
          : (u = c[21]),
        c[22] !== g || c[23] !== r || c[24] !== w || c[25] !== C || c[26] !== o || c[27] !== u || c[28] !== p
          ? ((d = (0, n.jsx)(eP.s, {
              templateName: p,
              icon: g,
              choices: r,
              isLoading: w,
              selectionFailed: !1,
              onRetry: C,
              onClose: o,
              onCloseAutoFocus: u,
            })),
            (c[22] = g),
            (c[23] = r),
            (c[24] = w),
            (c[25] = C),
            (c[26] = o),
            (c[27] = u),
            (c[28] = p),
            (c[29] = d))
          : (d = c[29]),
        d
      )
    }
    function eM(e) {
      let t,
        l,
        s,
        r,
        o,
        u,
        d,
        c,
        p,
        g = (0, i.c)(37),
        {
          ref: m,
          instances: h,
          hasNextPage: f,
          metadata: y,
          isMetadataPending: I,
          isLoadingMore: v,
          onOpen: x,
          onSelect: A,
        } = e,
        _ = (0, a.useRef)(null)
      ;(g[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = () => () => _.current?.abort()), (l = []), (g[0] = t), (g[1] = l))
        : ((t = g[0]), (l = g[1])),
        (0, a.useLayoutEffect)(t, l),
        g[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, n.jsx)(b.A, { id: "plugins.personal-template.tryInChat", defaultMessage: "Try in chat" })),
            (g[2] = s))
          : (s = g[2]))
      let S = s
      if (1 === h.length) {
        let e,
          t,
          l,
          a,
          [i] = h
        g[3] !== y || g[4] !== i.pluginId
          ? ((e = y.get(i.pluginId)), (g[3] = y), (g[4] = i.pluginId), (g[5] = e))
          : (e = g[5])
        let s = e,
          r = I || v,
          o = null == s || f
        return (
          g[6] !== o || g[7] !== A || g[8] !== i || g[9] !== s
            ? ((t = o ? void 0 : () => A(i, s)), (g[6] = o), (g[7] = A), (g[8] = i), (g[9] = s), (g[10] = t))
            : (t = g[10]),
          g[11] === Symbol.for("react.memo_cache_sentinel")
            ? ((l = (0, n.jsx)(V.oMj, { "aria-hidden": !0 })), (g[11] = l))
            : (l = g[11]),
          g[12] !== o || g[13] !== r || g[14] !== m || g[15] !== t
            ? ((a = (0, n.jsxs)(z.$, {
                ref: m,
                type: "button",
                "aria-busy": r,
                color: "primary",
                disabled: o,
                focusRing: "inset",
                loading: r,
                size: "toolbar",
                onClick: t,
                children: [l, S],
              })),
              (g[12] = o),
              (g[13] = r),
              (g[14] = m),
              (g[15] = t),
              (g[16] = a))
            : (a = g[16]),
          a
        )
      }
      if (
        (g[17] !== x
          ? ((r = (e) => {
              _.current?.abort()
              let t = e ? new AbortController() : null
              ;((_.current = t), null != t && x(t.signal))
            }),
            (g[17] = x),
            (g[18] = r))
          : (r = g[18]),
        g[19] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, n.jsx)(V.oMj, { "aria-hidden": !0 })), (g[19] = o))
          : (o = g[19]),
        g[20] !== m
          ? ((u = (0, n.jsxs)(z.$, {
              ref: m,
              type: "button",
              color: "primary",
              focusRing: "inset",
              size: "toolbar",
              children: [o, S],
            })),
            (g[20] = m),
            (g[21] = u))
          : (u = g[21]),
        g[22] !== h || g[23] !== y || g[24] !== A)
      ) {
        let e
        ;(g[26] !== y || g[27] !== A
          ? ((e = (e) => {
              let t = y.get(e.pluginId),
                l = null == t ? void 0 : () => A(e, t)
              return (0, n.jsx)(
                B.ms.Item,
                { disabled: null == l, onSelect: l, children: e.name ?? t?.displayName ?? e.pluginId },
                e.pluginId,
              )
            }),
            (g[26] = y),
            (g[27] = A),
            (g[28] = e))
          : (e = g[28]),
          (d = h.map(e)),
          (g[22] = h),
          (g[23] = y),
          (g[24] = A),
          (g[25] = d))
      } else d = g[25]
      return (
        g[29] !== v || g[30] !== I
          ? ((c =
              v || I
                ? (0, n.jsx)(B.ms.Message, {
                    compact: !0,
                    role: "status",
                    children: (0, n.jsx)(b.A, {
                      id: "plugins.personal-template.tryInChat.loading",
                      defaultMessage: "Loading setups\u2026",
                    }),
                  })
                : null),
            (g[29] = v),
            (g[30] = I),
            (g[31] = c))
          : (c = g[31]),
        g[32] !== r || g[33] !== u || g[34] !== d || g[35] !== c
          ? ((p = (0, n.jsxs)(B.Ab, {
              align: "end",
              contentWidth: "sm",
              onOpenChange: r,
              triggerButton: u,
              children: [d, c],
            })),
            (g[32] = r),
            (g[33] = u),
            (g[34] = d),
            (g[35] = c),
            (g[36] = p))
          : (p = g[36]),
        p
      )
    }
    var eU = l("WU1E"),
      eN = l("WdI6"),
      eR = l("Sqyk"),
      eO = l("IVVU"),
      eL = l("dl7n"),
      eD = l("ygu7"),
      eq = l("EEop"),
      eF = l("RqCy"),
      eG = l("CLax"),
      eW = l("WzdM"),
      ez = l("kK7d")
    let eB = (0, eF.Q8)(ef.u, (e, t, { get: l }) =>
        e.derived$(null, () => {
          let e = l(eG._k, t)
          if (e.isPending) return "loading"
          if (!e.isSuccess) return "unavailable"
          let { account: n } = (0, eG.At)(e.data, t)
          return null == n ||
            !0 === n.is_fedramp_compliant_workspace ||
            null != n.ekm_config ||
            !0 === n.account_has_processing_residency
            ? "unavailable"
            : "available"
        }),
      ),
      e$ = (0, eF.vU)(ef.u, ({ identity: e, locale: t }) => ({
        queryKey: ["plugin-report-reasons", e.accountId, e.userId, t],
        gcTime: 0,
        staleTime: 1 / 0,
        queryFn: async ({ signal: t }) => {
          let { reasons: l } = await ez.Kd.safeGet("/report_flow/reasons/{entity_type}", {
            parameters: { path: { entity_type: "conversation" } },
            expectedIdentity: e,
            signal: t,
          })
          return l.map(eV)
        },
      }))
    function eV(e) {
      let t = { id: e.id, label: e.cta }
      return null != e.link_attachment
        ? { ...t, kind: "link", url: e.link_attachment, description: e.link_explanation }
        : e.sub_reasons?.length
          ? { ...t, kind: "category", question: e.cta, reasons: e.sub_reasons.map(eV) }
          : { ...t, kind: "report", placeholder: e.details_placeholder ?? void 0 }
    }
    var eH = l("YjEp"),
      eY = l("G5ZH"),
      eK = l("gYdj"),
      eJ = l("JyQW"),
      eQ = l("Ietk"),
      eX = l("C0re"),
      eZ = l("o46L"),
      e0 = l("GoTi"),
      e1 = l("jaeI"),
      e2 = l("sIYF"),
      e3 = l("DG58")
    function e4(e) {
      let t,
        l,
        a = (0, i.c)(5),
        { account: s } = e
      if (s?.structure === "personal") {
        let e
        return (
          a[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(b.A, { ...(0, e3.h)("plan_not_eligible") })), (a[0] = e))
            : (e = a[0]),
          e
        )
      }
      a[1] !== s ? ((t = (0, O.R)(s)), (a[1] = s), (a[2] = t)) : (t = a[2])
      let r = t
      return (
        a[3] !== r
          ? ((l = r
              ? (0, n.jsx)(b.A, {
                  id: "plugins.detail.template.disabled.tooltip.admin",
                  defaultMessage: "Set up the plugin in Admin Console.",
                })
              : (0, n.jsx)(b.A, {
                  id: "plugins.detail.template.disabled.tooltip.user",
                  defaultMessage: "Contact your admin to set up the plugin for your workspace.",
                })),
            (a[3] = r),
            (a[4] = l))
          : (l = a[4]),
        l
      )
    }
    l("G5p6")
    var e5 = l("OMIV"),
      e6 = l("OHD8"),
      e7 = l("eShZ"),
      e8 = l("dY5M")
    function e9(e) {
      return (
        (0, e6.$)(e) ||
        (e instanceof e7.FetchError && 429 === e.responseStatus) ||
        (e instanceof DOMException && "TimeoutError" === e.name)
      )
    }
    let te = (0, p.vU)(ef.u, ({ key: e, requestType: t, targetId: l }, { scope: n }) => ({
      queryKey: (0, e8.SU)(e, t, l),
      queryFn: ({ signal: a }) => (0, e8.aW)(n, e, t, l, a),
      staleTime: 0,
      gcTime: 0,
      refetchOnWindowFocus: "always",
      retry: !1,
    }))
    function tt(e, { get: t }, l = !1) {
      if (!e) return null
      let { account: n, userId: a, targetId: i, requestType: s } = e,
        r = n.id,
        o = (0, e0.q)(t),
        u = (0, e8.yW)(t, o)
      if (u?.accountId !== r || t(N.chatGptAuthenticatedUserId$) !== a || (0, e8.ie)(t, u) !== n.account_user_id)
        return null
      let d =
          "plugin_template_setup" === s
            ? t(eK.PJ, { accountId: r, templatePluginId: i, instanceScope: "WORKSPACE" })
            : null,
        c = d?.data?.pages.some((e) => e?.instances.length)
      if (d && !(l && c)) {
        if (d.data?.pages.length !== 1) return null
        let [e] = d.data.pages
        if (e?.instances.length !== 0 || null != e.nextCursor) return null
      }
      let p = (0, e1.lo)(n, t(e5.JW, "1355972088")) ? t(R.Jk, r) : null
      if (p && !(0, e1.Jg)(n, !0, p.data?.permissions)) return null
      let g = [d, p].filter((e) => null != e)
      return g.some((e) => e.isError && !e9(e.error))
        ? null
        : {
            key: o,
            configured: c,
            instances: d,
            settings: p,
            isFetching: g.some((e) => e.isFetching),
            isError: g.some((e) => e.isError),
          }
    }
    let tl = (0, p.i1)(ef.u, tt, { autoDispose: !0 })
    function tn(e) {
      let t,
        l,
        a,
        s,
        r,
        o,
        u,
        d,
        c = (0, i.c)(19)
      c[0] !== e ? (({ template: l, ...t } = e), (c[0] = e), (c[1] = t), (c[2] = l)) : ((t = c[1]), (l = c[2]))
      let p = (0, y.A)(),
        { account: g } = t
      c[3] !== p ? ((a = p.formatMessage(e2.W.disabled)), (c[3] = p), (c[4] = a)) : (a = c[4])
      let m = a
      ;(c[5] !== g ? ((s = (0, n.jsx)(e4, { account: g })), (c[5] = g), (c[6] = s)) : (s = c[6]),
        c[7] !== m
          ? ((r = (0, n.jsx)(z.$, {
              "aria-hidden": "true",
              color: "primary",
              disabled: !0,
              size: "toolbar",
              children: m,
            })),
            (c[7] = m),
            (c[8] = r))
          : (r = c[8]),
        c[9] !== m || c[10] !== r
          ? ((o = (0, n.jsx)("span", {
              "aria-disabled": "true",
              "aria-label": m,
              className: "inline-flex",
              role: "button",
              tabIndex: 0,
              children: r,
            })),
            (c[9] = m),
            (c[10] = r),
            (c[11] = o))
          : (o = c[11]),
        c[12] !== s || c[13] !== o
          ? ((u = (0, n.jsx)(eJ.m, { content: s, children: o })), (c[12] = s), (c[13] = o), (c[14] = u))
          : (u = c[14]))
      let h = u
      return (
        c[15] !== h || c[16] !== t || c[17] !== l
          ? ((d = (0, n.jsx)(ti, { ...t, plugin: l, requestType: "plugin_template_setup", fallback: h })),
            (c[15] = h),
            (c[16] = t),
            (c[17] = l),
            (c[18] = d))
          : (d = c[18]),
        d
      )
    }
    function ta(e) {
      let t,
        l = (0, i.c)(2)
      return (
        l[0] !== e
          ? ((t = (0, n.jsx)(ti, { ...e, requestType: "plugin_enablement" })), (l[0] = e), (l[1] = t))
          : (t = l[1]),
        t
      )
    }
    function ti(e) {
      let t,
        l,
        a = (0, i.c)(16),
        { account: s, hostId: r, userId: o, getSelectionSignal: u, plugin: d, requestType: c, fallback: g } = e,
        m = d?.availability === "DISABLED_BY_ADMIN" && "disabled_by_admin" === d.disabledReason,
        h =
          "plugin_template_setup" === c &&
          ((d?.availability === "AVAILABLE" && null == d.disabledReason) ||
            (d?.availability === "DISABLED_BY_ADMIN" && "required_app_unavailable" === d.disabledReason))
      a[0] !== s || a[1] !== m || a[2] !== r || a[3] !== d || a[4] !== c || a[5] !== h || a[6] !== o
        ? ((t =
            ("local" === r || (0, eX.hE)(r)) &&
            s?.structure === "workspace" &&
            "standard-user" === s.account_user_role &&
            o &&
            d?.source.type === "remote" &&
            d.remotePluginId &&
            !d.installed &&
            (m || h || (0, eZ.T)(d))
              ? { account: s, userId: o, requestType: c, targetId: d.remotePluginId }
              : null),
          (a[0] = s),
          (a[1] = m),
          (a[2] = r),
          (a[3] = d),
          (a[4] = c),
          (a[5] = h),
          (a[6] = o),
          (a[7] = t))
        : (t = a[7])
      let f = t,
        y = (0, p._U)(tl, f)
      return (
        a[8] !== y || a[9] !== g || a[10] !== u || a[11] !== r || a[12] !== d || a[13] !== c || a[14] !== f
          ? ((l =
              f && y && d
                ? (0, n.jsx)(
                    ts,
                    { target: f, plugin: d, context: y, getSelectionSignal: u, fallback: g },
                    JSON.stringify([y.key, r, c, f.targetId, d.availability, d.disabledReason]),
                  )
                : g),
            (a[8] = y),
            (a[9] = g),
            (a[10] = u),
            (a[11] = r),
            (a[12] = d),
            (a[13] = c),
            (a[14] = f),
            (a[15] = l))
          : (l = a[15]),
        l
      )
    }
    function ts(e) {
      let t,
        l,
        s,
        r,
        o,
        u,
        d,
        c,
        g,
        m,
        h,
        f,
        y = (0, i.c)(47),
        { target: I, plugin: v, context: x, getSelectionSignal: A, fallback: _ } = e,
        S = (0, p.gh)(ef.u),
        { key: k } = x
      y[0] !== k || y[1] !== I.requestType || y[2] !== I.targetId
        ? ((t = { key: k, requestType: I.requestType, targetId: I.targetId }),
          (y[0] = k),
          (y[1] = I.requestType),
          (y[2] = I.targetId),
          (y[3] = t))
        : (t = y[3])
      let w = t,
        C = !x.isError
      y[4] !== C ? ((l = { enabled: C }), (y[4] = C), (y[5] = l)) : (l = y[5])
      let { data: j, isError: P, error: T, isFetching: E } = (0, p._U)(te, w, l)
      y[6] !== j || y[7] !== T || y[8] !== P
        ? ((s = null != j && (!P || e9(T))), (y[6] = j), (y[7] = T), (y[8] = P), (y[9] = s))
        : (s = y[9])
      let M = s,
        U = (0, a.useRef)(null),
        N = (0, a.useRef)(null)
      if (
        (y[10] !== M
          ? ((r = () => {
              if (!M) return
              let e = new AbortController()
              return ((U.current = e), () => e.abort())
            }),
            (o = [M]),
            (y[10] = M),
            (y[11] = r),
            (y[12] = o))
          : ((r = y[11]), (o = y[12])),
        (0, a.useLayoutEffect)(r, o),
        x.isError || null == j || "available" === j.state || P)
      )
        return _
      let { state: R, name: O } = j,
        L = "plugin_enablement" === I.requestType,
        D = E || x.isFetching
      y[13] !== O || y[14] !== S
        ? ((u = () => {
            S.get(Y.Id).success(
              (0, n.jsx)("span", {
                className: "wrap-anywhere",
                children: (0, n.jsx)(b.A, {
                  id: "plugins.accessRequest.sent",
                  defaultMessage: "{pluginName} access request sent",
                  values: { pluginName: O },
                }),
              }),
              { variant: "successNeutral", leading: null, hasCloseButton: !1 },
            )
          }),
          (y[13] = O),
          (y[14] = S),
          (y[15] = u))
        : (u = y[15])
      let q = u
      y[16] !== k ||
      y[17] !== A ||
      y[18] !== L ||
      y[19] !== O ||
      y[20] !== q ||
      y[21] !== v ||
      y[22] !== w ||
      y[23] !== S ||
      y[24] !== R ||
      y[25] !== I
        ? ((d = async () => {
            let e = U.current?.signal,
              t = A()
            if (!e || !t || e.aborted || t.aborted) return
            let l = (l, n) => {
                let a = void 0 !== l && l
                if (t.aborted || (e.aborted && !a)) return null
                let i = tt(I, { get: n ?? S.get }, a)
                return i?.key === k ? i : null
              },
              n = (t) => {
                let n = l(null != t)
                if (!n || n.isFetching || n.isError) return !1
                let a = S.get(te, w)
                return (
                  !a.isError &&
                  !a.isFetching &&
                  a.data?.name === O &&
                  ((!e.aborted && !n.configured && a.data.state === R) ||
                    ("requestable" === R &&
                      null != t &&
                      ("pending" === a.data.state || "available" === a.data.state) &&
                      a.data.request?.reason === t))
                )
              }
            if (!n()) return
            let a = await S.query.fetch(te, w)
            a?.state === R &&
              a.name === O &&
              n() &&
              (await (0, e8.es)(S, k, { templateId: I.targetId, state: R, templateName: O }, a.request, t, n, {
                requestType: I.requestType,
                accessForm: L && "requestable" === R ? { icons: (0, eh.zY)(v), onSubmitted: q } : void 0,
                actionSignal: e,
                keepDialog: (e, t) => {
                  if (!l(t, e)) return !1
                  let n = e(te, w, { enabled: !1 })
                  return null != n.data && (!n.isError || e9(n.error))
                },
                refreshAccess: async (e) => {
                  let t = l(e)
                  if (t) {
                    if (t.settings && (await (0, eQ.ym)(I.account.id), !l(e))) return
                    ;(await Promise.all([
                      t.instances?.refetch({ throwOnError: !0 }),
                      t.settings?.refetch({ throwOnError: !0 }),
                    ]),
                      l(e) && null != S.get(te, w).data && (await S.query.fetch(te, w)))
                  }
                },
                restoreFocus: () => {
                  l() && N.current?.isConnected && N.current.focus({ preventScroll: !0 })
                },
              }))
          }),
          (y[16] = k),
          (y[17] = A),
          (y[18] = L),
          (y[19] = O),
          (y[20] = q),
          (y[21] = v),
          (y[22] = w),
          (y[23] = S),
          (y[24] = R),
          (y[25] = I),
          (y[26] = d))
        : (d = y[26])
      let F = d
      ;(y[27] !== D || y[28] !== F
        ? ((c = () => {
            D || F().catch(tr)
          }),
          (y[27] = D),
          (y[28] = F),
          (y[29] = c))
        : (c = y[29]),
        y[30] !== D || y[31] !== c
          ? ((g = { ref: N, "aria-haspopup": "dialog", "aria-disabled": D, onClick: c }),
            (y[30] = D),
            (y[31] = c),
            (y[32] = g))
          : (g = y[32]))
      let G = g
      if (L && "declined" !== R) {
        let e,
          t,
          l = "pending" === R ? "opacity-60 hover:opacity-100 focus-visible:opacity-100" : void 0
        return (
          y[33] !== R
            ? ((e = (0, n.jsx)(b.A, {
                id: "plugins.detail.access.request",
                defaultMessage: "{state, select, pending {Requested} other {Request}}",
                values: { state: R },
              })),
              (y[33] = R),
              (y[34] = e))
            : (e = y[34]),
          y[35] !== l || y[36] !== e || y[37] !== G
            ? ((t = (0, n.jsx)(z.$, {
                ...G,
                size: "catalogAction",
                radius: "full",
                color: "primary",
                className: l,
                children: e,
              })),
              (y[35] = l),
              (y[36] = e),
              (y[37] = G),
              (y[38] = t))
            : (t = y[38]),
          t
        )
      }
      let W = "requestable" === R ? "primary" : "secondary"
      return (
        y[39] !== R
          ? ((m = (0, n.jsx)(b.A, {
              id: "plugins.detail.template.request",
              defaultMessage: "{state, select, pending {Requested} declined {Request declined} other {Ask your admin}}",
              values: { state: R },
            })),
            (h =
              "requestable" !== R &&
              (0, n.jsx)(V.INk, { "aria-hidden": !0, className: "shrink-0 text-secondary", "data-rtl-flip": "" })),
            (y[39] = R),
            (y[40] = m),
            (y[41] = h))
          : ((m = y[40]), (h = y[41])),
        y[42] !== W || y[43] !== m || y[44] !== h || y[45] !== G
          ? ((f = (0, n.jsxs)(z.$, { ...G, size: "toolbar", color: W, children: [m, h] })),
            (y[42] = W),
            (y[43] = m),
            (y[44] = h),
            (y[45] = G),
            (y[46] = f))
          : (f = y[46]),
        f
      )
    }
    function tr() {}
    let to = (0, p.T1)(
      ef.u,
      (e) => {
        let t
        return {
          getSignal: () => t,
          mount: () => {
            if (null == e) return
            let l = new AbortController()
            return (
              (t = l.signal),
              () => {
                ;((t = void 0), l.abort())
              }
            )
          },
        }
      },
      { autoDispose: !0 },
    )
    var tu = l("gBBC"),
      td = l("vLsY"),
      tc = l("B81s"),
      tp = l("sLlu"),
      tg = l("ndjw"),
      tm = l("vNmV"),
      th = l("z8Ld"),
      tf = l("oiUH"),
      ty = l("AN2V"),
      tb = l("fnPc"),
      tI = l("pasN"),
      tv = l("UBJK"),
      tx = l("XvU9"),
      tA = l("hZax"),
      t_ = l("nvO1"),
      tS = l("sMz9"),
      tk = l("WFY2"),
      tw = l("rvFo"),
      tC = l("b6vo"),
      tj = l("joT6")
    let tP = `${new URL(g.WaA).origin}/plugins/share`
    var tT = l("SaEY"),
      tE = l("a0aG"),
      tM = l("XJRE"),
      tU = l("loz7"),
      tN = l("OFY7"),
      tR = l("Y1iR"),
      tO = l("ndO4"),
      tL = l("Yewb"),
      tD = l("d635"),
      tq = l("ZqLP"),
      tF = l("JXcQ"),
      tG = l("m0u5"),
      tW = l("PSs4"),
      tz = l("CWb6"),
      tB = l("oszP"),
      t$ = l("jEyg"),
      tV = l("JZ8t"),
      tH = l("LLDK"),
      tY = l("R4kT"),
      tK = l("nMfq"),
      tJ = l("tlx5"),
      tQ = l("v70x"),
      tX = l("FAPe"),
      tZ = l("m15V"),
      t0 = l("z0fI"),
      t1 = l("iJ7F"),
      t2 = l("MM0V"),
      t3 = l("HOLv")
    function t4(e) {
      let t,
        l,
        a,
        s,
        r,
        o,
        u,
        d,
        c,
        g = (0, i.c)(26),
        { accountAndPlugin: m, onEdit: h, editDisabledTooltip: f, isLoadingEdit: I, shareAction: v } = e,
        x = void 0 !== I && I,
        A = (0, p.gh)(ef.u),
        _ = (0, y.A)(),
        S = (0, p._U)(tZ.v, m ?? ""),
        k = null != f || void 0,
        w = x || null != f
      ;(g[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, n.jsx)(b.A, { ...t5.edit })), (g[0] = t))
        : (t = g[0]),
        g[1] !== x || g[2] !== h || g[3] !== k || g[4] !== w
          ? ((l = (0, n.jsx)(z.$, {
              className: "shrink-0",
              "aria-hidden": k,
              color: "primary",
              disabled: w,
              loading: x,
              size: "dialog",
              onClick: h,
              children: t,
            })),
            (g[1] = x),
            (g[2] = h),
            (g[3] = k),
            (g[4] = w),
            (g[5] = l))
          : (l = g[5]))
      let C = l
      return (
        g[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, n.jsx)(t3.I, { asset: tX.k, className: "text-secondary" })), (g[6] = a))
          : (a = g[6]),
        g[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, n.jsx)(b.A, {
              id: "plugins.migration.editBanner.title",
              defaultMessage: "Your plugin was successfully migrated",
            })),
            (g[7] = s))
          : (s = g[7]),
        g[8] !== v
          ? ((r =
              null == v
                ? (0, n.jsx)(b.A, {
                    id: "plugins.migration.editBanner.descriptionWithoutSharing",
                    defaultMessage: "Review and test your migrated plugin",
                  })
                : (0, n.jsx)(b.A, {
                    id: "plugins.migration.editBanner.description",
                    defaultMessage: "Review and test your migrated plugin, then share it when you\u2019re ready",
                  })),
            (g[8] = v),
            (g[9] = r))
          : (r = g[9]),
        g[10] !== C || g[11] !== f || g[12] !== _ || g[13] !== h || g[14] !== v
          ? ((o =
              null == h && null == v
                ? void 0
                : (0, n.jsxs)(n.Fragment, {
                    children: [
                      null != h &&
                        (null == f
                          ? C
                          : (0, n.jsx)(eJ.m, {
                              content: f,
                              children: (0, n.jsx)("span", {
                                className: "inline-flex",
                                "aria-disabled": "true",
                                "aria-label": _.formatMessage(t5.edit),
                                role: "button",
                                tabIndex: 0,
                                children: C,
                              }),
                            })),
                      v,
                    ],
                  })),
            (g[10] = C),
            (g[11] = f),
            (g[12] = _),
            (g[13] = h),
            (g[14] = v),
            (g[15] = o))
          : (o = g[15]),
        g[16] !== r || g[17] !== o
          ? ((u = (0, n.jsx)(t2.l, {
              variant: "announcement",
              icon: a,
              stackOnNarrow: !0,
              wrapCtas: !0,
              title: s,
              content: r,
              customCtas: o,
            })),
            (g[16] = r),
            (g[17] = o),
            (g[18] = u))
          : (u = g[18]),
        g[19] !== m || g[20] !== A || g[21] !== S
          ? ((d =
              null != S && (S.failedFiles.length > 0 || S.skippedFiles.length > 0)
                ? (0, n.jsxs)(n.Fragment, {
                    children: [
                      S.failedFiles.length > 0
                        ? (0, n.jsx)(t0.Z, { failedFiles: S.failedFiles, files: S.files, migrationSucceeded: !0 })
                        : null,
                      S.skippedFiles.length > 0 ? (0, n.jsx)(t1.G, { count: S.skippedFiles.length }) : null,
                      (0, n.jsx)(z.$, {
                        className: "self-start",
                        color: "ghost",
                        size: "actionSm",
                        onClick: () => A.set(tZ.v, m ?? "", null),
                        children: (0, n.jsx)(b.A, {
                          id: "plugins.migration.dismissCopyWarnings",
                          defaultMessage: "Dismiss migration warnings",
                        }),
                      }),
                    ],
                  })
                : null),
            (g[19] = m),
            (g[20] = A),
            (g[21] = S),
            (g[22] = d))
          : (d = g[22]),
        g[23] !== u || g[24] !== d
          ? ((c = (0, n.jsxs)("div", { className: "flex flex-col gap-3", children: [u, d] })),
            (g[23] = u),
            (g[24] = d),
            (g[25] = c))
          : (c = g[25]),
        c
      )
    }
    let t5 = (0, f.YK)({ edit: { id: "plugins.detail.edit", defaultMessage: "Edit plugin" } })
    var t6 = l("sfaI"),
      t7 = l("PGrW"),
      t8 = l("fUne"),
      t9 = l("mUDD"),
      le = l("ZtSy"),
      lt = l("aQvR"),
      ll = l("zLIa"),
      ln = l("qog8")
    let la = "unsafe_or_illegal"
    function li(e) {
      let t,
        l,
        a = (0, i.c)(7),
        { identity: s, pluginId: r } = e
      a[0] !== s.accountId || a[1] !== s.userId || a[2] !== r
        ? ((t = JSON.stringify([s.userId, s.accountId, r])),
          (a[0] = s.accountId),
          (a[1] = s.userId),
          (a[2] = r),
          (a[3] = t))
        : (t = a[3])
      let o = t
      return (
        a[4] !== o || a[5] !== e ? ((l = (0, n.jsx)(ls, { ...e }, o)), (a[4] = o), (a[5] = e), (a[6] = l)) : (l = a[6]),
        l
      )
    }
    function ls(e) {
      let t,
        l,
        s,
        r,
        o,
        u,
        d,
        p,
        g,
        m,
        h,
        I,
        v,
        x = (0, i.c)(36),
        { pluginId: A, name: _, identity: S, returnFocusTo: k, onClose: w } = e,
        C = (0, y.A)(),
        j = (0, a.useId)()
      x[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = []), (x[0] = t)) : (t = x[0])
      let [P, T] = (0, a.useState)(t)
      x[1] === Symbol.for("react.memo_cache_sentinel") ? ((l = {}), (x[1] = l)) : (l = x[1])
      let [E, M] = (0, a.useState)(l)
      x[2] === Symbol.for("react.memo_cache_sentinel") ? ((s = {}), (x[2] = s)) : (s = x[2])
      let [U, N] = (0, a.useState)(s),
        R = 0 === P.length,
        O = P[0] === la
      ;(x[3] !== S || x[4] !== C.locale
        ? ((r = { identity: S, locale: C.locale }), (x[3] = S), (x[4] = C.locale), (x[5] = r))
        : (r = x[5]),
        x[6] !== O ? ((o = { enabled: O }), (x[6] = O), (x[7] = o)) : (o = x[7]))
      let { data: L, isPending: D } = (0, eF.S2)(e$, r, o),
        q = (0, t7.L7)((0, eF.WT)(eB, S.accountId)),
        F = "available" === q
      x[8] !== L ? ((u = L ?? []), (x[8] = L), (x[9] = u)) : (u = x[9])
      let G = (function (e, t, l, n) {
          var a, i
          let s = {
            question: e.formatMessage(
              { id: "plugins.report.question", defaultMessage: "Why are you reporting {name}?" },
              { name: t },
            ),
            reasons:
              ((a = e),
              (i = n),
              [
                {
                  kind: "category",
                  id: "doesnt_work_as_described",
                  label: (0, f.zR)({
                    id: "plugins.report.notWorking",
                    defaultMessage: "The plugin doesn\u2019t work as described.",
                  }),
                  question: a.formatMessage({
                    id: "plugins.report.notWorking.question",
                    defaultMessage: "What went wrong?",
                  }),
                  reasons: [
                    {
                      kind: "report",
                      id: "setup_failed",
                      label: (0, f.zR)({
                        id: "plugins.report.setupFailed",
                        defaultMessage: "I couldn\u2019t install it, sign in, or connect my account.",
                      }),
                      placeholder: a.formatMessage({
                        id: "plugins.report.setupFailed.details",
                        defaultMessage: "Where did you get stuck?",
                      }),
                    },
                    {
                      kind: "report",
                      id: "task_failed",
                      label: (0, f.zR)({
                        id: "plugins.report.taskFailed",
                        defaultMessage: "It crashed, showed an error, or couldn\u2019t complete my task.",
                      }),
                      placeholder: a.formatMessage({
                        id: "plugins.report.taskFailed.details",
                        defaultMessage: "What were you trying to do, and what happened instead?",
                      }),
                    },
                    {
                      kind: "report",
                      id: "other_technical_issue",
                      label: (0, f.zR)({ id: "plugins.report.other", defaultMessage: "Other" }),
                      placeholder: a.formatMessage({
                        id: "plugins.report.other.details",
                        defaultMessage: "What didn\u2019t work as described?",
                      }),
                    },
                  ],
                },
                {
                  kind: "category",
                  id: "unexpected_behavior",
                  label: (0, f.zR)({
                    id: "plugins.report.unexpectedBehavior",
                    defaultMessage: "The plugin did something I didn\u2019t expect.",
                  }),
                  question: a.formatMessage({
                    id: "plugins.report.unexpectedBehavior.question",
                    defaultMessage: "What was unexpected?",
                  }),
                  reasons: [
                    {
                      kind: "report",
                      id: "incorrect_results",
                      label: (0, f.zR)({
                        id: "plugins.report.incorrectResults",
                        defaultMessage: "It gave me incorrect results or didn\u2019t match what the listing promised.",
                      }),
                      placeholder: a.formatMessage({
                        id: "plugins.report.incorrectResults.details",
                        defaultMessage: "What did you expect, and what did you get?",
                      }),
                    },
                    {
                      kind: "report",
                      id: "unauthorized_action",
                      label: (0, f.zR)({
                        id: "plugins.report.unauthorizedAction",
                        defaultMessage: "It took an action I did not approve.",
                      }),
                      placeholder: a.formatMessage({
                        id: "plugins.report.unauthorizedAction.details",
                        defaultMessage: "What did you ask the plugin to do, and what did it do instead?",
                      }),
                    },
                    {
                      kind: "report",
                      id: "unwanted_purchase",
                      label: (0, f.zR)({
                        id: "plugins.report.unwantedPurchase",
                        defaultMessage: "It pushed me to buy something or upgrade.",
                      }),
                      placeholder: a.formatMessage({
                        id: "plugins.report.unwantedPurchase.details",
                        defaultMessage: "What did it ask you to buy, and when?",
                      }),
                    },
                  ],
                },
                {
                  kind: "category",
                  id: la,
                  label: (0, f.zR)({ id: "plugins.report.unsafe", defaultMessage: "The plugin is unsafe or illegal." }),
                  question: a.formatMessage({
                    id: "plugins.report.unsafe.question",
                    defaultMessage: "What are you concerned about?",
                  }),
                  reasons: i,
                },
                {
                  kind: "category",
                  id: "disliked",
                  label: (0, f.zR)({ id: "plugins.report.disliked", defaultMessage: "I didn\u2019t like the plugin." }),
                  question: a.formatMessage({
                    id: "plugins.report.disliked.question",
                    defaultMessage: "What didn\u2019t you like?",
                  }),
                  reasons: [
                    {
                      kind: "report",
                      id: "difficult_to_use",
                      label: (0, f.zR)({ id: "plugins.report.difficultToUse", defaultMessage: "It was hard to use." }),
                      placeholder: a.formatMessage({
                        id: "plugins.report.difficultToUse.details",
                        defaultMessage: "Which part was hard to use?",
                      }),
                    },
                    {
                      kind: "report",
                      id: "missing_features",
                      label: (0, f.zR)({
                        id: "plugins.report.missingFeatures",
                        defaultMessage: "It lacked features I use elsewhere.",
                      }),
                      placeholder: a.formatMessage({
                        id: "plugins.report.missingFeatures.details",
                        defaultMessage: "What were you hoping to do?",
                      }),
                    },
                    {
                      kind: "report",
                      id: "little_value",
                      label: (0, f.zR)({ id: "plugins.report.littleValue", defaultMessage: "It added little value." }),
                      placeholder: a.formatMessage({
                        id: "plugins.report.littleValue.details",
                        defaultMessage: "What would have made it more useful?",
                      }),
                    },
                  ],
                },
              ]),
          }
          for (let e of l) {
            let t = s.reasons.find((t) => t.id === e)
            if (t?.kind !== "category") return { question: s.question, reasons: [] }
            s = t
          }
          return s
        })(C, _, P, u),
        W = JSON.stringify(P)
      x[10] !== E || x[11] !== W ? ((d = (e) => e.id === E[W]), (x[10] = E), (x[11] = W), (x[12] = d)) : (d = x[12])
      let B = G.reasons.find(d),
        V = B ? [...P, B.id] : P,
        H = JSON.stringify(V),
        Y = U[H] ?? ""
      x[13] !== Y ? ((p = Y.trim()), (x[13] = Y), (x[14] = p)) : (p = x[14])
      let K = p
      x[15] !== S || x[16] !== A || x[17] !== K
        ? ((g = {
            mutationFn: (e) =>
              (async function (e, t, l, n) {
                await ez.Kd.safePost("/plugins/{plugin_id}/reports", {
                  expectedIdentity: t,
                  expectedErrorStatuses: [403, 404],
                  additionalHeaders: {
                    ...(0, eW.Ac)("catalog"),
                    "ChatGPT-Account-Id": t.accountId,
                    "x-openai-use-sheep": "1",
                  },
                  parameters: { path: { plugin_id: e } },
                  requestBody: { reason_code: l, user_explanation: n },
                  retry: !1,
                })
              })(A, S, e, K),
            gcTime: 0,
            networkMode: "always",
            retry: !1,
          }),
          (x[15] = S),
          (x[16] = A),
          (x[17] = K),
          (x[18] = g))
        : (g = x[18])
      let { mutate: J, isPending: Q, isSuccess: X, error: Z, reset: ee } = (0, c.n)(g),
        et = B?.kind === "report" ? B : null,
        el = null != et && F && K.length > 0,
        en = null != et || (!R && !O),
        ea = en && (F || Y.length > 0),
        ei = B ? "category" === B.kind : 0 === G.reasons.length || G.reasons.some(lo)
      x[19] !== R || x[20] !== w || x[21] !== P || x[22] !== ee
        ? ((m = function () {
            R ? w() : (ee(), T(P.slice(0, -1)))
          }),
          (x[19] = R),
          (x[20] = w),
          (x[21] = P),
          (x[22] = ee),
          (x[23] = m))
        : (m = x[23])
      let es = m,
        er = t8.lG,
        eo = X ? "default" : "catalog",
        eu = !Q
      ;(x[24] !== Q || x[25] !== w
        ? ((h = (e) => {
            e || Q || w()
          }),
          (x[24] = Q),
          (x[25] = w),
          (x[26] = h))
        : (h = x[26]),
        x[27] !== k
          ? ((I = {
              onCloseAutoFocus: (e) => {
                k?.isConnected && (e.preventDefault(), k.focus({ preventScroll: !0 }))
              },
            }),
            (x[27] = k),
            (x[28] = I))
          : (I = x[28]))
      let ed = X
        ? (0, n.jsx)(ln.E, {
            onClose: w,
            children: (0, n.jsx)(t8.L3, {
              asChild: !0,
              children: (0, n.jsx)("h2", {
                className: "heading-dialog outline-none",
                tabIndex: -1,
                ref: lu,
                children: (0, n.jsx)(b.A, { id: "plugins.report.submitted", defaultMessage: "Report submitted" }),
              }),
            }),
          })
        : (0, n.jsxs)(t9.R4, {
            as: "form",
            variant: "chatgpt",
            className: "gap-6 px-6 py-5",
            size: "viewport",
            onSubmit: function (e) {
              if ((e.preventDefault(), !Q && !X)) {
                if (B?.kind === "category") return void T(V)
                el && J(et.id)
              }
            },
            children: [
              (0, n.jsx)(t8.L3, {
                className: "me-8 text-heading-sm leading-6 font-semibold",
                children: (0, n.jsx)(b.A, { id: "plugins.report.formTitle", defaultMessage: "Report plugin" }),
              }),
              (0, n.jsxs)("div", {
                className: "flex flex-col gap-2",
                children: [
                  (0, n.jsx)(
                    "h3",
                    {
                      ref: lu,
                      tabIndex: -1,
                      className: "text-page-body leading-normal font-medium wrap-anywhere outline-none",
                      children: G.question,
                    },
                    W,
                  ),
                  0 === G.reasons.length
                    ? (0, n.jsx)(lc, { loading: D })
                    : (0, n.jsx)(t6.z, {
                        className: "-mx-2 gap-0 select-none",
                        direction: "col",
                        "aria-label": G.question,
                        disabled: Q,
                        value: B?.id ?? "",
                        onChange: (e) => {
                          ;(ee(), M({ ...E, [W]: e }))
                        },
                        children: G.reasons.map(lr),
                      }),
                  B?.kind === "link" &&
                    (0, n.jsxs)("div", {
                      id: j,
                      className: "mt-2 text-sm leading-normal",
                      children: [
                        (0, n.jsx)("p", { children: B.description }),
                        (0, n.jsx)("p", {
                          children: (0, n.jsx)(b.A, {
                            id: "plugins.report.externalForm",
                            defaultMessage: "The form opens in a new tab.",
                          }),
                        }),
                      ],
                    }),
                ],
              }),
              ea &&
                (0, n.jsx)(ld, {
                  disabled: null == et || !F || Q,
                  placeholder: et?.placeholder,
                  value: Y,
                  onChange: (e) => N({ ...U, [H]: e }),
                }),
              en &&
                (null != Z || "unavailable" === q) &&
                (0, n.jsx)(t2.l, { type: "error", role: "alert", content: (0, n.jsx)(lp, { error: Z }) }),
              (0, n.jsxs)(t9.Es, {
                variant: "chatgptConfirmation",
                children: [
                  (0, n.jsx)(z.$, {
                    color: "outlineSurface",
                    size: "catalogAction",
                    type: "button",
                    disabled: Q,
                    onClick: es,
                    children: R
                      ? (0, n.jsx)(b.A, { id: "plugins.report.cancel", defaultMessage: "Cancel" })
                      : (0, n.jsx)(b.A, { id: "plugins.report.back", defaultMessage: "Back" }),
                  }),
                  B?.kind === "link"
                    ? (0, n.jsxs)(z.$, {
                        type: "button",
                        color: "primary",
                        size: "catalogAction",
                        "aria-describedby": j,
                        onClick: (e) =>
                          (0, $.PQ)({
                            event: e,
                            href: B.url,
                            initiator: "open_in_browser_bridge",
                            openTarget: "external-browser",
                          }),
                        children: [
                          (0, n.jsx)(b.A, { id: "plugins.report.openForm", defaultMessage: "Open form" }),
                          (0, n.jsx)(lt.g, { href: B.url, openTarget: "external-browser", size: 16 }),
                        ],
                      })
                    : (0, n.jsx)(z.$, {
                        color: "primary",
                        size: "catalogAction",
                        type: "submit",
                        loading: Q,
                        disabled: Q || (B?.kind !== "category" && !el),
                        children: ei
                          ? (0, n.jsx)(b.A, { id: "plugins.report.next", defaultMessage: "Next" })
                          : (0, n.jsx)(b.A, { id: "plugins.report.submit", defaultMessage: "Submit report" }),
                      }),
                ],
              }),
            ],
          })
      return (
        x[29] !== er || x[30] !== eo || x[31] !== eu || x[32] !== h || x[33] !== I || x[34] !== ed
          ? ((v = (0, n.jsx)(er, {
              open: !0,
              variant: eo,
              showDialogClose: eu,
              onOpenChange: h,
              contentProps: I,
              children: ed,
            })),
            (x[29] = er),
            (x[30] = eo),
            (x[31] = eu),
            (x[32] = h),
            (x[33] = I),
            (x[34] = ed),
            (x[35] = v))
          : (v = x[35]),
        v
      )
    }
    function lr(e) {
      return (0, n.jsx)(
        t6.z.Item,
        {
          block: !0,
          value: e.id,
          className: "gap-2.5 rounded-lg px-2 py-2 hover:bg-secondary-ghost-hover",
          children: "string" == typeof e.label ? e.label : (0, n.jsx)(b.A, { ...e.label }),
        },
        e.id,
      )
    }
    function lo(e) {
      return "category" === e.kind
    }
    function lu(e) {
      e?.focus()
    }
    function ld(e) {
      let t,
        l,
        s,
        r,
        o,
        u,
        d,
        c = (0, i.c)(18),
        { disabled: p, placeholder: g, value: m, onChange: h } = e,
        f = (0, y.A)(),
        I = (0, a.useId)()
      return (
        c[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, n.jsx)("span", {
              className: "font-medium",
              children: (0, n.jsx)(b.A, { id: "plugins.report.detailsLabel", defaultMessage: "Add details" }),
            })),
            (c[0] = t))
          : (t = c[0]),
        c[1] !== f || c[2] !== g
          ? ((l =
              g ??
              f.formatMessage({ id: "plugins.report.detailsPlaceholder", defaultMessage: "Describe what happened." })),
            (c[1] = f),
            (c[2] = g),
            (c[3] = l))
          : (l = c[3]),
        c[4] !== h ? ((s = (e) => h(e.target.value)), (c[4] = h), (c[5] = s)) : (s = c[5]),
        c[6] !== p || c[7] !== I || c[8] !== l || c[9] !== s || c[10] !== m
          ? ((r = (0, n.jsxs)("label", {
              className: "flex flex-col gap-2 text-sm",
              children: [
                t,
                (0, n.jsx)(ll.TM, {
                  variant: "settings",
                  autoResize: !0,
                  rows: 3,
                  required: !0,
                  maxLength: 4e3,
                  disabled: p,
                  placeholder: l,
                  value: m,
                  "aria-describedby": I,
                  onChange: s,
                }),
              ],
            })),
            (c[6] = p),
            (c[7] = I),
            (c[8] = l),
            (c[9] = s),
            (c[10] = m),
            (c[11] = r))
          : (r = c[11]),
        c[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, n.jsx)(b.A, {
              id: "plugins.report.privacy",
              defaultMessage: "Your chat won\u2019t be included. Leave out personal information.",
            })),
            (c[12] = o))
          : (o = c[12]),
        c[13] !== I
          ? ((u = (0, n.jsx)("p", { id: I, className: "text-xs text-secondary", children: o })),
            (c[13] = I),
            (c[14] = u))
          : (u = c[14]),
        c[15] !== r || c[16] !== u
          ? ((d = (0, n.jsxs)("div", { className: "flex flex-col gap-2", children: [r, u] })),
            (c[15] = r),
            (c[16] = u),
            (c[17] = d))
          : (d = c[17]),
        d
      )
    }
    function lc(e) {
      let t,
        l = (0, i.c)(2),
        { loading: a } = e
      if (a) {
        let e
        return (
          l[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)("p", {
                role: "status",
                className: "text-sm text-secondary",
                children: (0, n.jsx)(b.A, {
                  id: "plugins.report.loading",
                  defaultMessage: "Loading reporting options\u2026",
                }),
              })),
              (l[0] = e))
            : (e = l[0]),
          e
        )
      }
      return (
        l[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, n.jsx)(t2.l, {
              type: "error",
              role: "alert",
              content: (0, n.jsx)(b.A, {
                id: "plugins.report.loadError",
                defaultMessage: "Couldn\u2019t load reporting options. Try again later.",
              }),
            })),
            (l[1] = t))
          : (t = l[1]),
        t
      )
    }
    function lp(e) {
      let t,
        l = (0, i.c)(2),
        { error: a } = e,
        s = a instanceof e7.FetchError ? a.status : null
      if (null == a || 403 === s || 404 === s) {
        let e
        return (
          l[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(b.A, {
                id: "plugins.report.unavailable",
                defaultMessage: "You can\u2019t submit this report in ChatGPT. <support>Contact support</support>.",
                values: { support: lg },
              })),
              (l[0] = e))
            : (e = l[0]),
          e
        )
      }
      return (
        l[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, n.jsx)(b.A, {
              id: "plugins.report.submitError",
              defaultMessage: "Couldn\u2019t submit your report. Try again.",
            })),
            (l[1] = t))
          : (t = l[1]),
        t
      )
    }
    function lg(e) {
      return (0, n.jsx)(le.G, {
        initiator: "open_in_browser_bridge",
        openTarget: "external-browser",
        underline: "always",
        href: "https://help.openai.com/en/articles/6614161-how-can-i-contact-support",
        children: e,
      })
    }
    var lm = l("r1BE"),
      lh = l("mYWF"),
      lf = l("dgqS"),
      ly = l("YuLS"),
      lb = l("ugfi"),
      lI = l("to6U")
    let lv = (0, f.YK)({
      pageTitleFallback: { id: "plugins.detail.pageTitleFallback", defaultMessage: "Plugin" },
      browserLoadingTitle: { id: "plugins.detail.documentTitleLoading", defaultMessage: "ChatGPT Plugins" },
      browserTitle: { id: "plugins.detail.documentTitle", defaultMessage: "{pluginName} | ChatGPT Plugins" },
      shareNotSharedTooltip: { id: "plugins.detail.shareNotSharedTooltip", defaultMessage: "Not shared" },
      shareSharedTooltip: { id: "plugins.detail.shareSharedTooltip", defaultMessage: "Shared" },
      shareInvitedTooltip: { id: "plugins.detail.shareInvitedTooltip", defaultMessage: "Only those invited" },
      shareWorkspaceTooltip: {
        id: "plugins.detail.shareWorkspaceTooltip",
        defaultMessage: "Anyone at workspace with the link",
      },
      shareCreatedPluginsOnlyTooltip: {
        id: "plugins.detail.shareCreatedPluginsOnlyTooltip",
        defaultMessage: "Only plugins you created can be shared",
      },
      shareLocalCopyRequiredTooltip: {
        id: "plugins.detail.shareLocalCopyRequiredTooltip",
        defaultMessage: "Sharing can only be edited when you have a local copy",
      },
      missingFromCurrentMarketplaces: {
        id: "plugins.detail.missingFromCurrentMarketplaces",
        defaultMessage: "This plugin is not available in your current plugin marketplaces",
      },
    })
    function lx(e) {
      var t, f, es, er, eo, eu
      let ed,
        ec,
        ep,
        em,
        ey,
        eI,
        ev,
        eA,
        e_,
        eS,
        ek,
        ew,
        eP,
        eE,
        eF,
        eG,
        eW,
        eB,
        e$,
        eV,
        eJ,
        eQ,
        eX,
        eZ,
        e0,
        e3,
        e4,
        e5,
        e6,
        e7,
        e8,
        e9,
        te,
        tt,
        tl,
        ti,
        ts,
        tr,
        tk,
        tX,
        tZ,
        t0,
        t1,
        t2,
        t3,
        t5,
        t6,
        t7,
        t8,
        t9,
        le,
        lt,
        ll,
        ln,
        la,
        ls,
        lr,
        lo,
        lu,
        ld,
        lc,
        lp,
        lg,
        lx,
        lL,
        lF,
        lG,
        lW,
        lz,
        lB,
        l$,
        lV,
        lH,
        lY,
        lK,
        lJ,
        lQ,
        lX,
        lZ,
        l0,
        l1,
        l2,
        l3,
        l4,
        l5,
        l6,
        l7,
        l8,
        l9,
        ne,
        nt,
        nl,
        nn,
        na,
        ni,
        ns,
        nr,
        no,
        nu,
        nd,
        nc,
        np,
        ng,
        nm,
        nh,
        nf,
        ny,
        nb,
        nI,
        nv,
        nx,
        nA,
        n_,
        nS,
        nk,
        nw,
        nC,
        nj,
        nP,
        nT,
        nE,
        nM,
        nU,
        nN,
        nR,
        nO,
        nL,
        nD,
        nq,
        nF,
        nG,
        nW,
        nz,
        nB,
        n$,
        nV,
        nH,
        nY,
        nK,
        nJ,
        nQ = (0, i.c)(853)
      nQ[0] !== e ? ((ed = void 0 === e ? {} : e), (nQ[0] = e), (nQ[1] = ed)) : (ed = nQ[1])
      let {
          allowUniqueNameFallback: nX,
          hostId: nZ,
          pluginName: n0,
          marketplacePath: n1,
          productEventContext: n2,
          remoteMarketplaceName: n3,
          onBeforeOpenInstall: n4,
          onPluginActivationComplete: n5,
          presentation: n6,
        } = ed,
        n7 = void 0 !== nX && nX,
        n8 = void 0 === n6 ? "page" : n6,
        n9 = (0, p.gh)(ef.u),
        ae = (0, I.zy)(),
        at = (0, y.A)(),
        al = (0, L.As)(),
        { accountId: an, userId: aa } = al,
        ai = (0, p.Ul)(U.Sk)
      nQ[2] === Symbol.for("react.memo_cache_sentinel") ? ((ec = { preview: !1 }), (nQ[2] = ec)) : (ec = nQ[2])
      let as = (0, q.YL)(void 0, ec),
        { data: ar, isLoading: ao, isError: au } = as,
        { pluginId: ad } = (0, I.g)(),
        ac = (0, I.Zp)(),
        ap = (0, el.p8)(),
        { setSelectedHostId: ag } = (0, tb.D8)(),
        am = (0, tp.B)(),
        [ah, af] = (0, a.useState)(null),
        [ay, ab] = (0, a.useState)(!1),
        [aI, av] = (0, a.useState)(null),
        [ax, aA] = (0, a.useState)(null),
        a_ = (0, t$.uG)(ae.search)
      nQ[3] !== ae.search || nQ[4] !== n1 || nQ[5] !== n0 || nQ[6] !== n3 || nQ[7] !== ad
        ? ((ep = null != ad && null == n0 && null == n1 && null == n3 ? (0, t$.eU)(ae.search) : null),
          (nQ[3] = ae.search),
          (nQ[4] = n1),
          (nQ[5] = n0),
          (nQ[6] = n3),
          (nQ[7] = ad),
          (nQ[8] = ep))
        : (ep = nQ[8])
      let aS = ep
      nQ[9] !== aS || nQ[10] !== ae.state || nQ[11] !== n2
        ? ((em = n2 ?? (0, t$.xP)(ae.state, null != aS)),
          (nQ[9] = aS),
          (nQ[10] = ae.state),
          (nQ[11] = n2),
          (nQ[12] = em))
        : (em = nQ[12])
      let ak = em
      nQ[13] !== ak.source || nQ[14] !== n9
        ? ((ey = () => ({
            chatgpt: (0, eR.F)(n9, s.do.CHATGPT_PLUGIN_MARKETPLACE_SURFACE_DETAILS),
            source: ak.source,
            surface: r.CodexPluginMarketplaceSurface.CODEX_PLUGIN_MARKETPLACE_SURFACE_DETAILS,
          })),
          (nQ[13] = ak.source),
          (nQ[14] = n9),
          (nQ[15] = ey))
        : (ey = nQ[15])
      let aw = ey
      nQ[16] !== ae.state ? ((eI = (0, t$.Ql)(ae.state)), (nQ[16] = ae.state), (nQ[17] = eI)) : (eI = nQ[17])
      let aC = eI,
        aj = null != aC || null != aS,
        aP = (0, p.Ul)(R.lN)
      nQ[18] !== aS || nQ[19] !== ae.state
        ? ((ev = null != aS || (0, t$.HF)(ae.state)), (nQ[18] = aS), (nQ[19] = ae.state), (nQ[20] = ev))
        : (ev = nQ[20])
      let aT = ev,
        aE = (0, a.useRef)(null),
        aM = (0, a.useRef)(null)
      ;(nQ[21] === Symbol.for("react.memo_cache_sentinel")
        ? ((eA = () => () => aE.current?.abort()), (nQ[21] = eA))
        : (eA = nQ[21]),
        nQ[22] !== an || nQ[23] !== nZ || nQ[24] !== ae.key || nQ[25] !== aa
          ? ((e_ = [ae.key, an, aa, nZ]), (nQ[22] = an), (nQ[23] = nZ), (nQ[24] = ae.key), (nQ[25] = aa), (nQ[26] = e_))
          : (e_ = nQ[26]),
        (0, a.useEffect)(eA, e_),
        nQ[27] !== ae.state ? ((eS = (0, t$.av)(ae.state)), (nQ[27] = ae.state), (nQ[28] = eS)) : (eS = nQ[28]))
      let aU = eS,
        aN = ae.key,
        [aR, aO] = (0, a.useState)(aj ? null : aN),
        aL = !aj || aR === aN,
        aD = (0, a.useRef)(null),
        aq = (0, a.useRef)(null)
      ;(0, a.useRef)(null)
      let aF = nZ ?? a_?.hostId ?? "local",
        aG = (0, p._U)(tV.V, aF)
      nQ[29] !== aF ? ((ek = { hostId: aF }), (nQ[29] = aF), (nQ[30] = ek)) : (ek = nQ[30])
      let aW = (0, ee.J)(ek)
      nQ[31] !== aF ? ((ew = { hostId: aF }), (nQ[31] = aF), (nQ[32] = ew)) : (ew = nQ[32])
      let az = (0, D.m)(ew),
        aB = ad || null,
        {
          directMarketplacePath: a$,
          directPluginName: aV,
          directRemoteMarketplaceName: aH,
        } = (0, t$.Nj)({
          hostId: aF,
          requestedPluginId: aB,
          explicitMarketplacePath: n1,
          explicitPluginName: n0,
          explicitRemoteMarketplaceName: n3,
          routeParams: a_,
        })
      nQ[33] !== aB ? ((eP = null != aB && (0, g.Uap)(aB) ? aB : null), (nQ[33] = aB), (nQ[34] = eP)) : (eP = nQ[34])
      let aY = eP,
        aK = null != aB && (null == aV || (null == a$ && null == aH)),
        aJ = aK && aW,
        aQ = (0, p.Ul)(eO.qk)
      nQ[35] !== aF || nQ[36] !== aJ
        ? ((eE = { enabled: aJ, hostId: aF }), (nQ[35] = aF), (nQ[36] = aJ), (nQ[37] = eE))
        : (eE = nQ[37])
      let aX = (0, J.H)(eE)
      nQ[38] !== aF || nQ[39] !== aJ
        ? ((eF = { enabled: aJ, hostId: aF }), (nQ[38] = aF), (nQ[39] = aJ), (nQ[40] = eF))
        : (eF = nQ[40])
      let aZ = (0, Z.I)(eF)
      nQ[41] !== aF || nQ[42] !== aJ
        ? ((eG = { enabled: aJ, hostId: aF }), (nQ[41] = aF), (nQ[42] = aJ), (nQ[43] = eG))
        : (eG = nQ[43])
      let a0 = (0, Q.J)(eG)
      nQ[44] !== aX || nQ[45] !== aF
        ? ((eW = { computerUseAvailability: aX, hostId: aF }), (nQ[44] = aX), (nQ[45] = aF), (nQ[46] = eW))
        : (eW = nQ[46])
      let a1 = (0, et.l)(eW)
      nQ[47] !== aX || nQ[48] !== a0 || nQ[49] !== aQ || nQ[50] !== aZ || nQ[51] !== a1
        ? ((eB = (e) =>
            null == e || aQ.includes(e.plugin.id)
              ? null
              : ((0, eh.PM)({
                  plugins: [e],
                  isComputerUseAvailable: aX.available,
                  isInAppBrowserUseAvailable: aZ.available,
                  isExternalBrowserUseAvailable: a0.available,
                  isMessagesAvailable: a1.available,
                })[0] ?? null)),
          (nQ[47] = aX),
          (nQ[48] = a0),
          (nQ[49] = aQ),
          (nQ[50] = aZ),
          (nQ[51] = a1),
          (nQ[52] = eB))
        : (eB = nQ[52])
      let a2 = eB
      ;(nQ[53] !== n7 || nQ[54] !== aF || nQ[55] !== aB
        ? ((e$ = { hostId: aF, pluginId: aB, allowUniqueNameFallback: n7, productContext: "catalog" }),
          (nQ[53] = n7),
          (nQ[54] = aF),
          (nQ[55] = aB),
          (nQ[56] = e$))
        : (e$ = nQ[56]),
        nQ[57] !== aJ ? ((eV = { enabled: aJ }), (nQ[57] = aJ), (nQ[58] = eV)) : (eV = nQ[58]))
      let { data: a3, error: a4, isFetching: a5, isLoading: a6, refetch: a7 } = (0, p._U)(eY.I, e$, eV),
        a8 = a4?.message ?? null,
        a9 = a5 || aX.isFetching,
        ie = a6 || aX.isLoading || aZ.isLoading || a0.isLoading || a1.isLoading,
        it = aK ? a2(a3) : null,
        il = a9 || ie,
        ia = il || null != it ? null : aY,
        ii = a$ ?? it?.marketplacePath ?? null,
        is = null == it ? null : (0, h.JO)(it),
        ir = aV ?? is ?? ia,
        io = aH ?? it?.remoteMarketplaceName ?? (null == ia ? null : g.vT_),
        iu = aK && aB !== ax,
        id = aK && !iu && null == it,
        ic = iu && null == aY && null == a8 && !ie && null == it
      nQ[59] !== a2 || nQ[60] !== a7
        ? ((eJ = async () => null != a2((await a7()).data)), (nQ[59] = a2), (nQ[60] = a7), (nQ[61] = eJ))
        : (eJ = nQ[61])
      let ip = (0, a.useEffectEvent)(eJ),
        ig = (0, p.Ul)(tg.Gt),
        im = (0, p.Ul)(tg.lo),
        ih = (0, p.Ul)(tg.Gv)
      nQ[62] !== ih || nQ[63] !== ig
        ? ((eQ = ig?.type === "local" ? (ih[ig.projectId]?.rootPaths ?? []) : []),
          (nQ[62] = ih),
          (nQ[63] = ig),
          (nQ[64] = eQ))
        : (eQ = nQ[64])
      let iy = eQ
      nQ[65] !== ig ? ((eX = (0, tu.QO)(ig)), (nQ[65] = ig), (nQ[66] = eX)) : (eX = nQ[66])
      let ib = eX,
        { markSkillsUpdated: iI, skills: iv, workspaceRoots: ix } = (0, tx.Cy)(aF)
      nQ[67] !== aF ? ((eZ = { hostId: aF }), (nQ[67] = aF), (nQ[68] = eZ)) : (eZ = nQ[68])
      let { isPending: iA, isPlaceholderData: i_ } = (0, p._U)(tg.FM, eZ)
      ;(nQ[69] !== ix ? ((e0 = (0, g.ycq)(ix)), (nQ[69] = ix), (nQ[70] = e0)) : (e0 = nQ[70]),
        nQ[71] !== aF
          ? ((e3 = { hostId: aF, useActiveWorkspaceRoot: !1 }), (nQ[71] = aF), (nQ[72] = e3))
          : (e3 = nQ[72]))
      let { data: iS } = (0, tc.oJ)(e0, e3),
        ik = "local" === aF
      nQ[73] !== iA || nQ[74] !== i_ || nQ[75] !== aF || nQ[76] !== im || nQ[77] !== ik || nQ[78] !== ix
        ? ((e4 = (0, A.Kk)({
            hostId: aF,
            isLocalHost: ik,
            selectedRemoteProject: im,
            workspaceRoots: ix,
            areWorkspaceRootsPending: iA,
            isPlaceholderData: i_,
          })),
          (nQ[73] = iA),
          (nQ[74] = i_),
          (nQ[75] = aF),
          (nQ[76] = im),
          (nQ[77] = ik),
          (nQ[78] = ix),
          (nQ[79] = e4))
        : (e4 = nQ[79])
      let { cwd: iw, isPending: iC } = e4,
        ij = "local" === aF ? "fallback-to-workspace" : "preserve-null",
        iP = !iC
      nQ[80] !== aF || nQ[81] !== ij || nQ[82] !== iP
        ? ((e5 = { hostId: aF, cwdMode: ij, enabled: iP }), (nQ[80] = aF), (nQ[81] = ij), (nQ[82] = iP), (nQ[83] = e5))
        : (e5 = nQ[83])
      let { data: iT, isError: iE, isPending: iM } = (0, tc.PG)(iw, e5),
        iU = iC || iM,
        iN = iU || iE ? void 0 : iT,
        {
          canonicalAppId: iR,
          directoryRequestCandidate: iO,
          loadsCatalogMetadata: iL,
          errorMessage: iD,
          hostedPlugin: iq,
          localPluginEditMetadata: iF,
          ownership: iG,
          pluginScope: iW,
          sourceGizmoId: iz,
          isLoading: iB,
          isTemplate: i$,
          isV2Template: iV,
          isTemplateInstance: iH,
          templatePluginId: iY,
          personalMcpTemplateSetup: iK,
          plugin: iJ,
          setupEligibleAppTemplateIds: iQ,
          serviceAppTemplates: iX,
          mcpAppIdsByServerKey: iZ,
          servicePlugin: i0,
          refetch: i1,
          requiresLocalExecutor: i2,
        } = (0, eq.MI)({
          hostId: aF,
          marketplacePath: ii,
          pluginName: ir,
          remoteMarketplaceName: io,
          prefetchAppsForUserId: aa,
          productContext: "catalog",
        }),
        i3 = iJ?.summary.installed === !0
      nQ[84] !== ai || nQ[85] !== iY
        ? ((e6 = (0, eq.DA)(ai, iY)), (nQ[84] = ai), (nQ[85] = iY), (nQ[86] = e6))
        : (e6 = nQ[86])
      let { data: i4, isLoading: i5 } = (0, d.I)(e6),
        i6 = iq ?? iF,
        i7 = ar?.id === an,
        i8 = !ao && !au && i7,
        i9 = i8 && ar?.structure === "personal" ? ar.id : null,
        se = null != i9,
        st = ar?.structure === "workspace",
        sl = i8 && st,
        sn = i$ && sl,
        sa = i$ && !se && !sn
      nQ[87] !== iJ || nQ[88] !== iQ
        ? ((f = iJ),
          (es = iQ),
          (e7 =
            null == f
              ? { hasAvailableTemplateApps: !1, hasSetupEligibleTemplate: !1 }
              : {
                  hasAvailableTemplateApps:
                    f.apps.length > 0 || f.appTemplates.some((e) => e.materializedAppIds.length > 0),
                  hasSetupEligibleTemplate: f.appTemplates.some(
                    (e) => 0 === e.materializedAppIds.length && es?.has(e.templateId) === !0,
                  ),
                }),
          (nQ[87] = iJ),
          (nQ[88] = iQ),
          (nQ[89] = e7))
        : (e7 = nQ[89])
      let { hasAvailableTemplateApps: si, hasSetupEligibleTemplate: ss } = e7,
        sr = iV && se,
        so = sn && !1,
        su = i0?.id ?? null
      nQ[90] !== an || nQ[91] !== n9 || nQ[92] !== su
        ? ((e8 = (0, eq.fU)(n9, an, su)), (nQ[90] = an), (nQ[91] = n9), (nQ[92] = su), (nQ[93] = e8))
        : (e8 = nQ[93])
      let sd = so && null != an
      nQ[94] !== e8 || nQ[95] !== sd
        ? ((e9 = { ...e8, enabled: sd, staleTime: tw.D.FIVE_MINUTES }), (nQ[94] = e8), (nQ[95] = sd), (nQ[96] = e9))
        : (e9 = nQ[96])
      let { data: sc, isError: sp, isLoading: sg } = (0, d.I)(e9),
        sm = so ? sc : void 0,
        sh = sm?.plugin_id,
        sf = (0, m.p)(iJ?.summary ?? null),
        sy = (0, a.useRef)(null),
        sb = iV && null != i9 && null != aa && null != sf ? { accountId: i9, userId: aa, templatePluginId: sf } : null,
        sI = (0, p._U)(eC.fA, sb),
        sv = (0, T.el)(aF) ? (0, tB.SN)(iJ?.summary, iR) : null
      nQ[97] !== aF || nQ[98] !== iJ || nQ[99] !== sv
        ? ((te = { hostId: aF, plugin: iJ, noAuthCanonicalAppId: sv }),
          (nQ[97] = aF),
          (nQ[98] = iJ),
          (nQ[99] = sv),
          (nQ[100] = te))
        : (te = nQ[100])
      let {
          apps: sx,
          appTemplates: sA,
          connections: s_,
          directoryApps: sS,
          hasConnectionData: sk,
          hasMultipleConnectedAccounts: sw,
          showInPluginAppList: sC,
          availability: sj,
          error: sP,
          isLoading: sT,
          refresh: sE,
        } = (0, lI.s)(te),
        {
          blockedReasonsByConnectorId: sM,
          blockedReason: sU,
          hasConnectorAvailabilityError: sN,
          isConnectorAvailabilityLoading: sR,
          isLoading: sO,
        } = sj,
        sL = sT || i5,
        sD = iV || iH,
        sq = "local" === aF ? iy : []
      nQ[101] !== iJ || nQ[102] !== sq || nQ[103] !== ix
        ? ((tt = (0, tm.RS)(iJ, ix, sq)), (nQ[101] = iJ), (nQ[102] = sq), (nQ[103] = ix), (nQ[104] = tt))
        : (tt = nQ[104])
      let sF = tt
      nQ[105] !== sF || nQ[106] !== aF
        ? ((tl = { hostId: aF, cwds: sF }), (nQ[105] = sF), (nQ[106] = aF), (nQ[107] = tl))
        : (tl = nQ[107])
      let { data: sG } = (0, p._U)(tf.I4, tl),
        sW = (0, p._U)(tf.gO, aF),
        sz = sG?.data
      nQ[108] !== iJ || nQ[109] !== sz
        ? ((ti = (0, tm.Ab)(sz, iJ)), (nQ[108] = iJ), (nQ[109] = sz), (nQ[110] = ti))
        : (ti = nQ[110])
      let sB = ti,
        { installPlugin: s$, showPluginInstallDetails: sV, status: sH, uninstalling: sY } = (0, tL.XY)(),
        sK = (0, a.useRef)(null),
        [sJ, sQ] = (0, a.useState)(!1)
      nQ[111] !== an || nQ[112] !== am
        ? ((ts = async () => {}), (nQ[111] = an), (nQ[112] = am), (nQ[113] = ts))
        : (ts = nQ[113])
      let sX = ts
      nQ[114] !== sX || nQ[115] !== am || nQ[116] !== n5 || nQ[117] !== sE
        ? ((tr = async () => {
            ;(await Promise.all([sE(), lq({ invalidateQueriesAndBroadcast: am }), sX()]), await n5?.())
          }),
          (nQ[114] = sX),
          (nQ[115] = am),
          (nQ[116] = n5),
          (nQ[117] = sE),
          (nQ[118] = tr))
        : (tr = nQ[118])
      let sZ = tr,
        s0 = (0, a.useRef)(null),
        s1 = () => {
          s0.current?.()
          let e = !1,
            t = () => window.removeEventListener("focus", l),
            l = () => {
              e ||
                ((e = !0),
                Promise.all([
                  sE({ force: !0 }),
                  n9.queryClient.invalidateQueries({ queryKey: eh.qw }, { throwOnError: !0 }),
                ]).then(
                  () => {
                    ;((0, td.G)(eh.qw), t())
                  },
                  () => {
                    e = !1
                  },
                ))
            }
          ;(window.addEventListener("focus", l), (s0.current = t))
        }
      ;((0, a.useEffect)(
        () => () => {
          ;(s0.current?.(), (s0.current = null))
        },
        [an, aF, sf],
      ),
        nQ[119] !== at || nQ[120] !== sX || nQ[121] !== am || nQ[122] !== sE || nQ[123] !== n9
          ? ((tk = async (e, t) => {
              ;(n9
                .get(Y.Id)
                .success(
                  at.formatMessage({ id: "plugins.detail.appDisconnected", defaultMessage: "App disconnected" }),
                ),
                (
                  await Promise.allSettled([
                    sE().then(() => am(P.Xr)),
                    lq({ invalidateQueriesAndBroadcast: am }),
                    am((0, P.qS)(t.id).queryKey),
                    am(E.RJ),
                    sX(),
                  ])
                ).some(lR) &&
                  n9
                    .get(Y.Id)
                    .danger(
                      at.formatMessage({
                        id: "plugins.detail.appDisconnectRefreshError",
                        defaultMessage: "App disconnected, but couldn't refresh apps",
                      }),
                      { errorAnalytics: { toastId: "plugins.detail.appDisconnectRefreshError" } },
                    ))
            }),
            (nQ[119] = at),
            (nQ[120] = sX),
            (nQ[121] = am),
            (nQ[122] = sE),
            (nQ[123] = n9),
            (nQ[124] = tk))
          : (tk = nQ[124]),
        nQ[125] !== at || nQ[126] !== n9
          ? ((tX = () => {
              n9.get(Y.Id).danger(
                at.formatMessage({
                  id: "plugins.detail.appDisconnectError",
                  defaultMessage: "Couldn't disconnect app",
                }),
                { errorAnalytics: { toastId: "plugins.detail.appDisconnectError" } },
              )
            }),
            (nQ[125] = at),
            (nQ[126] = n9),
            (nQ[127] = tX))
          : (tX = nQ[127]),
        nQ[128] !== tk || nQ[129] !== tX
          ? ((tZ = { mutationFn: lO, onSuccess: tk, onError: tX }), (nQ[128] = tk), (nQ[129] = tX), (nQ[130] = tZ))
          : (tZ = nQ[130]))
      let s2 = (0, c.n)(tZ)
      nQ[131] !== am || nQ[132] !== i1
        ? ((t0 = async () => {
            await lq({ invalidateQueriesAndBroadcast: am, refetchPluginDetail: i1 })
          }),
          (nQ[131] = am),
          (nQ[132] = i1),
          (nQ[133] = t0))
        : (t0 = nQ[133])
      let s3 = (0, a.useEffectEvent)(t0)
      ;(0, a.useEffect)(() => {
        if (!aj || null == ir || (null == ii && null == io)) return
        let e = !1
        return (
          s3()
            .finally(() => {
              e || aO(aN)
            })
            .catch(lN),
          () => {
            e = !0
          }
        )
      }, [ii, aN, ir, io, aj])
      let s4 = (0, tA.Zj)("1269116100")
      nQ[134] !== al || nQ[135] !== as
        ? ((t1 = (function ({ accountId: e, userId: t }) {
            return null
          })(al)),
          (nQ[134] = al),
          (nQ[135] = as),
          (nQ[136] = t1))
        : (t1 = nQ[136])
      let s5 = t1,
        s6 =
          null == iD
            ? null == iq || iq.id !== sf
              ? null
              : "GLOBAL" === iq.scope && ("LISTED" === iq.discoverability || "UNLISTED" === iq.discoverability)
                ? iq.id
                : null
            : null,
        s7 = (0, tA.Zj)(null != s5 && null != s6 && "4202324921"),
        s8 = (0, tA.Zj)("2160578039"),
        s9 = (0, tA.Zj)("1663164947"),
        re = (0, tA.Zj)(tq.c5),
        rt = i6?.source_gizmo_id != null || i6?.discoverability === "PRIVATE",
        rl = rt && null == i6.canonical_app_id,
        rn =
          i6?.creator_account_user_id != null &&
          i6.creator_account_user_id === ("USER" === i6.scope ? aa : ar?.account_user_id)
      nQ[137] !== ar || nQ[138] !== i6 || nQ[139] !== aa
        ? ((t2 = null != i6 && null != ar && (0, tq.PH)({ plugin: i6, account: ar, userId: aa })),
          (nQ[137] = ar),
          (nQ[138] = i6),
          (nQ[139] = aa),
          (nQ[140] = t2))
        : (t2 = nQ[140])
      let ra = t2,
        ri = s9 && rl && i7 && null != iJ
      ;(nQ[141] !== an || nQ[142] !== ri || nQ[143] !== i6
        ? ((t3 = ri ? { accountId: an, pluginId: i6.id } : null),
          (nQ[141] = an),
          (nQ[142] = ri),
          (nQ[143] = i6),
          (nQ[144] = t3))
        : (t3 = nQ[144]),
        nQ[145] === Symbol.for("react.memo_cache_sentinel") ? ((t5 = { enabled: !1 }), (nQ[145] = t5)) : (t5 = nQ[145]))
      let rs = (0, p._U)(eH.AC, t3, t5),
        rr = ri && (ra || "editable" === rs),
        ro = (0, e1.lo)(ar, (0, tA.Zj)("1355972088")),
        { data: ru, isLoading: rd } = (0, p._U)(R.Jk, an ?? "", { enabled: rt && st && i7 && ro }),
        rc = st && (0, e1.Jg)(ar, ro, ru?.permissions),
        rp = rr && ra && "WORKSPACE" === i6.scope && i6.workspace_id === an && rc ? i6.id : null
      nQ[146] !== an || nQ[147] !== rn || nQ[148] !== rp
        ? ((t6 = ["plugins", "edit-source", an, rp, rn]),
          (nQ[146] = an),
          (nQ[147] = rn),
          (nQ[148] = rp),
          (nQ[149] = t6))
        : (t6 = nQ[149])
      let rg = null != rp && null != an
      ;(nQ[150] !== an || nQ[151] !== rn || nQ[152] !== rp
        ? ((t7 = async (e) => {
            let { signal: t } = e
            if (null == rp || null == an) throw Error("Plugin source metadata requires an account and plugin")
            return rn
              ? (0, tD.nF)(rp, an, t)
              : ez.CodexRequest.safeGet("/ps/plugins/admin/{plugin_id}", {
                  surface: "plugin_management",
                  additionalHeaders: { "ChatGPT-Account-Id": an, [_.ok]: "ADMIN_SETTING" },
                  parameters: { path: { plugin_id: rp } },
                  signal: t,
                  expectedErrorStatuses: [403, 404],
                })
          }),
          (nQ[150] = an),
          (nQ[151] = rn),
          (nQ[152] = rp),
          (nQ[153] = t7))
        : (t7 = nQ[153]),
        nQ[154] !== t6 || nQ[155] !== rg || nQ[156] !== t7
          ? ((t8 = { queryKey: t6, enabled: rg, queryFn: t7, staleTime: tw.D.ONE_MINUTE, retry: !1 }),
            (nQ[154] = t6),
            (nQ[155] = rg),
            (nQ[156] = t7),
            (nQ[157] = t8))
          : (t8 = nQ[157]))
      let { data: rm, error: rh, isFetching: rf } = (0, d.I)(t8),
        ry = "source-managed" === rs || rm?.can_refresh_from_source === !0,
        rb = rr && st && i7 && ("WORKSPACE" !== i6.scope || rc) ? an : null
      nQ[158] !== rb
        ? ((t9 = (0, eD.cO)("connector_openai_plugin_creator", rb)), (nQ[158] = rb), (nQ[159] = t9))
        : (t9 = nQ[159])
      let { data: rI } = (0, d.I)(t9)
      nQ[160] !== st || nQ[161] !== rI?.plugin
        ? ((le = st && "disabled_by_admin" === (0, eN.N)(rI?.plugin)),
          (nQ[160] = st),
          (nQ[161] = rI?.plugin),
          (nQ[162] = le))
        : (le = nQ[162])
      let rv = le
      nQ[163] !== at || nQ[164] !== rv
        ? ((lt = rv
            ? at.formatMessage({
                id: "plugins.detail.editDisabledByAdmin",
                defaultMessage: "The Plugin Creator plugin is disabled by your workspace admin",
              })
            : void 0),
          (nQ[163] = at),
          (nQ[164] = rv),
          (nQ[165] = lt))
        : (lt = nQ[165])
      let rx = lt
      nQ[166] === Symbol.for("react.memo_cache_sentinel")
        ? ((ll = () => () => sK.current?.abort()), (nQ[166] = ll))
        : (ll = nQ[166])
      let rA = i6?.id
      ;(nQ[167] !== an ||
      nQ[168] !== rc ||
      nQ[169] !== rr ||
      nQ[170] !== rv ||
      nQ[171] !== ry ||
      nQ[172] !== ae.key ||
      nQ[173] !== rA ||
      nQ[174] !== aa
        ? ((ln = [an, aa, ae.key, rA, rr, ry, rc, rv]),
          (nQ[167] = an),
          (nQ[168] = rc),
          (nQ[169] = rr),
          (nQ[170] = rv),
          (nQ[171] = ry),
          (nQ[172] = ae.key),
          (nQ[173] = rA),
          (nQ[174] = aa),
          (nQ[175] = ln))
        : (ln = nQ[175]),
        (0, a.useEffect)(ll, ln))
      let r_ = s8 && iq?.source_gizmo_id != null && i7 && ra && "PRIVATE" === iq.discoverability,
        rS = (0, X.m)(aF)
      nQ[176] !== rS || nQ[177] !== s4 || nQ[178] !== iJ
        ? ((la = s4 && null != iJ ? (0, tB.t6)(rS, iJ.marketplacePath, iJ.summary.source) : null),
          (nQ[176] = rS),
          (nQ[177] = s4),
          (nQ[178] = iJ),
          (nQ[179] = la))
        : (la = nQ[179])
      let rk = la
      nQ[180] !== aF ? ((ls = { hostId: aF }), (nQ[180] = aF), (nQ[181] = ls)) : (ls = nQ[181])
      let { data: rw, isPending: rC, mutateAsync: rj, variables: rP } = (0, eH.pC)(ls)
      nQ[182] !== aF ? ((lr = { hostId: aF }), (nQ[182] = aF), (nQ[183] = lr)) : (lr = nQ[183])
      let { mutateAsync: rT, isPending: rE } = (0, eH.oq)(lr),
        rM = rC || rE
      ;(nQ[184] !== ip || nQ[185] !== aB || nQ[186] !== ic
        ? ((lo = () => {
            if (!ic) return
            let e = !1,
              t = null,
              l = Date.now() + 15e3,
              n = async () => {
                let a = await ip().catch(lU)
                if (!e) {
                  if (a || Date.now() >= l) {
                    a || aA(aB)
                    return
                  }
                  t = setTimeout(() => {
                    n()
                  }, 2e3)
                }
              }
            return (
              n(),
              () => {
                ;((e = !0), null != t && clearTimeout(t))
              }
            )
          }),
          (nQ[184] = ip),
          (nQ[185] = aB),
          (nQ[186] = ic),
          (nQ[187] = lo))
        : (lo = nQ[187]),
        nQ[188] !== aB || nQ[189] !== ic
          ? ((lu = [aB, ic]), (nQ[188] = aB), (nQ[189] = ic), (nQ[190] = lu))
          : (lu = nQ[190]),
        (0, a.useEffect)(lo, lu),
        nQ[191] !== aF ? ((ld = { hostId: aF }), (nQ[191] = aF), (nQ[192] = ld)) : (ld = nQ[192]))
      let { setAppEnabled: rU, updatingAppId: rN } = (0, C.J)(ld)
      nQ[193] !== s_ ? ((lc = (e) => s_?.get((0, j.$)(e))), (nQ[193] = s_), (nQ[194] = lc)) : (lc = nQ[194])
      let rR = lc
      nQ[195] !== sM || nQ[196] !== rR || nQ[197] !== iJ
        ? ((lp = (e) => {
            let t = rR(e)
            return (
              null == iJ ||
              null != (0, tT.jX)(iJ.summary) ||
              null != sM[e] ||
              t?.isDisabledByAdmin === !0 ||
              t?.isUnavailable === !0
            )
          }),
          (nQ[195] = sM),
          (nQ[196] = rR),
          (nQ[197] = iJ),
          (nQ[198] = lp))
        : (lp = nQ[198])
      let rO = lp,
        rL = null != ah && rO(ah)
      ;(rL && af(null),
        nQ[199] !== sS || nQ[200] !== iN || nQ[201] !== sx || nQ[202] !== rL || nQ[203] !== ah
          ? ((lx =
              null ==
              (lg = null == ah || rL ? null : (sx.find((e) => e.id === ah) ?? sS.find((e) => e.id === ah) ?? null))
                ? null
                : (0, A.e$)(lg.id, iN)),
            (nQ[199] = sS),
            (nQ[200] = iN),
            (nQ[201] = sx),
            (nQ[202] = rL),
            (nQ[203] = ah),
            (nQ[204] = lg),
            (nQ[205] = lx))
          : ((lg = nQ[204]), (lx = nQ[205])))
      let rD = lx,
        rq = (0, P.Ys)(lg?.id ?? null, iN)
      nQ[206] !== aF ? ((lL = { hostId: aF }), (nQ[206] = aF), (nQ[207] = lL)) : (lL = nQ[207])
      let rF = (0, tc.DH)(lL)
      nQ[208] !== aF ? ((lF = { hostId: aF }), (nQ[208] = aF), (nQ[209] = lF)) : (lF = nQ[209])
      let { pendingPluginId: rG, setPluginEnabled: rW } = (0, lb.zQ)(lF)
      nQ[210] !== aF ? ((lG = { hostId: aF }), (nQ[210] = aF), (nQ[211] = lG)) : (lG = nQ[211])
      let { uninstallPlugin: rz } = (0, lb.XV)(lG),
        rB = null != iJ && !iJ.summary.installed,
        r$ = rB ? sU : null,
        rV = rB && sO,
        rH = null != iJ && (0, tT.Ei)(iJ.summary),
        rY = rH ? "disabled-by-admin" : r$,
        rK = null != rY,
        rJ = (0, a.useRef)(null)
      nQ[212] !== iR || nQ[213] !== rR || nQ[214] !== sx || nQ[215] !== rO || nQ[216] !== iJ || nQ[217] !== n9
        ? ((lW = (e, t) => {
            if (null != t.chatgpt && null != iJ) {
              let l = (0, tO.VT)(n9, t.chatgpt, {
                appId: e.id,
                appIds: iJ.apps.map(lM),
                apps: sx,
                parentPluginId: t.remotePluginId ?? t.pluginId,
                parentCanonicalAppId: iR,
                parentInstallAttemptId: null == t.requiredAppAnalytics ? t.installAttemptId : void 0,
                allowChildInstall:
                  iJ.summary.installed &&
                  iJ.apps.some((t) => {
                    let { id: l } = t
                    return l === e.id
                  }) &&
                  rR(e.id)?.linkId == null,
                blocked: rO(e.id),
                previous: t.requiredAppAnalytics,
              })
              return (
                (0, tO.Cm)(n9, t.chatgpt, l, {
                  appId: e.id,
                  result: "CHATGPT_PLUGIN_ACTION_RESULT_INITIATED",
                  suggestionId: t.suggestionId,
                }),
                { ...t, requiredAppAnalytics: l, installAttemptId: l.installAttemptId }
              )
            }
            return (
              null != iJ &&
                (0, tQ.v6)(n9, {
                  action: o.CodexPluginActionType.CODEX_PLUGIN_ACTION_TYPE_CONNECT_CONNECTOR,
                  connectorId: e.id,
                  plugin: iJ.summary,
                  result: o.CodexPluginActionResult.CODEX_PLUGIN_ACTION_RESULT_INITIATED,
                  ...t,
                }),
              t
            )
          }),
          (nQ[212] = iR),
          (nQ[213] = rR),
          (nQ[214] = sx),
          (nQ[215] = rO),
          (nQ[216] = iJ),
          (nQ[217] = n9),
          (nQ[218] = lW))
        : (lW = nQ[218])
      let rQ = lW
      nQ[219] !== n9
        ? ((lz = (e, t, l, n) => {
            let a = e?.context
            if (
              !e?.pending ||
              a?.chatgpt == null ||
              null == a.requiredAppAnalytics ||
              ((0, tO.Cm)(n9, a.chatgpt, a.requiredAppAnalytics, {
                appId: e.appId,
                result: t,
                errorType: l,
                linkId: n,
                suggestionId: a.suggestionId,
              }),
              "CHATGPT_PLUGIN_ACTION_RESULT_SUCCESS" === t && a.requiredAppAnalytics.childInstall && !n)
            )
              return
            e.pending = !1
            let i = "failure"
            ;("CHATGPT_PLUGIN_ACTION_RESULT_SUCCESS" === t
              ? (i = "success")
              : "CHATGPT_PLUGIN_ACTION_RESULT_CANCELLED" === t && (i = "cancelled"),
              (e.context = { ...a, requiredAppAnalytics: { ...a.requiredAppAnalytics, terminalResult: i } }))
          }),
          (nQ[219] = n9),
          (nQ[220] = lz))
        : (lz = nQ[220])
      let rX = lz
      ;(nQ[221] !== iJ || nQ[222] !== i4
        ? ((lB = i4 ?? (null == iJ ? void 0 : lD(iJ))), (nQ[221] = iJ), (nQ[222] = i4), (nQ[223] = lB))
        : (lB = nQ[223]),
        nQ[224] !== aw || nQ[225] !== iJ
          ? ((l$ = () =>
              null == iJ
                ? void 0
                : {
                    pluginId: iJ.summary.id,
                    remotePluginId: iJ.summary.remotePluginId ?? iJ.summary.shareContext?.remotePluginId ?? void 0,
                    ...aw(),
                  }),
            (nQ[224] = aw),
            (nQ[225] = iJ),
            (nQ[226] = l$))
          : (l$ = nQ[226]),
        nQ[227] !== rQ || nQ[228] !== iJ
          ? ((lV = (e, t) => {
              if (null == iJ || null == t) {
                rJ.current = null
                return
              }
              let l = rQ(e, t)
              return ((rJ.current = { appId: e.id, initialContext: l, context: l, pending: !0 }), l)
            }),
            (nQ[227] = rQ),
            (nQ[228] = iJ),
            (nQ[229] = lV))
          : (lV = nQ[229]),
        nQ[230] !== rX
          ? ((lH = (e, t, l) => {
              let n = rJ.current
              n?.appId === e.id && n.initialContext === t && rX(n, "CHATGPT_PLUGIN_ACTION_RESULT_FAILURE", l)
            }),
            (nQ[230] = rX),
            (nQ[231] = lH))
          : (lH = nQ[231]),
        nQ[232] !== aF || nQ[233] !== lB || nQ[234] !== l$ || nQ[235] !== lV || nQ[236] !== lH
          ? ((lY = {
              hostId: aF,
              oauthReferrer: "plugin_details",
              successToastName: lB,
              marketplaceAnalytics: l$,
              onConnectStarted: lV,
              onConnectFailed: lH,
            }),
            (nQ[232] = aF),
            (nQ[233] = lB),
            (nQ[234] = l$),
            (nQ[235] = lV),
            (nQ[236] = lH),
            (nQ[237] = lY))
          : (lY = nQ[237]))
      let {
          clearConnectingApp: rZ,
          connectingApp: r0,
          connectingOptions: r1,
          connectingMarketplaceAnalytics: r2,
          handleAppConnected: r3,
          handleAppConnectOAuthStarted: r4,
          handleConnectApp: r5,
          handleExternalConnectStarted: r6,
          handleOpenAppUrl: r7,
          isAppConnectPending: r8,
          isAppReauthPending: r9,
        } = (0, M.t)(lY),
        oe = null != r0 && rO(r0.id)
      nQ[238] !== r0?.id || nQ[239] !== r2
        ? ((lK = () => {
            let e = rJ.current
            return e?.appId === r0?.id && e?.initialContext === r2 ? e : null
          }),
          (nQ[238] = r0?.id),
          (nQ[239] = r2),
          (nQ[240] = lK))
        : (lK = nQ[240])
      let ot = lK
      nQ[241] !== ot
        ? ((lJ = () => {
            let e = ot()
            if (null != e && e.pending) return ((e.pending = !1), e.context)
          }),
          (nQ[241] = ot),
          (nQ[242] = lJ))
        : (lJ = nQ[242])
      let ol = lJ
      oe && (rZ(), av(null))
      let on = iJ?.summary.shareContext ?? null,
        oa = rP?.pluginPath === rk ? rw : void 0,
        oi = on?.remotePluginId ?? oa?.remotePluginId
      nQ[243] !== an ||
      nQ[244] !== oi ||
      nQ[245] !== rS ||
      nQ[246] !== s4 ||
      nQ[247] !== on ||
      nQ[248] !== iJ ||
      nQ[249] !== rk ||
      nQ[250] !== aa
        ? ((l0 = (0, eH.eA)(on)),
          (lX =
            s4 &&
            iJ?.summary.source.type === "local" &&
            null != rS &&
            !(0, tB.W9)(rS, iJ.marketplacePath) &&
            !(0, eh._s)(iJ.marketplaceName)),
          (l1 =
            !(lQ = null != rk) &&
            ((er = on),
            (eo = an),
            (eu = aa),
            null != er &&
              (!!(
                null != er.creatorAccountUserId &&
                (function (e, t, l) {
                  return e === t || e === l
                })(er.creatorAccountUserId, eo, eu)
              ) ||
                er.sharePrincipals?.some(
                  (e) =>
                    "user" === e.principalType &&
                    "owner" === e.role &&
                    (function (e, t, l) {
                      return e === t || e === l
                    })(e.principalId, eo, eu),
                ) === !0))),
          (lZ = null != oi),
          (l2 = l0?.some(lE)),
          (nQ[243] = an),
          (nQ[244] = oi),
          (nQ[245] = rS),
          (nQ[246] = s4),
          (nQ[247] = on),
          (nQ[248] = iJ),
          (nQ[249] = rk),
          (nQ[250] = aa),
          (nQ[251] = lQ),
          (nQ[252] = lX),
          (nQ[253] = lZ),
          (nQ[254] = l0),
          (nQ[255] = l1),
          (nQ[256] = l2))
        : ((lQ = nQ[251]), (lX = nQ[252]), (lZ = nQ[253]), (l0 = nQ[254]), (l1 = nQ[255]), (l2 = nQ[256]))
      let os = !0 === l2,
        or = null != l0 && l0.length > 0
      if (lX) {
        let e
        ;(nQ[257] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(b.A, {
              id: "plugins.detail.importedExternalMarketplaceShareTooltip",
              defaultMessage: "Plugins from imported marketplaces can't be shared",
            })),
            (nQ[257] = e))
          : (e = nQ[257]),
          (l3 = e))
      } else if (l1) {
        let e
        ;(nQ[258] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(b.A, { ...lv.shareLocalCopyRequiredTooltip })), (nQ[258] = e))
          : (e = nQ[258]),
          (l3 = e))
      } else if (lQ)
        if (os) {
          let e
          ;(nQ[260] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(b.A, { ...lv.shareWorkspaceTooltip })), (nQ[260] = e))
            : (e = nQ[260]),
            (l3 = e))
        } else if (or) {
          let e
          ;(nQ[261] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(b.A, { ...lv.shareInvitedTooltip })), (nQ[261] = e))
            : (e = nQ[261]),
            (l3 = e))
        } else if (lZ) {
          let e
          ;(nQ[262] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(b.A, { ...lv.shareSharedTooltip })), (nQ[262] = e))
            : (e = nQ[262]),
            (l3 = e))
        } else {
          let e
          ;(nQ[263] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(b.A, { ...lv.shareNotSharedTooltip })), (nQ[263] = e))
            : (e = nQ[263]),
            (l3 = e))
        }
      else {
        let e
        ;(nQ[259] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(b.A, { ...lv.shareCreatedPluginsOnlyTooltip })), (nQ[259] = e))
          : (e = nQ[259]),
          (l3 = e))
      }
      if (nQ[264] !== on || nQ[265] !== iJ || nQ[266] !== oa?.shareUrl) {
        let e
        ;((l4 =
          null == iJ
            ? null
            : ((t = iJ.summary.id),
              null != (e = (0, g.zAW)(t)) && ((0, g.foP)(e) || e === g.hEe) ? `${tP}/${t}` : null)),
          (l5 =
            null == iJ
              ? null
              : (0, ly.Ab)({
                  pluginShareUrl: iJ.shareUrl,
                  shareContext: on,
                  savedShareUrl: oa?.shareUrl ?? null,
                  configuredShareUrl: l4,
                })),
          (nQ[264] = on),
          (nQ[265] = iJ),
          (nQ[266] = oa?.shareUrl),
          (nQ[267] = l4),
          (nQ[268] = l5))
      } else ((l4 = nQ[267]), (l5 = nQ[268]))
      let oo = l5,
        ou = sl || (null == iW ? iJ?.summary.source.type !== "remote" || null != l4 : "USER" !== iW)
      nQ[269] !== ou || nQ[270] !== oo
        ? ((l6 = ou ? async () => null != oo && (0, tS.lW)(oo) : void 0),
          (nQ[269] = ou),
          (nQ[270] = oo),
          (nQ[271] = l6))
        : (l6 = nQ[271])
      let od = l6
      nQ[272] !== at || nQ[273] !== n9
        ? ((l7 = (e) => {
            n9.get(Y.Id).danger(
              at.formatMessage({ id: "plugins.detail.copyShareLinkError", defaultMessage: "Couldn't copy share link" }),
              {
                ...(null == e ? void 0 : { description: (0, g.Rt_)(e) }),
                errorAnalytics: { toastId: "plugins.detail.copyShareLinkError" },
              },
            )
          }),
          (nQ[272] = at),
          (nQ[273] = n9),
          (nQ[274] = l7))
        : (l7 = nQ[274])
      let oc = l7
      nQ[275] !== an ||
      nQ[276] !== oi ||
      nQ[277] !== at ||
      nQ[278] !== am ||
      nQ[279] !== rM ||
      nQ[280] !== on ||
      nQ[281] !== l0 ||
      nQ[282] !== oo ||
      nQ[283] !== i1 ||
      nQ[284] !== rj ||
      nQ[285] !== n9 ||
      nQ[286] !== rk ||
      nQ[287] !== oc ||
      nQ[288] !== rT
        ? ((l8 = async (e) => {
            if (null == rk || rM) return
            if (
              !(null == an || !n9.get(t_.rN, an) || (await n9.query.fetch(t_.IB, an).then(lT, lP))) ||
              (null != oi && null == l0)
            )
              return void n9
                .get(Y.Id)
                .danger(
                  at.formatMessage({
                    id: "plugins.detail.loadSharingError",
                    defaultMessage: "Couldn't load plugin sharing",
                  }),
                  { errorAnalytics: { toastId: "plugins.detail.loadSharingError" } },
                )
            let t = (0, ly.VZ)({
              initialShare: null == oi ? null : { remotePluginId: oi, sharePrincipals: l0, shareUrl: oo },
              saveShare: (e) => (0, ly.JI)({ pluginPath: rk, remotePluginId: e, savePluginShare: rj }),
            })
            ;(0, H.qf)(n9, lf.PluginShareDialog, {
              initialDiscoverability: on?.discoverability,
              initialSharePrincipals: null == oi ? [] : (l0 ?? []),
              pluginDisplayName: lD(e),
              shouldShowCopyLinkCreationProgress: () => t.getCurrentShare()?.shareUrl == null,
              onCopyLink: async () => {
                try {
                  let e = await t.getOrCreateShare()
                  if (0 === e.shareUrl.length)
                    return (oc(), { canPublishToWorkspace: e.canPublishToWorkspace, didCopy: !1 })
                  return { canPublishToWorkspace: e.canPublishToWorkspace, didCopy: await (0, tS.lW)(e.shareUrl) }
                } catch (e) {
                  return (oc(e), { didCopy: !1 })
                }
              },
              onSaveShareTargets: async (e, l) => {
                try {
                  let n = await t.saveShareTargets(e, (e, t) =>
                    rT({ discoverability: l, remotePluginId: e, targets: t }),
                  )
                  return (
                    await lq({ invalidateQueriesAndBroadcast: am, refetchPluginDetail: i1 }),
                    { canPublishToWorkspace: t.getCurrentShare()?.canPublishToWorkspace, principals: n }
                  )
                } catch (e) {
                  throw (
                    n9
                      .get(Y.Id)
                      .danger(
                        at.formatMessage({
                          id: "plugins.detail.updateSharingError",
                          defaultMessage: "Couldn't update plugin sharing",
                        }),
                        {
                          errorAnalytics: { toastId: "plugins.detail.updateSharingError" },
                          description: (0, g.Rt_)(e),
                        },
                      ),
                    e
                  )
                }
              },
              onUpdateSharedVersion: async () => {
                if (on?.remotePluginId != null)
                  try {
                    ;(await rj({ pluginPath: rk, remotePluginId: on.remotePluginId }),
                      await lq({ invalidateQueriesAndBroadcast: am, refetchPluginDetail: i1 }),
                      n9
                        .get(Y.Id)
                        .success(
                          at.formatMessage({
                            id: "plugins.detail.updateSharedVersionSuccess",
                            defaultMessage: "Shared version updated",
                          }),
                        ))
                  } catch (e) {
                    throw (
                      n9
                        .get(Y.Id)
                        .danger(
                          at.formatMessage({
                            id: "plugins.detail.updateSharedVersionError",
                            defaultMessage: "Couldn't update shared version",
                          }),
                          {
                            errorAnalytics: { toastId: "plugins.detail.updateSharedVersionError" },
                            description: (0, g.Rt_)(e),
                          },
                        ),
                      e
                    )
                  }
              },
              shouldShowUpdateSharedVersion: (function ({ localVersion: e, shareContext: t }) {
                return (
                  null != e &&
                  t?.remotePluginId != null &&
                  null != t.remoteVersion &&
                  (0, g.rT6)(e, t.remoteVersion) > 0
                )
              })(e.summary),
            })
          }),
          (nQ[275] = an),
          (nQ[276] = oi),
          (nQ[277] = at),
          (nQ[278] = am),
          (nQ[279] = rM),
          (nQ[280] = on),
          (nQ[281] = l0),
          (nQ[282] = oo),
          (nQ[283] = i1),
          (nQ[284] = rj),
          (nQ[285] = n9),
          (nQ[286] = rk),
          (nQ[287] = oc),
          (nQ[288] = rT),
          (nQ[289] = l8))
        : (l8 = nQ[289])
      let op = l8
      nQ[290] !== op
        ? ((l9 = (e) => {
            op(e)
          }),
          (nQ[290] = op),
          (nQ[291] = l9))
        : (l9 = nQ[291])
      let og = (0, a.useEffectEvent)(l9)
      ;(nQ[292] !== og || nQ[293] !== aL || nQ[294] !== aC || nQ[295] !== aN || nQ[296] !== iJ || nQ[297] !== rk
        ? ((ne = () => {
            "share" === aC && aD.current !== aN && aL && null != iJ && null != rk && ((aD.current = aN), og(iJ))
          }),
          (nQ[292] = og),
          (nQ[293] = aL),
          (nQ[294] = aC),
          (nQ[295] = aN),
          (nQ[296] = iJ),
          (nQ[297] = rk),
          (nQ[298] = ne))
        : (ne = nQ[298]),
        nQ[299] !== aL || nQ[300] !== aC || nQ[301] !== aN || nQ[302] !== iJ || nQ[303] !== rk
          ? ((nt = [aL, iJ, aN, aC, rk]),
            (nQ[299] = aL),
            (nQ[300] = aC),
            (nQ[301] = aN),
            (nQ[302] = iJ),
            (nQ[303] = rk),
            (nQ[304] = nt))
          : (nt = nQ[304]),
        (0, a.useEffect)(ne, nt),
        nQ[305] !== od
          ? ((nl = () => {
              od?.()
            }),
            (nQ[305] = od),
            (nQ[306] = nl))
          : (nl = nQ[306]),
        (0, ea.JX)("copy-deeplink", nl),
        nQ[307] !== at || nQ[308] !== ae.state || nQ[309] !== iJ || nQ[310] !== n8
          ? ((na = nn = (null == iJ ? (0, t$.d3)(ae.state) : lD(iJ)) ?? at.formatMessage(lv.pageTitleFallback)),
            (nQ[307] = at),
            (nQ[308] = ae.state),
            (nQ[309] = iJ),
            (nQ[310] = n8),
            (nQ[311] = nn),
            (nQ[312] = na))
          : ((nn = nQ[311]), (na = nQ[312])))
      let om = na,
        oh = i3 && "ON_INSTALL" === iJ.summary.authPolicy
      ;(nQ[313] !== iJ ? ((ni = null == iJ ? null : (0, eh.qA)(iJ)), (nQ[313] = iJ), (nQ[314] = ni)) : (ni = nQ[314]),
        nQ[315] !== aF || nQ[316] !== oh || nQ[317] !== ni
          ? ((ns = { enabled: oh, hostId: aF, plugin: ni }),
            (nQ[315] = aF),
            (nQ[316] = oh),
            (nQ[317] = ni),
            (nQ[318] = ns))
          : (ns = nQ[318]))
      let of = (0, tj.V)(ns)
      nQ[319] !== iv || nQ[320] !== iJ
        ? ((nr =
            null == iJ
              ? { installedSkills: [], unavailableSkills: [] }
              : (0, tB.r8)({ installedSkills: iv, pluginName: iJ.summary.name, pluginSkills: iJ.skills })),
          (nQ[319] = iv),
          (nQ[320] = iJ),
          (nQ[321] = nr))
        : (nr = nQ[321])
      let oy = nr
      nQ[322] !== sS || nQ[323] !== iZ || nQ[324] !== iS?.servers || nQ[325] !== iJ
        ? ((no =
            null == iJ
              ? []
              : (0, tB.LJ)({
                  apps: sS,
                  configuredServers: iS?.servers ?? {},
                  pluginServerNames: iJ.mcpServers,
                  mcpAppIdsByServerKey: iZ,
                })),
          (nQ[322] = sS),
          (nQ[323] = iZ),
          (nQ[324] = iS?.servers),
          (nQ[325] = iJ),
          (nQ[326] = no))
        : (no = nQ[326])
      let ob = no,
        oI = iJ?.summary.id,
        ov = (0, p._U)(ei.MM, { hostId: aF, pluginId: oI, remotePluginId: sf }),
        ox = null == iJ ? null : (0, tM.N)(sH, aF, iJ.summary.id),
        oA = null == iJ ? null : (0, tM.q)(sH, aF, iJ.summary.id),
        o_ = null != iJ && (0, tL.uy)(sY, { hostId: aF, pluginId: iJ.summary.id }),
        oS = rG === oI
      nQ[327] !== aF || nQ[328] !== i2
        ? ((nu = (0, tY.b)(aF, i2)), (nQ[327] = aF), (nQ[328] = i2), (nQ[329] = nu))
        : (nu = nQ[329])
      let ok = nu,
        ow = i0?.id ?? sf,
        oC = ok ? ow : void 0,
        oj = (0, I.$P)(null == oC ? "/codex/open-app" : (0, t$.y4)(oC)),
        oP = ok || rK || rV
      nQ[330] !== ib || nQ[331] !== n9
        ? ((nd = (e, t, l) => ({
            activeProject: ib,
            codexAppMode: e.summary.id === ej.h0 || e.apps.some(lj) ? "work" : void 0,
            ...(0, ej.D3)({ defaultPrompt: t, plugin: (0, eh.qA)(e), pluginDisplayName: lD(e) }),
            startInSidebar: !0,
          })),
          (nQ[330] = ib),
          (nQ[331] = n9),
          (nQ[332] = nd))
        : (nd = nQ[332])
      let oT = nd
      nQ[333] !== oT || nQ[334] !== aS || nQ[335] !== n9
        ? ((nc = (e, t, l, n) => {
            aE.current?.abort()
            let a = n9.get(tI.lP),
              i = (0, tL.QH)()
            if (null == t) return { onboardingMode: a, productContext: i }
            let s = new AbortController()
            aE.current = s
            let { prefillPrompt: r, ...o } = oT(e, t, void 0 === l || l)
            return {
              onboardingMode: a,
              productContext: i,
              postInstallComposerPrefill: r,
              postInstallNewConversation: { ...o, replace: n ?? null != aS, signal: s.signal },
            }
          }),
          (nQ[333] = oT),
          (nQ[334] = aS),
          (nQ[335] = n9),
          (nQ[336] = nc))
        : (nc = nQ[336])
      let oE = nc,
        oM = !sL && null == sP && !sR,
        oU = aL && !oP && oM && !iU
      nQ[337] !== oM || nQ[338] !== oI || nQ[339] !== aw || nQ[340] !== sx || nQ[341] !== rO
        ? ((np = (e, t) => {
            let l = void 0 === t ? aw() : t
            return l.chatgpt?.surface === s.do.CHATGPT_PLUGIN_MARKETPLACE_SURFACE_DETAILS &&
              null == l.chatgpt.installAction &&
              oM &&
              e.summary.id === oI
              ? {
                  ...l,
                  chatgpt: {
                    ...l.chatgpt,
                    installAction: (0, tE.K)({
                      apps: sx.filter((e) => !rO(e.id)),
                      pluginInstalled: e.summary.installed,
                    }),
                  },
                }
              : l
          }),
          (nQ[337] = oM),
          (nQ[338] = oI),
          (nQ[339] = aw),
          (nQ[340] = sx),
          (nQ[341] = rO),
          (nQ[342] = np))
        : (np = nQ[342])
      let oN = np,
        oR = (e, t) => {
          let {
              requestedConnectorId: l,
              onSuccess: n,
              postInstallConnectorSetup: a,
              appConnectOptions: i,
              requestedInstallLink: s,
              marketplaceAnalytics: r,
            } = void 0 === t ? {} : t,
            o = void 0 === s ? aS : s,
            u = void 0 === r ? aw() : r
          return (
            !ok &&
            (n4?.(),
            (null == o ? s$ : sV)((0, eh.qA)(e), {
              ...oE(e, o?.prompt, !0, null != o),
              activeProject: ib,
              hostId: aF,
              marketplaceAnalytics: oN(e, u),
              onSuccess: async () => {
                ;(await sZ(), n?.())
              },
              requiresAppSetup: null != l,
              requestedConnectorId: l,
              postInstallConnectorSetup: a,
              appConnectOptions: i,
              source: ak.source,
            }))
          )
        }
      nQ[343] !== oT || nQ[344] !== oR || nQ[345] !== ap
        ? ((ng = (e, t) =>
            e.summary.installed
              ? (t?.prompt != null && ap({ ...oT(e, t.prompt, !0), replace: !0 }), !0)
              : oR(e, { requestedInstallLink: t })),
          (nQ[343] = oT),
          (nQ[344] = oR),
          (nQ[345] = ap),
          (nQ[346] = ng))
        : (ng = nQ[346])
      let oO = (0, a.useEffectEvent)(ng),
        oL = (0, p.Ul)(tU._X)
      nQ[347] !== aw || nQ[348] !== r5 || nQ[349] !== at || nQ[350] !== oR || nQ[351] !== n9 || nQ[352] !== aU?.chatgpt
        ? ((nm = (e, t) => {
            let l = aw()
            return ((l.chatgpt = aU?.chatgpt ?? l.chatgpt), null == e)
              ? !t.summary.installed && oR(t, { marketplaceAnalytics: l })
              : t.summary.installed
                ? (r5(e, {
                    marketplaceAnalytics: {
                      ...l,
                      pluginId: t.summary.id,
                      remotePluginId: t.summary.remotePluginId ?? t.summary.shareContext?.remotePluginId ?? void 0,
                    },
                    mustShowInstallationInterstitial: t.summary.mustShowInstallationInterstitial,
                  }).catch((e) => {
                    n9.get(Y.Id).danger((0, _.S4)(at), {
                      errorAnalytics: { toastId: "pluginDetailPage.startSuggestedConnectEvent" },
                      description: (0, g.Rt_)(e),
                    })
                  }),
                  !0)
                : oR(t, { requestedConnectorId: e.id, marketplaceAnalytics: l })
          }),
          (nQ[347] = aw),
          (nQ[348] = r5),
          (nQ[349] = at),
          (nQ[350] = oR),
          (nQ[351] = n9),
          (nQ[352] = aU?.chatgpt),
          (nQ[353] = nm))
        : (nm = nQ[353])
      let oD = (0, a.useEffectEvent)(nm)
      nQ[354] !== an ||
      nQ[355] !== sM ||
      nQ[356] !== oL ||
      nQ[357] !== oU ||
      nQ[358] !== iN ||
      nQ[359] !== si ||
      nQ[360] !== sx ||
      nQ[361] !== iV ||
      nQ[362] !== sl ||
      nQ[363] !== ae.hash ||
      nQ[364] !== ae.key ||
      nQ[365] !== ae.pathname ||
      nQ[366] !== ae.search ||
      nQ[367] !== ae.state ||
      nQ[368] !== ac ||
      nQ[369] !== iJ ||
      nQ[370] !== i0?.canonical_app_id ||
      nQ[371] !== oD ||
      nQ[372] !== aU ||
      nQ[373] !== aa
        ? ((nh = () => {}),
          (nQ[354] = an),
          (nQ[355] = sM),
          (nQ[356] = oL),
          (nQ[357] = oU),
          (nQ[358] = iN),
          (nQ[359] = si),
          (nQ[360] = sx),
          (nQ[361] = iV),
          (nQ[362] = sl),
          (nQ[363] = ae.hash),
          (nQ[364] = ae.key),
          (nQ[365] = ae.pathname),
          (nQ[366] = ae.search),
          (nQ[367] = ae.state),
          (nQ[368] = ac),
          (nQ[369] = iJ),
          (nQ[370] = i0?.canonical_app_id),
          (nQ[371] = oD),
          (nQ[372] = aU),
          (nQ[373] = aa),
          (nQ[374] = nh))
        : (nh = nQ[374])
      let oq = i0?.canonical_app_id
      ;(nQ[375] !== an ||
      nQ[376] !== sM ||
      nQ[377] !== oL ||
      nQ[378] !== oU ||
      nQ[379] !== iN ||
      nQ[380] !== si ||
      nQ[381] !== sx ||
      nQ[382] !== iV ||
      nQ[383] !== sl ||
      nQ[384] !== ae ||
      nQ[385] !== ac ||
      nQ[386] !== iJ ||
      nQ[387] !== aU ||
      nQ[388] !== oq ||
      nQ[389] !== aa
        ? ((nf = [an, aa, aU, iV, sl, si, ae, iJ, oU, oL, sx, oq, sM, iN, ac]),
          (nQ[375] = an),
          (nQ[376] = sM),
          (nQ[377] = oL),
          (nQ[378] = oU),
          (nQ[379] = iN),
          (nQ[380] = si),
          (nQ[381] = sx),
          (nQ[382] = iV),
          (nQ[383] = sl),
          (nQ[384] = ae),
          (nQ[385] = ac),
          (nQ[386] = iJ),
          (nQ[387] = aU),
          (nQ[388] = oq),
          (nQ[389] = aa),
          (nQ[390] = nf))
        : (nf = nQ[390]),
        (0, a.useEffect)(nh, nf))
      let oF = (0, a.useRef)(null)
      nQ[391] !== an ||
      nQ[392] !== sM ||
      nQ[393] !== oU ||
      nQ[394] !== iN ||
      nQ[395] !== rR ||
      nQ[396] !== sx ||
      nQ[397] !== at ||
      !1 !== nQ[398] ||
      nQ[399] !== ae ||
      nQ[400] !== ac ||
      nQ[401] !== rB ||
      nQ[402] !== oR ||
      nQ[403] !== iJ ||
      nQ[404] !== n9 ||
      nQ[405] !== aa
        ? ((ny = () => {
            if (oU && rB && 1)
              for (let e of sx)
                e.isEnabled &&
                  null == sM[e.id] &&
                  null == (0, A.e$)(e.id, iN) &&
                  (0, eU.q)({
                    scope: n9,
                    accountId: an,
                    userId: aa,
                    connectorId: e.id,
                    location: ae,
                    navigate: ac,
                    handledKey: oF,
                    intl: at,
                    onInstall: (t, l, n) =>
                      oR(iJ, {
                        requestedConnectorId: e.id,
                        onSuccess: t,
                        postInstallConnectorSetup: l,
                        appConnectOptions: n,
                      }),
                    continueSetupAfterInstall: rR(e.id)?.linkId != null,
                  })
          }),
          (nQ[391] = an),
          (nQ[392] = sM),
          (nQ[393] = oU),
          (nQ[394] = iN),
          (nQ[395] = rR),
          (nQ[396] = sx),
          (nQ[397] = at),
          (nQ[398] = !1),
          (nQ[399] = ae),
          (nQ[400] = ac),
          (nQ[401] = rB),
          (nQ[402] = oR),
          (nQ[403] = iJ),
          (nQ[404] = n9),
          (nQ[405] = aa),
          (nQ[406] = ny))
        : (ny = nQ[406])
      let oG = (0, a.useEffectEvent)(ny)
      ;(nQ[407] !== n9 || nQ[408] !== oG
        ? ((nb = () =>
            n9.watch((e) => {
              let { get: t } = e
              t(tU._X) && oG()
            })),
          (nQ[407] = n9),
          (nQ[408] = oG),
          (nQ[409] = nb))
        : (nb = nQ[409]),
        nQ[410] !== an ||
        nQ[411] !== s_ ||
        nQ[412] !== sM ||
        nQ[413] !== sP ||
        nQ[414] !== iN ||
        nQ[415] !== aL ||
        nQ[416] !== sx ||
        nQ[417] !== iU ||
        nQ[418] !== sL ||
        nQ[419] !== sR ||
        nQ[420] !== oP ||
        !1 !== nQ[421] ||
        nQ[422] !== ae ||
        nQ[423] !== iJ ||
        nQ[424] !== n9 ||
        nQ[425] !== aa
          ? ((nI = [an, s_, sM, sP, iN, aa, sx, aL, iU, sL, sR, oP, !1, ae, iJ, n9]),
            (nQ[410] = an),
            (nQ[411] = s_),
            (nQ[412] = sM),
            (nQ[413] = sP),
            (nQ[414] = iN),
            (nQ[415] = aL),
            (nQ[416] = sx),
            (nQ[417] = iU),
            (nQ[418] = sL),
            (nQ[419] = sR),
            (nQ[420] = oP),
            (nQ[421] = !1),
            (nQ[422] = ae),
            (nQ[423] = iJ),
            (nQ[424] = n9),
            (nQ[425] = aa),
            (nQ[426] = nI))
          : (nI = nQ[426]),
        (0, a.useEffect)(nb, nI),
        nQ[427] !== an ||
        nQ[428] !== oL ||
        nQ[429] !== iD ||
        nQ[430] !== aL ||
        nQ[431] !== nZ ||
        nQ[432] !== aS ||
        nQ[433] !== ok ||
        nQ[434] !== oP ||
        nQ[435] !== sr ||
        nQ[436] !== aW ||
        nQ[437] !== sa ||
        nQ[438] !== sn ||
        nQ[439] !== ae ||
        nQ[440] !== ac ||
        nQ[441] !== oO ||
        nQ[442] !== iJ ||
        nQ[443] !== ak ||
        nQ[444] !== aT ||
        nQ[445] !== aa ||
        nQ[446] !== aP.status
          ? ((nv = () => {
              let e = aM.current,
                t = null != e && e.path === (0, I.AO)(ae) && e.accountId === an && e.userId === aa && e.hostId === nZ
              null == e || t || e.fromKey === ae.key || (aM.current = null)
              let l = aS ?? (t ? e.link : null)
              if (
                !(
                  null == iJ ||
                  !aW ||
                  sa ||
                  sr ||
                  (null != l &&
                    (null == an ||
                      null == aa ||
                      ok ||
                      sn ||
                      (0, tT.Ei)(iJ.summary) ||
                      (iJ.summary.installed && !iJ.summary.enabled) ||
                      null != iD ||
                      (null != l.prompt && "loading" === aP.status) ||
                      !aL))
                ) &&
                (iJ.summary.installed || oL) &&
                (0, t$.F8)({
                  hasHandledNavigation: aq.current === ae.key,
                  isInstallBlocked: oP,
                  isPluginInstalled: iJ.summary.installed,
                  shouldOpenInstall: aT || t,
                })
              ) {
                if (null != aS) {
                  let e = new URLSearchParams(ae.search)
                  ;(e.delete("install"), e.delete("prompt"))
                  let t = (0, I.AO)({ ...ae, search: 0 === e.size ? "" : `?${e}` })
                  ;((aM.current = { fromKey: ae.key, path: t, accountId: an, userId: aa, hostId: nZ, link: aS }),
                    (aq.current = ae.key),
                    ac(t, {
                      replace: !0,
                      state: { ...ae.state, pluginDetailNavigationKey: ae.key, pluginProductEventContext: ak },
                    }))
                  return
                }
                oO(iJ, l) && ((aM.current = null), (aq.current = ae.key))
              }
            }),
            (nQ[427] = an),
            (nQ[428] = oL),
            (nQ[429] = iD),
            (nQ[430] = aL),
            (nQ[431] = nZ),
            (nQ[432] = aS),
            (nQ[433] = ok),
            (nQ[434] = oP),
            (nQ[435] = sr),
            (nQ[436] = aW),
            (nQ[437] = sa),
            (nQ[438] = sn),
            (nQ[439] = ae),
            (nQ[440] = ac),
            (nQ[441] = oO),
            (nQ[442] = iJ),
            (nQ[443] = ak),
            (nQ[444] = aT),
            (nQ[445] = aa),
            (nQ[446] = aP.status),
            (nQ[447] = nv))
          : (nv = nQ[447]),
        nQ[448] !== an ||
        nQ[449] !== oL ||
        nQ[450] !== iD ||
        nQ[451] !== aL ||
        nQ[452] !== nZ ||
        nQ[453] !== aS ||
        nQ[454] !== ok ||
        nQ[455] !== oP ||
        nQ[456] !== sr ||
        nQ[457] !== aW ||
        nQ[458] !== sa ||
        nQ[459] !== sn ||
        nQ[460] !== ae ||
        nQ[461] !== ac ||
        nQ[462] !== iJ ||
        nQ[463] !== ak ||
        nQ[464] !== aT ||
        nQ[465] !== aa ||
        nQ[466] !== aP.status
          ? ((nx = [an, aa, oL, iD, aL, nZ, aS, ok, oP, aW, sa, sr, sn, ae, ac, iJ, ak, aT, aP.status]),
            (nQ[448] = an),
            (nQ[449] = oL),
            (nQ[450] = iD),
            (nQ[451] = aL),
            (nQ[452] = nZ),
            (nQ[453] = aS),
            (nQ[454] = ok),
            (nQ[455] = oP),
            (nQ[456] = sr),
            (nQ[457] = aW),
            (nQ[458] = sa),
            (nQ[459] = sn),
            (nQ[460] = ae),
            (nQ[461] = ac),
            (nQ[462] = iJ),
            (nQ[463] = ak),
            (nQ[464] = aT),
            (nQ[465] = aa),
            (nQ[466] = aP.status),
            (nQ[467] = nx))
          : (nx = nQ[467]),
        (0, a.useEffect)(nv, nx))
      let oW = iD ?? sP?.message ?? (null == ia ? a8 : null),
        oz =
          i$ && au
            ? "error"
            : (function ({
                errorMessage: e,
                isLoading: t,
                marketplacePath: l,
                plugin: n,
                pluginName: a,
                remoteMarketplaceName: i,
              }) {
                return t
                  ? "loading"
                  : null != e
                    ? "error"
                    : (null == l && null == i) || null == a || null == n
                      ? "missing"
                      : "ready"
              })({
                errorMessage: oW,
                isLoading: iB || sL || sa || (iu && (il || ic)),
                marketplacePath: ii,
                plugin: iJ,
                pluginName: ir,
                remoteMarketplaceName: io,
              }),
        oB = "ready" === oz && null != iJ,
        o$ = ae.state?.pluginDetailNavigationKey ?? ae.key,
        oV = aW && aL && oB ? iJ : null
      ;(nQ[468] !== ak.navigationStartedAtMs ||
      nQ[469] !== ak.referrer ||
      nQ[470] !== ak.source ||
      nQ[471] !== n9 ||
      nQ[472] !== o$ ||
      nQ[473] !== oV
        ? ((nA = {
            scope: n9,
            navigationKey: o$,
            navigationStartedAtMs: ak.navigationStartedAtMs,
            plugin: oV,
            referrer: ak.referrer,
            source: ak.source,
          }),
          (nQ[468] = ak.navigationStartedAtMs),
          (nQ[469] = ak.referrer),
          (nQ[470] = ak.source),
          (nQ[471] = n9),
          (nQ[472] = o$),
          (nQ[473] = oV),
          (nQ[474] = nA))
        : (nA = nQ[474]),
        (0, tQ.Nn)(nA),
        nQ[475] !== sh || nQ[476] !== ae.search
          ? ((n_ = null == sh ? "/plugins" : (0, eg.Ct)({ pluginId: sh, browseSearch: ae.search })),
            (nQ[475] = sh),
            (nQ[476] = ae.search),
            (nQ[477] = n_))
          : (n_ = nQ[477]))
      let oH = (0, I.$P)(n_)
      nQ[478] !== an ||
      nQ[479] !== sM ||
      nQ[480] !== iN ||
      nQ[481] !== sN ||
      nQ[482] !== iU ||
      nQ[483] !== iE ||
      nQ[484] !== sR ||
      nQ[485] !== ok ||
      nQ[486] !== aW ||
      nQ[487] !== sl ||
      nQ[488] !== ae.pathname ||
      nQ[489] !== iJ ||
      nQ[490] !== n8 ||
      nQ[491] !== ai
        ? ((nS =
            aW &&
            "page" === n8 &&
            null != (0, I.B6)(g.d48, ae.pathname) &&
            sl &&
            ai === an &&
            !ok &&
            !sN &&
            !sR &&
            !Object.values(sM).some(lC) &&
            !iJ?.apps.some((e) => {
              let { id: t } = e
              return iU || iE || null != (0, A.e$)(t, iN)
            })),
          (nQ[478] = an),
          (nQ[479] = sM),
          (nQ[480] = iN),
          (nQ[481] = sN),
          (nQ[482] = iU),
          (nQ[483] = iE),
          (nQ[484] = sR),
          (nQ[485] = ok),
          (nQ[486] = aW),
          (nQ[487] = sl),
          (nQ[488] = ae.pathname),
          (nQ[489] = iJ),
          (nQ[490] = n8),
          (nQ[491] = ai),
          (nQ[492] = nS))
        : (nS = nQ[492])
      let oY = nS,
        oK = oY ? iO : null,
        oJ = (0, a.useId)()
      nQ[493] !== ar ||
      nQ[494] !== oK ||
      nQ[495] !== aF ||
      nQ[496] !== oY ||
      nQ[497] !== iV ||
      nQ[498] !== oJ ||
      nQ[499] !== iJ ||
      nQ[500] !== aa
        ? ((nk = (function (e, { account: t, hostId: l, userId: n }, a, i) {
            return t?.structure === "workspace" &&
              "standard-user" === t.account_user_role &&
              n &&
              a?.source.type === "remote" &&
              a.remotePluginId
              ? JSON.stringify([e, t.id, t.account_user_id, n, l, a.remotePluginId, i])
              : null
          })(
            oJ,
            { account: ar, hostId: aF, userId: aa },
            oY && iJ && (oK || ("AVAILABLE" === iJ.summary.availability && null == iJ.summary.disabledReason))
              ? iJ.summary
              : null,
            iV,
          )),
          (nQ[493] = ar),
          (nQ[494] = oK),
          (nQ[495] = aF),
          (nQ[496] = oY),
          (nQ[497] = iV),
          (nQ[498] = oJ),
          (nQ[499] = iJ),
          (nQ[500] = aa),
          (nQ[501] = nk))
        : (nk = nQ[501])
      let oQ = (0, p.uO)(to, nk)
      ;(nQ[502] !== oQ
        ? ((nw = () => oQ.mount()), (nC = [oQ]), (nQ[502] = oQ), (nQ[503] = nw), (nQ[504] = nC))
        : ((nw = nQ[503]), (nC = nQ[504])),
        (0, a.useLayoutEffect)(nw, nC))
      let oX = null === iK,
        oZ = sr && !oX && (0, eK.Jz)(rH, rH ? iJ.summary.disabledReason : null),
        o0 = (0, p._U)(eC.Xw, aW && oB && oZ ? sb : null)
      nQ[505] !== o0 ? ((nj = o0.map(lw)), (nQ[505] = o0), (nQ[506] = nj)) : (nj = nQ[506])
      let o1 = (0, p._U)(eC.Mg, nj)
      if (!aW) {
        let e
        return (
          nQ[507] !== n8
            ? ((e =
                "dialog" === n8
                  ? (0, n.jsx)(tH.o, { state: "missing" })
                  : (0, n.jsx)(I.C5, { replace: !0, to: "/skills" })),
              (nQ[507] = n8),
              (nQ[508] = e))
            : (e = nQ[508]),
          e
        )
      }
      nQ[509] !== an || nQ[510] !== sx || nQ[511] !== n9.queryClient || nQ[512] !== aa
        ? ((nP = () => {
            if (null != an && null != aa)
              for (let e of ((0, tN.Q)(), sx))
                e.isAccessible || ((0, w.bO)(n9.queryClient, e.id, void 0, { accountId: an, userId: aa }), (0, eb.s)())
          }),
          (nQ[509] = an),
          (nQ[510] = sx),
          (nQ[511] = n9.queryClient),
          (nQ[512] = aa),
          (nQ[513] = nP))
        : (nP = nQ[513])
      let o2 = nP
      ;(!oB || iJ.summary.installed || !oL || oP || sN || sn || sr || o2(),
        nQ[514] !== aF || nQ[515] !== az || nQ[516] !== iJ
          ? ((nT =
              "local" === aF && null != iJ ? (az?.groups.find((e) => e.plugin.id === iJ.summary.id) ?? null) : null),
            (nQ[514] = aF),
            (nQ[515] = az),
            (nQ[516] = iJ),
            (nQ[517] = nT))
          : (nT = nQ[517]))
      let o3 = nT
      nQ[518] !== ib ||
      nQ[519] !== oE ||
      nQ[520] !== oN ||
      nQ[521] !== aF ||
      nQ[522] !== s$ ||
      nQ[523] !== am ||
      nQ[524] !== n4 ||
      nQ[525] !== n5 ||
      nQ[526] !== ak.source ||
      nQ[527] !== sE
        ? ((nE = (e, t, l) => {
            ;(n4?.(),
              s$((0, eh.qA)(e), {
                ...oE(e, t, l),
                hostId: aF,
                marketplaceAnalytics: oN(e),
                activeProject: ib,
                onSuccess: async () => {
                  ;(sE().catch(lk), await lq({ invalidateQueriesAndBroadcast: am }), await n5?.())
                },
                source: ak.source,
              }))
          }),
          (nQ[518] = ib),
          (nQ[519] = oE),
          (nQ[520] = oN),
          (nQ[521] = aF),
          (nQ[522] = s$),
          (nQ[523] = am),
          (nQ[524] = n4),
          (nQ[525] = n5),
          (nQ[526] = ak.source),
          (nQ[527] = sE),
          (nQ[528] = nE))
        : (nE = nQ[528])
      let o4 = nE
      nQ[529] !== aw || nQ[530] !== sZ || nQ[531] !== rW
        ? ((nM = async (e) => {
            ;(await rW({
              enabled: !0,
              marketplaceAnalytics: { plugin: e.summary, ...aw() },
              pluginDisplayName: lD(e),
              pluginId: e.summary.id,
            }),
              await sZ())
          }),
          (nQ[529] = aw),
          (nQ[530] = sZ),
          (nQ[531] = rW),
          (nQ[532] = nM))
        : (nM = nQ[532])
      let o5 = nM
      nQ[533] !== rR || nQ[534] !== r5 || nQ[535] !== rO || nQ[536] !== iJ
        ? ((nU = async (e, t) => {
            if (null == iJ || rO(e.id)) return
            let l = rR(e.id)
            ;(av(l?.linkId == null ? null : { appId: e.id, kind: "reauth", linkId: l.linkId, appConnectOptions: t }),
              await r5(e, {
                appConnectOptions: t,
                mustShowInstallationInterstitial: iJ.summary.mustShowInstallationInterstitial,
              }))
          }),
          (nQ[533] = rR),
          (nQ[534] = r5),
          (nQ[535] = rO),
          (nQ[536] = iJ),
          (nQ[537] = nU))
        : (nU = nQ[537])
      let o6 = nU
      nQ[538] !== s_ ||
      nQ[539] !== o6 ||
      nQ[540] !== iN ||
      nQ[541] !== o5 ||
      nQ[542] !== o4 ||
      nQ[543] !== sk ||
      nQ[544] !== sx ||
      nQ[545] !== at ||
      nQ[546] !== iU ||
      nQ[547] !== sR ||
      nQ[548] !== ok ||
      nQ[549] !== rO ||
      nQ[550] !== oP ||
      nQ[551] !== n5 ||
      nQ[552] !== n9
        ? ((nN = async (e, t, l) => {
            if (ok || (0, tT.Ei)(e.summary)) return !1
            if (!e.summary.installed) return !oP && (o4(e, t, l), !1)
            if (!e.summary.enabled) {
              try {
                await o5(e)
              } catch {
                return !1
              }
              if (null != n5) return !1
            }
            let [n] = e.apps
            if (1 === e.apps.length && null != n && (0, j.$)(n.id) === tC.m) {
              let e = sx.find((e) => e.id === n.id),
                t = s_?.get(tC.m)
              if (!sk || iU || sR)
                return (
                  n9
                    .get(Y.Id)
                    .info(
                      at.formatMessage({
                        id: "plugins.detail.walletConnectionUnconfirmed",
                        defaultMessage: "Couldn\u2019t confirm your Wallet connection. Try again in a moment.",
                      }),
                    ),
                  !1
                )
              if (
                null == e ||
                !e.isEnabled ||
                rO(e.id) ||
                null != (0, A.e$)(e.id, iN) ||
                (t?.requiresReauth && !t.canReconnect)
              )
                return (
                  n9
                    .get(Y.Id)
                    .warning(
                      at.formatMessage({
                        id: "plugins.detail.walletUnavailable",
                        defaultMessage:
                          "Wallet is unavailable for this account. Check your Wallet settings before trying again.",
                      }),
                    ),
                  !1
                )
              if (t?.requiresReauth || (!e.isAccessible && t?.canConnect !== !1)) {
                try {
                  await o6(e)
                } catch (e) {
                  n9.get(Y.Id).danger((0, _.S4)(at), {
                    errorAnalytics: { toastId: "pluginDetailPage.walletStarterConnect" },
                    description: (0, g.Rt_)(e),
                  })
                }
                return !1
              }
            }
            return !0
          }),
          (nQ[538] = s_),
          (nQ[539] = o6),
          (nQ[540] = iN),
          (nQ[541] = o5),
          (nQ[542] = o4),
          (nQ[543] = sk),
          (nQ[544] = sx),
          (nQ[545] = at),
          (nQ[546] = iU),
          (nQ[547] = sR),
          (nQ[548] = ok),
          (nQ[549] = rO),
          (nQ[550] = oP),
          (nQ[551] = n5),
          (nQ[552] = n9),
          (nQ[553] = nN))
        : (nN = nQ[553])
      let o7 = nN
      nQ[554] !== sh ||
      nQ[555] !== aw ||
      nQ[556] !== oT ||
      nQ[557] !== si ||
      nQ[558] !== sr ||
      nQ[559] !== sa ||
      nQ[560] !== sn ||
      nQ[561] !== ae.search ||
      nQ[562] !== ac ||
      nQ[563] !== n9 ||
      nQ[564] !== so ||
      nQ[565] !== ap ||
      nQ[566] !== o7
        ? ((nR = (e, t, l) => {
            if (!sa && !sr) {
              if (
                (null != l &&
                  (0, tQ.zy)(n9, {
                    plugin: e.summary,
                    position: l,
                    ...aw(),
                    target: r.CodexPluginClickTarget.CODEX_PLUGIN_CLICK_TARGET_STARTER_PROMPT,
                  }),
                sn && (so || !si))
              ) {
                null != sh && ac((0, eg.Ct)({ pluginId: sh, browseSearch: ae.search }))
                return
              }
              ;(async () => {
                ;(await o7(e, t, null != l)) && ap(oT(e, t, null != l))
              })()
            }
          }),
          (nQ[554] = sh),
          (nQ[555] = aw),
          (nQ[556] = oT),
          (nQ[557] = si),
          (nQ[558] = sr),
          (nQ[559] = sa),
          (nQ[560] = sn),
          (nQ[561] = ae.search),
          (nQ[562] = ac),
          (nQ[563] = n9),
          (nQ[564] = so),
          (nQ[565] = ap),
          (nQ[566] = o7),
          (nQ[567] = nR))
        : (nR = nQ[567])
      let o8 = nR
      nQ[568] !== rF
        ? ((nO = async (e, t) => {
            await rF.mutateAsync({ key: e, enabled: t })
          }),
          (nQ[568] = rF),
          (nQ[569] = nO))
        : (nO = nQ[569])
      let o9 = nO,
        ue = s4 && !lQ && null == oo,
        ut = null
      if (oB) {
        let e
        ;(nQ[570] !== lQ || nQ[571] !== ue || nQ[572] !== sD || nQ[573] !== l0 || nQ[574] !== oo || nQ[575] !== iJ
          ? ((e = sD
              ? "copy-link"
              : (0, tB.w9)({
                  hasLoadedSharePrincipals: null != l0,
                  canSharePlugin: lQ,
                  isInstalled: iJ.summary.installed,
                  isShareDisabled: ue,
                  pluginShareUrl: oo,
                })),
            (nQ[570] = lQ),
            (nQ[571] = ue),
            (nQ[572] = sD),
            (nQ[573] = l0),
            (nQ[574] = oo),
            (nQ[575] = iJ),
            (nQ[576] = e))
          : (e = nQ[576]),
          (ut = e))
      }
      if (
        nQ[577] !== lQ ||
        nQ[578] !== od ||
        nQ[579] !== op ||
        nQ[580] !== ue ||
        nQ[581] !== rM ||
        nQ[582] !== ut ||
        nQ[583] !== oo ||
        nQ[584] !== iJ ||
        nQ[585] !== l3 ||
        nQ[586] !== oc
      ) {
        if (((nL = null), null != iJ && "share" === ut)) {
          let e, t, l
          ;(nQ[588] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(V._Ui, {})), (nQ[588] = e))
            : (e = nQ[588]),
            nQ[589] !== lQ || nQ[590] !== op || nQ[591] !== iJ
              ? ((t = lQ
                  ? () => {
                      op(iJ)
                    }
                  : void 0),
                (nQ[589] = lQ),
                (nQ[590] = op),
                (nQ[591] = iJ),
                (nQ[592] = t))
              : (t = nQ[592]),
            nQ[593] === Symbol.for("react.memo_cache_sentinel")
              ? ((l = (0, n.jsx)(b.A, { id: "plugins.detail.shareMenuItem", defaultMessage: "Share" })), (nQ[593] = l))
              : (l = nQ[593]),
            (nL = (0, n.jsx)(B.ms.Item, {
              disabled: ue || rM,
              focusableWhenDisabled: ue,
              leftIcon: e,
              tooltipText: l3,
              onSelect: t,
              children: l,
            })))
        } else if ("copy-link" === ut && null != od) {
          let e, t, l
          ;(nQ[594] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(V.DIB, {})), (nQ[594] = e))
            : (e = nQ[594]),
            nQ[595] !== oo || nQ[596] !== oc
              ? ((t = () => {
                  null == oo || 0 === oo.length ? oc() : (0, tS.lW)(oo)
                }),
                (nQ[595] = oo),
                (nQ[596] = oc),
                (nQ[597] = t))
              : (t = nQ[597]),
            nQ[598] === Symbol.for("react.memo_cache_sentinel")
              ? ((l = (0, n.jsx)(b.A, { id: "plugins.detail.shareLink", defaultMessage: "Copy link" })), (nQ[598] = l))
              : (l = nQ[598]),
            (nL = (0, n.jsx)(B.ms.Item, { leftIcon: e, onSelect: t, children: l })))
        }
        ;((nQ[577] = lQ),
          (nQ[578] = od),
          (nQ[579] = op),
          (nQ[580] = ue),
          (nQ[581] = rM),
          (nQ[582] = ut),
          (nQ[583] = oo),
          (nQ[584] = iJ),
          (nQ[585] = l3),
          (nQ[586] = oc),
          (nQ[587] = nL))
      } else nL = nQ[587]
      nQ[599] !== nL ? ((nD = null == nL ? void 0 : () => nL), (nQ[599] = nL), (nQ[600] = nD)) : (nD = nQ[600])
      let ul = nD,
        un = iJ?.summary.remotePluginId ?? void 0,
        ua = aG && null != iJ ? (0, t$.$W)((0, eh.qA)(iJ), aF) : void 0,
        ui =
          null == ua && null == sf
            ? void 0
            : () => {
                if (null != ua) return void ac(ua)
                if (null == sf) return
                let e = (0, lh.Y2)({ remotePluginId: sf, installUrl: null })
                e.startsWith("/settings/plugins-settings/") ? ac(e) : (s1(), r7(e))
              },
        us = iG?.scope === "WORKSPACE" && iG.workspaceId === an
      nQ[601] !== ar || nQ[602] !== us || nQ[603] !== i$ || nQ[604] !== iH || nQ[605] !== sl
        ? ((nq = !i$ && iH && sl && (0, O.R)(ar) && us),
          (nQ[601] = ar),
          (nQ[602] = us),
          (nQ[603] = i$),
          (nQ[604] = iH),
          (nQ[605] = sl),
          (nQ[606] = nq))
        : (nq = nQ[606])
      let ur = nq
      if (oB && (oZ || (sn && (null != sh || !si)))) {
        if (so && (sg || sp)) {
          let e
          ;(nQ[607] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(b.A, { ...e2.W.unavailable })), (nQ[607] = e))
            : (e = nQ[607]),
            (nF = (0, n.jsx)(z.$, { color: "primary", disabled: !0, loading: sg, size: "toolbar", children: e })))
        } else if (null != sh) {
          let e, t
          ;(nQ[608] !== o8 || nQ[609] !== iJ
            ? ((e = (e) => (0, tJ.y)(e, () => o8(iJ, null))), (nQ[608] = o8), (nQ[609] = iJ), (nQ[610] = e))
            : (e = nQ[610]),
            nQ[611] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, n.jsx)(b.A, {
                  id: "plugins.detail.template.openConfiguredApp",
                  defaultMessage: "Open configured app",
                })),
                (nQ[611] = t))
              : (t = nQ[611]),
            (nF = (0, n.jsx)(z.z, { href: oH, color: "primary", size: "toolbar", onClick: e, children: t })))
        } else if (
          ((nF = (0, n.jsx)(tn, {
            getSelectionSignal: oQ.getSignal,
            account: ar,
            hostId: aF,
            userId: aa,
            template: "template" === oK ? iJ.summary : null,
          })),
          sr)
        ) {
          let e
          ;(nQ[612] !== an || nQ[613] !== n9 || nQ[614] !== aa
            ? ((e = () => n9.get(U.tT) === an && n9.get(N.chatGptAuthenticatedUserId$) === aa),
              (nQ[612] = an),
              (nQ[613] = n9),
              (nQ[614] = aa),
              (nQ[615] = e))
            : (e = nQ[615]),
            (nG = (function ({
              query: e,
              instances: t,
              metadata: l,
              renderTryInChat: a,
              isCurrentActor: i,
              startNewConversation: s,
            }) {
              return null == e
                ? void 0
                : e.isPending
                  ? (0, n.jsx)(z.$, {
                      color: "primary",
                      loading: !0,
                      size: "toolbar",
                      type: "button",
                      children: (0, n.jsx)(b.A, {
                        id: "plugins.personal-template.inventory.loading",
                        defaultMessage: "Loading setups\u2026",
                      }),
                    })
                  : 0 !== t.length
                    ? a({
                        instances: t,
                        hasNextPage: e.hasNextPage,
                        metadata: l.data,
                        isMetadataPending: l.isPending,
                        isLoadingMore: e.isFetchingNextPage,
                        onOpen: (t) => void (0, eC.Rf)(e, () => !t.aborted && i()),
                        onSelect: (e, t) => {
                          i() && s((0, ej.zg)(e, t))
                        },
                      })
                    : void 0
            })({
              query: sI,
              instances: o0,
              metadata: o1,
              renderTryInChat: (e) => (0, a.createElement)(eM, { ...e, ref: sy, key: JSON.stringify([an, sf]) }),
              isCurrentActor: e,
              startNewConversation: ap,
            })))
          let t = (function ({ setup: e, accountId: t, settingsAccountId: l, userId: n }) {
            if (null != e && null != n && l === t) return { setup: e, identity: { accountId: t, userId: n } }
          })({ setup: iK, accountId: i9, settingsAccountId: ai, userId: aa })
          if (null != t) {
            let e,
              l,
              n = JSON.stringify([aF, aa, an, iJ.summary.id, t.setup.releaseId, t.setup.mcpKey])
            ;(nQ[616] !== iJ ? ((e = lD(iJ)), (nQ[616] = iJ), (nQ[617] = e)) : (e = nQ[617]),
              nQ[618] !== i1 ? ((l = () => void i1()), (nQ[618] = i1), (nQ[619] = l)) : (l = nQ[619]),
              (nW = { key: n, plugin: iJ, pluginName: e, ...t, replacementTriggerRef: sy, onAccessDenied: l }))
          } else nF = (0, n.jsx)(eL.l, { plugin: iJ.summary, fallback: nF, intent: "setup" })
        }
      }
      nQ[620] !== ar ||
      nQ[621] !== an ||
      nQ[622] !== oL ||
      nQ[623] !== rc ||
      nQ[624] !== ra ||
      nQ[625] !== at ||
      nQ[626] !== rr ||
      nQ[627] !== rv ||
      nQ[628] !== ry ||
      nQ[629] !== iF ||
      nQ[630] !== rs ||
      nQ[631] !== i6 ||
      nQ[632] !== iJ ||
      nQ[633] !== n9 ||
      nQ[634] !== sQ ||
      nQ[635] !== rm ||
      nQ[636] !== rh ||
      nQ[637] !== ap ||
      nQ[638] !== aa
        ? ((nz =
            rr &&
            (null == iF || !ra || "WORKSPACE" !== i6.scope || (null != rm && null == rh)) &&
            (0, tq.PH)({
              plugin: i6,
              account: ar,
              userId: aa,
              hasWritePermission: "editable" === rs,
              isSourceManaged: ry,
            }) &&
            ("WORKSPACE" !== i6.scope || rc)
              ? () => {
                  if (n9.get(U.tT) !== an || rv || null != sK.current || !oL) return
                  let e = new AbortController()
                  ;((sK.current = e),
                    sQ(!0),
                    (0, tR.P)(n9, e.signal)
                      .then((t) => {
                        null == t ||
                          e.signal.aborted ||
                          n9.get(U.tT) !== an ||
                          ap({
                            activeProject: null,
                            codexAppMode: "allowed" === n9.get(R.lN).status ? "work" : "chat",
                            prefillPrompt: at.formatMessage(
                              {
                                id: "plugins.detail.editWithCreatorPrompt",
                                defaultMessage: "{pluginCreator} Edit {plugin} to",
                              },
                              {
                                pluginCreator: (0, G.xR)("@Plugin Creator", (0, F.vt)(t.pluginId)),
                                plugin: (0, G.xR)(`@${lD(iJ)}`, (0, F.vt)(i6.id)),
                              },
                            ),
                            startInSidebar: !0,
                          })
                      })
                      .catch(() => {
                        e.signal.aborted ||
                          n9
                            .get(Y.Id)
                            .danger(
                              at.formatMessage({
                                id: "plugins.detail.editSetupFailed",
                                defaultMessage: "Couldn\u2019t set up Plugin Creator. Try again",
                              }),
                              { errorAnalytics: { toastId: "plugins.detail.editSetupFailed" } },
                            )
                      })
                      .finally(() => {
                        ;((sK.current = null), sQ(!1))
                      }))
                }
              : void 0),
          (nQ[620] = ar),
          (nQ[621] = an),
          (nQ[622] = oL),
          (nQ[623] = rc),
          (nQ[624] = ra),
          (nQ[625] = at),
          (nQ[626] = rr),
          (nQ[627] = rv),
          (nQ[628] = ry),
          (nQ[629] = iF),
          (nQ[630] = rs),
          (nQ[631] = i6),
          (nQ[632] = iJ),
          (nQ[633] = n9),
          (nQ[634] = sQ),
          (nQ[635] = rm),
          (nQ[636] = rh),
          (nQ[637] = ap),
          (nQ[638] = aa),
          (nQ[639] = nz))
        : (nz = nQ[639])
      let uo = nz
      nQ[640] !== ar ||
      nQ[641] !== us ||
      nQ[642] !== ur ||
      nQ[643] !== s7 ||
      nQ[644] !== iR ||
      nQ[645] !== oC ||
      nQ[646] !== ua ||
      nQ[647] !== oK ||
      nQ[648] !== rx ||
      nQ[649] !== rY ||
      nQ[650] !== aw ||
      nQ[651] !== o8 ||
      nQ[652] !== od ||
      nQ[653] !== uo ||
      nQ[654] !== o5 ||
      nQ[655] !== s1 ||
      nQ[656] !== ui ||
      nQ[657] !== r7 ||
      nQ[658] !== rl ||
      nQ[659] !== sw ||
      nQ[660] !== ss ||
      nQ[661] !== st ||
      nQ[662] !== aF ||
      nQ[663] !== un ||
      nQ[664] !== iq ||
      nQ[665] !== sx ||
      nQ[666] !== r8 ||
      nQ[667] !== rV ||
      nQ[668] !== ok ||
      nQ[669] !== se ||
      nQ[670] !== oX ||
      nQ[671] !== sr ||
      nQ[672] !== rH ||
      nQ[673] !== s9 ||
      nQ[674] !== sJ ||
      nQ[675] !== oB ||
      nQ[676] !== rf ||
      nQ[677] !== i$ ||
      nQ[678] !== sD ||
      nQ[679] !== o_ ||
      nQ[680] !== oS ||
      nQ[681] !== re ||
      nQ[682] !== rd ||
      nQ[683] !== ov ||
      nQ[684] !== ac ||
      nQ[685] !== iG ||
      nQ[686] !== i9 ||
      nQ[687] !== oA ||
      nQ[688] !== ox ||
      nQ[689] !== nL ||
      nQ[690] !== sH ||
      nQ[691] !== oo ||
      nQ[692] !== iJ ||
      nQ[693] !== o2 ||
      nQ[694] !== sf ||
      nQ[695] !== ul ||
      nQ[696] !== s6 ||
      nQ[697] !== s5 ||
      nQ[698] !== n9 ||
      nQ[699] !== oQ.getSignal ||
      nQ[700] !== iz ||
      nQ[701] !== iY ||
      nQ[702] !== rz ||
      nQ[703] !== aa ||
      nQ[704] !== nF
        ? ((nB = (e) => {
            if (!oB) return null
            let t = null == sf ? void 0 : (0, lh.x1)(sf, iJ.appTemplates.length)
            return (0, n.jsx)(tz.Y, {
              desktopHandoff: ok ? { onCopyLink: od, pluginName: lD(iJ) } : void 0,
              desktopOpenPluginId: oC,
              setUpOnWebHref: t,
              onSetUpOnWeb:
                null != t && !sr && ss
                  ? () => {
                      t.startsWith("/settings/plugins-settings/") ? ac(t) : (s1(), r7(t))
                    }
                  : void 0,
              isDesktopOnly: ok,
              isTemplate: i$,
              hostedPluginId: un,
              hideAuthoringActions: sD,
              primaryAction: sr && oX ? null : (e ?? nF),
              renderDisabledAction:
                "ordinary" === oK
                  ? (e) =>
                      (0, n.jsx)(ta, {
                        getSelectionSignal: oQ.getSignal,
                        account: ar,
                        hostId: aF,
                        userId: aa,
                        plugin: iJ.summary,
                        fallback: e,
                      })
                  : void 0,
              onHostedPluginDeleted: async () => {
                ;((0, eh.dz)({
                  queryClient: n9.queryClient,
                  hostId: aF,
                  pluginId: iJ.summary.id,
                  installed: !1,
                  enabled: !1,
                }),
                  await ac("/plugins", { replace: !0 }))
              },
              onDeleteSetup:
                null != i9 &&
                null != aa &&
                iG?.scope === "USER" &&
                iG.creatorAccountUserId === aa &&
                null != iR &&
                null != iY
                  ? () => {
                      l.e(734869)
                        .then(() => l("UpZK"))
                        .then((e) => {
                          let { DeleteSetupDialog: t } = e
                          n9.get(U.tT) === i9 &&
                            (0, H.qf)(n9, t, {
                              accountId: i9,
                              connectorId: iR,
                              name: lD(iJ),
                              userId: aa,
                              onDeleted: async () => {
                                await ac((0, eg.l$)(iY), { replace: !0 })
                              },
                            })
                        })
                    }
                  : void 0,
              planUpgradePlugin: iJ.summary,
              onEdit: re ? void 0 : uo,
              isLegacyEditLoading: !re && s9 && rl && (rd || rf),
              editDisabledTooltip: rx,
              isPreparingEdit: sJ,
              manageTo: ua,
              onManage: ui,
              onReport:
                s7 && null != s5 && null != s6
                  ? (e) => {
                      ;(0, H.qf)(n9, li, { returnFocusTo: e, pluginId: s6, name: lD(iJ), identity: s5 })
                    }
                  : void 0,
              onSettings: ur ? ui : void 0,
              incentiveTarget: {
                hostId: aF,
                isConnectionReady: iJ.apps.every((e) => {
                  let { id: t } = e
                  return sx.some((e) => e.id === t && e.isAccessible && e.isEnabled) && !r8(t)
                }),
                pluginName: lD(iJ),
                pluginIds: [iJ.summary.id, iJ.summary.remotePluginId, iJ.summary.shareContext?.remotePluginId],
              },
              blockedReason: rY,
              disabledReason: rH ? (iJ.summary.disabledReason ?? null) : null,
              hasMultipleConnectedAccounts: sw,
              hasWorkspace: st,
              installPhase: oA,
              installProgressPercent: ox,
              isInstallBlockedLoading: rV,
              isInstallLocked: null != sH,
              isEnabled: iJ.summary.enabled,
              isInstalled: iJ.summary.installed,
              isInstalledByDefault: (0, tK._)(iJ.summary),
              installPolicySource: iJ.summary.installPolicySource,
              isUninstalling: o_,
              isUpdatingEnabled: oS,
              launcher: ov,
              renderShareMenuItem:
                !sD && st && iq?.scope !== "GLOBAL" && "remote" === iJ.summary.source.type && null != un
                  ? (e) =>
                      (0, n.jsxs)(n.Fragment, {
                        children: [
                          nL,
                          (0, n.jsx)(tF.B, {
                            pluginId: un,
                            sharesRetryPluginId: e,
                            canonicalAppId: iR,
                            pluginDisplayName: lD(iJ),
                            ownership: iG ?? null,
                            shareContext: iJ.summary.shareContext,
                            isWorkspacePlugin: null != iq ? "WORKSPACE" === iq.scope : null != iJ.summary.shareContext,
                            shareUrl: oo,
                            sourceGizmoId: us ? (iz ?? void 0) : void 0,
                          }),
                        ],
                      })
                  : ul,
              onInstall: () => {
                o8(iJ, null)
              },
              onInstallIntent: o2,
              onEnable: () => {
                o5(iJ)
              },
              onTryInChat: () => {
                ;((0, tQ.zy)(n9, {
                  plugin: iJ.summary,
                  ...aw(),
                  target: r.CodexPluginClickTarget.CODEX_PLUGIN_CLICK_TARGET_TRY_IN_TASK,
                }),
                  o8(iJ, (0, ej.Dy)(iJ.summary.interface?.defaultPrompt)))
              },
              onUninstall: i$
                ? void 0
                : () => {
                    rz({
                      marketplaceAnalytics: { plugin: iJ.summary, ...aw() },
                      marketplaceName: iJ.marketplaceName,
                      pluginDisplayName: lD(iJ),
                      pluginId: iJ.summary.id,
                      pluginName: iJ.summary.name,
                      requestPluginId: (0, h.RQ)((0, eh.qA)(iJ)),
                    }).catch(lS)
                  },
            })
          }),
          (nQ[640] = ar),
          (nQ[641] = us),
          (nQ[642] = ur),
          (nQ[643] = s7),
          (nQ[644] = iR),
          (nQ[645] = oC),
          (nQ[646] = ua),
          (nQ[647] = oK),
          (nQ[648] = rx),
          (nQ[649] = rY),
          (nQ[650] = aw),
          (nQ[651] = o8),
          (nQ[652] = od),
          (nQ[653] = uo),
          (nQ[654] = o5),
          (nQ[655] = s1),
          (nQ[656] = ui),
          (nQ[657] = r7),
          (nQ[658] = rl),
          (nQ[659] = sw),
          (nQ[660] = ss),
          (nQ[661] = st),
          (nQ[662] = aF),
          (nQ[663] = un),
          (nQ[664] = iq),
          (nQ[665] = sx),
          (nQ[666] = r8),
          (nQ[667] = rV),
          (nQ[668] = ok),
          (nQ[669] = se),
          (nQ[670] = oX),
          (nQ[671] = sr),
          (nQ[672] = rH),
          (nQ[673] = s9),
          (nQ[674] = sJ),
          (nQ[675] = oB),
          (nQ[676] = rf),
          (nQ[677] = i$),
          (nQ[678] = sD),
          (nQ[679] = o_),
          (nQ[680] = oS),
          (nQ[681] = re),
          (nQ[682] = rd),
          (nQ[683] = ov),
          (nQ[684] = ac),
          (nQ[685] = iG),
          (nQ[686] = i9),
          (nQ[687] = oA),
          (nQ[688] = ox),
          (nQ[689] = nL),
          (nQ[690] = sH),
          (nQ[691] = oo),
          (nQ[692] = iJ),
          (nQ[693] = o2),
          (nQ[694] = sf),
          (nQ[695] = ul),
          (nQ[696] = s6),
          (nQ[697] = s5),
          (nQ[698] = n9),
          (nQ[699] = oQ.getSignal),
          (nQ[700] = iz),
          (nQ[701] = iY),
          (nQ[702] = rz),
          (nQ[703] = aa),
          (nQ[704] = nF),
          (nQ[705] = nB))
        : (nB = nQ[705])
      let uu = nB
      nQ[706] !== aF || nQ[707] !== nn
        ? ((n$ = (0, n.jsx)(v.G.HeaderToolbar, { children: (0, n.jsx)(tG.W, { hostId: aF, pluginTitle: nn }) })),
          (nQ[706] = aF),
          (nQ[707] = nn),
          (nQ[708] = n$))
        : (n$ = nQ[708])
      let ud = n$
      nQ[709] !== sm ||
      nQ[710] !== oj ||
      nQ[711] !== oC ||
      nQ[712] !== aw ||
      nQ[713] !== o8 ||
      nQ[714] !== si ||
      nQ[715] !== rV ||
      nQ[716] !== ok ||
      nQ[717] !== rK ||
      nQ[718] !== sn ||
      nQ[719] !== n9
        ? ((nV = (e, t) => {
            let l =
              void 0 === t
                ? {
                    isBlocked: (sn && !si && null == sm) || rK || rV || (ok && null == oC),
                    blockedTooltip: void 0,
                    onActivatePrompt: (t, l, n) => {
                      if (ok) {
                        if (null == oC) return
                        ;((0, tQ.zy)(n9, {
                          plugin: e.summary,
                          position: l,
                          ...aw(),
                          target: r.CodexPluginClickTarget.CODEX_PLUGIN_CLICK_TARGET_STARTER_PROMPT,
                        }),
                          (0, u.Xb)()
                            ? ab(!0)
                            : (0, $.PQ)({
                                disposition: "current-tab",
                                event: n,
                                href: new URL(oj, window.location.origin).href,
                                initiator: "open_in_browser_bridge",
                              }))
                        return
                      }
                      o8(e, t, l)
                    },
                  }
                : t
            return {
              isPromptInstallBlocked: l.isBlocked,
              promptBlockedTooltipOverride: l.blockedTooltip,
              onActivatePrompt: l.onActivatePrompt,
            }
          }),
          (nQ[709] = sm),
          (nQ[710] = oj),
          (nQ[711] = oC),
          (nQ[712] = aw),
          (nQ[713] = o8),
          (nQ[714] = si),
          (nQ[715] = rV),
          (nQ[716] = ok),
          (nQ[717] = rK),
          (nQ[718] = sn),
          (nQ[719] = n9),
          (nQ[720] = nV))
        : (nV = nQ[720])
      let uc = nV,
        up = aI?.kind === "add",
        ug = aI?.kind === "reauth",
        um = ug ? aI.linkId : void 0
      nQ[721] !== ib ||
      nQ[722] !== aG ||
      nQ[723] !== iU ||
      nQ[724] !== rO ||
      nQ[725] !== i3 ||
      nQ[726] !== rD ||
      nQ[727] !== rq ||
      nQ[728] !== rU ||
      nQ[729] !== ai ||
      nQ[730] !== ap ||
      nQ[731] !== rN
        ? ((nH = (e) =>
            (0, n.jsx)(tv.B, {
              app: e,
              appRestriction: rD,
              errorMessage: rq.error?.message ?? null,
              isConfigPending: iU,
              isLoading: rq.isLoading,
              onOpenChange: (e) => {
                e || af(null)
              },
              onSetAppEnabled: rU,
              showEnableToggle: (!aG || null == ai) && i3 && !0,
              onTryInChat: (e) => {
                rO(e.id) ||
                  ap({
                    activeProject: ib,
                    prefillPrompt: `[@${e.name}](${(0, G.b4)((0, F.nw)(e.id))})`,
                    startInSidebar: !0,
                  })
              },
              tools: rq.data?.tools ?? [],
              events: rq.data?.events ?? [],
              updatingAppId: rN,
            })),
          (nQ[721] = ib),
          (nQ[722] = aG),
          (nQ[723] = iU),
          (nQ[724] = rO),
          (nQ[725] = i3),
          (nQ[726] = rD),
          (nQ[727] = rq),
          (nQ[728] = rU),
          (nQ[729] = ai),
          (nQ[730] = ap),
          (nQ[731] = rN),
          (nQ[732] = nH))
        : (nH = nQ[732])
      let uh = nH
      nQ[733] !== aI ||
      nQ[734] !== an ||
      nQ[735] !== s_ ||
      nQ[736] !== sM ||
      nQ[737] !== rQ ||
      nQ[738] !== us ||
      nQ[739] !== of ||
      nQ[740] !== iR ||
      nQ[741] !== rZ ||
      nQ[742] !== o6 ||
      nQ[743] !== r0 ||
      nQ[744] !== r2 ||
      nQ[745] !== r1 ||
      nQ[746] !== s2 ||
      nQ[747] !== om ||
      nQ[748] !== rx ||
      nQ[749] !== iN ||
      nQ[750] !== rY ||
      nQ[751] !== ot ||
      nQ[752] !== aw ||
      nQ[753] !== uc ||
      nQ[754] !== r4 ||
      nQ[755] !== r3 ||
      nQ[756] !== r5 ||
      nQ[757] !== od ||
      nQ[758] !== uo ||
      nQ[759] !== r6 ||
      nQ[760] !== s1 ||
      nQ[761] !== r7 ||
      nQ[762] !== o9 ||
      nQ[763] !== aL ||
      nQ[764] !== ud ||
      nQ[765] !== aF ||
      nQ[766] !== iq ||
      nQ[767] !== sA ||
      nQ[768] !== sx ||
      nQ[769] !== ob ||
      nQ[770] !== oy ||
      nQ[771] !== at ||
      nQ[772] !== sX ||
      nQ[773] !== am ||
      nQ[774] !== up ||
      nQ[775] !== iU ||
      nQ[776] !== r8 ||
      nQ[777] !== r9 ||
      nQ[778] !== sL ||
      nQ[779] !== oe ||
      nQ[780] !== ok ||
      nQ[781] !== ay ||
      nQ[782] !== rO ||
      nQ[783] !== oP ||
      nQ[784] !== iB ||
      nQ[785] !== se ||
      nQ[786] !== sr ||
      nQ[787] !== id ||
      nQ[788] !== sJ ||
      !1 !== nQ[789] ||
      nQ[790] !== oB ||
      nQ[791] !== ug ||
      nQ[792] !== i$ ||
      nQ[793] !== o_ ||
      nQ[794] !== oS ||
      nQ[795] !== iV ||
      nQ[796] !== re ||
      nQ[797] !== iL ||
      nQ[798] !== ae.search ||
      nQ[799] !== rX ||
      nQ[800] !== iI ||
      nQ[801] !== ac ||
      nQ[802] !== iG ||
      nQ[803] !== nG ||
      nQ[804] !== oW ||
      nQ[805] !== sB ||
      nQ[806] !== iW ||
      nQ[807] !== oo ||
      nQ[808] !== iJ ||
      nQ[809] !== n8 ||
      nQ[810] !== um ||
      nQ[811] !== i1 ||
      nQ[812] !== sE ||
      nQ[813] !== sZ ||
      nQ[814] !== uh ||
      nQ[815] !== uu ||
      nQ[816] !== o3 ||
      nQ[817] !== n9 ||
      nQ[818] !== lg ||
      nQ[819] !== iX ||
      nQ[820] !== rU ||
      nQ[821] !== ag ||
      nQ[822] !== aK ||
      nQ[823] !== sC ||
      nQ[824] !== r_ ||
      nQ[825] !== iz ||
      nQ[826] !== ol ||
      nQ[827] !== sW ||
      nQ[828] !== rN ||
      nQ[829] !== aa ||
      nQ[830] !== oz
        ? ((nY = (e, t) =>
            (0, n.jsxs)("div", {
              className: "flex h-full min-h-0 flex-col text-base",
              children: [
                null,
                ok && null != iJ
                  ? (0, n.jsx)(tW.o, { onCopyLink: od, onOpenChange: ab, open: ay, pluginName: lD(iJ) })
                  : null,
                "page" === n8 &&
                  (0, n.jsxs)(n.Fragment, {
                    children: [
                      (0, n.jsx)(x.bn, { contentInset: "default" }),
                      (0, n.jsx)(K.Q, { title: om }),
                      null,
                      (0, n.jsx)(n.Fragment, {
                        children: (0, n.jsx)(v.G.Header, { desktopPlacement: "titlebar", children: ud }),
                      }),
                    ],
                  }),
                (0, n.jsx)("div", {
                  className: "flex min-h-0 flex-1 flex-col overflow-hidden",
                  children: oB
                    ? (0, n.jsx)(tH.o, {
                        presentation: n8,
                        loadsCatalogMetadata: iL,
                        appToolsDialog: null == lg ? void 0 : { app: lg, render: uh },
                        actions: uu(nG ?? e?.header),
                        newSetupAction: e?.row,
                        banner: r_
                          ? (0, n.jsx)(t4, {
                              accountAndPlugin: `${an}:${iq.id}`,
                              onEdit: re
                                ? () => {
                                    let e = (0, I.Rr)((0, eg.Ct)({ pluginId: iq.id, browseSearch: ae.search }))
                                    ac({ ...e, pathname: `${e.pathname}/edit` })
                                  }
                                : uo,
                              editDisabledTooltip: re ? void 0 : rx,
                              isLoadingEdit: !re && sJ,
                              shareAction:
                                us && null != iJ.summary.remotePluginId && null != iz
                                  ? (0, n.jsx)(tF.B, {
                                      variant: "banner",
                                      pluginId: iJ.summary.remotePluginId,
                                      pluginDisplayName: lD(iJ),
                                      ownership: iG,
                                      shareContext: iJ.summary.shareContext,
                                      isWorkspacePlugin: !0,
                                      shareUrl: oo,
                                      sourceGizmoId: iz,
                                    })
                                  : void 0,
                            })
                          : void 0,
                        apps: sx,
                        canonicalAppId: iR,
                        isPersonalAccount: se,
                        isPublicTemplate: !1,
                        isTemplate: i$,
                        isV2Template: iV,
                        appConnections: s_,
                        appInstallBlockedReasonsById: sM,
                        browserExtensions: of,
                        connectedAccounts: {
                          isConnectorSetupReady: aL && !oP && !sr,
                          accountId: an,
                          isAppConnectPending: r8,
                          isAppReauthPending: r9,
                          onLastAccountDisconnected: sZ,
                          pendingConnection:
                            null != aI && r8(aI.appId, { kind: "apps-tab", reauthLinkId: um }) ? aI : null,
                          userId: aa,
                          onConnectAccount: async (e, t) => {
                            if (!rO(e.id)) {
                              av(t)
                              try {
                                await r5(e, {
                                  appConnectOptions: t.appConnectOptions,
                                  addAccountAttempt: t.addAccountAttempt,
                                  forceInApp: !0,
                                  isAddingAccount: "add" === t.kind,
                                  hasExistingAccount: t.hasExistingAccount,
                                  reauthLinkId: "reauth" === t.kind ? t.linkId : void 0,
                                  mustShowInstallationInterstitial: iJ.summary.mustShowInstallationInterstitial,
                                })
                              } catch (e) {
                                if ((av(null), e instanceof DOMException && "AbortError" === e.name)) return
                                n9.get(Y.Id).warning((0, _.S4)(at))
                              }
                            }
                          },
                        },
                        effectiveConfig: iN,
                        settings: (0, n.jsx)(lm.x, { plugin: iJ, hostId: aF }),
                        installedSkills: oy.installedSkills,
                        hostId: aF,
                        installBlockedReason: rY,
                        isConfigPending: iU,
                        ...uc(iJ, t),
                        isAppConnectPending: r8,
                        updatingAppId: s2.isPending ? s2.variables.id : rN,
                        isUpdatingEnabled: oS,
                        isUninstalling: o_,
                        onInstallApp: o6,
                        onOpenAppTools: (e) => {
                          rO(e.id) || af(e.id)
                        },
                        onDisconnectApp: async (e) => {
                          await s2.mutateAsync(e)
                        },
                        onOpenPluginSettingsUrl: (e) => {
                          e.startsWith("/settings/plugins-settings/") ? ac(e) : r7(e)
                        },
                        canManageTemplates: !sr,
                        hideTemplateBadge: sr && "GLOBAL" === iW,
                        serviceAppTemplates: iX,
                        onManageApps: s1,
                        onOpenHooksSettings: () => {
                          ;(0, th.h)({
                            hostId: aF,
                            navigate: ac,
                            section: (0, ty.Rf)({ hostId: aF, pluginId: iJ.summary.id, source: "plugin" }),
                            setSelectedHostId: ag,
                          })
                        },
                        onTrustAllHooks: () => {
                          sW.mutate(sB.map(l_))
                        },
                        onSetAppEnabled: rU,
                        onSkillsUpdated: iI,
                        mcpServers: i$ ? [] : ob,
                        showInPluginAppList: sC,
                        onOpenMcpSettings: () => {
                          ;(ag(aF), ac("/settings/mcp-settings"))
                        },
                        onToggleMcpServerEnabled: (e, t) => {
                          o9(e, t)
                        },
                        plugin: { ...iJ, appTemplates: sA },
                        pluginScope: iq?.scope,
                        scheduledTasks:
                          null == o3
                            ? void 0
                            : {
                                items: o3.templates,
                                onSetUpTemplate: (e) => {
                                  ac("/automations?automationMode=create", {
                                    state: { pluginId: o3.plugin.id, template: e },
                                  })
                                },
                              },
                        hooksNeedingReviewCount: sB.length,
                        state: "ready",
                        unavailableSkills: oy.unavailableSkills,
                      })
                    : "error" === oz
                      ? (0, n.jsx)(tH.o, { errorMessage: oW, state: "error" })
                      : "loading" === oz
                        ? (0, n.jsx)(tH.o, {
                            state: "loading",
                            plugin: iB || !sL || aK || null != oW ? null : iJ,
                            presentation: n8,
                          })
                        : (0, n.jsx)(tH.o, {
                            state: "missing",
                            description: id ? (0, n.jsx)(b.A, { ...lv.missingFromCurrentMarketplaces }) : void 0,
                          }),
                }),
                (0, n.jsx)(eb.Z, {
                  app: oe ? null : r0,
                  appConnectOptions: r1,
                  hostId: aF,
                  isAddingAccount: up && aI.appId === r0?.id,
                  hasExistingAccount: aI?.appId === r0?.id && aI?.hasExistingAccount === !0,
                  isReconnecting: ug || (r0?.isAccessible === !0 && !up),
                  reauthLinkId: um,
                  onOpenChange: (e) => {
                    e ||
                      (ol(),
                      null != r0 &&
                        aI?.addAccountAttempt != null &&
                        (0, k.gJ)(n9, { accountId: an, appId: r0.id, hostId: aF, userId: aa }, aI.addAccountAttempt.id),
                      rZ())
                  },
                  getOAuthResumeContext: () => ({
                    returnTo: r1?.redirectAfter,
                    resumeTarget: { kind: "apps-tab", reauthLinkId: um, addAccountAttempt: aI?.addAccountAttempt },
                  }),
                  onUserDismissed: () => {
                    oe || rX(ot(), "CHATGPT_PLUGIN_ACTION_RESULT_CANCELLED")
                  },
                  installAttemptId: r2?.installAttemptId,
                  onConnectStarted: () => {
                    let e = ot()
                    if (null != e && null != r0 && !oe)
                      return (
                        e.context.requiredAppAnalytics?.terminalResult === "failure" &&
                          ((e.context = rQ(r0, e.context)), (e.pending = !0)),
                        e.context.installAttemptId
                      )
                  },
                  onOAuthStarted: (e) => {
                    let t = ol()
                    oe || r4({ ...e, marketplaceAnalytics: t, returnTo: r1?.redirectAfter, appConnectOptions: r1 })
                  },
                  onExternalConnectStarted: () => {
                    ;(ol(), null == r0 || oe || r6(r0, { kind: "apps-tab", reauthLinkId: um }))
                  },
                  onConnectFailed: (e) => {
                    r2?.chatgpt != null
                      ? rX(ot(), "CHATGPT_PLUGIN_ACTION_RESULT_FAILURE", e)
                      : (ol(),
                        null != iJ &&
                          null != r0 &&
                          (0, tQ.v6)(n9, {
                            action: o.CodexPluginActionType.CODEX_PLUGIN_ACTION_TYPE_CONNECT_CONNECTOR,
                            connectorId: r0.id,
                            errorType: e,
                            plugin: iJ.summary,
                            result: o.CodexPluginActionResult.CODEX_PLUGIN_ACTION_RESULT_FAILURE,
                            ...(r2 ?? aw()),
                          }))
                  },
                  onConnected: async (e) => {
                    ;(rX(ot(), "CHATGPT_PLUGIN_ACTION_RESULT_SUCCESS", void 0, e),
                      null != r0 && r3(r0.id, { kind: "apps-tab", reauthLinkId: um }),
                      null != iJ &&
                        null != r0 &&
                        r2?.chatgpt == null &&
                        (0, tQ.v6)(n9, {
                          action: o.CodexPluginActionType.CODEX_PLUGIN_ACTION_TYPE_CONNECT_CONNECTOR,
                          connectorId: r0.id,
                          plugin: iJ.summary,
                          result: o.CodexPluginActionResult.CODEX_PLUGIN_ACTION_RESULT_SUCCESS,
                          ...(r2 ?? aw()),
                        }))
                    let t = Promise.all([
                      sE(),
                      lq({ invalidateQueriesAndBroadcast: am, refetchPluginDetail: i1 }),
                      sX(),
                    ])
                    if (r1?.redirectAfter != null) {
                      ;(await t, (0, S.N)(r1))
                      return
                    }
                    t.catch(lA)
                  },
                }),
              ],
            })),
          (nQ[733] = aI),
          (nQ[734] = an),
          (nQ[735] = s_),
          (nQ[736] = sM),
          (nQ[737] = rQ),
          (nQ[738] = us),
          (nQ[739] = of),
          (nQ[740] = iR),
          (nQ[741] = rZ),
          (nQ[742] = o6),
          (nQ[743] = r0),
          (nQ[744] = r2),
          (nQ[745] = r1),
          (nQ[746] = s2),
          (nQ[747] = om),
          (nQ[748] = rx),
          (nQ[749] = iN),
          (nQ[750] = rY),
          (nQ[751] = ot),
          (nQ[752] = aw),
          (nQ[753] = uc),
          (nQ[754] = r4),
          (nQ[755] = r3),
          (nQ[756] = r5),
          (nQ[757] = od),
          (nQ[758] = uo),
          (nQ[759] = r6),
          (nQ[760] = s1),
          (nQ[761] = r7),
          (nQ[762] = o9),
          (nQ[763] = aL),
          (nQ[764] = ud),
          (nQ[765] = aF),
          (nQ[766] = iq),
          (nQ[767] = sA),
          (nQ[768] = sx),
          (nQ[769] = ob),
          (nQ[770] = oy),
          (nQ[771] = at),
          (nQ[772] = sX),
          (nQ[773] = am),
          (nQ[774] = up),
          (nQ[775] = iU),
          (nQ[776] = r8),
          (nQ[777] = r9),
          (nQ[778] = sL),
          (nQ[779] = oe),
          (nQ[780] = ok),
          (nQ[781] = ay),
          (nQ[782] = rO),
          (nQ[783] = oP),
          (nQ[784] = iB),
          (nQ[785] = se),
          (nQ[786] = sr),
          (nQ[787] = id),
          (nQ[788] = sJ),
          (nQ[789] = !1),
          (nQ[790] = oB),
          (nQ[791] = ug),
          (nQ[792] = i$),
          (nQ[793] = o_),
          (nQ[794] = oS),
          (nQ[795] = iV),
          (nQ[796] = re),
          (nQ[797] = iL),
          (nQ[798] = ae.search),
          (nQ[799] = rX),
          (nQ[800] = iI),
          (nQ[801] = ac),
          (nQ[802] = iG),
          (nQ[803] = nG),
          (nQ[804] = oW),
          (nQ[805] = sB),
          (nQ[806] = iW),
          (nQ[807] = oo),
          (nQ[808] = iJ),
          (nQ[809] = n8),
          (nQ[810] = um),
          (nQ[811] = i1),
          (nQ[812] = sE),
          (nQ[813] = sZ),
          (nQ[814] = uh),
          (nQ[815] = uu),
          (nQ[816] = o3),
          (nQ[817] = n9),
          (nQ[818] = lg),
          (nQ[819] = iX),
          (nQ[820] = rU),
          (nQ[821] = ag),
          (nQ[822] = aK),
          (nQ[823] = sC),
          (nQ[824] = r_),
          (nQ[825] = iz),
          (nQ[826] = ol),
          (nQ[827] = sW),
          (nQ[828] = rN),
          (nQ[829] = aa),
          (nQ[830] = oz),
          (nQ[831] = nY))
        : (nY = nQ[831])
      let uf = nY
      nQ[832] !== an ||
      nQ[833] !== aw ||
      nQ[834] !== oZ ||
      nQ[835] !== aF ||
      nQ[836] !== sx ||
      nQ[837] !== sr ||
      nQ[838] !== oB ||
      nQ[839] !== o0 ||
      nQ[840] !== sI ||
      nQ[841] !== sb ||
      nQ[842] !== o1 ||
      nQ[843] !== iJ ||
      nQ[844] !== sf ||
      nQ[845] !== uf ||
      nQ[846] !== n9 ||
      nQ[847] !== ap ||
      nQ[848] !== aa
        ? ((nK = (e) =>
            sr && oB
              ? (0, n.jsx)(
                  eT,
                  {
                    canTry: oZ,
                    canSetUp: null != e,
                    showUnavailableReason: !oZ && null != iJ.summary.disabledReason,
                    templateName: lD(iJ),
                    icon: (function (e, t) {
                      let { logoPath: l, logoDarkPath: a } = (0, eh.zY)(e, 1 === t.length ? t[0] : void 0)
                      return (0, n.jsx)(W.R, {
                        alt: "",
                        className: "size-12 object-contain",
                        logoUrl: l,
                        logoDarkUrl: a,
                        fallback: (0, n.jsx)(en.A, { className: "size-6 text-secondary" }),
                      })
                    })(iJ.summary, sx),
                    inventory: sI,
                    instances: o0,
                    metadata: o1.data,
                    isMetadataPending: o1.isPending,
                    readInventory: () => n9.get(eC.fA, sb),
                    onPromptClick: (e) =>
                      (0, tQ.zy)(n9, {
                        plugin: iJ.summary,
                        position: e,
                        ...aw(),
                        target: r.CodexPluginClickTarget.CODEX_PLUGIN_CLICK_TARGET_STARTER_PROMPT,
                      }),
                    startNewConversation: ap,
                    children: (t) => uf(e, t),
                  },
                  JSON.stringify([aF, an, aa, sf]),
                )
              : uf(e)),
          (nQ[832] = an),
          (nQ[833] = aw),
          (nQ[834] = oZ),
          (nQ[835] = aF),
          (nQ[836] = sx),
          (nQ[837] = sr),
          (nQ[838] = oB),
          (nQ[839] = o0),
          (nQ[840] = sI),
          (nQ[841] = sb),
          (nQ[842] = o1),
          (nQ[843] = iJ),
          (nQ[844] = sf),
          (nQ[845] = uf),
          (nQ[846] = n9),
          (nQ[847] = ap),
          (nQ[848] = aa),
          (nQ[849] = nK))
        : (nK = nQ[849])
      let uy = nK
      return (
        nQ[850] !== nW || nQ[851] !== uy
          ? ((nJ = (0, n.jsx)(ex, { options: nW, children: uy })), (nQ[850] = nW), (nQ[851] = uy), (nQ[852] = nJ))
          : (nJ = nQ[852]),
        nJ
      )
    }
    function lA(e) {
      tk.v.error("Failed to refresh plugin details after app connect", { safe: {}, sensitive: { error: e } })
    }
    function l_(e) {
      return { key: e.key, trustedHash: e.currentHash }
    }
    function lS() {}
    function lk(e) {
      tk.v.error("Failed to refresh apps after plugin install", { safe: {}, sensitive: { error: e } })
    }
    function lw(e) {
      return e.pluginId
    }
    function lC(e) {
      return null != e
    }
    function lj(e) {
      return (0, j.$)(e.id) === tC.m || "connector_openai_pages" === e.id
    }
    function lP() {
      return !1
    }
    function lT() {
      return !0
    }
    function lE(e) {
      return "workspace" === e.principal_type
    }
    function lM(e) {
      let { id: t } = e
      return t
    }
    function lU() {
      return !1
    }
    function lN() {}
    function lR(e) {
      return "rejected" === e.status
    }
    function lO(e) {
      return ez.CodexRequest.safeDelete("/aip/connectors/links", {
        surface: "plugin_details",
        requestBody: { connector_id: e.id },
        additionalHeaders: { [_.ok]: (0, _.MR)() },
      })
    }
    function lL() {
      let e,
        t,
        l,
        a,
        s,
        r,
        o = (0, i.c)(17),
        u = (0, I.zy)()
      if (o[0] !== u.pathname || o[1] !== u.search) {
        let n = new URLSearchParams(u.search)
        ;(n.set("breadcrumb", "settings"),
          (e = I.C5),
          (a = !0),
          o[6] !== u.pathname
            ? ((t = u.pathname.replace("/skills/manage/plugins/", "/plugins/")), (o[6] = u.pathname), (o[7] = t))
            : (t = o[7]),
          (l = n.toString()),
          (o[0] = u.pathname),
          (o[1] = u.search),
          (o[2] = e),
          (o[3] = t),
          (o[4] = l),
          (o[5] = a))
      } else ((e = o[2]), (t = o[3]), (l = o[4]), (a = o[5]))
      return (
        o[8] !== u.hash || o[9] !== t || o[10] !== l
          ? ((s = { pathname: t, search: l, hash: u.hash }), (o[8] = u.hash), (o[9] = t), (o[10] = l), (o[11] = s))
          : (s = o[11]),
        o[12] !== e || o[13] !== u.state || o[14] !== a || o[15] !== s
          ? ((r = (0, n.jsx)(e, { replace: a, to: s, state: u.state })),
            (o[12] = e),
            (o[13] = u.state),
            (o[14] = a),
            (o[15] = s),
            (o[16] = r))
          : (r = o[16]),
        r
      )
    }
    function lD(e) {
      return e.summary.interface?.displayName ?? e.summary.name
    }
    async function lq({ invalidateQueriesAndBroadcast: e, refetchPluginDetail: t }) {
      ;(await e(eh.qw), await t?.())
    }
  },
  R4kT(e, t, l) {
    var n = l("G5p6")
    l.d(
      t,
      {},
      {
        b: function (e, t) {
          return (0, n.I)(e) && !0 === t
        },
      },
    )
  },
  Sqyk(e, t, l) {
    var n = l("lSdY"),
      a = l("T8X0"),
      i = l("qixt")
    l.d(
      t,
      {},
      {
        F: function (e, t) {
          if (!e.get(i.e2)) return
          let l = e.get(a.uI)
          if (null != l)
            return {
              productExperience:
                "chat" === l ? n.b.CHATGPT_PRODUCT_EXPERIENCE_CHAT : n.b.CHATGPT_PRODUCT_EXPERIENCE_WORK,
              surface: t,
            }
        },
      },
    )
  },
  r1BE(e, t, l) {
    var n = l("alUj"),
      a = l("niyd"),
      i = l("on57"),
      s = l("fo2r"),
      r = l("meUz"),
      o = l("Uokk"),
      u = l("To5n"),
      d = l("KJ1J"),
      c = l("hOO0"),
      p = l("ygO2"),
      g = l("OXR4"),
      m = l("Maf6"),
      h = l("Wv1R"),
      f = l("rdAJ"),
      y = l("BSnr"),
      b = l("fnPc"),
      I = l("AWNZ"),
      v = l("ZEx5"),
      x = l("oszP"),
      A = l("tlx5")
    function _(e) {
      return { identity: { connectorId: (0, c.$)(e.id) }, name: e.name }
    }
    let S = "not-has-[:is(a,button,input,[role=alert])]:hidden"
    function k(e) {
      let t,
        l,
        s,
        r,
        u = (0, a.c)(8),
        { views: d } = e
      if (
        (u[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, i.A)("contents", S)), (u[0] = t)) : (t = u[0]),
        u[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, n.jsx)(o.A, { id: "plugins.detail.settings.title", defaultMessage: "Settings" })), (u[1] = l))
          : (l = u[1]),
        u[2] !== d)
      ) {
        let e
        ;(u[4] !== d.length
          ? ((e = (e) =>
              "updateTool" in e
                ? (0, n.jsxs)(
                    y.X,
                    {
                      className: S,
                      children: [
                        d.length > 1 && (0, n.jsx)(y.X.Header, { title: (0, n.jsx)("h3", { children: e.title }) }),
                        (0, n.jsx)(m.$, { view: e }),
                      ],
                    },
                    `${e.server}:${e.readTool}`,
                  )
                : (0, n.jsx)(
                    v.t,
                    { children: (0, n.jsx)(I.ic, { label: e.title, control: (0, n.jsx)(w, { view: e }) }) },
                    `${e.server}:${e.tool.name}`,
                  )),
            (u[4] = d.length),
            (u[5] = e))
          : (e = u[5]),
          (s = d.map(e)),
          (u[2] = d),
          (u[3] = s))
      } else s = u[3]
      return (
        u[6] !== s
          ? ((r = (0, n.jsx)("div", {
              className: t,
              children: (0, n.jsx)(g.J, { id: "plugin-settings", title: l, children: s }),
            })),
            (u[6] = s),
            (u[7] = r))
          : (r = u[7]),
        r
      )
    }
    function w(e) {
      let t,
        l,
        i,
        s,
        d = (0, a.c)(12),
        { view: c } = e,
        g = (0, u.Zp)(),
        { setSelectedHostId: m } = (0, b.D8)()
      d[0] !== c.server || d[1] !== c.tool.name
        ? ((t = (0, r.i_$)(c.server, c.tool.name)), (d[0] = c.server), (d[1] = c.tool.name), (d[2] = t))
        : (t = d[2])
      let h = t,
        f = (0, u.$P)(h)
      return (
        d[3] !== g || d[4] !== m || d[5] !== h || d[6] !== c.hostId
          ? ((l = (e) =>
              (0, A.y)(e, () => {
                ;(m(c.hostId), g(h, { state: { initialHostId: c.hostId, returnToPreviousHistoryEntry: !0 } }))
              })),
            (d[3] = g),
            (d[4] = m),
            (d[5] = h),
            (d[6] = c.hostId),
            (d[7] = l))
          : (l = d[7]),
        d[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, n.jsx)(o.A, { id: "plugins.detail.settings.open", defaultMessage: "Open settings" })), (d[8] = i))
          : (i = d[8]),
        d[9] !== f || d[10] !== l
          ? ((s = (0, n.jsx)(p.z, { color: "secondary", href: f, onClick: l, children: i })),
            (d[9] = f),
            (d[10] = l),
            (d[11] = s))
          : (s = d[11]),
        s
      )
    }
    l.d(
      t,
      {},
      {
        x: function (e) {
          let t,
            l,
            i,
            r,
            o,
            u,
            c = (0, a.c)(20),
            { plugin: p, hostId: g } = e,
            m = (0, s._U)(h.v7, g)
          if (!p.summary.installed) return null
          if (c[0] !== p.mcpServers || c[1] !== p.summary.id || c[2] !== m) {
            let e
            ;(c[4] !== p.mcpServers || c[5] !== p.summary.id
              ? ((e = (e) => {
                  if ("readTool" in e) return "app-server" === e.transport.type && e.pluginId === p.summary.id
                  let t = e.hostedPluginId ?? e.pluginId
                  if (void 0 !== t) return t === p.summary.id
                  if ((0, d.fI)(e.server)) return !1
                  let l = (0, x.LF)(e.server)
                  return p.mcpServers.some((e) => (0, x.LF)(e) === l)
                }),
                (c[4] = p.mcpServers),
                (c[5] = p.summary.id),
                (c[6] = e))
              : (e = c[6]),
              (t = m.filter(e)),
              (c[0] = p.mcpServers),
              (c[1] = p.summary.id),
              (c[2] = m),
              (c[3] = t))
          } else t = c[3]
          let y = t
          return (
            c[7] !== y ? ((l = y.length > 0 && (0, n.jsx)(k, { views: y })), (c[7] = y), (c[8] = l)) : (l = c[8]),
            c[9] !== g || c[10] !== p.summary.id
              ? ((i = { hostId: g, pluginId: p.summary.id }), (c[9] = g), (c[10] = p.summary.id), (c[11] = i))
              : (i = c[11]),
            c[12] !== p.apps ? ((r = p.apps.map(_)), (c[12] = p.apps), (c[13] = r)) : (r = c[13]),
            c[14] !== i || c[15] !== r
              ? ((o = (0, n.jsx)(f.W, { plugin: i, servers: r })), (c[14] = i), (c[15] = r), (c[16] = o))
              : (o = c[16]),
            c[17] !== l || c[18] !== o
              ? ((u = (0, n.jsxs)(n.Fragment, { children: [l, o] })), (c[17] = l), (c[18] = o), (c[19] = u))
              : (u = c[19]),
            u
          )
        },
      },
    )
  },
  YuLS(e, t, l) {
    function n(e) {
      return e
    }
    l.d(
      t,
      {},
      {
        Ab: function ({ pluginShareUrl: e, shareContext: t, savedShareUrl: l, configuredShareUrl: a }) {
          let i = e ?? t?.shareUrl ?? l ?? a
          return null == i ? null : n(i)
        },
        JI: async function ({ pluginPath: e, remotePluginId: t, savePluginShare: l }) {
          let a = await l(
            null == t ? { pluginPath: e, discoverability: "PRIVATE" } : { pluginPath: e, remotePluginId: t },
          )
          return { ...a, shareUrl: n(a.shareUrl) }
        },
        T9: n,
        VZ: function ({ initialShare: e, saveShare: t }) {
          let l = e,
            n = null,
            a = async () =>
              l?.shareUrl != null
                ? { ...l, shareUrl: l.shareUrl }
                : (null == n &&
                    (n = t(l?.remotePluginId ?? null)
                      .then((e) => {
                        let t = {
                          canPublishToWorkspace: !0 === e.canPublishToWorkspace,
                          remotePluginId: e.remotePluginId,
                          sharePrincipals: l?.sharePrincipals ?? null,
                          shareUrl: e.shareUrl,
                        }
                        return ((l = t), t)
                      })
                      .finally(() => {
                        n = null
                      })),
                  n)
          return {
            getCurrentShare: () => l,
            getOrCreateShare: a,
            saveShareTargets: async (e, t) => {
              let n = await a(),
                i = await t(n.remotePluginId, e)
              return ((l = { ...n, sharePrincipals: i }), i)
            },
          }
        },
      },
    )
  },
  sPQc(e, t, l) {
    var n = l("alUj"),
      a = l("niyd"),
      i = l("Wyro"),
      s = l.n(i),
      r = l("fo2r"),
      o = l("Uokk"),
      u = l("OiCI"),
      d = l("SlNh"),
      c = l("eo3l"),
      p = l("Buqh")
    function g(e) {
      let t,
        l,
        i,
        s = (0, a.c)(7),
        { categorySlug: u, hostId: c } = e
      s[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { enabled: !1 }), (s[0] = t)) : (t = s[0])
      let { data: g } = (0, r._U)(p.M, c, t)
      s[1] !== u || s[2] !== g
        ? ((l =
            null == g
              ? void 0
              : (0, d.jq)(g.plugins).find((e) => {
                  let { value: t } = e
                  return u === `plugins-marketplace-${encodeURIComponent(t)}`
                })),
          (s[1] = u),
          (s[2] = g),
          (s[3] = l))
        : (l = s[3])
      let m = l
      if (null == m) {
        let e
        return (
          s[4] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(o.A, { id: "plugins.category.marketplace", defaultMessage: "Marketplace" })), (s[4] = e))
            : (e = s[4]),
          e
        )
      }
      let h = null == m.subLabel ? m.label : `${m.label} \xb7 ${m.subLabel}`
      return (s[5] !== h ? ((i = (0, n.jsx)(n.Fragment, { children: h })), (s[5] = h), (s[6] = i)) : (i = s[6]), i)
    }
    l.d(
      t,
      {},
      {
        E: function (e) {
          let t,
            l,
            i,
            d = (0, a.c)(17),
            { categorySlug: p, hostId: m } = e,
            h = (0, r.Ul)(u.vh)
          d[0] !== h || d[1] !== p || d[2] !== m
            ? ((t = { accountId: h, categorySlug: p, hostId: m }), (d[0] = h), (d[1] = p), (d[2] = m), (d[3] = t))
            : (t = d[3])
          let { data: f } = (0, r._U)(c.z, t)
          if ("plugins-created-by-you" === p) {
            let e
            return (
              d[4] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, n.jsx)(o.A, {
                    id: "skills.appsPage.section.createdByYou",
                    defaultMessage: "Created by you",
                  })),
                  (d[4] = e))
                : (e = d[4]),
              e
            )
          }
          if ("plugins-shared-with-you" === p) {
            let e
            return (
              d[5] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, n.jsx)(o.A, {
                    id: "skills.appsPage.section.sharedWithYou",
                    defaultMessage: "Shared with you",
                  })),
                  (d[5] = e))
                : (e = d[5]),
              e
            )
          }
          if (p.startsWith("plugins-marketplace-")) {
            let e
            return (
              d[6] !== p || d[7] !== m
                ? ((e = (0, n.jsx)(g, { categorySlug: p, hostId: m })), (d[6] = p), (d[7] = m), (d[8] = e))
                : (e = d[8]),
              e
            )
          }
          if (null != f) {
            let e
            return (
              d[9] !== f.title
                ? ((e = (0, n.jsx)(n.Fragment, { children: f.title })), (d[9] = f.title), (d[10] = e))
                : (e = d[10]),
              e
            )
          }
          if ("featured" === p) {
            let e
            return (
              d[11] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, n.jsx)(o.A, { id: "plugins.category.popular", defaultMessage: "Popular" })), (d[11] = e))
                : (e = d[11]),
              e
            )
          }
          if ("education-and-research" === p) {
            let e
            return (
              d[12] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, n.jsx)(o.A, { id: "plugins.category.education", defaultMessage: "Education" })),
                  (d[12] = e))
                : (e = d[12]),
              e
            )
          }
          return (
            d[13] !== p ? ((l = s()(p)), (d[13] = p), (d[14] = l)) : (l = d[14]),
            d[15] !== l ? ((i = (0, n.jsx)(n.Fragment, { children: l })), (d[15] = l), (d[16] = i)) : (i = d[16]),
            i
          )
        },
        O: function (e) {
          let t,
            l,
            i = (0, a.c)(6),
            { categorySlug: s, hostId: o } = e,
            d = (0, r.Ul)(u.vh)
          i[0] !== d || i[1] !== s || i[2] !== o
            ? ((t = { accountId: d, categorySlug: s, hostId: o }), (i[0] = d), (i[1] = s), (i[2] = o), (i[3] = t))
            : (t = i[3])
          let { data: p } = (0, r._U)(c.z, t),
            g = p?.description
          return (i[4] !== g ? ((l = (0, n.jsx)(n.Fragment, { children: g })), (i[4] = g), (i[5] = l)) : (l = i[5]), l)
        },
      },
    )
  },
  eo3l(e, t, l) {
    var n = l("kjzf"),
      a = l("i5ac"),
      i = l.n(a),
      s = l("fo2r"),
      r = l("OiCI"),
      o = l("IVVU"),
      u = l("C0re"),
      d = l("WzdM"),
      c = l("SlNh"),
      p = l("ueue"),
      g = l("OWtl"),
      m = l("ndjw"),
      h = l("G5p6"),
      f = l("rvFo"),
      y = l("kK7d"),
      b = l("aFrt"),
      I = l("bJEQ"),
      v = l("d4xq"),
      x = l("Epxj"),
      A = l("Buqh")
    let _ = (0, s.vU)(g.u, ({ accountId: e, categorySlug: t, hostId: l }) => ({
        queryKey: [...p.qw, "category-metadata", l, t, "local" === l ? e : null],
        queryFn: n.hT,
        gcTime: 1 / 0,
        staleTime: f.D.ONE_MINUTE,
      })),
      S = (0, s.N3)(g.u, ({ categorySlug: e, hostId: t, searchQuery: l = "", visibility: n }, { get: a, scope: s }) => {
        let p = { ...n, hiddenPluginIds: [...n.hiddenPluginIds, ...a(o.qk)] },
          g = l.trim(),
          S = (0, h.I)(t),
          k = S ? a(r.vh) : null,
          w = a(v.qk, t),
          C = S ? void 0 : a(m.FM, { hostId: t }).data?.roots,
          j = S ? void 0 : a(A.M, t).data,
          P = S || null != C ? a(x.qF, { accountId: k, hostId: t, roots: C, productContext: "catalog" }).data : void 0,
          T = null == j ? void 0 : (0, b.Mp)(j.plugins, p),
          E =
            null == j || null == T
              ? void 0
              : (0, c.ck)({ featuredPluginIds: j.featuredPluginIds, plugins: T }).find(
                  ({ section: t }) => t.id === `plugins-${e}`,
                )?.plugins,
          M = (0, b.tY)([...(P ?? []), ...(T ?? [])]),
          U = new Set(p.hiddenPluginIds)
        return {
          enabled: !S || null != k,
          getNextPageParam: (e) => e.pagination.next_page_token ?? void 0,
          initialPageParam: null,
          queryFn: async ({ pageParam: l, signal: n }) => {
            if (!S && !(await (0, v.HF)(s, t, w)))
              return { plugins: [], pagination: { limit: 50, next_page_token: null } }
            let a = await y.CodexRequest.safeGet("/ps/plugin-categories/{category_slug}/plugins", {
              surface: "plugin_directory",
              parameters: {
                path: { category_slug: e },
                query: { scope: "GLOBAL", q: g || void 0, limit: 50, pageToken: l ?? void 0 },
              },
              additionalHeaders: (0, d.Ac)(),
              signal: (0, I.w)(n),
            })
            return (
              void 0 !== a.category && s.query.setData(_, { accountId: k, categorySlug: e, hostId: t }, a.category),
              a
            )
          },
          queryKey: (0, u.cV)(
            t,
            "category",
            e,
            ...(0 === g.length ? [] : ["search", g]),
            ...(null == k ? [] : [k]),
            ...(0, v.vJ)(w),
          ),
          retry: !1,
          select: (e) => {
            if (null == P || (!S && null == j)) return
            let t = e.pages.flatMap((e) =>
              e.plugins.flatMap((e) => {
                let t = M.get(e.id) ?? null
                return U.has(e.id) || (null != t && U.has(t.plugin.id)) ? [] : (0, b.vH)(e, t)
              }),
            )
            return i()(
              [
                ...t.slice(0, 14),
                ...(null == E ? [] : (0 === g.length ? E : (0, c.cu)({ plugins: E, query: g })).map(b.w8)),
                ...t.slice(14),
              ],
              ({ id: e, remotePluginId: t }) => t ?? e,
            )
          },
          staleTime: f.D.ONE_MINUTE,
        }
      })
    l.d(t, {}, { w: S, z: _ })
  },
  fuoI(e, t, l) {
    var n = l("fo2r"),
      a = l("OiCI"),
      i = l("SPnB"),
      s = l("Kwur"),
      r = l("OWtl"),
      o = l("ErV6"),
      u = l("YjEp")
    let d = (0, n.vU)(r.u, (e, { get: t, scope: l }) => ({
      queryKey: ["plugins", "migration-sharing", e],
      enabled:
        t(a.tT) === e.accountId &&
        t(i.chatGptAuthenticatedAccountId$) === e.accountId &&
        t(i.chatGptAuthenticatedUserId$) === e.userId,
      queryFn: async ({ signal: t }) => {
        let n = () => {
          ;(t.throwIfAborted(), c(l, e))
        }
        n()
        let a = {
            additionalHeaders: { "ChatGPT-Account-ID": e.accountId },
            expectedIdentity: { accountId: e.accountId, userId: e.userId },
            expectedErrorStatuses: [401, 403, 404, 409],
            retry: "never",
            assertRequestCurrent: n,
            signal: t,
          },
          [i, r, d] = await Promise.all([
            s.Request.safeGet("/gizmos/{gizmo_id}/migrate/plugin/sharing", {
              ...a,
              parameters: { path: { gizmo_id: e.sourceGizmoId } },
            }),
            s.Request.safeGet("/gizmos/{gizmo_id_or_short_url}", {
              ...a,
              parameters: { path: { gizmo_id_or_short_url: e.sourceGizmoId } },
            }).catch(() => (n(), null)),
            l.query.getOrFetch(u.Tx, { accountId: e.accountId, pluginId: e.pluginId }),
          ])
        if ((n(), null == d)) throw Error("Plugin sharing is unavailable")
        return (0, o.OV)(e, i, r, d)
      },
      retry: !1,
      staleTime: 0,
      refetchOnMount: "always",
      refetchOnWindowFocus: !1,
    }))
    function c(e, t) {
      if (
        e.get(a.tT) !== t.accountId ||
        e.get(i.chatGptAuthenticatedAccountId$) !== t.accountId ||
        e.get(i.chatGptAuthenticatedUserId$) !== t.userId
      )
        throw new DOMException("Plugin sharing account changed", "AbortError")
    }
    l.d(t, {}, { g: d, n: c })
  },
  ErV6(e, t, l) {
    let n = { reader: 0, editor: 1, owner: 2 }
    function a(e, t) {
      return `${e}:${"user" === e ? t.split("__", 1)[0] : t}`
    }
    l.d(
      t,
      {},
      {
        Gy: function (e, t) {
          if (t?.principals == null || t.discoverability !== e.discoverability) return !0
          let l = new Set(e.principals.map((e) => `${a(e.principal_type, e.principal_id)}:${e.role}`)),
            n = new Set(t.principals.map((e) => `${a(e.principal_type, e.principal_id)}:${e.role}`))
          return l.size !== n.size || [...l].some((e) => !n.has(e))
        },
        HF: a,
        OV: function (e, t, l, i) {
          if (
            t.gizmo_id !== e.sourceGizmoId ||
            t.plugin_id !== e.pluginId ||
            (null != l &&
              (l.gizmo.id !== e.sourceGizmoId ||
                l.gizmo.migrated_plugin_id !== e.pluginId ||
                l.gizmo.workspace_id !== e.accountId))
          )
            throw Error("The GPT migration destination changed")
          let s = new Map((i.principals ?? []).map((e) => [a(e.principal_type, e.principal_id), e.name]))
          for (let e of l?.gizmo.sharing?.subjects ?? [])
            if (1 === e.type) {
              let t = e.user_name || e.user_email
              t && s.set(a("user", e.user_id), t)
            } else 2 === e.type && s.set(a("group", e.group_id), e.group_name)
          let r = t.current_principals.map((e) => ({
              ...e,
              name: s.get(a(e.principal_type, e.principal_id)) || e.principal_id,
            })),
            o = new Map()
          for (let e of [...r, ...t.principals_to_add]) {
            let t = a(e.principal_type, e.principal_id),
              l = o.get(t)
            ;(null != l && n[l.role] >= n[e.role]) || o.set(t, { ...e, name: s.get(t) || e.principal_id })
          }
          let u = new Set(r.filter((e) => "owner" === e.role).map((e) => a(e.principal_type, e.principal_id)))
          null != l && u.add(a("user", l.gizmo.author.user_id))
          let d = (t.source_sharing.recipients ?? []).filter(
            (e) =>
              ("user" === e.type || "group" === e.type) &&
              null != e.id &&
              e.capabilities.can_read &&
              !u.has(a(e.type, e.id)),
          )
          return {
            matchesCurrentAudience: (function (e, t) {
              let l,
                { mode: i, recipients: s } = t.source_sharing
              switch (i) {
                case "private":
                case "user":
                case "group":
                  l = "PRIVATE"
                  break
                case "workspace_link":
                  l = "UNLISTED"
                  break
                case "workspace":
                  l = "LISTED"
                  break
                case "email":
                case "link":
                case "marketplace":
                  return !1
              }
              if (null == s || t.skipped_recipients.length > 0 || t.current_discoverability !== l) return !1
              let r = new Set([
                  a("user", e.userId),
                  ...t.current_principals
                    .filter((e) => "owner" === e.role)
                    .map((e) => a(e.principal_type, e.principal_id)),
                ]),
                o = new Map(),
                u = a("workspace", e.accountId)
              for (let t of s) {
                let n = null == t.id ? null : a(t.type, t.id)
                if (null != n && r.has(n)) continue
                let { can_read: i, can_write: s, can_view_config: u } = t.capabilities,
                  d = Object.keys(t.capabilities).filter((e) => t.capabilities[e])
                if (0 === d.length) continue
                if (
                  null == n ||
                  !i ||
                  (s && !u) ||
                  d.some((e) => !["can_read", "can_write", "can_view_config"].includes(e)) ||
                  !["user", "group", "workspace"].includes(t.type)
                )
                  return !1
                let c = s ? "editor" : "reader"
                if ("workspace" === t.type) {
                  if (t.id !== e.accountId || "PRIVATE" === l) return !1
                  if ("LISTED" === l) {
                    if ("reader" !== c) return !1
                    continue
                  }
                }
                "editor" !== o.get(n) && o.set(n, c)
              }
              let d = new Map()
              for (let e of t.current_principals) {
                let t = a(e.principal_type, e.principal_id)
                if (r.has(t) || ("LISTED" === l && t === u && "reader" === e.role)) continue
                let i = d.get(t)
                ;(null == i || n[e.role] > n[i]) && d.set(t, e.role)
              }
              return o.size === d.size && [...o].every(([e, t]) => d.get(e) === t)
            })(e, t),
            draft: { principals: [...o.values()], discoverability: t.discoverability },
            baseline: { principals: r, discoverability: t.current_discoverability },
            sourceSharing: {
              workspace: "workspace" === t.source_sharing.mode || "workspace_link" === t.source_sharing.mode,
              users: d.filter((e) => "user" === e.type).length,
              groups: d.filter((e) => "group" === e.type).length,
              editors: d.filter((e) => e.capabilities.can_write).length,
              skippedRecipients: t.skipped_recipients.length,
              chatOnlyRecipients: (t.source_sharing.recipients ?? []).filter(
                (e) => e.capabilities.can_read && !e.capabilities.can_write && !e.capabilities.can_view_config,
              ).length,
            },
          }
        },
        Sv: function (e, t, l) {
          let n = new Set(
              e.filter((e) => "owner" !== e.role).map((e) => `${a(e.principal_type, e.principal_id)}:${e.role}`),
            ),
            i = new Set(t.map((e) => `${a(e.principal_type, e.principal_id)}:${e.role}`))
          if (null != l) {
            let n = a("user", l)
            if (!t.some((e) => a(e.principal_type, e.principal_id) === n)) {
              let t = e.find((e) => "owner" !== e.role && a(e.principal_type, e.principal_id) === n)
              null != t && i.add(`${n}:${t.role}`)
            }
          }
          return n.size !== i.size || [...n].some((e) => !i.has(e))
        },
        sA: function (e, t, l) {
          if (null == l) return !1
          let n = a("user", l),
            i = new Set(e.filter((e) => a(e.principal_type, e.principal_id) === n).map((e) => e.role))
          return t.some((e) => a(e.principal_type, e.principal_id) === n && !i.has(e.role))
        },
      },
    )
  },
  txYr(e, t, l) {
    var n = l("niyd"),
      a = l("Qj3r"),
      i = l("uc7r")
    l.d(
      t,
      {},
      {
        f: function (e, t) {
          let l,
            s,
            r = (0, n.c)(5)
          r[0] !== e ? ((l = (0, i.dZ)({ ...e, linkRefreshStrategy: "NONE" })), (r[0] = e), (r[1] = l)) : (l = r[1])
          let o = l,
            u = t && !!o.enabled
          return (
            r[2] !== o || r[3] !== u
              ? ((s = { ...o, staleTime: o.staleTime, enabled: u, refetchOnWindowFocus: "always" }),
                (r[2] = o),
                (r[3] = u),
                (r[4] = s))
              : (s = r[4]),
            (0, a.I)(s)
          )
        },
      },
    )
  },
  to6U(e, t, l) {
    var n = l("niyd"),
      a = l("V6y6"),
      i = l("aIId"),
      s = l("Qj3r"),
      r = l("fo2r"),
      o = l("oxjR"),
      u = l("hOO0"),
      d = l("BQbE"),
      c = l("HUHI"),
      p = l("FpcZ"),
      g = l("pDRe"),
      m = l("uc7r"),
      h = l("OiCI"),
      f = l("SPnB"),
      y = l("h6fL"),
      b = l("SaEY"),
      I = l("MX3C"),
      v = l("oszP"),
      x = l("txYr")
    function A(e) {
      return e.canonicalConnectorId ?? e.templateId
    }
    function _(e) {
      return e.id
    }
    l.d(
      t,
      {},
      {
        s: function (e) {
          let t,
            l,
            S,
            k,
            w,
            C,
            j,
            P,
            T,
            E,
            M,
            U,
            N,
            R = (0, n.c)(39),
            { hostId: O, plugin: L, noAuthCanonicalAppId: D } = e,
            { accountId: q, userId: F } = (0, y.As)(),
            G = (0, r.Ul)(h.vh),
            W = (0, r.Ul)(f.PO),
            z = (0, a.jE)(),
            B = (0, g.el)(O),
            $ = L?.apps.map(_) ?? [],
            V = !B
          R[0] !== O || R[1] !== V ? ((t = { enabled: V, hostId: O }), (R[0] = O), (R[1] = V), (R[2] = t)) : (t = R[2])
          let { data: H, hardRefetchAppsList: Y, isSuccess: K } = (0, c.Ad)(t)
          R[3] !== H ? ((l = void 0 === H ? [] : H), (R[3] = H), (R[4] = l)) : (l = R[4])
          let J = l,
            { data: Q } = (0, d.KA)({ hostId: O, appIds: [...$, ...(L?.appTemplates.map(A) ?? [])] })
          R[5] !== Q ? ((S = void 0 === Q ? [] : Q), (R[5] = Q), (R[6] = S)) : (S = R[6])
          let X = S,
            { data: Z } = (0, d.KA)({
              hostId: O,
              appIds: L?.summary.installPolicySource === "IMPLICIT_CANONICAL_APP" && 1 === $.length ? $ : [],
              includeTools: !0,
            }),
            ee = !B,
            et = L?.apps,
            el = L?.summary
          R[7] !== O || R[8] !== ee || R[9] !== et || R[10] !== el
            ? ((k = { enabled: ee, hostId: O, pluginApps: et, pluginSummary: el }),
              (R[7] = O),
              (R[8] = ee),
              (R[9] = et),
              (R[10] = el),
              (R[11] = k))
            : (k = R[11])
          let en = (0, b.Ov)(k),
            {
              data: ea,
              error: ei,
              isPending: es,
            } = (0, i.E)(
              (0, p.getHostedAppsContentQueriesOptions)({ accountId: G, appIds: $, enabled: B && !W.accountLoading }),
            ),
            er = (0, g.ps)({ userId: F, accountId: G, appIds: $, enabled: B, linkRefreshStrategy: "NONE" }),
            { data: eo, error: eu, isPending: ed } = (0, s.I)(er)
          R[12] !== q || R[13] !== F
            ? ((w = { accountId: q, userId: F, linkRefreshStrategy: "NONE" }), (R[12] = q), (R[13] = F), (R[14] = w))
            : (w = R[14])
          let ec = w,
            { data: ep, error: eg, isPending: em } = (0, x.f)(ec, B && $.length > 0)
          ;(R[15] !== L?.apps ? ((C = L?.apps ?? []), (R[15] = L?.apps), (R[16] = C)) : (C = R[16]),
            R[17] !== L?.appTemplates
              ? ((j = L?.appTemplates ?? []), (R[17] = L?.appTemplates), (R[18] = j))
              : (j = R[18]),
            R[19] !== X || R[20] !== J || R[21] !== C || R[22] !== j
              ? ((P = (0, v.nj)({ connectorMetadata: X, directoryApps: J, pluginApps: C, appTemplates: j })),
                (R[19] = X),
                (R[20] = J),
                (R[21] = C),
                (R[22] = j),
                (R[23] = P))
              : (P = R[23]))
          let eh = P
          ;(R[24] !== L?.appTemplates
            ? ((T = L?.appTemplates ?? []), (R[24] = L?.appTemplates), (R[25] = T))
            : (T = R[25]),
            R[26] !== X || R[27] !== J || R[28] !== T
              ? ((E = (0, v.ln)({ connectorMetadata: X, directoryApps: J, appTemplates: T })),
                (R[26] = X),
                (R[27] = J),
                (R[28] = T),
                (R[29] = E))
              : (E = R[29]),
            R[30] !== ep || R[31] !== L
              ? ((M = null == ep ? void 0 : L?.apps.some((e) => (0, I.Tm)(ep, e.id).length > 1)),
                (R[30] = ep),
                (R[31] = L),
                (R[32] = M))
              : (M = R[32]),
            R[33] !== Z || R[34] !== L
              ? ((U = null == L || (0, v.aB)({ connectorMetadata: Z, plugin: L })),
                (R[33] = Z),
                (R[34] = L),
                (R[35] = U))
              : (U = R[35]))
          let ef = {
            appTemplates: E,
            directoryApps: J,
            hasMultipleConnectedAccounts: M,
            showInPluginAppList: U,
            refresh: async (e) => {
              let { force: t } = void 0 === e ? {} : e
              ;(0 !== $.length || (void 0 !== t && t)) &&
                (await Promise.all([
                  z.invalidateQueries({ queryKey: (0, m.Ob)(ec), exact: !0 }),
                  B
                    ? Promise.all([z.invalidateQueries({ queryKey: er.queryKey, exact: !0 }), Y()])
                    : (0, o.U)({ hostId: O, queryClient: z, refreshAppsList: Y }),
                ]),
                B && (await z.invalidateQueries({ queryKey: c.Xr })))
            },
          }
          if (!B)
            return {
              ...ef,
              apps: eh,
              availability: en,
              connections: void 0,
              hasConnectionData: K,
              error: null,
              isLoading: !1,
            }
          let ey =
              null == eo || null == ep
                ? void 0
                : (0, v.rO)({
                    appIds: $,
                    noAuthCanonicalAppId: D,
                    appsContent: ea ?? void 0,
                    availabilities: eo,
                    links: ep,
                  }),
            eb =
              null == ea
                ? []
                : (0, v.g8)({
                    appsContent: ea,
                    connections: ey,
                    directoryApps: J,
                    includeUnavailableApps: null != eo && null == ei && null == eu && null == eg,
                    pluginApps: L?.apps ?? [],
                  }),
            eI = $.length > 0 ? (ei ?? eu ?? eg) : null,
            ev = Object.fromEntries(
              $.map((e) => {
                let t = ey?.get((0, u.$)(e))
                return t?.isDisabledByAdmin
                  ? [e, "disabled-by-admin"]
                  : [e, t?.isUnavailable ? "connector-unavailable" : null]
              }),
            )
          return (
            R[36] !== en || R[37] !== ev
              ? ((N = { ...en, blockedReasonsByConnectorId: ev }), (R[36] = en), (R[37] = ev), (R[38] = N))
              : (N = R[38]),
            {
              ...ef,
              apps: eb,
              availability: N,
              connections: ey,
              hasConnectionData: null != ey,
              error: eI,
              isLoading: $.length > 0 && null == eI && (es || ed || em),
            }
          )
        },
      },
    )
  },
  IwfY(e, t, l) {
    var n = l("RqCy"),
      a = l("H5Qk"),
      i = l("Ong0"),
      s = l("HUHI"),
      r = l("pDRe"),
      o = l("OiCI"),
      u = l("SPnB"),
      d = l("OAko"),
      c = l("SGsN"),
      p = l("OWtl"),
      g = l("JzMC")
    let m = (0, a.zR)({ id: "browserPluginSettings.refreshActions", defaultMessage: "Refresh tools" }),
      h = (0, n.vU)(p.u, (e, { get: t }) => {
        let l = t(u.chatGptAuthenticatedAccountId$),
          n = t(u.chatGptAuthenticatedUserId$),
          a = null == e ? void 0 : (0, d.F7)(t(d.LI).data),
          s = (0, i.V)(a, l, n),
          o = null != e && null != s && e.ownerIds.includes(s)
        return {
          ...(0, r.ps)({ accountId: l, userId: n, accountOwnerId: s, appIds: o ? [e.appId] : [], enabled: o }),
          select: (t) =>
            t[0]?.accounts?.find((t) => t.ready && (e?.selectedLinkId == null || t.id === e.selectedLinkId))?.id,
        }
      })
    l.d(
      t,
      {},
      {
        Am: m,
        Eh: h,
        No: function (e, t = null) {
          return e?.connector_type !== "MCP" || "ONLY_ME" !== e.status
            ? null
            : { appId: e.id, ownerIds: e.owners.filter((e) => "USER" === e.type).map((e) => e.id), selectedLinkId: t }
        },
        V4: function (e, t, { accountId: l, userId: n }) {
          return {
            mutationFn: async (e) => {
              if (!l || !n) throw Error("Refreshing app tools requires an account and user")
              await (0, s.O3)(e, { accountId: l, userId: n })
            },
            onSuccess: async () => {
              ;(await (0, g.Zi)(e.queryClient),
                e.get(o.Sk) === l &&
                  e
                    .get(c.Id)
                    .success(
                      t.formatMessage({
                        id: "browserPluginSettings.toolsRefreshed",
                        defaultMessage: "Tools refreshed",
                      }),
                    ))
            },
          }
        },
      },
    )
  },
  rdAJ(e, t, l) {
    var n = l("alUj"),
      a = l("niyd"),
      i = l("kjzf"),
      s = l("fo2r"),
      r = l("Uokk"),
      o = l("H5Qk"),
      u = l("OXR4"),
      d = l("MrQ5"),
      c = l("SGsN"),
      p = l("KMWy"),
      g = l("GaA7"),
      m = l("OWtl"),
      h = l("PEAD"),
      f = l("BSnr"),
      y = l("AWNZ"),
      b = l("QyE3"),
      I = l("ZEx5")
    let v = (0, s.i1)(m.u, ({ servers: e, plugin: t }, { get: l }) => {
        let n = l(p.p9),
          a = new Map(e.map(({ identity: e, name: t }) => [(0, i.EN)([e]), t]))
        if (null != t)
          for (let e of Object.values(n))
            for (let { identity: l, pluginIds: n } of e.owners)
              "hostId" in l && l.hostId === t.hostId && n.includes(t.pluginId) && a.set((0, i.EN)([l]), l.serverName)
        return Object.entries(n).flatMap(([e, t]) => {
          let l = t.owners.filter(({ identity: e }) => a.has((0, i.EN)([e])))
          return 0 === l.length
            ? []
            : [
                {
                  key: e,
                  partition: t.partition,
                  origin: t.origin,
                  names: new Set(
                    l.flatMap(({ identity: e }) => {
                      let t = a.get((0, i.EN)([e]))
                      return null == t ? [] : [t]
                    }),
                  ),
                  permissions: t.permissions,
                },
              ]
        })
      }),
      x = (0, s.vU)(m.u, (e) => ({
        queryKey: ["mcp-app-permission", e.origin, e.partition, e.permission],
        queryFn: async () => {
          if (g.appServices?.mcpAppSandbox == null) throw Error("App permissions are unavailable")
          return g.appServices.mcpAppSandbox.getPermissionSetting(e)
        },
        staleTime: 0,
        refetchOnMount: "always",
        refetchOnWindowFocus: !0,
        retry: !1,
      })),
      A = (0, s.c4)(m.u, (e, { scope: t }) => ({
        mutationFn: async (l) => {
          if (g.appServices?.mcpAppSandbox == null) throw Error("App permissions are unavailable")
          let n = t.query.snapshot(x, e)
          await n.cancel()
          let a = await g.appServices.mcpAppSandbox.setPermissionSetting({ ...e, setting: l })
          ;(await n.cancel(), n.setData(a))
        },
        onError: () => {
          t.get(c.Id).danger(
            (0, n.jsx)(r.A, {
              id: "mcpApp.permissions.settings.saveFailed",
              defaultMessage: "Couldn't save this permission",
            }),
            { errorAnalytics: { toastId: "mcpApp.permissions.settings.saveFailed" } },
          )
        },
        retry: !1,
      }))
    function _(e) {
      let t,
        l,
        i,
        o = (0, a.c)(7),
        d = (0, s._U)(v, e)
      if (0 === d.length) return null
      if (
        (o[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, n.jsx)(r.A, { id: "mcpApp.permissions.settings.title", defaultMessage: "Device access" })),
            (o[0] = t))
          : (t = o[0]),
        o[1] !== d)
      ) {
        let e
        ;(o[3] !== d.length
          ? ((e = (e) => {
              let { key: t, partition: l, origin: a, names: i, permissions: s } = e
              return (0, n.jsxs)(
                f.X,
                {
                  children: [
                    d.length > 1 &&
                      (0, n.jsx)(f.X.Header, { title: (0, n.jsx)("h3", { children: [...i].join(", ") || a }) }),
                    (0, n.jsx)(I.t, {
                      children: s.map((e) =>
                        (0, n.jsx)(
                          S,
                          {
                            request: { partition: l, origin: a, permission: e },
                            showOrigin: d.length > 1 || i.size > 1,
                          },
                          e,
                        ),
                      ),
                    }),
                  ],
                },
                t,
              )
            }),
            (o[3] = d.length),
            (o[4] = e))
          : (e = o[4]),
          (l = d.map(e)),
          (o[1] = d),
          (o[2] = l))
      } else l = o[2]
      return (o[5] !== l ? ((i = (0, n.jsx)(u.J, { title: t, children: l })), (o[5] = l), (o[6] = i)) : (i = o[6]), i)
    }
    function S(e) {
      let t,
        l,
        i,
        o,
        u,
        c = (0, a.c)(19),
        { request: p, showOrigin: g } = e,
        { data: m, isError: f, isPending: I } = (0, s._U)(x, p),
        { mutate: v, isPending: _ } = (0, s._U)(A, p),
        S = f ? void 0 : m
      c[0] !== S?.setting
        ? ((t = k.unavailable),
          S?.setting === "allow"
            ? (t = k.allow)
            : S?.setting === "block"
              ? (t = k.block)
              : S?.setting === "ask" && (t = k.ask),
          (c[0] = S?.setting),
          (c[1] = t))
        : (t = c[1])
      let w = null != S && "preference" !== S.source && "default" !== S.source,
        C = h.nk[p.permission]
      return (
        c[2] !== C ? ((l = (0, n.jsx)(r.A, { ...C })), (c[2] = C), (c[3] = l)) : (l = c[3]),
        c[4] !== w || c[5] !== p.origin || c[6] !== g
          ? ((i =
              (g || w) &&
              (0, n.jsxs)(n.Fragment, {
                children: [
                  g && (0, n.jsx)("div", { children: p.origin }),
                  w &&
                    (0, n.jsx)("div", {
                      children: (0, n.jsx)(r.A, {
                        id: "mcpApp.permissions.settings.managed",
                        defaultMessage: "Managed by your browser or organization",
                      }),
                    }),
                ],
              })),
            (c[4] = w),
            (c[5] = p.origin),
            (c[6] = g),
            (c[7] = i))
          : (i = c[7]),
        c[8] !== S || c[9] !== I || c[10] !== _ || c[11] !== w || c[12] !== v || c[13] !== t
          ? ((o = (e) =>
              (0, n.jsxs)(d.Ab, {
                matchTriggerWidth: !0,
                triggerButton: (0, n.jsx)(b.vg, {
                  ...e,
                  disabled: I || _ || w || null == S,
                  "aria-busy": I || _,
                  children: (0, n.jsx)(r.A, { ...(I ? k.loading : t) }),
                }),
                children: [
                  (0, n.jsx)(d.ms.Item, { onSelect: () => v("allow"), children: (0, n.jsx)(r.A, { ...k.allow }) }),
                  (0, n.jsx)(d.ms.Item, { onSelect: () => v("block"), children: (0, n.jsx)(r.A, { ...k.block }) }),
                  (0, n.jsx)(d.ms.Item, { onSelect: () => v("default"), children: (0, n.jsx)(r.A, { ...k.reset }) }),
                ],
              })),
            (c[8] = S),
            (c[9] = I),
            (c[10] = _),
            (c[11] = w),
            (c[12] = v),
            (c[13] = t),
            (c[14] = o))
          : (o = c[14]),
        c[15] !== l || c[16] !== i || c[17] !== o
          ? ((u = (0, n.jsx)(y.ic, { label: l, description: i, control: o })),
            (c[15] = l),
            (c[16] = i),
            (c[17] = o),
            (c[18] = u))
          : (u = c[18]),
        u
      )
    }
    let k = (0, o.YK)({
      allow: { id: "mcpApp.permissions.allow", defaultMessage: "Allow" },
      block: { id: "mcpApp.permissions.block", defaultMessage: "Block" },
      ask: { id: "mcpApp.permissions.ask", defaultMessage: "Ask" },
      reset: { id: "mcpApp.permissions.reset", defaultMessage: "Reset" },
      loading: { id: "mcpApp.permissions.loading", defaultMessage: "Loading\u2026" },
      unavailable: { id: "mcpApp.permissions.unavailable", defaultMessage: "Unavailable" },
    })
    l.d(
      t,
      {},
      {
        W: function (e) {
          let t,
            l = (0, a.c)(2)
          return (
            l[0] !== e
              ? ((t = (0, n.jsx)(n.Fragment, { children: (0, n.jsx)(_, { ...e }) })), (l[0] = e), (l[1] = t))
              : (t = l[1]),
            t
          )
        },
      },
    )
  },
  PEAD(e, t, l) {
    var n = l("meUz"),
      a = l("H5Qk")
    let i = (0, a.YK)({
        camera: { id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.camera", defaultMessage: "Camera" },
        microphone: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.microphone",
          defaultMessage: "Microphone",
        },
        geolocation: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.location",
          defaultMessage: "Location",
        },
        clipboardWrite: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.clipboard",
          defaultMessage: "Clipboard",
        },
        localNetwork: { id: "mcpApp.permissions.localNetwork", defaultMessage: "Local network" },
        loopbackNetwork: { id: "mcpApp.permissions.loopbackNetwork", defaultMessage: "Apps on device" },
      }),
      s = (0, a.YK)({
        camera: i.camera,
        microphone: i.microphone,
        location: i.geolocation,
        clipboard: i.clipboardWrite,
        localNetwork: i.localNetwork,
        loopbackNetwork: i.loopbackNetwork,
        ads: { id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.ads", defaultMessage: "Intrusive ads" },
        automaticDownloads: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.automaticDownloads",
          defaultMessage: "Automatic downloads",
        },
        backgroundSync: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.backgroundSync",
          defaultMessage: "Background sync",
        },
        cookies: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.cookies",
          defaultMessage: "Third-party cookies",
        },
        federatedIdentityApi: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.embeddedContent",
          defaultMessage: "Embedded content",
        },
        images: { id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.images", defaultMessage: "Images" },
        javascript: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.javascript",
          defaultMessage: "JavaScript",
        },
        notifications: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.notifications",
          defaultMessage: "Notifications",
        },
        popups: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.popups",
          defaultMessage: "Pop-ups and redirects",
        },
        handlers: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.handlers",
          defaultMessage: "Protocol handlers",
        },
        protectedContent: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.protectedContent",
          defaultMessage: "Protected content IDs",
        },
        sound: { id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.sound", defaultMessage: "Sound" },
        usbDevices: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.usbDevices",
          defaultMessage: "USB devices",
        },
      })
    l.d(
      t,
      {},
      {
        V6: function () {
          return Object.entries(s).map(([e, t]) => ({
            section: "browser-use",
            id: `browser-site-${e.replace(/[A-Z]/g, (e) => `-${e.toLowerCase()}`)}`,
            path: `${n.zJM}/${e}`,
            title: t,
          }))
        },
        YJ: function (e) {
          let t = e
          return (
            "geolocation" === e ? (t = "location") : "embeddedContent" === e && (t = "federatedIdentityApi"),
            Object.entries(s).find(([e]) => e === t)?.[1] ?? null
          )
        },
        nk: i,
      },
    )
  },
  z8Ld(e, t, l) {
    ;(l("TL6G"),
      l.d(
        t,
        {},
        {
          h: function ({ hostId: e, navigate: t, section: l, setSelectedHostId: n }) {
            ;(n(e), t(`/settings/${l}`))
          },
        },
      ))
  },
  UBJK(e, t, l) {
    var n = l("alUj"),
      a = l("niyd"),
      i = l("bTvG"),
      s = l("JyQW"),
      r = l("FpYB"),
      o = l("wBBm"),
      u = l("on57"),
      d = l("fo2r"),
      c = l("AApV"),
      p = l("H5Qk"),
      g = l("VsZQ"),
      m = l("Uokk"),
      h = l("tKuF"),
      f = l("h6fL"),
      y = l("FvYa"),
      b = l("TjgH"),
      I = l("ygO2"),
      v = l("HOLv"),
      x = l("F0xz"),
      A = l("XcNx"),
      _ = l("PTWq"),
      S = l("A2O5"),
      k = l("GwrJ"),
      w = l("HRVs"),
      C = l("yGJW"),
      j = l("OWtl"),
      P = l("IwfY"),
      T = l("hobO"),
      E = l("qqNZ")
    let M = (0, w.j$)({
        conversationId: null,
        isBrowserEnabled: !1,
        openFileLinksInSidePanel: !1,
        openTarget: "external-browser",
      }),
      U = (0, p.YK)({
        disableApp: { id: "skills.appsPage.toolsDialog.disableApp", defaultMessage: "Disable app" },
        enableApp: { id: "skills.appsPage.toolsDialog.enableApp", defaultMessage: "Enable app" },
        unattributedDisablement: {
          id: "skills.appsPage.toolsDialog.unattributedDisablement",
          defaultMessage: "This app is disabled",
        },
        loadingProjectSettings: {
          id: "skills.appsPage.toolsDialog.loadingProjectSettings",
          defaultMessage: "Loading project settings\u2026",
        },
        disabledBadge: { id: "skills.appsPage.toolsDialog.disabledBadge", defaultMessage: "Disabled" },
        subtitle: { id: "skills.appsPage.toolsDialog.subtitle", defaultMessage: "Tools for this app" },
        subtitleWithEvents: {
          id: "skills.appsPage.toolsDialog.subtitleWithEvents",
          defaultMessage: "Tools and events for this app",
        },
      })
    function N(e) {
      return `${e.tools.length} ${e.title.toLowerCase()}`
    }
    function R(e) {
      let t,
        l,
        i,
        s,
        r = (0, a.c)(16),
        { appId: o, events: d, isAppDisabledWithoutRestriction: p, toolSections: g } = e
      r[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = {}), (r[0] = t)) : (t = r[0])
      let [h, f] = (0, c.useState)(t)
      if (r[1] !== o || r[2] !== h || r[3] !== p || r[4] !== g) {
        let e
        ;(r[6] !== o || r[7] !== h || r[8] !== p
          ? ((e = (e) => {
              let t = !0 === h[e.title]
              return (0, n.jsxs)(
                "div",
                {
                  className: "border-b border-border/70 last:border-b-0",
                  children: [
                    (0, n.jsxs)("button", {
                      type: "button",
                      className:
                        "sticky top-0 z-10 flex w-full items-center justify-between bg-surface-secondary p-2.5 text-start text-base text-default",
                      "aria-expanded": !t,
                      onClick: () => {
                        f((l) => ({ ...l, [e.title]: !t }))
                      },
                      children: [
                        (0, n.jsxs)("span", {
                          children: [
                            e.title,
                            (0, n.jsx)("span", { className: "ms-2 text-tertiary", children: e.tools.length }),
                          ],
                        }),
                        (0, n.jsx)(_.A, {
                          className: t
                            ? "icon-xs shrink-0 -rotate-90 text-tertiary transition-transform"
                            : "icon-xs shrink-0 text-tertiary transition-transform",
                        }),
                      ],
                    }),
                    t
                      ? null
                      : (0, n.jsx)("div", {
                          className: "divide-y divide-border/70",
                          children: e.tools.map((e) =>
                            (0, n.jsxs)(
                              "div",
                              {
                                className: (0, u.A)(
                                  "grid grid-cols-[minmax(0,220px)_minmax(0,1fr)] gap-x-3 p-2.5",
                                  ("disabled_by_admin" === e.disabledReason ||
                                    null != e.configRestriction ||
                                    !1 === e.isEnabled) &&
                                    "opacity-60",
                                ),
                                children: [
                                  (0, n.jsxs)("div", {
                                    className: "min-w-0 text-default",
                                    children: [
                                      (0, n.jsx)(L, { name: e.name }),
                                      (0, n.jsx)(E.QW, { appId: o, isAppDisabledWithoutRestriction: p, tool: e }),
                                    ],
                                  }),
                                  (0, n.jsx)("div", {
                                    className: "text-base text-secondary",
                                    children: (0, n.jsx)(k.Markdown, {
                                      className: "text-base",
                                      components: { a: M },
                                      cwd: null,
                                      children: e.description,
                                    }),
                                  }),
                                ],
                              },
                              e.name,
                            ),
                          ),
                        }),
                  ],
                },
                e.title,
              )
            }),
            (r[6] = o),
            (r[7] = h),
            (r[8] = p),
            (r[9] = e))
          : (e = r[9]),
          (l = g.map(e)),
          (r[1] = o),
          (r[2] = h),
          (r[3] = p),
          (r[4] = g),
          (r[5] = l))
      } else l = r[5]
      return (
        r[10] !== d || r[11] !== g.length
          ? ((i =
              d.length > 0
                ? (0, n.jsxs)("div", {
                    className: (0, u.A)("border-b border-border/70", g.length > 0 && "mt-4"),
                    children: [
                      (0, n.jsx)("div", {
                        className: "bg-surface-secondary p-2.5 text-base text-default",
                        children: (0, n.jsx)(m.A, {
                          id: "skills.appsPage.toolsDialog.events",
                          defaultMessage: "Events",
                        }),
                      }),
                      (0, n.jsx)("div", { className: "divide-y divide-border/70", children: d.map(O) }),
                    ],
                  })
                : null),
            (r[10] = d),
            (r[11] = g.length),
            (r[12] = i))
          : (i = r[12]),
        r[13] !== l || r[14] !== i
          ? ((s = (0, n.jsxs)("div", { className: "flex flex-col", children: [l, i] })),
            (r[13] = l),
            (r[14] = i),
            (r[15] = s))
          : (s = r[15]),
        s
      )
    }
    function O(e) {
      return (0, n.jsxs)(
        "div",
        {
          className: "grid grid-cols-[minmax(0,220px)_minmax(0,1fr)] gap-x-3 p-2.5",
          children: [
            (0, n.jsx)("div", { className: "min-w-0 text-default", children: (0, n.jsx)(L, { name: e.name }) }),
            (0, n.jsx)("div", {
              className: "text-base text-secondary",
              children: (0, n.jsx)(k.Markdown, {
                className: "text-base",
                components: { a: M },
                cwd: null,
                children: e.description,
              }),
            }),
          ],
        },
        e.name,
      )
    }
    function L(e) {
      let t,
        l,
        i = (0, a.c)(5),
        { name: r } = e
      return (
        i[0] !== r
          ? ((t = (0, n.jsx)("div", { className: "truncate text-base", children: r })), (i[0] = r), (i[1] = t))
          : (t = i[1]),
        i[2] !== r || i[3] !== t
          ? ((l = (0, n.jsx)(s.m, { content: r, enabledWhen: "target-overflows", children: t })),
            (i[2] = r),
            (i[3] = t),
            (i[4] = l))
          : (l = i[4]),
        l
      )
    }
    l.d(
      t,
      {},
      {
        B: function (e) {
          let t,
            l,
            s,
            u,
            p,
            _,
            k,
            w,
            M,
            O,
            L,
            D,
            q,
            F,
            G,
            W,
            z,
            B,
            $,
            V,
            H,
            Y = (0, a.c)(132),
            {
              app: K,
              appRestriction: J,
              errorMessage: Q,
              events: X,
              isConfigPending: Z,
              isLoading: ee,
              onOpenChange: et,
              onSetAppEnabled: el,
              refreshLinkId: en,
              showEnableToggle: ea,
              onTryInChat: ei,
              tools: es,
              updatingAppId: er,
            } = e,
            eo = void 0 === J ? null : J,
            eu = void 0 !== Z && Z,
            ed = void 0 === ea || ea,
            ec = (0, d.gh)(j.u),
            ep = (0, g.A)(),
            eg = (0, f.As)()
          Y[0] !== eg || Y[1] !== ep || Y[2] !== ec
            ? ((t = (0, P.V4)(ec, ep, eg)), (Y[0] = eg), (Y[1] = ep), (Y[2] = ec), (Y[3] = t))
            : (t = Y[3])
          let { mutate: em, isPending: eh, isError: ef, variables: ey } = (0, o.n)(t)
          if (
            Y[4] !== K ||
            Y[5] !== eo ||
            Y[6] !== X ||
            Y[7] !== ep ||
            Y[8] !== eu ||
            Y[9] !== et ||
            Y[10] !== el ||
            Y[11] !== ei ||
            Y[12] !== ef ||
            Y[13] !== en ||
            Y[14] !== em ||
            Y[15] !== eh ||
            Y[16] !== ey ||
            Y[17] !== ec ||
            Y[18] !== ed ||
            Y[19] !== es ||
            Y[20] !== er
          ) {
            let e, t, a, o, d, g
            if (
              ((B = (function (e) {
                let t = [],
                  l = []
                for (let n of e) (n.accessBadges.includes("READ") ? l : t).push(n)
                return [
                  { title: "Write", tools: t },
                  { title: "Read", tools: l },
                ].filter((e) => e.tools.length > 0)
              })(es)),
              Y[38] !== K ||
                Y[39] !== eo ||
                Y[40] !== X ||
                Y[41] !== ep ||
                Y[42] !== eu ||
                Y[43] !== el ||
                Y[44] !== ed ||
                Y[45] !== er)
            ) {
              let i,
                r,
                f,
                I,
                v,
                k,
                w = null == K ? null : (0, h.MS)(K)
              Y[59] !== K ? ((i = K ?? {}), (Y[59] = K), (Y[60] = i)) : (i = Y[60])
              let { id: C, name: j, description: P, isEnabled: M } = i
              ;((s = C), (d = j))
              let N = er === s,
                R = eo?.isUserEditable === !1,
                O = N || R || eu,
                L = !0 === M && null == eo,
                D = K?.isAccessible === !0
              ;((u = D && !1 === K.isEnabled && null == eo), (t = D && L && !eu))
              let q = L ? U.disableApp : U.enableApp
              if (((e = null), eu)) {
                let t
                ;(Y[61] === Symbol.for("react.memo_cache_sentinel")
                  ? ((t = (0, n.jsx)(m.A, { ...U.loadingProjectSettings })), (Y[61] = t))
                  : (t = Y[61]),
                  (e = t))
              } else if (R) {
                let t
                ;(Y[62] !== eo
                  ? ((t = (0, n.jsx)(E.ns, { restriction: eo, surface: "dialog" })), (Y[62] = eo), (Y[63] = t))
                  : (t = Y[63]),
                  (e = t))
              } else if (u) {
                let t
                ;(Y[64] === Symbol.for("react.memo_cache_sentinel")
                  ? ((t = (0, n.jsx)(m.A, { ...U.unattributedDisablement })), (Y[64] = t))
                  : (t = Y[64]),
                  (e = t))
              }
              Y[65] !== P || Y[66] !== X || Y[67] !== ep
                ? ((r = P ?? ep.formatMessage(X.length > 0 ? U.subtitleWithEvents : U.subtitle)),
                  (Y[65] = P),
                  (Y[66] = X),
                  (Y[67] = ep),
                  (Y[68] = r))
                : (r = Y[68])
              let F = r,
                G = d ?? ""
              ;(Y[69] !== D || Y[70] !== L
                ? ((f =
                    D && !L
                      ? (0, n.jsx)(b.E, { variant: "outline", children: (0, n.jsx)(m.A, { ...U.disabledBadge }) })
                      : null),
                  (Y[69] = D),
                  (Y[70] = L),
                  (Y[71] = f))
                : (f = Y[71]),
                Y[72] !== G || Y[73] !== f
                  ? ((I = (0, n.jsx)(T.Rv, { kind: "App", title: G, badge: f })), (Y[72] = G), (Y[73] = f), (Y[74] = I))
                  : (I = Y[74]),
                (g = I),
                Y[75] !== K ||
                Y[76] !== e ||
                Y[77] !== ep ||
                Y[78] !== D ||
                Y[79] !== L ||
                Y[80] !== O ||
                Y[81] !== N ||
                Y[82] !== el ||
                Y[83] !== ed ||
                Y[84] !== q
                  ? ((v =
                      null != K && ed && (D || !K.isEnabled || N)
                        ? (0, n.jsx)("div", {
                            className: "flex items-center",
                            children: (0, n.jsx)(E._O, {
                              "data-state": L ? "checked" : "unchecked",
                              isControlDisabled: O,
                              isExplanationFocusable: null != e,
                              content: e ?? (0, n.jsx)(m.A, { ...q }),
                              children: (0, n.jsx)(x.l, {
                                className: "h-token-button-composer",
                                checked: L,
                                disabled: O,
                                ariaLabel: ep.formatMessage(q),
                                onChange: (e) => {
                                  el({ appId: K.id, enabled: e })
                                },
                              }),
                            }),
                          })
                        : null),
                    (Y[75] = K),
                    (Y[76] = e),
                    (Y[77] = ep),
                    (Y[78] = D),
                    (Y[79] = L),
                    (Y[80] = O),
                    (Y[81] = N),
                    (Y[82] = el),
                    (Y[83] = ed),
                    (Y[84] = q),
                    (Y[85] = v))
                  : (v = Y[85]),
                (a = v),
                Y[86] === Symbol.for("react.memo_cache_sentinel")
                  ? ((k = (0, A.x)({ browser: !0 })), (Y[86] = k))
                  : (k = Y[86]),
                (o = k),
                (l = T.d5),
                (W = o),
                Y[87] !== F
                  ? ((z = o
                      ? { iconShape: "rounded", variant: "chatgpt", description: null }
                      : { iconShape: void 0, variant: void 0, description: F }),
                    (Y[87] = F),
                    (Y[88] = z))
                  : (z = Y[88]),
                (p = "wide"),
                (_ =
                  null == K
                    ? null
                    : (0, n.jsx)(y.R, {
                        alt: K.name,
                        className: "icon-md",
                        logoUrl: K.logoUrl,
                        logoDarkUrl: K.logoUrlDark,
                        fallback:
                          null == w
                            ? (0, n.jsx)(S.A, { className: "icon-sm text-secondary" })
                            : (0, c.createElement)(w),
                      })),
                (Y[38] = K),
                (Y[39] = eo),
                (Y[40] = X),
                (Y[41] = ep),
                (Y[42] = eu),
                (Y[43] = el),
                (Y[44] = ed),
                (Y[45] = er),
                (Y[46] = l),
                (Y[47] = e),
                (Y[48] = t),
                (Y[49] = a),
                (Y[50] = s),
                (Y[51] = u),
                (Y[52] = o),
                (Y[53] = d),
                (Y[54] = p),
                (Y[55] = _),
                (Y[56] = W),
                (Y[57] = z),
                (Y[58] = g))
            } else
              ((l = Y[46]),
                (e = Y[47]),
                (t = Y[48]),
                (a = Y[49]),
                (s = Y[50]),
                (u = Y[51]),
                (o = Y[52]),
                (d = Y[53]),
                (p = Y[54]),
                (_ = Y[55]),
                (W = Y[56]),
                (z = Y[57]),
                (g = Y[58]))
            ;((k = g),
              (w = d),
              Y[89] !== a || Y[90] !== en || Y[91] !== em || Y[92] !== eh
                ? ((M =
                    null == en
                      ? a
                      : (0, n.jsxs)("div", {
                          className: "flex items-center gap-3",
                          children: [
                            (0, n.jsx)(I.$, {
                              size: "toolbar",
                              color: "secondary",
                              loading: eh,
                              onClick: () => em(en),
                              children: (0, n.jsx)(m.A, { ...P.Am }),
                            }),
                            a,
                          ],
                        })),
                  (Y[89] = a),
                  (Y[90] = en),
                  (Y[91] = em),
                  (Y[92] = eh),
                  (Y[93] = M))
                : (M = Y[93]),
              (O = null != K),
              (L = et),
              Y[94] !== K ||
              Y[95] !== e ||
              Y[96] !== eo?.isUserEditable ||
              Y[97] !== t ||
              Y[98] !== ep ||
              Y[99] !== ei ||
              Y[100] !== ec
                ? ((D =
                    null == K
                      ? null
                      : (0, n.jsx)("div", {
                          className: "flex w-full items-center justify-end gap-2",
                          children: (0, n.jsx)(E._O, {
                            isControlDisabled: !t,
                            isExplanationFocusable: null != e || eo?.isUserEditable === !0,
                            content: t
                              ? null
                              : (e ??
                                (0, n.jsx)(m.A, {
                                  id: "skills.appsPage.toolsDialog.tryInChatDisabled",
                                  defaultMessage: "Enable and connect this app to try it now",
                                })),
                            children: (0, n.jsxs)(I.$, {
                              "aria-label": ep.formatMessage({
                                id: "skills.appsPage.toolsDialog.tryInChat",
                                defaultMessage: "Try now",
                              }),
                              color: "primary",
                              size: "toolbar",
                              disabled: !t,
                              onClick: () => {
                                t &&
                                  ((0, C.yy)(ec, i.nt, {
                                    name: "CHATGPT_APP_CLICK_TARGET_START_CHAT",
                                    connectorId: K.id,
                                  }),
                                  ei(K))
                              },
                              children: [
                                (0, n.jsx)(v.I, { "aria-hidden": !1, asset: r.Z }),
                                (0, n.jsx)(m.A, {
                                  id: "skills.appsPage.toolsDialog.tryInChat",
                                  defaultMessage: "Try now",
                                }),
                              ],
                            }),
                          }),
                        })),
                  (Y[94] = K),
                  (Y[95] = e),
                  (Y[96] = eo?.isUserEditable),
                  (Y[97] = t),
                  (Y[98] = ep),
                  (Y[99] = ei),
                  (Y[100] = ec),
                  (Y[101] = D))
                : (D = Y[101]),
              (q = "flex h-full min-h-0 flex-col"),
              Y[102] !== ef || Y[103] !== en || Y[104] !== ey
                ? ((F =
                    ef && ey === en
                      ? (0, n.jsx)("div", {
                          role: "alert",
                          className: "text-danger",
                          children: (0, n.jsx)(m.A, {
                            id: "skills.appsPage.toolsDialog.refreshFailed",
                            defaultMessage: "Couldn\u2019t refresh tools. Try again",
                          }),
                        })
                      : null),
                  (Y[102] = ef),
                  (Y[103] = en),
                  (Y[104] = ey),
                  (Y[105] = F))
                : (F = Y[105]),
              (G =
                !o && null != K && es.length > 0
                  ? (0, n.jsx)("div", {
                      className: "shrink-0 text-base text-secondary",
                      children: (0, n.jsx)(m.A, {
                        id: "skills.appsPage.toolsDialog.summary",
                        defaultMessage: "The {appName} app contains {totalActions} tools ({actionTypes})",
                        values: { appName: K.name, totalActions: es.length, actionTypes: B.map(N).join(", ") },
                      }),
                    })
                  : null),
              (Y[4] = K),
              (Y[5] = eo),
              (Y[6] = X),
              (Y[7] = ep),
              (Y[8] = eu),
              (Y[9] = et),
              (Y[10] = el),
              (Y[11] = ei),
              (Y[12] = ef),
              (Y[13] = en),
              (Y[14] = em),
              (Y[15] = eh),
              (Y[16] = ey),
              (Y[17] = ec),
              (Y[18] = ed),
              (Y[19] = es),
              (Y[20] = er),
              (Y[21] = l),
              (Y[22] = s),
              (Y[23] = u),
              (Y[24] = p),
              (Y[25] = _),
              (Y[26] = k),
              (Y[27] = w),
              (Y[28] = M),
              (Y[29] = O),
              (Y[30] = L),
              (Y[31] = D),
              (Y[32] = q),
              (Y[33] = F),
              (Y[34] = G),
              (Y[35] = W),
              (Y[36] = z),
              (Y[37] = B))
          } else
            ((l = Y[21]),
              (s = Y[22]),
              (u = Y[23]),
              (p = Y[24]),
              (_ = Y[25]),
              (k = Y[26]),
              (w = Y[27]),
              (M = Y[28]),
              (O = Y[29]),
              (L = Y[30]),
              (D = Y[31]),
              (q = Y[32]),
              (F = Y[33]),
              (G = Y[34]),
              (W = Y[35]),
              (z = Y[36]),
              (B = Y[37]))
          return (
            Y[106] !== Q ||
            Y[107] !== X ||
            Y[108] !== s ||
            Y[109] !== u ||
            Y[110] !== ee ||
            Y[111] !== B ||
            Y[112] !== es
              ? (($ = (0, n.jsx)(T.SO, {
                  className: "flex-1",
                  surfaceClassName: "bg-transparent",
                  children: ee
                    ? (0, n.jsx)("div", {
                        className: "flex h-full min-h-32 items-center justify-center text-base text-secondary",
                        children: (0, n.jsx)(m.A, {
                          id: "skills.appsPage.toolsDialog.loading",
                          defaultMessage: "Loading tools\u2026",
                        }),
                      })
                    : null != Q
                      ? (0, n.jsx)("div", {
                          className: "flex h-full min-h-32 items-center justify-center text-base text-secondary",
                          children: (0, n.jsxs)("div", {
                            children: [
                              (0, n.jsx)("div", {
                                children: (0, n.jsx)(m.A, {
                                  id: "skills.appsPage.toolsDialog.error",
                                  defaultMessage: "Unable to load tools for this app.",
                                }),
                              }),
                              (0, n.jsx)("div", { children: Q }),
                            ],
                          }),
                        })
                      : 0 === es.length && 0 === X.length
                        ? (0, n.jsx)("div", {
                            className: "flex h-full min-h-32 items-center justify-center text-base text-secondary",
                            children: (0, n.jsx)(m.A, {
                              id: "skills.appsPage.toolsDialog.empty",
                              defaultMessage: "No tools available for this app.",
                            }),
                          })
                        : (0, n.jsx)(R, {
                            appId: s ?? null,
                            events: X,
                            isAppDisabledWithoutRestriction: u,
                            toolSections: B,
                          }),
                })),
                (Y[106] = Q),
                (Y[107] = X),
                (Y[108] = s),
                (Y[109] = u),
                (Y[110] = ee),
                (Y[111] = B),
                (Y[112] = es),
                (Y[113] = $))
              : ($ = Y[113]),
            Y[114] !== $ || Y[115] !== q || Y[116] !== F || Y[117] !== G
              ? ((V = (0, n.jsxs)("div", { className: q, children: [F, G, $] })),
                (Y[114] = $),
                (Y[115] = q),
                (Y[116] = F),
                (Y[117] = G),
                (Y[118] = V))
              : (V = Y[118]),
            Y[119] !== l ||
            Y[120] !== p ||
            Y[121] !== _ ||
            Y[122] !== k ||
            Y[123] !== w ||
            Y[124] !== M ||
            Y[125] !== O ||
            Y[126] !== L ||
            Y[127] !== D ||
            Y[128] !== V ||
            Y[129] !== W ||
            Y[130] !== z
              ? ((H = (0, n.jsx)(l, {
                  hideFooter: W,
                  ...z,
                  size: p,
                  icon: _,
                  title: k,
                  titleText: w,
                  headerActions: M,
                  isOpen: O,
                  onOpenChange: L,
                  footer: D,
                  children: V,
                })),
                (Y[119] = l),
                (Y[120] = p),
                (Y[121] = _),
                (Y[122] = k),
                (Y[123] = w),
                (Y[124] = M),
                (Y[125] = O),
                (Y[126] = L),
                (Y[127] = D),
                (Y[128] = V),
                (Y[129] = W),
                (Y[130] = z),
                (Y[131] = H))
              : (H = Y[131]),
            H
          )
        },
      },
    )
  },
  UmGt(e, t, l) {
    var n = l("ASxG"),
      a = l("OMIV")
    let i = n.YjP().refine((e) => e.trim().length > 0),
      s = n.Ikc({ skill_markdown_by_id: n.g1P(n.YjP(), n.L5J()).optional() }).catch({ skill_markdown_by_id: {} })
    l.d(
      t,
      {},
      {
        Uu: async function (e, t) {
          var l
          return (
            (l = (function (e) {
              let t = {}
              for (let [l, n] of Object.entries(s.parse(e).skill_markdown_by_id ?? {})) {
                let e = i.safeParse(n)
                e.success && (t[l] = e.data)
              }
              return t
            })(e.get(a.M9)?.getDynamicConfig("1852350085").value)),
            l[t]
          )
        },
      },
    )
  },
  XvU9(e, t, l) {
    l.d(t, { zS: () => N, Cy: () => M, Jc: () => U, p1: () => E })
    var n = l("alUj"),
      a = l("niyd"),
      i = l("RqCy"),
      s = l("wBBm"),
      r = l("fo2r"),
      o = l("PGrW"),
      u = l("zKw6"),
      d = l.n(u),
      c = l("meUz"),
      p = l("AApV"),
      g = l("Uokk"),
      m = l("SGsN"),
      h = l("MI1z"),
      f = l("C0re"),
      y = l("EEop"),
      b = l("GaA7"),
      I = l("OWtl"),
      v = l("ndjw"),
      x = l("kfGJ"),
      A = l("njDi"),
      _ = l("GkpV"),
      S = l("f22a"),
      k = l("oom3"),
      w = l("UmGt"),
      C = l("t4SC")
    function j(e, t) {
      let l = t.toLowerCase()
      return (
        e.find((e) => {
          let t = e.name.toLowerCase(),
            n = e.id.toLowerCase()
          return t === l || n === l
        }) ?? null
      )
    }
    var P = l("bPa2")
    let T = (0, i.Q8)(I.u, (e, t, { get: l }) =>
      e.derived$(null, () => {
        if ((0, f.hE)(t) || !l(_.g)) return
        let e = l(v.lE, { hostId: t }).data
        if (e?.codexHome != null)
          return l(y.Pc, {
            hostId: t,
            marketplacePath: (0, y.i9)(e.codexHome),
            pluginName: c.nSh,
            remoteMarketplaceName: null,
          }).data
      }),
    )
    function E(e) {
      let t,
        l,
        n = (0, a.c)(6),
        i = void 0 === e ? x.fI : e,
        s = (0, h.y)(i),
        r = b.appServices?.recommendedSkills != null && null != s
      n[0] !== s
        ? ((t = null == s ? null : d().join(s, "vendor_imports", "skills")), (n[0] = s), (n[1] = t))
        : (t = n[1])
      let o = null == s ? null : `${s}/skills/.system/skill-creator/SKILL.md`
      return (
        n[2] !== r || n[3] !== t || n[4] !== o
          ? ((l = { canInstallRecommendedSkills: r, defaultRecommendedRepoRoot: t, skillCreatorPath: o }),
            (n[2] = r),
            (n[3] = t),
            (n[4] = o),
            (n[5] = l))
          : (l = n[5]),
        l
      )
    }
    function M(e, t) {
      let l,
        n,
        s,
        u,
        d,
        c,
        p = (0, a.c)(23),
        g = void 0 === e ? x.fI : e,
        m = void 0 === t ? "all" : t,
        h = (0, r.gh)(I.u)
      p[0] !== g ? ((l = { hostId: g }), (p[0] = g), (p[1] = l)) : (l = p[1])
      let f = (0, r._U)(v.FM, l)
      p[2] !== f.data?.roots ? ((n = f.data?.roots ?? []), (p[2] = f.data?.roots), (p[3] = n)) : (n = p[3])
      let y = n,
        { skills: b, isFetching: _, isLoading: w, forceReload: C } = (0, P.a$)(y, g)
      p[4] !== C
        ? ((s = async () => {
            await C()
          }),
          (p[4] = C),
          (p[5] = s))
        : (s = p[5])
      let j = s,
        E = (0, k.i6)(b),
        M = (0, o.No)((0, i.WT)("standalone" === m ? T : null, g)),
        U = (0, S.OP)(E),
        N = f.isFetching || _,
        R = f.isLoading || w
      return (
        p[6] !== j || p[7] !== h
          ? ((u = () => {
              ;((0, A.j)(h.queryClient), j())
            }),
            (p[6] = j),
            (p[7] = h),
            (p[8] = u))
          : (u = p[8]),
        p[9] !== E || p[10] !== M || p[11] !== b || p[12] !== m
          ? ((d = "standalone" === m ? (0, S.cy)(b, M ?? void 0) : E),
            (p[9] = E),
            (p[10] = M),
            (p[11] = b),
            (p[12] = m),
            (p[13] = d))
          : (d = p[13]),
        p[14] !== j ||
        p[15] !== b ||
        p[16] !== U ||
        p[17] !== N ||
        p[18] !== R ||
        p[19] !== u ||
        p[20] !== d ||
        p[21] !== y
          ? ((c = {
              forceReloadSkills: j,
              installedSkillMatchKeys: U,
              installedSkillMetadata: b,
              isFetching: N,
              isLoading: R,
              markSkillsUpdated: u,
              skills: d,
              workspaceRoots: y,
            }),
            (p[14] = j),
            (p[15] = b),
            (p[16] = U),
            (p[17] = N),
            (p[18] = R),
            (p[19] = u),
            (p[20] = d),
            (p[21] = y),
            (p[22] = c))
          : (c = p[22]),
        c
      )
    }
    function U(e, t, l) {
      let n,
        i,
        s,
        o,
        u = (0, a.c)(15)
      u[0] !== t || u[1] !== l ? ((n = { hostId: t, loadOnMount: l }), (u[0] = t), (u[1] = l), (u[2] = n)) : (n = u[2])
      let {
          data: d,
          errorMessage: c,
          isLoading: p,
          refresh: g,
        } = (function (e) {
          let t,
            l,
            n,
            i,
            s,
            o = (0, a.c)(19),
            { hostId: u, loadOnMount: d } = e,
            c = void 0 === d || d,
            p = (0, r.gh)(I.u)
          o[0] !== c ? ((t = { enabled: c }), (o[0] = c), (o[1] = t)) : (t = o[1])
          let g = (0, r._U)(C.ev, u, t),
            m = g.data?.error ?? (g.error ? (g.error.message ?? g.error) : null)
          o[2] !== u || o[3] !== p
            ? ((l = async () => {
                let e = await (0, C.q_)({ hostId: u, refresh: !0 })
                p.query.setData(C.ev, u, e)
              }),
              (o[2] = u),
              (o[3] = p),
              (o[4] = l))
            : (l = o[4])
          let h = l
          o[5] !== u || o[6] !== g.data?.skills || o[7] !== p
            ? ((n = async (e) => {
                let t = j(g.data?.skills ?? [], e)
                if (t) return t
                let l = await (0, C.q_)({ hostId: u, refresh: !1 })
                return (p.query.setData(C.ev, u, l), j(l.skills, e))
              }),
              (o[5] = u),
              (o[6] = g.data?.skills),
              (o[7] = p),
              (o[8] = n))
            : (n = o[8])
          let f = n
          o[9] !== u || o[10] !== p
            ? ((i = async (e) => {
                let { skill: t, installRoot: l } = e
                return (0, C.kL)({
                  hostId: u,
                  skillId: t.id,
                  repoPath: t.repoPath,
                  installRoot: void 0 === l ? null : l,
                  skillStatsigOverride: await (0, w.Uu)(p, t.id),
                })
              }),
              (o[9] = u),
              (o[10] = p),
              (o[11] = i))
            : (i = o[11])
          let y = i
          return (
            o[12] !== f || o[13] !== m || o[14] !== y || o[15] !== g.data || o[16] !== g.isLoading || o[17] !== h
              ? ((s = {
                  data: g.data,
                  errorMessage: m,
                  isLoading: g.isLoading,
                  refresh: h,
                  ensureSkillByName: f,
                  installSkill: y,
                }),
                (o[12] = f),
                (o[13] = m),
                (o[14] = y),
                (o[15] = g.data),
                (o[16] = g.isLoading),
                (o[17] = h),
                (o[18] = s))
              : (s = o[18]),
            s
          )
        })(n),
        m = l ? c : null,
        h = l && p
      u[3] !== l || u[4] !== g
        ? ((i = async () => {
            l && (await g())
          }),
          (u[3] = l),
          (u[4] = g),
          (u[5] = i))
        : (i = u[5])
      let f = l ? (d?.repoRoot ?? e) : null
      return (
        u[6] !== d?.skills || u[7] !== l
          ? ((s = l ? (d?.skills ?? []) : []), (u[6] = d?.skills), (u[7] = l), (u[8] = s))
          : (s = u[8]),
        u[9] !== m || u[10] !== h || u[11] !== i || u[12] !== f || u[13] !== s
          ? ((o = { errorMessage: m, isLoading: h, refresh: i, repoRoot: f, skills: s }),
            (u[9] = m),
            (u[10] = h),
            (u[11] = i),
            (u[12] = f),
            (u[13] = s),
            (u[14] = o))
          : (o = u[14]),
        o
      )
    }
    function N(e) {
      let t,
        l,
        i,
        o,
        u,
        d,
        c,
        f = (0, a.c)(20),
        { forceReloadSkills: y, hostId: b, onInstalled: v } = e,
        x = (0, r.gh)(I.u),
        _ = null != (0, h.y)(b),
        [S, k] = (0, p.useState)(null)
      f[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = Symbol()), (f[0] = t)) : (t = f[0])
      let j = (0, p.useRef)(t)
      f[1] === Symbol.for("react.memo_cache_sentinel") ? ((l = {}), (f[1] = l)) : (l = f[1])
      let [P, T] = (0, p.useState)(l)
      f[2] !== x
        ? ((i = {
            mutationFn: async (e) => (0, C.kL)({ ...e, skillStatsigOverride: await (0, w.Uu)(x, e.skillId) }),
            networkMode: "always",
          }),
          (f[2] = x),
          (f[3] = i))
        : (i = f[3])
      let E = (0, s.n)(i)
      ;(f[4] !== b
        ? ((o = () => {
            ;((j.current = Symbol()), k(null), T((e) => ({ ...e, [b]: [] })))
          }),
          (f[4] = b),
          (f[5] = o))
        : (o = f[5]),
        f[6] !== _ || f[7] !== y || f[8] !== b || f[9] !== E || f[10] !== v || f[11] !== x
          ? ((u = (e, t) => {
              if (!_) return
              let l = j.current
              ;(k(e.id),
                E.mutate(
                  { hostId: b, skillId: e.id, repoPath: e.repoPath, installRoot: t },
                  {
                    onSuccess: (t, a) => {
                      t.success &&
                        j.current === l &&
                        (T((e) => {
                          let t = e[a.hostId]
                          return t?.includes(a.skillId) ? e : { ...e, [a.hostId]: [...(t ?? []), a.skillId] }
                        }),
                        (0, A.j)(x.queryClient),
                        y(),
                        v?.(),
                        x
                          .get(m.Id)
                          .success(
                            (0, n.jsx)(g.A, {
                              id: "skills.recommended.installSuccess",
                              defaultMessage: "{skillName} skill installed",
                              values: { skillName: (0, n.jsx)("span", { className: "font-medium", children: e.name }) },
                            }),
                          ))
                    },
                    onSettled: () => {
                      j.current === l && k((t) => (t === e.id ? null : t))
                    },
                  },
                ))
            }),
            (f[6] = _),
            (f[7] = y),
            (f[8] = b),
            (f[9] = E),
            (f[10] = v),
            (f[11] = x),
            (f[12] = u))
          : (u = f[12]))
      let M = P[b]
      return (
        f[13] !== M ? ((d = new Set(M)), (f[13] = M), (f[14] = d)) : (d = f[14]),
        f[15] !== S || f[16] !== o || f[17] !== u || f[18] !== d
          ? ((c = {
              clearInstalledRecommendedSkills: o,
              installRecommendedSkill: u,
              installedRecommendedSkillIds: d,
              installingSkillId: S,
            }),
            (f[15] = S),
            (f[16] = o),
            (f[17] = u),
            (f[18] = d),
            (f[19] = c))
          : (c = f[19]),
        c
      )
    }
  },
}
//# sourceMappingURL=757719.831bea6b73.js.map
