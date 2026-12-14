export const __rspack_esm_ids = [241608]
export const __webpack_modules__ = {
  pLCN(e, t) {
    t.A = { heading: "heading-kbSEKn" }
  },
  Mcjx(e, t) {
    t.A = {
      phone: "phone-SlfcJ2",
      phoneScreen: "phoneScreen-JYQ0tJ",
      phoneStatusBar: "phoneStatusBar-JnA1AP",
      phoneStatus: "phoneStatus-IbDbCk",
      phoneSignal: "phoneSignal-s9VNy7",
      phoneBattery: "phoneBattery-WSoKB2",
      message: "message-g_JH3p",
      messageHeader: "messageHeader-e6xvff",
      messageHeading: "messageHeading-FTrQwN",
      messageBrandIcon: "messageBrandIcon-YWaSCO",
      messageSend: "messageSend-wxJx2P",
      messageRecipients: "messageRecipients-dkl0oj",
      messageRecipient: "messageRecipient-fD1jG1",
      messageAvatar: "messageAvatar-tTMgMG",
      messageRemove: "messageRemove-qUYJch",
      messageSubject: "messageSubject-QkYnLw",
      messageBody: "messageBody-dPahx9",
      emailBody: "emailBody-kpIKfu",
      slackBody: "slackBody-L10Enb",
      emailMessage: "emailMessage-mDm2XP",
    }
  },
  qlCY(e, t, a) {
    e.exports = a.p + "assets/59a15f785f56.svg"
  },
  rrDt(e, t, a) {
    a.d(t, { AeonAppearancePicker: () => ec })
    var n = a("alUj"),
      s = a("niyd"),
      r = a("fo2r"),
      l = a("VsZQ"),
      i = a("To5n"),
      o = a("Biv6"),
      c = a("SPnB"),
      d = a("SGsN"),
      u = a("m22M"),
      m = a("kB0c"),
      h = a("OWtl"),
      p = a("tSEg"),
      f = a("WFY2"),
      x = a("kpIY"),
      g = a("anAd"),
      v = a("Qj3r"),
      y = a("on57"),
      b = a("AApV"),
      j = a("Uokk"),
      A = a("E8Sp"),
      _ = a("Kwur"),
      w = a("ygO2"),
      k = a("fUne"),
      M = a("mUDD"),
      N = a("HOLv"),
      I = a("bVeK"),
      S = a("zLIa"),
      C = a("T1PX"),
      P = a("DV3c"),
      U = a("H3bB"),
      z = a("hTGv"),
      T = a("e7sX"),
      R = a("SPXR"),
      E = a("loYM"),
      D = a("oz6U"),
      B = a("bmdO"),
      q = a("jTFC"),
      O = a("IIBl"),
      F = a("jPCa"),
      G = a("z8vb"),
      $ = a("MVXB"),
      Q = a("NAxy"),
      L = a("q3j5"),
      K = a("Te26"),
      H = a("TMjP"),
      V = a("liTb"),
      W = a("HJwm"),
      X = a("pLCN")
    function Y(e) {
      let t,
        a,
        i,
        o,
        d,
        u,
        m,
        p,
        f,
        x,
        Y,
        en,
        es,
        er,
        el,
        ei,
        eo,
        ec,
        ed,
        eu,
        em,
        eh,
        ep,
        ef,
        ex,
        eg,
        ev,
        ey,
        eb,
        ej,
        eA,
        e_,
        ew,
        ek,
        eM,
        eN = (0, s.c)(247),
        {
          ref: eI,
          appearance: eS,
          name: eC,
          namePending: eP,
          identity: eU,
          petId: ez,
          orbitId: eT,
          characterConversationId: eR,
          refreshEnabled: eE,
          onSave: eD,
          variant: eB,
          disabled: eq,
          readOnly: eO,
          readOnlyName: eF,
          onClose: eG,
          defaultOpen: e$,
          triggerContent: eQ,
          onCloseAutoFocus: eL,
          onTrigger: eK,
        } = e,
        eH = void 0 === eU ? "orbit-draft" : eU,
        eV = void 0 === eB ? "toolbar" : eB,
        eW = void 0 !== eq && eq,
        eX = void 0 !== eO && eO,
        eY = void 0 !== eF && eF,
        eZ = void 0 !== e$ && e$,
        eJ = (0, r.gh)(h.u),
        e0 = (0, b.useContext)(R.Zt),
        e1 = (0, l.A)(),
        e2 = (0, b.useId)(),
        e5 = (0, b.useId)(),
        e3 = null == eC || (0, L.x)(eC) ? "Dot" : eC
      eN[0] !== eS || eN[1] !== eZ || eN[2] !== eG
        ? ((t = () => (eZ || null != eG ? { appearance: eS, name: null } : null)),
          (eN[0] = eS),
          (eN[1] = eZ),
          (eN[2] = eG),
          (eN[3] = t))
        : (t = eN[3])
      let [e7, e6] = (0, b.useState)(t),
        e4 = e7?.name ?? e3,
        [e8, e9] = (0, b.useState)(!1),
        [te, tt] = (0, b.useState)(null),
        [ta, tn] = (0, b.useState)(!1),
        [ts, tr] = (0, b.useState)(!1),
        tl = (0, r.Ul)(c.chatGptAuthenticatedAccountId$),
        ti = (0, r.Ul)(c.chatGptAuthenticatedUserId$),
        to = (0, r.Ul)(eE ?? K.Gb)
      eN[4] !== e0 || eN[5] !== to
        ? ((a = function () {
            ;(to && (0, z.gX)(), null == e0 ? (0, z.Oz)() : (0, z.iE)())
          }),
          (eN[4] = e0),
          (eN[5] = to),
          (eN[6] = a))
        : (a = eN[6])
      let tc = a
      eN[7] !== e4
        ? ((i = Array.from((o = e4.trim())).length > 24 || o.includes("\\")), (eN[7] = e4), (eN[8] = i), (eN[9] = o))
        : ((i = eN[8]), (o = eN[9]))
      let td = i,
        tu = o.length > 0 && !td,
        tm = null != eT && !eY && o !== e3,
        th = null != e7 && !eW && !eX && tm && tu && !ts
      ;(eN[10] !== tl || eN[11] !== eT || eN[12] !== o || eN[13] !== ti
        ? ((d = ["cloud-aeon-name-moderation", tl, ti, eT, o]),
          (eN[10] = tl),
          (eN[11] = eT),
          (eN[12] = o),
          (eN[13] = ti),
          (eN[14] = d))
        : (d = eN[14]),
        eN[15] !== tl || eN[16] !== o || eN[17] !== ti
          ? ((u = (e) => {
              let { signal: t } = e
              return (async function (e, t, a, n) {
                var s
                if (null == t || null == a) throw Error("Name moderation requires an authenticated account")
                await ((s = n),
                new Promise((e, t) => {
                  s.throwIfAborted()
                  let a = setTimeout(() => {
                      ;(s.removeEventListener("abort", n), e())
                    }, 400),
                    n = () => {
                      ;(clearTimeout(a), t(new DOMException("Name check cancelled", "AbortError")))
                    }
                  s.addEventListener("abort", n, { once: !0 })
                }))
                let r = await _.Request.safePost("/tbo/name/validate", {
                  requestBody: { name: e },
                  additionalHeaders: { "ChatGPT-Account-ID": t },
                  expectedIdentity: { accountId: t, userId: a },
                  expectedErrorStatuses: [400],
                  retry: !1,
                  signal: n,
                })
                if ((n.throwIfAborted(), r.name !== e)) throw Error("Name moderation returned a different name")
                return r.name
              })(o, tl, ti, t)
            }),
            (eN[15] = tl),
            (eN[16] = o),
            (eN[17] = ti),
            (eN[18] = u))
          : (u = eN[18]),
        eN[19] !== th || eN[20] !== d || eN[21] !== u
          ? ((m = {
              queryKey: d,
              gcTime: 0,
              retry: !1,
              refetchOnWindowFocus: !1,
              refetchOnReconnect: !1,
              staleTime: 0,
              enabled: th,
              subscribed: th,
              queryFn: u,
            }),
            (eN[19] = th),
            (eN[20] = d),
            (eN[21] = u),
            (eN[22] = m))
          : (m = eN[22]))
      let { data: tp, error: tf, isFetching: tx, refetch: tg } = (0, v.I)(m, eJ.queryClient)
      eN[23] !== tf || eN[24] !== tx || eN[25] !== te
        ? ((p = "name" === te || (!tx && (0, O.ym)(tf))), (eN[23] = tf), (eN[24] = tx), (eN[25] = te), (eN[26] = p))
        : (p = eN[26])
      let tv = p,
        ty = !tv && (!tm || (tu && !ts && (to || (!tx && (tp === o || null != tf)))))
      eN[27] !== e4 || eN[28] !== eT || eN[29] !== te || eN[30] !== o
        ? ((f = (e, t) => {
            let a = e.replace(/[\r\n]/g, ""),
              n = null == eT ? a : ea(a),
              s = null == eT ? o : ea(e4).trim(),
              r = t ? a : n
            ;(e6((e) => (null == e ? null : { ...e, name: r })),
              tn(null != eT && r.includes("\\")),
              ("name" !== te || n.trim() !== s) && tt(null))
          }),
          (eN[27] = e4),
          (eN[28] = eT),
          (eN[29] = te),
          (eN[30] = o),
          (eN[31] = f))
        : (f = eN[31])
      let tb = f,
        tj = (0, b.useRef)(null),
        tA = (0, b.useRef)(null),
        t_ = (0, b.useRef)(null),
        tw = (0, b.useRef)(null),
        tk = (0, b.useRef)(null),
        tM = (0, b.useRef)(null),
        tN = (0, b.useRef)(!1),
        tI = (0, C.I)(),
        tS = null == e0
      eN[32] !== tS ? ((x = { afterAnimation: tS }), (eN[32] = tS), (eN[33] = x)) : (x = eN[33])
      let tC = (0, P.E)(x),
        [tP, tU] = (0, b.useState)(!1),
        tz = (0, r._U)("orbit-draft" !== eH && H.r, eH),
        tT = null != eR && !tz,
        tR = tT && to,
        tE = (0, r._U)(e7?.appearance?.avatar === "pet" && null == ez ? F.Tr : null, eR ?? eH),
        tD = (0, r._U)(eS?.avatar === "pet" || e7?.appearance?.avatar === "pet" ? F.Gn : null, ez),
        tB = null == ez ? tE?.pet : tD,
        tq = e7?.pet === void 0 ? tB : e7.pet,
        tO = eS?.avatar === "pet" ? tD : null,
        tF = eS?.avatar === "pet" && null != ez ? null : (eS?.avatar ?? null),
        tG = e7?.appearance?.avatar === "pet" ? tq : null,
        t$ = e7?.appearance?.avatar === "pet" && null != ez ? null : (e7?.appearance?.avatar ?? null),
        tQ = e7?.pet === void 0 && e7?.appearance?.avatar === "pet" && eS?.avatar === "pet",
        tL =
          e7?.pet !== void 0 &&
          (null == e7.pet ? eS?.avatar === "pet" : eS?.avatar !== "pet" || e7.pet.id !== (tB?.id ?? ez))
      eN[34] !== e3 || eN[35] !== tL || eN[36] !== eY || eN[37] !== o
        ? ((Y = (!eY && o !== e3.trim()) || tL),
          (eN[34] = e3),
          (eN[35] = tL),
          (eN[36] = eY),
          (eN[37] = o),
          (eN[38] = Y))
        : (Y = eN[38])
      let tK = Y,
        tH = e7?.pendingPreset != null,
        tV = !tH && (!tT || tQ || (e7?.appearance?.avatar === "pet" ? null != tq : tP)),
        tW = tV && !(void 0 !== eP && eP) && ty,
        tX = "profile" === eV || "hero" === eV,
        tY = "name" === eV || "compact-name" === eV
      eN[39] !== eH || eN[40] !== tF || eN[41] !== tO
        ? ((en =
            null != tO
              ? (0, n.jsx)(E.s, { pet: tO })
              : (0, n.jsx)(q.Xm, { className: "size-full", avatar: tF, identity: eH, animated: !1 })),
          (eN[39] = eH),
          (eN[40] = tF),
          (eN[41] = tO),
          (eN[42] = en))
        : (en = eN[42])
      let tZ = en
      ;((eW || eX) && null != e7 && e6(null),
        eN[43] !== eS ||
        eN[44] !== eW ||
        eN[45] !== tT ||
        eN[46] !== tX ||
        eN[47] !== eG ||
        eN[48] !== tI ||
        eN[49] !== eV
          ? ((es = (e) => {
              ;(0, U.S)({
                source: e ? tk.current : tM.current,
                destination: () => (e ? tM.current : tk.current),
                reducedMotion: tI || !tN.current || (!tX && "compact" !== eV) || !tT,
                update: () => {
                  ;(e6(e && !eW ? { appearance: eS, name: null } : null), tt(null), tn(!1), tr(!1), tU(!1), e || eG?.())
                },
              })
            }),
            (eN[43] = eS),
            (eN[44] = eW),
            (eN[45] = tT),
            (eN[46] = tX),
            (eN[47] = eG),
            (eN[48] = tI),
            (eN[49] = eV),
            (eN[50] = es))
          : (es = eN[50]))
      let tJ = es
      ;((eN[51] !== tJ || eN[52] !== eW || eN[53] !== tT || eN[54] !== e8 || eN[55] !== tc || eN[56] !== eX
        ? ((er = () => ({
            open(e) {
              eW || eX || e8 || ((tN.current = e.detail > 0), (tw.current = e.currentTarget), tT && tc(), tJ(!0))
            },
          })),
          (eN[51] = tJ),
          (eN[52] = eW),
          (eN[53] = tT),
          (eN[54] = e8),
          (eN[55] = tc),
          (eN[56] = eX),
          (eN[57] = er))
        : (er = eN[57]),
      (0, b.useImperativeHandle)(eI, er),
      eN[58] !== tp ||
        eN[59] !== tJ ||
        eN[60] !== tg ||
        eN[61] !== tq ||
        eN[62] !== tT ||
        eN[63] !== e3 ||
        eN[64] !== tf ||
        eN[65] !== tm ||
        eN[66] !== eD ||
        eN[67] !== eY ||
        eN[68] !== o ||
        eN[69] !== tQ)
        ? ((el = function (e) {
            return (
              e9(!0),
              tt(null),
              (tm && tp !== o && null == tf ? tg({ cancelRefetch: !1 }) : Promise.resolve(null))
                .then(async (t) => {
                  if (null != t) {
                    if ((0, O.ym)(t.error)) throw t.error
                    if (null == t.error && t.data !== o) return
                  }
                  ;(await (async function (e) {
                    if (tQ) {
                      let t = await eD(e, o)
                      return (t && tT && tj.current?.saveCustom(), t)
                    }
                    if (e?.avatar === "pet" && null != tq) {
                      let t = await eD(e, o, tq)
                      return (t && tT && tj.current?.saveCustom(), t)
                    }
                    return tT
                      ? null != tj.current && (await tj.current.save(eY || o === e3 ? void 0 : o), !0)
                      : eD(e, o)
                  })(e))
                    ? tJ(!1)
                    : tt("save")
                })
                .catch((e) => {
                  tt((0, O.ym)(e) ? "name" : "save")
                })
                .finally(() => {
                  e9(!1)
                })
            )
          }),
          (eN[58] = tp),
          (eN[59] = tJ),
          (eN[60] = tg),
          (eN[61] = tq),
          (eN[62] = tT),
          (eN[63] = e3),
          (eN[64] = tf),
          (eN[65] = tm),
          (eN[66] = eD),
          (eN[67] = eY),
          (eN[68] = o),
          (eN[69] = tQ),
          (eN[70] = el))
        : (el = eN[70]),
        eN[71] !== tW ||
        eN[72] !== eW ||
        eN[73] !== e7 ||
        eN[74] !== e4 ||
        eN[75] !== e8 ||
        eN[76] !== eC ||
        eN[77] !== td ||
        eN[78] !== el ||
        eN[79] !== tR ||
        eN[80] !== o.length
          ? ((ei = function (e) {
              if ((e.preventDefault(), !tR || null != tA.current)) {
                if (e4 !== eC && td) {
                  tn(!0)
                  let t = e.currentTarget.elements.namedItem("nickname")
                  t instanceof HTMLElement && t.focus()
                  return
                }
                null == e7 || e8 || eW || 0 === o.length || !tW || el(e7.appearance)
              }
            }),
            (eN[71] = tW),
            (eN[72] = eW),
            (eN[73] = e7),
            (eN[74] = e4),
            (eN[75] = e8),
            (eN[76] = eC),
            (eN[77] = td),
            (eN[78] = el),
            (eN[79] = tR),
            (eN[80] = o.length),
            (eN[81] = ei))
          : (ei = eN[81]))
      let t0 = ei
      eN[82] !== eW ||
      eN[83] !== e1 ||
      eN[84] !== e8 ||
      eN[85] !== eG ||
      eN[86] !== eT ||
      eN[87] !== eY ||
      eN[88] !== eJ
        ? ((eo = function () {
            null == eT ||
              e8 ||
              eW ||
              eY ||
              (e6(null),
              eG?.(),
              eJ
                .get(A.gM)
                .navigate((0, V.xP)(eT), {
                  state: { prefillPrompt: e1.formatMessage($.ND), focusComposerNonce: Date.now() },
                }))
          }),
          (eN[82] = eW),
          (eN[83] = e1),
          (eN[84] = e8),
          (eN[85] = eG),
          (eN[86] = eT),
          (eN[87] = eY),
          (eN[88] = eJ),
          (eN[89] = eo))
        : (eo = eN[89])
      let t1 = eo
      eN[90] === Symbol.for("react.memo_cache_sentinel")
        ? ((ec = (0, n.jsx)(j.A, {
            id: "restricted.aeonAppearancePicker.nameFormatError.limit",
            defaultMessage: "Use up to {limit} characters without backslashes",
            values: { limit: 24 },
          })),
          (eN[90] = ec))
        : (ec = eN[90])
      let t2 = ec
      eN[91] === Symbol.for("react.memo_cache_sentinel")
        ? ((ed = (0, n.jsx)(j.A, { ...O.Bw.rejected })), (eN[91] = ed))
        : (ed = eN[91])
      let t5 = ed,
        t3 = ta || tv,
        t7 = null
      ta ? (t7 = t2) : tv ? (t7 = t5) : null == eT || eY || ts || 24 !== Array.from(e4).length || (t7 = t2)
      let t6 = tT ? S.TM : S.pd,
        t4 = tT ? "sr-only" : "text-sm font-medium select-none"
      ;(eN[92] === Symbol.for("react.memo_cache_sentinel")
        ? ((eu = (0, n.jsx)(j.A, { id: "restricted.aeonAppearancePicker.name", defaultMessage: "Nickname" })),
          (eN[92] = eu))
        : (eu = eN[92]),
        eN[93] !== e2 || eN[94] !== t4
          ? ((em = (0, n.jsx)("label", { className: t4, htmlFor: e2, children: eu })),
            (eN[93] = e2),
            (eN[94] = t4),
            (eN[95] = em))
          : (em = eN[95]),
        eN[96] !== eJ
          ? ((eh = (e) => {
              null != e && eJ.set($.s_, !0)
            }),
            (eN[96] = eJ),
            (eN[97] = eh))
          : (eh = eN[97]))
      let t8 = tT ? "display" : "default",
        t9 = null != t7 ? e5 : void 0,
        ae = null == eT ? 24 : void 0,
        at = tT ? 1 : void 0
      ;(eN[98] !== ts || eN[99] !== tb
        ? ((ep = (e) => tb(e.target.value, ts)), (eN[98] = ts), (eN[99] = tb), (eN[100] = ep))
        : (ep = eN[100]),
        eN[101] === Symbol.for("react.memo_cache_sentinel") ? ((ef = () => tr(!0)), (eN[101] = ef)) : (ef = eN[101]),
        eN[102] !== tb
          ? ((ex = (e) => {
              ;(tr(!1), tb(e.currentTarget.value, !1))
            }),
            (eN[102] = tb),
            (eN[103] = ex))
          : (ex = eN[103]),
        eN[104] !== tT
          ? ((eg = (e) => {
              tT &&
                "Enter" === e.key &&
                !e.nativeEvent.isComposing &&
                (e.preventDefault(), e.currentTarget.form?.requestSubmit())
            }),
            (eN[104] = tT),
            (eN[105] = eg))
          : (eg = eN[105]),
        eN[106] === Symbol.for("react.memo_cache_sentinel")
          ? ((ev = (e) => {
              ;(e.preventDefault(), tn(!0), e.currentTarget.focus())
            }),
            (eN[106] = ev))
          : (ev = eN[106]),
        eN[107] !== t6 ||
        eN[108] !== e4 ||
        eN[109] !== t3 ||
        eN[110] !== e8 ||
        eN[111] !== e2 ||
        eN[112] !== eY ||
        eN[113] !== eh ||
        eN[114] !== t8 ||
        eN[115] !== t9 ||
        eN[116] !== ae ||
        eN[117] !== at ||
        eN[118] !== ep ||
        eN[119] !== ex ||
        eN[120] !== eg
          ? ((ey = (0, n.jsx)(t6, {
              id: e2,
              ref: eh,
              name: "nickname",
              variant: t8,
              "aria-describedby": t9,
              "aria-invalid": t3,
              autoFocus: !0,
              onFocus: et,
              value: e4,
              placeholder: "Dot",
              maxLength: ae,
              rows: at,
              readOnly: eY,
              disabled: e8,
              onChange: ep,
              onCompositionStart: ef,
              onCompositionEnd: ex,
              onKeyDown: eg,
              onInvalid: ev,
            })),
            (eN[107] = t6),
            (eN[108] = e4),
            (eN[109] = t3),
            (eN[110] = e8),
            (eN[111] = e2),
            (eN[112] = eY),
            (eN[113] = eh),
            (eN[114] = t8),
            (eN[115] = t9),
            (eN[116] = ae),
            (eN[117] = at),
            (eN[118] = ep),
            (eN[119] = ex),
            (eN[120] = eg),
            (eN[121] = ey))
          : (ey = eN[121]),
        eN[122] !== tT || eN[123] !== t3 || eN[124] !== t7 || eN[125] !== e5 || eN[126] !== tR
          ? ((eb =
              (!tT || null != t7) &&
              (0, n.jsxs)("div", {
                className: (0, y.A)("grid text-sm select-none", tR && "-mt-2 -mb-5 leading-5"),
                children: [
                  !tT &&
                    (0, n.jsxs)(n.Fragment, {
                      children: [
                        (0, n.jsx)("span", {
                          className: "invisible col-start-1 row-start-1",
                          "aria-hidden": !0,
                          children: t2,
                        }),
                        (0, n.jsx)("span", {
                          className: "invisible col-start-1 row-start-1",
                          "aria-hidden": !0,
                          children: t5,
                        }),
                      ],
                    }),
                  (0, n.jsx)("p", {
                    id: e5,
                    className: (0, y.A)("col-start-1 row-start-1", t3 ? "text-danger" : "text-secondary"),
                    role: t3 ? "alert" : "status",
                    children: t7,
                  }),
                ],
              })),
            (eN[122] = tT),
            (eN[123] = t3),
            (eN[124] = t7),
            (eN[125] = e5),
            (eN[126] = tR),
            (eN[127] = eb))
          : (eb = eN[127]),
        eN[128] !== em || eN[129] !== ey || eN[130] !== eb
          ? ((ej = (0, n.jsxs)(M.RW, { children: [em, ey, eb] })),
            (eN[128] = em),
            (eN[129] = ey),
            (eN[130] = eb),
            (eN[131] = ej))
          : (ej = eN[131]))
      let aa = ej
      eN[132] !== te || eN[133] !== tR
        ? ((eA =
            tR && "save" !== te
              ? null
              : (0, n.jsx)("p", {
                  role: "alert",
                  "aria-hidden": "save" !== te,
                  className: (0, y.A)("text-sm text-danger", { invisible: "save" !== te }),
                  children: (0, n.jsx)(j.A, {
                    id: "restricted.aeonAppearancePicker.saveFailed",
                    defaultMessage: "Couldn\u2019t save your changes. Try again.",
                  }),
                })),
          (eN[132] = te),
          (eN[133] = tR),
          (eN[134] = eA))
        : (eA = eN[134])
      let an = eA
      if (
        eN[135] !== tW ||
        eN[136] !== tV ||
        eN[137] !== e7 ||
        eN[138] !== tT ||
        eN[139] !== tH ||
        eN[140] !== tK ||
        eN[141] !== e1 ||
        eN[142] !== e8 ||
        eN[143] !== an ||
        eN[144] !== tR ||
        eN[145] !== o.length
      ) {
        let e,
          t,
          a,
          s,
          r,
          l = !tR && an,
          i = tR && "px-3.5"
        eN[148] !== i ? ((e = (0, y.A)("justify-center", i)), (eN[148] = i), (eN[149] = e)) : (e = eN[149])
        let c = tR ? "solidNeutral" : "primary",
          d = tR ? "workPopover" : "dialog",
          u = e8 || 0 === o.length || !tW
        ;(eN[150] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, n.jsx)(j.A, { id: "restricted.aeonAppearancePicker.save", defaultMessage: "Save" })),
            (eN[150] = t))
          : (t = eN[150]),
          eN[151] !== e8 || eN[152] !== e || eN[153] !== c || eN[154] !== d || eN[155] !== u
            ? ((a = (0, n.jsx)(w.$, {
                ref: tA,
                className: e,
                type: "submit",
                color: c,
                size: d,
                loading: e8,
                "aria-busy": e8,
                disabled: u,
                children: t,
              })),
              (eN[151] = e8),
              (eN[152] = e),
              (eN[153] = c),
              (eN[154] = d),
              (eN[155] = u),
              (eN[156] = a))
            : (a = eN[156]))
        let m =
          !tT &&
          (0, n.jsxs)(w.$, {
            className: "justify-center",
            type: "button",
            color: "secondary",
            size: "dialog",
            disabled: e8,
            onClick: function () {
              null != e7 && e6({ ...e7, appearance: (0, D.hH)(e7.appearance) })
            },
            children: [
              (0, n.jsx)(N.I, { asset: g.o }),
              (0, n.jsx)(j.A, { id: "restricted.aeonAppearancePicker.randomize", defaultMessage: "Randomize" }),
            ],
          })
        ;(eN[157] !== l || eN[158] !== a || eN[159] !== m
          ? ((s = (0, n.jsxs)(n.Fragment, { children: [l, a, m] })),
            (eN[157] = l),
            (eN[158] = a),
            (eN[159] = m),
            (eN[160] = s))
          : (s = eN[160]),
          (ew = s),
          eN[161] !== tV ||
          eN[162] !== tH ||
          eN[163] !== tK ||
          eN[164] !== e1 ||
          eN[165] !== e8 ||
          eN[166] !== ew ||
          eN[167] !== tR
            ? ((r = function (e, t) {
                let a = void 0 === t ? "gallery" : t,
                  s = (tK || e || tH) && ("load-error" !== a || tV)
                return !tR || e8 || s
                  ? ew
                  : "customize" === a
                    ? null
                    : (0, n.jsx)(k.HM, {
                        asChild: !0,
                        children: (0, n.jsx)(w.$, {
                          className: "mt-0.5",
                          type: "button",
                          color: "ghostActive",
                          size: "imageActionIcon",
                          radius: "small",
                          "aria-label": e1.formatMessage({ id: "common.close", defaultMessage: "Close" }),
                          onClick: ee,
                          children: (0, n.jsx)(I.pgK, { className: "opacity-80" }),
                        }),
                      })
              }),
              (eN[161] = tV),
              (eN[162] = tH),
              (eN[163] = tK),
              (eN[164] = e1),
              (eN[165] = e8),
              (eN[166] = ew),
              (eN[167] = tR),
              (eN[168] = r))
            : (r = eN[168]),
          (e_ = r),
          (eN[135] = tW),
          (eN[136] = tV),
          (eN[137] = e7),
          (eN[138] = tT),
          (eN[139] = tH),
          (eN[140] = tK),
          (eN[141] = e1),
          (eN[142] = e8),
          (eN[143] = an),
          (eN[144] = tR),
          (eN[145] = o.length),
          (eN[146] = e_),
          (eN[147] = ew))
      } else ((e_ = eN[146]), (ew = eN[147]))
      if (
        eN[169] !== tJ ||
        eN[170] !== eR ||
        eN[171] !== t1 ||
        eN[172] !== eW ||
        eN[173] !== e7 ||
        eN[174] !== tq ||
        eN[175] !== tT ||
        eN[176] !== eH ||
        eN[177] !== e3 ||
        eN[178] !== e1 ||
        eN[179] !== tY ||
        eN[180] !== tC ||
        eN[181] !== tX ||
        eN[182] !== e8 ||
        eN[183] !== aa ||
        eN[184] !== eG ||
        eN[185] !== eL ||
        eN[186] !== eK ||
        eN[187] !== eT ||
        eN[188] !== tc ||
        eN[189] !== t$ ||
        eN[190] !== tZ ||
        eN[191] !== tG ||
        eN[192] !== eX ||
        eN[193] !== eY ||
        eN[194] !== e_ ||
        eN[195] !== eE ||
        eN[196] !== ew ||
        eN[197] !== an ||
        eN[198] !== tR ||
        eN[199] !== t0 ||
        eN[200] !== tF ||
        eN[201] !== eQ ||
        eN[202] !== tO ||
        eN[203] !== tz ||
        eN[204] !== eV
      ) {
        eM = Symbol.for("react.early_return_sentinel")
        e: {
          let e, t, a, s, r, l, i, o, c
          eN[207] !== e7 ||
          eN[208] !== eH ||
          eN[209] !== e3 ||
          eN[210] !== tY ||
          eN[211] !== tC ||
          eN[212] !== tX ||
          eN[213] !== eX ||
          eN[214] !== tF ||
          eN[215] !== tO ||
          eN[216] !== eV
            ? ((e = tY
                ? (0, n.jsx)("span", {
                    className: (0, y.A)(
                      "px-2.5 py-0.5",
                      "compact-name" === eV ? "truncate" : "line-clamp-3 break-words whitespace-normal",
                    ),
                    children: e3,
                  })
                : (0, n.jsxs)("span", {
                    className: (0, y.A)(
                      "relative flex items-center justify-center",
                      "hero" === eV && "size-16",
                      "compact" === eV && "size-5",
                      "profile" === eV && "size-12",
                      "toolbar" === eV && "size-full",
                    ),
                    children: [
                      (0, n.jsx)("span", {
                        ref: tk,
                        className: "block size-full",
                        "data-character-artwork": !0,
                        children:
                          null != tO
                            ? (0, n.jsx)(E.s, { pet: tO })
                            : (0, n.jsx)(q.Xm, {
                                className: "size-full",
                                avatar: tF,
                                identity: eH,
                                active: null == e7 && tC,
                                interactionTarget: t_,
                              }),
                      }),
                      tX && !eX ? (0, n.jsx)(G.I, { identity: eH, variant: eV }) : null,
                    ],
                  })),
              (eN[207] = e7),
              (eN[208] = eH),
              (eN[209] = e3),
              (eN[210] = tY),
              (eN[211] = tC),
              (eN[212] = tX),
              (eN[213] = eX),
              (eN[214] = tF),
              (eN[215] = tO),
              (eN[216] = eV),
              (eN[217] = e))
            : (e = eN[217])
          let d = e
          if (eX) {
            eM = d
            break e
          }
          eN[218] !== tJ || eN[219] !== tT || eN[220] !== e8 || eN[221] !== tc
            ? ((t = (e) => {
                e8 || (e && tT && tc(), tJ(e))
              }),
              (eN[218] = tJ),
              (eN[219] = tT),
              (eN[220] = e8),
              (eN[221] = tc),
              (eN[222] = t))
            : (t = eN[222])
          let u = !tR
          ;(eN[223] !== eL
            ? ((a = (e) => {
                ;(eL?.(e),
                  !e.defaultPrevented && tw.current?.isConnected && (e.preventDefault(), tw.current.focus()),
                  (tw.current = null))
              }),
              (eN[223] = eL),
              (eN[224] = a))
            : (a = eN[224]),
            eN[225] === Symbol.for("react.memo_cache_sentinel")
              ? ((s = () => {
                  tN.current = !0
                }),
                (r = () => {
                  tN.current = !0
                }),
                (l = () => {
                  tN.current = !1
                }),
                (eN[225] = s),
                (eN[226] = r),
                (eN[227] = l))
              : ((s = eN[225]), (r = eN[226]), (l = eN[227])),
            eN[228] !== e8
              ? ((i = (e) => {
                  ;((tN.current = !1), e8 && e.preventDefault())
                }),
                (eN[228] = e8),
                (eN[229] = i))
              : (i = eN[229]),
            eN[230] !== u || eN[231] !== a || eN[232] !== i
              ? ((o = {
                  "aria-describedby": void 0,
                  shouldStopPointerDownPropagation: u,
                  onCloseAutoFocus: a,
                  onPointerDownCapture: s,
                  onPointerDownOutside: r,
                  onKeyDownCapture: l,
                  onClick: J,
                  onEscapeKeyDown: i,
                }),
                (eN[230] = u),
                (eN[231] = a),
                (eN[232] = i),
                (eN[233] = o))
              : (o = eN[233]),
            eN[234] !== eW ||
            eN[235] !== tT ||
            eN[236] !== e1 ||
            eN[237] !== tY ||
            eN[238] !== tC ||
            eN[239] !== tX ||
            eN[240] !== eG ||
            eN[241] !== eK ||
            eN[242] !== tc ||
            eN[243] !== d ||
            eN[244] !== eQ ||
            eN[245] !== eV
              ? ((c =
                  eQ ??
                  (0, n.jsx)(w.$, {
                    ref: t_,
                    "aria-label": tY
                      ? void 0
                      : e1.formatMessage(
                          {
                            id: "restricted.aeonAppearancePicker.trigger.productName.dot",
                            defaultMessage: "Change your {productName}\u2019s appearance",
                          },
                          { productName: "dot" },
                        ),
                    className: (0, y.A)(
                      "toolbar" === eV && "conversation-header-control",
                      null != eG && "hidden",
                      tX && "group/avatar relative touch-none",
                      "profile" === eV && "-ms-1",
                      tY && "max-w-full [text-align:inherit]",
                    ),
                    color: tX ? "ghostTertiary" : "ghostActive",
                    radius: tY ? "small" : "default",
                    size: "toolbar" === eV ? "icon" : "inline",
                    disabled: eW,
                    onPointerEnter: () => {
                      tT && tC && tc()
                    },
                    onFocus: () => {
                      tT && tC && tc()
                    },
                    onClick: (e) => {
                      ;((tN.current = e.detail > 0),
                        e.stopPropagation(),
                        null != eK ? (e.preventDefault(), eK(e)) : (tw.current = null))
                    },
                    children: d,
                  })),
                (eN[234] = eW),
                (eN[235] = tT),
                (eN[236] = e1),
                (eN[237] = tY),
                (eN[238] = tC),
                (eN[239] = tX),
                (eN[240] = eG),
                (eN[241] = eK),
                (eN[242] = tc),
                (eN[243] = d),
                (eN[244] = eQ),
                (eN[245] = eV),
                (eN[246] = c))
              : (c = eN[246]),
            (ek = (0, n.jsx)(k.lG, {
              open: null != e7 && !eW,
              onOpenChange: t,
              size: tR ? "default" : "xxwide",
              contentClassName: W.A.modal,
              overlayClassName: W.A.backdrop,
              contentPosition: tT ? "scrollable" : "centered",
              variant: tT ? "mediaDetail" : "default",
              showDialogClose: !tR && !e8,
              shouldIgnoreClickOutside: e8,
              contentProps: o,
              triggerContent: c,
              children:
                null != e7
                  ? (0, n.jsxs)(M.R4, {
                      as: "form",
                      size: tT ? void 0 : "viewport",
                      variant: tT ? "chatgpt" : "default",
                      onKeyDown: Z,
                      onSubmit: t0,
                      children: [
                        (0, n.jsx)(M.c7, {
                          className: tT ? "sr-only" : "select-none",
                          title: (0, n.jsx)(k.L3, {
                            className: X.A.heading,
                            children: (0, n.jsx)(j.A, {
                              id: "restricted.aeonAppearancePicker.header.productName.dot",
                              defaultMessage: "Customize your {productName}",
                              values: { productName: (0, n.jsx)("strong", { children: "dot" }) },
                            }),
                          }),
                        }),
                        (function () {
                          if (null == e7) return null
                          if (tT) {
                            let e = {
                              id: e7.pendingPreset ?? null,
                              select: (e) => e6((t) => t && { ...t, pendingPreset: e }),
                            }
                            return (0, n.jsx)(b.Suspense, {
                              fallback: (0, n.jsx)(T.o, {
                                refreshEnabled: eE,
                                presetChoice: e8 ? void 0 : e,
                                title: aa,
                                footer: e_,
                                notice: tR ? an : void 0,
                                previewRef: tM,
                                previewFallback: tZ,
                                onCreatePet: eY || null == eT ? void 0 : t1,
                              }),
                              children: (0, n.jsx)(z.$O, {
                                refreshEnabled: eE,
                                presetChoice: e,
                                ref: tj,
                                previewRef: tM,
                                previewFallback: tZ,
                                conversationId: eR,
                                onReady: tU,
                                onCreatePet: eY || null == eT ? void 0 : t1,
                                disabled: e8,
                                pet: tq,
                                onSelectPet: (e) =>
                                  e6(
                                    (t) =>
                                      t && {
                                        ...t,
                                        pet: e,
                                        appearance: null == e ? null : { avatar: "pet", color: B.rc.pet },
                                      },
                                  ),
                                title: aa,
                                footer: e_,
                                notice: tR ? an : void 0,
                              }),
                            })
                          }
                          return (0, n.jsx)(M.OO, {
                            spacing: "large",
                            children: (0, n.jsxs)("div", {
                              className: "grid grid-cols-1 gap-6 sm:grid-cols-2",
                              children: [
                                (0, n.jsx)("div", { className: "sm:col-start-2 sm:row-start-1", children: aa }),
                                (0, n.jsx)("div", {
                                  className: "flex items-center justify-center sm:col-start-2 sm:row-start-2",
                                  children:
                                    null != tG
                                      ? (0, n.jsx)("div", {
                                          className: "size-32 sm:size-48",
                                          children: (0, n.jsx)(E.s, { pet: tG }),
                                        })
                                      : (0, n.jsx)(q.Xm, {
                                          className: "size-32 sm:size-48",
                                          avatar: t$,
                                          identity: eH,
                                          useSavedAvatar: !1,
                                        }),
                                }),
                                (0, n.jsx)(Q.Z, {
                                  className: "sm:col-start-1 sm:row-span-3 sm:row-start-1",
                                  legacy: tz,
                                  disabled: e8,
                                  selected: e7.appearance?.avatar ?? null,
                                  onChange: (e) => e6({ ...e7, appearance: { color: B.rc[e], avatar: e } }),
                                }),
                                (0, n.jsx)("div", {
                                  className: "flex flex-col justify-end gap-3 sm:col-start-2 sm:row-start-3",
                                  children: ew,
                                }),
                              ],
                            }),
                          })
                        })(),
                      ],
                    })
                  : null,
            })))
        }
        ;((eN[169] = tJ),
          (eN[170] = eR),
          (eN[171] = t1),
          (eN[172] = eW),
          (eN[173] = e7),
          (eN[174] = tq),
          (eN[175] = tT),
          (eN[176] = eH),
          (eN[177] = e3),
          (eN[178] = e1),
          (eN[179] = tY),
          (eN[180] = tC),
          (eN[181] = tX),
          (eN[182] = e8),
          (eN[183] = aa),
          (eN[184] = eG),
          (eN[185] = eL),
          (eN[186] = eK),
          (eN[187] = eT),
          (eN[188] = tc),
          (eN[189] = t$),
          (eN[190] = tZ),
          (eN[191] = tG),
          (eN[192] = eX),
          (eN[193] = eY),
          (eN[194] = e_),
          (eN[195] = eE),
          (eN[196] = ew),
          (eN[197] = an),
          (eN[198] = tR),
          (eN[199] = t0),
          (eN[200] = tF),
          (eN[201] = eQ),
          (eN[202] = tO),
          (eN[203] = tz),
          (eN[204] = eV),
          (eN[205] = ek),
          (eN[206] = eM))
      } else ((ek = eN[205]), (eM = eN[206]))
      return eM !== Symbol.for("react.early_return_sentinel") ? eM : ek
    }
    function Z(e) {
      "Enter" === e.key && e.nativeEvent.isComposing && e.preventDefault()
    }
    function J(e) {
      return e.stopPropagation()
    }
    function ee(e) {
      return e.stopPropagation()
    }
    function et(e) {
      let t = e.currentTarget.value.length
      e.currentTarget.setSelectionRange(t, t)
    }
    function ea(e) {
      return Array.from(e.trimStart()).slice(0, 24).join("")
    }
    var en = a("Br0z"),
      es = a("rzpR"),
      er = a("gdZA"),
      el = a("TjnS"),
      ei = a("REfd"),
      eo = a("TYK1")
    function ec(e) {
      let t,
        a,
        g,
        v,
        y,
        b,
        j,
        A,
        _ = (0, s.c)(45),
        {
          ref: w,
          conversationId: k,
          hostId: M,
          variant: N,
          onClose: I,
          triggerContent: S,
          onCloseAutoFocus: C,
          onTrigger: P,
          refreshEnabled: U,
        } = e,
        z = (0, r.gh)(h.u),
        T = (0, l.A)(),
        R = (0, i.zy)(),
        E = (0, r.Ul)(c.chatGptAuthenticatedAccountId$),
        D = (0, r.Ul)(c.chatGptAuthenticatedUserId$),
        B = (0, r._U)(M ?? o.qX, k),
        { data: q } = (0, r._U)(eo.cloudAeonByThreadId$, k)
      ;(_[0] !== q?.id || _[1] !== R
        ? ((t = q?.id ?? (0, V.ao)(R.pathname) ?? null), (_[0] = q?.id), (_[1] = R), (_[2] = t))
        : (t = _[2]),
        _[3] === Symbol.for("react.memo_cache_sentinel") ? ((a = { enabled: !1 }), (_[3] = a)) : (a = _[3]))
      let { data: O } = (0, r._U)(eo.jC, t, a),
        F = (0, r._U)(u.NE, k)
      _[4] !== k || _[5] !== B ? ((g = { hostId: B, threadId: k }), (_[4] = k), (_[5] = B), (_[6] = g)) : (g = _[6])
      let G = (0, r._U)(er.q5, g) ?? q?.display_name ?? F,
        $ = (0, r._U)(o.u4, k)
      _[7] !== k || _[8] !== $ || _[9] !== R
        ? ((v =
            $ ||
            (R.state?.archivedConversationPreview === !0 &&
              (0, p.Qm)((0, p.VJ)({ pathname: R.pathname, routeTemplate: R.pathname })) === k)),
          (_[7] = k),
          (_[8] = $),
          (_[9] = R),
          (_[10] = v))
        : (v = _[10])
      let Q = v,
        L = (0, r._U)(H.T, k)
      _[11] !== E ||
      _[12] !== k ||
      _[13] !== B ||
      _[14] !== T ||
      _[15] !== M ||
      _[16] !== Q ||
      _[17] !== z ||
      _[18] !== D
        ? ((y = async function (e, t, a) {
            let n = (0, x.Nj)(),
              s = () =>
                z.get(c.chatGptAuthenticatedAccountId$) === E &&
                z.get(c.chatGptAuthenticatedUserId$) === D &&
                (M ?? z.get(o.qX, k)) === B &&
                (0, x.Nj)() === n
            if (!s()) return !1
            let r =
              z.get(er.q5, { hostId: B, threadId: k }) ??
              z.query.getData(eo.cloudAeonByThreadId$, k)?.display_name ??
              z.get(u.NE, k)
            if (
              (Q ||
                t === r ||
                (await (0, es.R)(z, { conversationId: k, hostId: B, title: t, undoLabel: m.tD.renameThreadUndone })),
              !s())
            )
              return !1
            let l = z.get(H.T, k)
            if (null == e || (null == a && e.avatar === l?.avatar && e.color === l.color)) return !0
            let i = z.query.snapshot(eo.cloudAeonByThreadId$, k)
            try {
              let t = await z.query.getOrFetch(eo.cloudAeonByThreadId$, k)
              if (!s() || null == t) return !1
              let n = await (0, en.$T)(z, k, e, { pet: a, profile: t })
              if (null != n) {
                if ((await i.cancel(), !s())) return !1
                ;(0, ei.q)(z, k, n)
              }
              return s()
            } catch (e) {
              if (!s()) return !1
              return (
                f.v.warning("Failed to update an Orbit avatar", { safe: {}, sensitive: { error: e } }),
                z
                  .get(d.Id)
                  .danger(
                    T.formatMessage({
                      id: "restricted.aeonAppearancePicker.saveError.dot",
                      defaultMessage: "Unable to save your dot\u2019s avatar",
                    }),
                    { errorAnalytics: { toastId: "restricted.aeonAppearancePicker.saveError" } },
                  ),
                !1
              )
            }
          }),
          (_[11] = E),
          (_[12] = k),
          (_[13] = B),
          (_[14] = T),
          (_[15] = M),
          (_[16] = Q),
          (_[17] = z),
          (_[18] = D),
          (_[19] = y))
        : (y = _[19])
      let K = y
      _[20] !== E || _[21] !== k || _[22] !== B || _[23] !== D
        ? ((b = JSON.stringify([E, D, B, k])), (_[20] = E), (_[21] = k), (_[22] = B), (_[23] = D), (_[24] = b))
        : (b = _[24])
      let W = G ?? null,
        X = null == q,
        Z = q?.id,
        J = O ?? q
      return (
        _[25] !== J ? ((j = (0, el.QU)(J)), (_[25] = J), (_[26] = j)) : (j = _[26]),
        _[27] !== L ||
        _[28] !== k ||
        _[29] !== I ||
        _[30] !== C ||
        _[31] !== P ||
        _[32] !== Q ||
        _[33] !== w ||
        _[34] !== U ||
        _[35] !== K ||
        _[36] !== k ||
        _[37] !== j ||
        _[38] !== b ||
        _[39] !== W ||
        _[40] !== X ||
        _[41] !== Z ||
        _[42] !== S ||
        _[43] !== N
          ? ((A = (0, n.jsx)(
              Y,
              {
                refreshEnabled: U,
                ref: w,
                appearance: L,
                name: W,
                namePending: X,
                identity: k,
                orbitId: Z,
                characterConversationId: k,
                variant: N,
                triggerContent: S,
                onCloseAutoFocus: C,
                onTrigger: P,
                readOnly: j,
                readOnlyName: Q,
                onClose: I,
                onSave: K,
              },
              b,
            )),
            (_[27] = L),
            (_[28] = k),
            (_[29] = I),
            (_[30] = C),
            (_[31] = P),
            (_[32] = Q),
            (_[33] = w),
            (_[34] = U),
            (_[35] = K),
            (_[36] = k),
            (_[37] = j),
            (_[38] = b),
            (_[39] = W),
            (_[40] = X),
            (_[41] = Z),
            (_[42] = S),
            (_[43] = N),
            (_[44] = A))
          : (A = _[44]),
        A
      )
    }
  },
  euGC(e, t, a) {
    a.d(t, { NF: () => eS, XL: () => eN, Lb: () => eg, cq: () => ex, ok: () => eP })
    var n = a("alUj"),
      s = a("niyd"),
      r = a("on57"),
      l = a("nucZ"),
      i = a("fo2r"),
      o = a("AApV"),
      c = a("Uokk"),
      d = a("SRbQ"),
      u = a("v2ts"),
      m = a("VsZQ")
    function h(e) {
      var t = Math.abs(e)
      return t < 60 ? "second" : t < 3600 ? "minute" : t < 86400 ? "hour" : "day"
    }
    function p(e) {
      switch (e) {
        case "second":
          return 1
        case "minute":
          return 60
        case "hour":
          return 3600
        default:
          return 86400
      }
    }
    var f = ["second", "minute", "hour"]
    function x(e) {
      return (void 0 === e && (e = "second"), f.indexOf(e) > -1)
    }
    var g = function (e) {
        var t = (0, m.A)(),
          a = t.formatRelativeTime,
          n = t.textComponent,
          s = e.children,
          r = a(e.value || 0, e.unit, (0, d.Tt)(e, ["children", "value", "unit"]))
        return "function" == typeof s ? s(r) : n ? o.createElement(n, null, r) : o.createElement(o.Fragment, null, r)
      },
      v = function (e) {
        var t,
          a = e.value,
          n = void 0 === a ? 0 : a,
          s = e.unit,
          r = void 0 === s ? "second" : s,
          l = e.updateIntervalInSeconds,
          i = (0, d.Tt)(e, ["value", "unit", "updateIntervalInSeconds"])
        ;(0, u.V1)(!l || !!(l && x(r)), "Cannot schedule update with unit longer than hour")
        var c = o.useState(),
          m = c[0],
          f = c[1],
          v = o.useState(0),
          y = v[0],
          b = v[1],
          j = o.useState(0),
          A = j[0],
          _ = j[1]
        ;((r !== m || n !== y) &&
          (b(n || 0),
          f(r),
          _(
            x(r)
              ? (function (e, t) {
                  if (!e) return 0
                  switch (t) {
                    case "second":
                      return e
                    case "minute":
                      return 60 * e
                    default:
                      return 3600 * e
                  }
                })(n, r)
              : 0,
          )),
          o.useEffect(
            function () {
              function e() {
                clearTimeout(t)
              }
              if ((e(), !l || !x(r))) return e
              var a = A - l,
                n = h(a)
              if ("day" === n) return e
              var s = p(n),
                i = a % s,
                o = a - i,
                c = o >= A ? o - s : o,
                d = Math.abs(c - A)
              return (
                A !== c &&
                  (t = setTimeout(function () {
                    return _(c)
                  }, 1e3 * d)),
                e
              )
            },
            [A, l, r],
          ))
        var w = n || 0,
          k = r
        if (x(r) && "number" == typeof A && l) {
          var M = p((k = h(A)))
          w = Math.round(A / M)
        }
        return o.createElement(g, (0, d.Cl)({ value: w, unit: k }, i))
      }
    v.displayName = "FormattedRelativeTime"
    var y = a("To5n"),
      b = a("Biv6"),
      j = a("tWaO"),
      A = a("KIKs"),
      _ = a("OWtl"),
      w = a("eGPX"),
      k = a("DV3c"),
      M = a("V8uZ"),
      N = a("rrDt"),
      I = a("PaR8"),
      S = a("MtDh"),
      C = a("mCgi"),
      P = a("KL6D"),
      U = a("qMca"),
      z = a("TYK1"),
      T = a("Kwur"),
      R = a("ZtSy"),
      E = a("OMIV")
    function D(e) {
      let t,
        a,
        r,
        l,
        d,
        u,
        m,
        h,
        p,
        f,
        x = (0, s.c)(27),
        { conversationId: g, isArchived: v } = e,
        y = (0, i._U)(E.JW, "1973839244"),
        j = (0, i._U)(b.W3, g),
        [A, _] = (0, o.useState)(null),
        [w, M] = (0, o.useState)(null),
        [N, I] = (0, o.useState)(null)
      if (!y || "durable" !== j || v) return null
      x[0] !== g
        ? ((t = async function (e) {
            ;(_(e), M(null))
            try {
              let t = await T.Request.safePost(
                "setup" === e
                  ? "/cloud-aeons/by-thread/{thread_id}/doctor/setup"
                  : "/cloud-aeons/by-thread/{thread_id}/doctor/check-in",
                { parameters: { path: { thread_id: g } } },
              )
              ;(I(t.schedule_url ?? t.workflow_url), M(e))
            } catch {
              M("error")
            }
            _(null)
          }),
          (x[0] = g),
          (x[1] = t))
        : (t = x[1])
      let S = t,
        C = null != A
      ;(x[2] !== S ? ((a = () => void S("setup")), (x[2] = S), (x[3] = a)) : (a = x[3]),
        x[4] !== A
          ? ((r = (0, n.jsx)(k.x.ItemLabel, {
              children:
                "setup" === A
                  ? (0, n.jsx)(c.A, {
                      id: "restricted.aeon.doctor.setup.pending",
                      defaultMessage: "Setting up recurring doctor\u2026",
                    })
                  : (0, n.jsx)(c.A, {
                      id: "restricted.aeon.doctor.setup.label",
                      defaultMessage: "Set up recurring doctor",
                    }),
            })),
            (x[4] = A),
            (x[5] = r))
          : (r = x[5]),
        x[6] !== C || x[7] !== a || x[8] !== r
          ? ((l = (0, n.jsx)(k.x.ItemButton, { className: "select-none", disabled: C, onClick: a, children: r })),
            (x[6] = C),
            (x[7] = a),
            (x[8] = r),
            (x[9] = l))
          : (l = x[9]))
      let P = null != A
      return (
        x[10] !== S ? ((d = () => void S("check-in")), (x[10] = S), (x[11] = d)) : (d = x[11]),
        x[12] !== A
          ? ((u = (0, n.jsx)(k.x.ItemLabel, {
              children:
                "check-in" === A
                  ? (0, n.jsx)(c.A, {
                      id: "restricted.aeon.doctor.requesting",
                      defaultMessage: "Requesting check-in\u2026",
                    })
                  : (0, n.jsx)(c.A, { id: "restricted.aeon.doctor.checkInNow.label", defaultMessage: "Check in now" }),
            })),
            (x[12] = A),
            (x[13] = u))
          : (u = x[13]),
        x[14] !== P || x[15] !== d || x[16] !== u
          ? ((m = (0, n.jsx)(k.x.ItemButton, { className: "select-none", disabled: P, onClick: d, children: u })),
            (x[14] = P),
            (x[15] = d),
            (x[16] = u),
            (x[17] = m))
          : (m = x[17]),
        x[18] !== w
          ? ((h =
              null != w &&
              (0, n.jsx)(k.x.Item, {
                role: "status",
                children: (0, n.jsxs)(k.x.ItemLabel, {
                  children: [
                    "setup" === w &&
                      (0, n.jsx)(c.A, {
                        id: "restricted.aeon.doctor.setup.success",
                        defaultMessage: "Recurring doctor is set up",
                      }),
                    "check-in" === w &&
                      (0, n.jsx)(c.A, {
                        id: "restricted.aeon.doctor.checkInNow.requested",
                        defaultMessage: "Check-in requested",
                      }),
                    "error" === w &&
                      (0, n.jsx)(c.A, {
                        id: "restricted.aeon.doctor.request.error",
                        defaultMessage: "Doctor unavailable \xb7 Try again",
                      }),
                  ],
                }),
              })),
            (x[18] = w),
            (x[19] = h))
          : (h = x[19]),
        x[20] !== N
          ? ((p =
              null != N &&
              (0, n.jsx)(k.x.Item, {
                children: (0, n.jsx)(R.G, {
                  href: N,
                  initiator: "external_link",
                  children: (0, n.jsx)(c.A, {
                    id: "restricted.aeon.doctor.schedule.link",
                    defaultMessage: "View doctor schedule",
                  }),
                }),
              })),
            (x[20] = N),
            (x[21] = p))
          : (p = x[21]),
        x[22] !== h || x[23] !== p || x[24] !== l || x[25] !== m
          ? ((f = (0, n.jsxs)(k.x.Section, { sectionKey: "orbit-doctor", mode: "headerless", children: [l, m, h, p] })),
            (x[22] = h),
            (x[23] = p),
            (x[24] = l),
            (x[25] = m),
            (x[26] = f))
          : (f = x[26]),
        f
      )
    }
    var B = a("Qj3r"),
      q = a("H5Qk"),
      O = a("PFjh"),
      F = a("SPnB"),
      G = a("ygO2"),
      $ = a("fUne"),
      Q = a("bVeK"),
      L = a("RNul"),
      K = a("SGsN"),
      H = a("OHD8"),
      V = a("soaw"),
      W = a("nIa3"),
      X = a("q3j5"),
      Y = a("om2R"),
      Z = a("a22I"),
      J = a("QdY6"),
      ee = a("CPf1"),
      et = a("FGEQ"),
      ea = a("Nw18"),
      en = a("ulgT"),
      es = a("se9x"),
      er = a("YsvR")
    let el = (0, o.lazy)(async () => {
        let { EmailSettingsDialogBody: e } = await a.e(528018).then(() => a("dtaL"))
        return { default: e }
      }),
      ei = (0, o.lazy)(async () => {
        let { ConnectedEmailDialogBody: e } = await a.e(712278).then(() => a("MLGW"))
        return { default: e }
      })
    function eo(e) {
      let t,
        a,
        r = (0, s.c)(13),
        { renderShortcut: l, conversationId: o, isArchived: d, mode: u, onSetup: h } = e,
        p = void 0 === u ? "section" : u,
        f = (0, m.A)(),
        x = (0, i._U)(b.qX, o),
        g = (0, i._U)(b.W3, o)
      if (d || "durable" !== (0, W.d)(x, g)) {
        let e, t, a
        if ("setup" !== p) return null
        r[0] !== f
          ? ((e = f.formatMessage(
              {
                id: "orbit.email.setup.activeCloudDotsRequired",
                defaultMessage: "Email is available for active {dots} that run in the cloud.",
              },
              { dots: "dots" },
            )),
            (r[0] = f),
            (r[1] = e))
          : (e = r[1])
        let s = e
        return (
          r[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, n.jsx)(c.A, { ...em.unavailable })), (r[2] = t))
            : (t = r[2]),
          r[3] !== s ? ((a = (0, n.jsx)(ee.mz, { title: t, description: s })), (r[3] = s), (r[4] = a)) : (a = r[4]),
          a
        )
      }
      r[5] !== o || r[6] !== p || r[7] !== h || r[8] !== l
        ? ((t = (0, n.jsx)(ec, { renderShortcut: l, conversationId: o, mode: p, onSetup: h })),
          (r[5] = o),
          (r[6] = p),
          (r[7] = h),
          (r[8] = l),
          (r[9] = t))
        : (t = r[9])
      let v = t
      return (
        r[10] !== v || r[11] !== p
          ? ((a =
              "section" !== p
                ? v
                : (0, n.jsx)(k.x.Section, { sectionKey: "aeon-email", mode: "headerless", children: v })),
            (r[10] = v),
            (r[11] = p),
            (r[12] = a))
          : (a = r[12]),
        a
      )
    }
    function ec(e) {
      let t,
        a,
        r = (0, s.c)(27),
        { renderShortcut: l, conversationId: o, mode: d, onSetup: u } = e,
        m = (0, i.Ul)(F.chatGptAuthenticatedAccountId$),
        h = (0, i.Ul)(F.o8),
        p = (0, i.Ul)(F.chatGptAuthenticatedUserId$),
        { data: f, isPending: x, isError: g, refetch: v } = (0, i._U)(z.cloudAeonByThreadId$, o)
      if (null == m || null == p) return null
      if (x) {
        let e
        return (
          r[0] !== d ? ((e = "setup" === d ? (0, n.jsx)(es.s, {}) : null), (r[0] = d), (r[1] = e)) : (e = r[1]),
          e
        )
      }
      if ("setup" === d && g) {
        let e, t, a, s
        return (
          r[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(ee.mz, {
                title: (0, n.jsx)(c.A, { ...em.unavailable }),
                description: (0, n.jsx)(c.A, {
                  id: "orbit.email.setup.loadFailed",
                  defaultMessage: "Couldn\u2019t load email settings",
                }),
                role: "alert",
              })),
              (r[2] = e))
            : (e = r[2]),
          r[3] !== v ? ((t = () => void v()), (r[3] = v), (r[4] = t)) : (t = r[4]),
          r[5] === Symbol.for("react.memo_cache_sentinel")
            ? ((a = (0, n.jsx)(c.A, {
                id: "restricted.aeon.email.dialog.recovery.retry.label",
                defaultMessage: "Try again",
              })),
              (r[5] = a))
            : (a = r[5]),
          r[6] !== t
            ? ((s = (0, n.jsxs)("div", {
                className: "flex flex-col gap-6",
                children: [e, (0, n.jsx)(G.$, { color: "primary", size: "detailAction", onClick: t, children: a })],
              })),
              (r[6] = t),
              (r[7] = s))
            : (s = r[7]),
          s
        )
      }
      if (g) {
        let e, t
        return (
          r[8] !== v ? ((e = () => void v()), (r[8] = v), (r[9] = e)) : (e = r[9]),
          r[10] !== d || r[11] !== l || r[12] !== e
            ? ((t = (0, n.jsx)(eu, { renderShortcut: l, mode: d, isError: !0, onClick: e })),
              (r[10] = d),
              (r[11] = l),
              (r[12] = e),
              (r[13] = t))
            : (t = r[13]),
          t
        )
      }
      if (null == f) return null
      let y = `${m}:${p}:${h}:${f.id}:${o}`
      return (
        r[14] !== f.display_name
          ? ((t = (0, X.x)(f.display_name) ? "Dot" : f.display_name), (r[14] = f.display_name), (r[15] = t))
          : (t = r[15]),
        r[16] !== m ||
        r[17] !== o ||
        r[18] !== d ||
        r[19] !== u ||
        r[20] !== f.id ||
        r[21] !== l ||
        r[22] !== h ||
        r[23] !== y ||
        r[24] !== t ||
        r[25] !== p
          ? ((a = (0, n.jsx)(
              ed,
              {
                renderShortcut: l,
                accountId: m,
                userId: p,
                requestUserId: h,
                aeonId: f.id,
                nickname: t,
                mode: d,
                threadId: o,
                onSetup: u,
              },
              y,
            )),
            (r[16] = m),
            (r[17] = o),
            (r[18] = d),
            (r[19] = u),
            (r[20] = f.id),
            (r[21] = l),
            (r[22] = h),
            (r[23] = y),
            (r[24] = t),
            (r[25] = p),
            (r[26] = a))
          : (a = r[26]),
        a
      )
    }
    function ed(e) {
      let t,
        a,
        r,
        l,
        d,
        u,
        m,
        h,
        p,
        f,
        x,
        g,
        v,
        y,
        b,
        j = (0, s.c)(94),
        {
          renderShortcut: A,
          accountId: w,
          userId: k,
          requestUserId: M,
          aeonId: N,
          nickname: I,
          mode: S,
          threadId: C,
          onSetup: P,
        } = e,
        U = (0, i.gh)(_.u),
        { mutate: z, isPending: T, variables: R } = (0, i._U)(er.Ic, N),
        E = T && R?.type === "settings" && "custom_sender_name" in R.body,
        D = T && R?.type === "unlink",
        [q, G] = (0, o.useState)(null),
        Q = (0, o.useRef)(null),
        W = (0, V.a)(),
        X = (0, o.useRef)(-1 / 0)
      j[0] !== w || j[1] !== W || j[2] !== U || j[3] !== k
        ? ((t = (e, t) => {
            let a = () =>
              W() &&
              e > X.current &&
              U.get(F.chatGptAuthenticatedAccountId$) === w &&
              U.get(F.chatGptAuthenticatedUserId$) === k &&
              "visible" === document.visibilityState
            a() &&
              requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                  a() &&
                    (0, O.dj)(U).hist("orbit_email", "claim_visible_result_ms", { outcome: t }, performance.now() - e)
                })
              })
          }),
          (j[0] = w),
          (j[1] = W),
          (j[2] = U),
          (j[3] = k),
          (j[4] = t))
        : (t = j[4])
      let Y = t
      j[5] !== w || j[6] !== N || j[7] !== k
        ? ((a = (0, er.XC)(w, k, N)), (j[5] = w), (j[6] = N), (j[7] = k), (j[8] = a))
        : (a = j[8])
      let ee = (0, B.I)(a),
        { data: en, isPending: eo, isError: ec, error: ed } = ee,
        { visible: eh, denied: ep } = (0, er.Cy)(ee)
      j[9] !== ed || j[10] !== ec
        ? ((r = ec ? (0, ea.T5)(ed).code : null), (j[9] = ed), (j[10] = ec), (j[11] = r))
        : (r = j[11])
      let ef = r,
        ex = en?.status === "linked" ? en.email_address : null,
        eg = ec ? null : ex,
        ev = en?.narrow_email_consent_version === 1,
        ey = null != eg && ev,
        eb = en?.inbox_id,
        ej = ey && !D && null != M && null != eb
      j[12] !== q?.type || j[13] !== ed || j[14] !== ec || j[15] !== ef
        ? ((l = q?.type === "linked" && "unavailable" === ef && ec && (0, H.$)(ed)),
          (j[12] = q?.type),
          (j[13] = ed),
          (j[14] = ec),
          (j[15] = ef),
          (j[16] = l))
        : (l = j[16])
      let eA = l,
        e_ = ey || (eA && null != ex && ev),
        ew = e_ && !D && null != M ? en?.connection_id : null
      j[17] !== N || j[18] !== ew || j[19] !== W || j[20] !== E || j[21] !== U || j[22] !== z
        ? ((d = function (e) {
            let t = U.get(er.Ic, N)
            null != ew &&
              (!t.isPending || E) &&
              z(
                { type: "settings", body: { connection_id: ew, include_ai_disclaimer: e } },
                {
                  onError: () => {
                    if (!W()) return
                    let t = U.get(er.dk, N)
                    ;(t.isSuccess && t.data.connection_id === ew && t.data.include_ai_disclaimer === e) ||
                      U.get(K.Id).danger(
                        (0, n.jsx)(c.A, {
                          id: "orbit.email.aiDisclaimer.saveFailed",
                          defaultMessage: "Couldn\u2019t update the email signature",
                        }),
                        { errorAnalytics: { toastId: "orbit-email-ai-disclaimer-save-failed" } },
                      )
                  },
                },
              )
          }),
          (j[17] = N),
          (j[18] = ew),
          (j[19] = W),
          (j[20] = E),
          (j[21] = U),
          (j[22] = z),
          (j[23] = d))
        : (d = j[23])
      let ek = d
      if (
        (q?.type !== "linked" ||
          (e_ && q.connectionId === (en?.connection_id ?? null)) ||
          G(ep ? { type: "setup" } : null),
        "setup" === S)
      ) {
        let e
        if (eo || ("idle" !== ee.fetchStatus && (!ee.isFetchedAfterMount || ey))) {
          let e
          return (
            j[24] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, n.jsx)(es.s, {})), (j[24] = e)) : (e = j[24]),
            e
          )
        }
        if (ey) {
          let e
          return (
            j[25] !== eg || j[26] !== C
              ? ((e = (0, n.jsx)(Z.g, { conversationId: C, method: "email", destination: eg })),
                (j[25] = eg),
                (j[26] = C),
                (j[27] = e))
              : (e = j[27]),
            e
          )
        }
        return (
          j[28] !== N || j[29] !== I || j[30] !== Y || j[31] !== C
            ? ((e = (0, n.jsx)(el, { aeonId: N, threadId: C, nickname: I, embedded: !0, onClaimResult: Y })),
              (j[28] = N),
              (j[29] = I),
              (j[30] = Y),
              (j[31] = C),
              (j[32] = e))
            : (e = j[32]),
          e
        )
      }
      j[33] !== w || j[34] !== N || j[35] !== U || j[36] !== z || j[37] !== k
        ? ((u = function () {
            if (U.get(er.Ic, N).isPending) return
            G(null)
            let e = U.get(K.Id),
              t = e.info(
                (0, n.jsx)(c.A, {
                  id: "restricted.aeon.email.disconnecting",
                  defaultMessage: "Turning off email\u2026",
                }),
                { duration: 0, hasCloseButton: !1, leading: (0, n.jsx)(L.y, {}) },
              ),
              a = !1,
              s = U.watch((e) => {
                let { get: n } = e
                ;(n(F.chatGptAuthenticatedAccountId$) !== w || n(F.chatGptAuthenticatedUserId$) !== k) &&
                  ((a = !0), t.close())
              })
            z(
              { type: "unlink" },
              {
                onSettled: (r, l) => {
                  if ((s(), t.close(), a)) return
                  let i = U.get(er.dk, N)
                  null == l || (i.isSuccess && "unlinked" === i.data.status)
                    ? e.success(
                        (0, n.jsx)(c.A, {
                          id: "restricted.aeon.email.disconnected",
                          defaultMessage: "Email turned off",
                        }),
                      )
                    : e.danger(
                        (0, n.jsx)(c.A, {
                          id: "restricted.aeon.email.removeFailed",
                          defaultMessage: "Couldn\u2019t turn off email. Try again.",
                        }),
                        {
                          errorAnalytics: {
                            toastId: "orbit-email-remove-failed",
                            operation: "orbit-email-remove",
                            retryable: !0,
                          },
                        },
                      )
                },
              },
            )
          }),
          (j[33] = w),
          (j[34] = N),
          (j[35] = U),
          (j[36] = z),
          (j[37] = k),
          (j[38] = u))
        : (u = j[38])
      let eM = u
      j[39] === Symbol.for("react.memo_cache_sentinel")
        ? ((m = function () {
            ;((X.current = performance.now()), G(null))
          }),
          (j[39] = m))
        : (m = j[39])
      let eN = m
      j[40] === Symbol.for("react.memo_cache_sentinel")
        ? ((h = function (e) {
            ;(e.preventDefault(), Q.current?.focus())
          }),
          (j[40] = h))
        : (h = j[40])
      let eI = h
      j[41] !== e_ || j[42] !== ec || j[43] !== T || j[44] !== ex || j[45] !== eM
        ? ((p =
            e_ && null != ex ? (0, n.jsx)(et.y, { emailAddress: ex, removeDisabled: T || ec, onRemove: eM }) : void 0),
          (j[41] = e_),
          (j[42] = ec),
          (j[43] = T),
          (j[44] = ex),
          (j[45] = eM),
          (j[46] = p))
        : (p = j[46])
      let eS = p,
        eC = "shortcut" === S && null != A
      j[47] !== eS || j[48] !== ey || j[49] !== eC || j[50] !== A
        ? ((f = eC && ey ? (e) => A(e, eS) : A), (j[47] = eS), (j[48] = ey), (j[49] = eC), (j[50] = A), (j[51] = f))
        : (f = j[51])
      let eP = ec ? void 0 : en
      ;(j[52] !== en?.connection_id || j[53] !== eg || j[54] !== ey || j[55] !== P
        ? ((x = () => {
            ey
              ? G({ type: "linked", openedSettings: !0, connectionId: en?.connection_id ?? null })
              : null == eg && null != P
                ? P(Q.current)
                : G({ type: "setup" })
          }),
          (j[52] = en?.connection_id),
          (j[53] = eg),
          (j[54] = ey),
          (j[55] = P),
          (j[56] = x))
        : (x = j[56]),
        j[57] !== ec || j[58] !== T || j[59] !== S || j[60] !== f || j[61] !== eP || j[62] !== x
          ? ((g = (0, n.jsx)(eu, {
              renderShortcut: f,
              ref: Q,
              mode: S,
              email: eP,
              isError: ec,
              disabled: T,
              "aria-haspopup": "dialog",
              onClick: x,
            })),
            (j[57] = ec),
            (j[58] = T),
            (j[59] = S),
            (j[60] = f),
            (j[61] = eP),
            (j[62] = x),
            (j[63] = g))
          : (g = j[63]))
      let eU = g,
        ez = eh ? eU : null
      return (
        j[64] !== w ||
        j[65] !== eS ||
        j[66] !== N ||
        j[67] !== ej ||
        j[68] !== ew ||
        j[69] !== q ||
        j[70] !== en ||
        j[71] !== eC ||
        j[72] !== eb ||
        j[73] !== ec ||
        j[74] !== T ||
        j[75] !== ex ||
        j[76] !== I ||
        j[77] !== M ||
        j[78] !== ek ||
        j[79] !== E ||
        j[80] !== k
          ? ((v =
              q?.type === "linked" && null != en && null != ex
                ? (0, n.jsx)($.lG, {
                    open: !0,
                    variant: "opaque",
                    widthHint: 520,
                    contentPosition: "scrollable",
                    contentProps: {
                      "aria-describedby": void 0,
                      onCloseAutoFocus: eI,
                      shouldStopPointerDownPropagation: !1,
                    },
                    onOpenChange: (e) => {
                      e || (document.activeElement instanceof HTMLInputElement && document.activeElement.blur(), eN())
                    },
                    children: (0, n.jsxs)("div", {
                      className: "flex flex-col gap-5 p-5",
                      children: [
                        (0, n.jsx)($.L3, {
                          className: "text-heading-md font-medium",
                          children: (0, n.jsx)(c.A, { ...em.email }),
                        }),
                        (0, n.jsx)(o.Suspense, {
                          fallback: (0, n.jsx)(es.s, {}),
                          children: (0, n.jsx)(ei, {
                            aeonId: N,
                            nickname: I,
                            email: en,
                            emailAddress: ex,
                            connectionId: ew,
                            contactCardOwner:
                              q.openedSettings && null != M ? { accountId: w, userId: k, requestUserId: M } : void 0,
                            mailbox: ej ? { aeonId: N, accountId: w, userId: M, inboxId: eb } : void 0,
                            isUpdating: T,
                            savingName: E,
                            readFailed: ec,
                            onDisclaimerChange: ek,
                            addressActions: eC ? void 0 : eS,
                            onClose: eN,
                          }),
                        }),
                      ],
                    }),
                  })
                : null),
            (j[64] = w),
            (j[65] = eS),
            (j[66] = N),
            (j[67] = ej),
            (j[68] = ew),
            (j[69] = q),
            (j[70] = en),
            (j[71] = eC),
            (j[72] = eb),
            (j[73] = ec),
            (j[74] = T),
            (j[75] = ex),
            (j[76] = I),
            (j[77] = M),
            (j[78] = ek),
            (j[79] = E),
            (j[80] = k),
            (j[81] = v))
          : (v = j[81]),
        j[82] !== N || j[83] !== q?.type || j[84] !== eg || j[85] !== I || j[86] !== Y || j[87] !== U || j[88] !== C
          ? ((y =
              q?.type === "setup"
                ? (0, n.jsx)(J.W, {
                    hasDescription: !0,
                    title: (0, n.jsx)(c.A, { ...(null == eg ? em.setupTitle : em.settings), values: { dot: "dot" } }),
                    onClose: eN,
                    onCloseAutoFocus: eI,
                    children: (0, n.jsx)(o.Suspense, {
                      fallback: (0, n.jsx)(es.s, { describeDialog: !0 }),
                      children: (0, n.jsx)(el, {
                        aeonId: N,
                        threadId: C,
                        nickname: I,
                        onClaimResult: Y,
                        onLinked: () =>
                          G({ type: "linked", connectionId: U.get(er.dk, N).data?.connection_id ?? null }),
                      }),
                    }),
                  })
                : null),
            (j[82] = N),
            (j[83] = q?.type),
            (j[84] = eg),
            (j[85] = I),
            (j[86] = Y),
            (j[87] = U),
            (j[88] = C),
            (j[89] = y))
          : (y = j[89]),
        j[90] !== ez || j[91] !== v || j[92] !== y
          ? ((b = (0, n.jsxs)(n.Fragment, { children: [ez, v, y] })),
            (j[90] = ez),
            (j[91] = v),
            (j[92] = y),
            (j[93] = b))
          : (b = j[93]),
        b
      )
    }
    function eu(e) {
      let t,
        a,
        r,
        l,
        i,
        o,
        d,
        u,
        h,
        p,
        f,
        x = (0, s.c)(34)
      x[0] !== e
        ? (({ renderShortcut: l, email: a, mode: i, isLoading: o, isError: d, disabled: t, title: u, ...r } = e),
          (x[0] = e),
          (x[1] = t),
          (x[2] = a),
          (x[3] = r),
          (x[4] = l),
          (x[5] = i),
          (x[6] = o),
          (x[7] = d),
          (x[8] = u))
        : ((t = x[1]), (a = x[2]), (r = x[3]), (l = x[4]), (i = x[5]), (o = x[6]), (d = x[7]), (u = x[8]))
      let g = void 0 === i ? "section" : i,
        v = void 0 !== o && o,
        y = void 0 !== d && d,
        b = (0, m.A)(),
        j = v || y || a?.status !== "linked" ? void 0 : a,
        A = u,
        _ = r["aria-label"]
      if ("shortcut" === g && v) {
        let e
        ;(x[9] !== b || x[10] !== u
          ? ((e = u ?? b.formatMessage(en.L.settings)), (x[9] = b), (x[10] = u), (x[11] = e))
          : (e = x[11]),
          (A = e))
      } else if ("shortcut" === g && y) {
        let e
        ;(x[12] !== b || x[13] !== u
          ? ((e = u ?? b.formatMessage(em.unavailable)), (x[12] = b), (x[13] = u), (x[14] = e))
          : (e = x[14]),
          (A = e))
      } else if ("shortcut" === g && j?.email_address) {
        let e
        ;((A = u ?? j.email_address),
          x[15] !== _ || x[16] !== b || x[17] !== j
            ? ((e =
                _ ??
                b.formatMessage(
                  { id: "restricted.aeon.email.shortcut.addressLabel", defaultMessage: "Email: {emailAddress}" },
                  { emailAddress: j.email_address },
                )),
              (x[15] = _),
              (x[16] = b),
              (x[17] = j),
              (x[18] = e))
            : (e = x[18]),
          (_ = e))
      }
      if ("shortcut" === g) {
        let e
        ;(x[19] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(c.A, { ...em.email })), (x[19] = e))
          : (e = x[19]),
          (h = e))
      } else if (v) {
        let e
        ;(x[20] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(c.A, { ...en.L.settings })), (x[20] = e))
          : (e = x[20]),
          (h = e))
      } else if (y) {
        let e
        ;(x[21] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(c.A, { ...em.unavailable })), (x[21] = e))
          : (e = x[21]),
          (h = e))
      } else if (a?.status === "linked") h = a.email_address
      else {
        let e
        ;(x[22] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(c.A, { ...em.setup })), (x[22] = e))
          : (e = x[22]),
          (h = e))
      }
      let w = "setup" === g ? "section" : g,
        k = j?.email_address
      x[23] === Symbol.for("react.memo_cache_sentinel") ? ((p = (0, n.jsx)(Q.VDi, {})), (x[23] = p)) : (p = x[23])
      let M = t || v
      return (
        x[24] !== _ ||
        x[25] !== v ||
        x[26] !== h ||
        x[27] !== r ||
        x[28] !== l ||
        x[29] !== A ||
        x[30] !== w ||
        x[31] !== k ||
        x[32] !== M
          ? ((f = (0, n.jsx)(Y.R, {
              renderShortcut: l,
              ...r,
              title: A,
              mode: w,
              settingsValue: k,
              icon: p,
              disabled: M,
              loading: v,
              "aria-busy": v,
              "aria-label": _,
              children: h,
            })),
            (x[24] = _),
            (x[25] = v),
            (x[26] = h),
            (x[27] = r),
            (x[28] = l),
            (x[29] = A),
            (x[30] = w),
            (x[31] = k),
            (x[32] = M),
            (x[33] = f))
          : (f = x[33]),
        f
      )
    }
    let em = (0, q.YK)({
      email: { id: "restricted.aeonMessaging.emailShortcut", defaultMessage: "Email" },
      setup: { id: "restricted.aeon.email.setup.action", defaultMessage: "Set up email" },
      setupTitle: { id: "restricted.aeon.email.setup.focusedTitle.productName", defaultMessage: "{dot}\u2019s email" },
      settings: { id: "restricted.aeon.email.settings.title", defaultMessage: "Email settings" },
      unavailable: { id: "restricted.aeon.email.summary.unavailable", defaultMessage: "Email unavailable" },
    })
    var eh = a("rred"),
      ep = a("J8d1"),
      ef = a("MZvE")
    function ex(e) {
      let t,
        a = (0, s.c)(5),
        { conversationId: r, layout: l, showActivityStatus: o } = e,
        c = void 0 === l ? "row" : l,
        d = void 0 === o || o,
        u = (0, i._U)(U.D0, r)
      return (
        a[0] !== r || a[1] !== u || a[2] !== c || a[3] !== d
          ? ((t = u && null != r ? (0, n.jsx)(eN, { conversationId: r, layout: c, showActivityStatus: d }) : null),
            (a[0] = r),
            (a[1] = u),
            (a[2] = c),
            (a[3] = d),
            (a[4] = t))
          : (t = a[4]),
        t
      )
    }
    function eg(e) {
      let t,
        a = (0, s.c)(6),
        { renderShortcut: r, conversationId: l, mode: i, onSetup: o } = e,
        c = void 0 === i ? "content" : i,
        d = eC(l)
      return (
        a[0] !== l || a[1] !== d || a[2] !== c || a[3] !== o || a[4] !== r
          ? ((t = (0, n.jsx)(eo, { renderShortcut: r, conversationId: l, isArchived: d, mode: c, onSetup: o })),
            (a[0] = l),
            (a[1] = d),
            (a[2] = c),
            (a[3] = o),
            (a[4] = r),
            (a[5] = t))
          : (t = a[5]),
        t
      )
    }
    function ev({
      renderAppearancePicker: e,
      description: t = (0, n.jsx)(c.A, {
        id: "restricted.aeon.summary.identity.productName.dot",
        defaultMessage: "Your private {productName}",
        values: { productName: (0, n.jsx)("strong", { children: "dot" }) },
      }),
      activityStatus: a,
      mode: s = "section",
      layout: o = "row",
    }) {
      let d = { duration: 0.15 * !(0, i.Ul)(w.x), ease: M.Wu },
        u = (0, n.jsxs)("div", {
          className: "flex min-w-0 items-center gap-token-button-composer-gap select-none",
          children: [
            (0, n.jsx)(k.x.ItemLeading, {
              variant: "compact" === o ? "custom" : "intrinsic",
              children: (0, n.jsx)(l.P.div, {
                className: "shrink-0",
                layout: "row" !== o,
                layoutDependency: o,
                transition: d,
                children: e("row" === o ? "profile" : o),
              }),
            }),
            (0, n.jsxs)(l.P.div, {
              className: "flex min-w-0 flex-1 flex-col text-base",
              layout: "row" !== o && "position",
              layoutDependency: o,
              transition: d,
              children: [
                (0, n.jsx)("div", {
                  className: (0, r.A)(
                    "-ms-2.5 flex min-w-0 items-start",
                    "compact" === o ? "text-sm font-medium" : "text-lg leading-6.5",
                    "hero" === o && "font-semibold",
                    "row" === o && "font-normal",
                  ),
                  children: e("compact" === o ? "compact-name" : "name"),
                }),
                (0, n.jsx)("div", {
                  hidden: "compact" === o,
                  children:
                    a ??
                    ("hero" !== o && null != t
                      ? (0, n.jsx)("p", { className: "text-sm break-words text-secondary select-text", children: t })
                      : null),
                }),
              ],
            }),
          ],
        })
      return "content" === s
        ? u
        : (0, n.jsx)(k.x.Section, { sectionKey: "aeon-identity", mode: "headerless", children: u })
    }
    function ey(e) {
      let t,
        a = (0, s.c)(8),
        { isActive: r, lastActiveAtMs: l, latestActivityAtMs: i, isPaused: o, pausedAtMs: c, pauseResumeAction: d } = e,
        u = void 0 === c ? null : c
      if (void 0 !== o && o) {
        let e
        return (
          a[0] !== d || a[1] !== u
            ? ((e = (0, n.jsx)(e_, { pausedAtMs: u, pauseResumeAction: d })), (a[0] = d), (a[1] = u), (a[2] = e))
            : (e = a[2]),
          e
        )
      }
      let m = (void 0 === i ? null : i) ?? l
      if (r) {
        let e
        return (a[3] !== d ? ((e = (0, n.jsx)(eb, { pauseResumeAction: d })), (a[3] = d), (a[4] = e)) : (e = a[4]), e)
      }
      return (
        a[5] !== m || a[6] !== d
          ? ((t = null == m ? null : (0, n.jsx)(ej, { lastActiveAtMs: m, pauseResumeAction: d })),
            (a[5] = m),
            (a[6] = d),
            (a[7] = t))
          : (t = a[7]),
        t
      )
    }
    function eb(e) {
      let t,
        a,
        r = (0, s.c)(3),
        { pauseResumeAction: l } = e
      return (
        r[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, n.jsx)(c.A, { id: "restricted.aeon.summary.active", defaultMessage: "Active" })), (r[0] = t))
          : (t = r[0]),
        r[1] !== l ? ((a = (0, n.jsx)(eM, { pauseResumeAction: l, children: t })), (r[1] = l), (r[2] = a)) : (a = r[2]),
        a
      )
    }
    function ej(e) {
      let t,
        a = (0, s.c)(5),
        { lastActiveAtMs: r, pauseResumeAction: l } = e,
        i = r + 6e4,
        o = (0, A.Oc)(i)
      return (
        a[0] !== i || a[1] !== r || a[2] !== o || a[3] !== l
          ? ((t =
              o.getTime() < i
                ? (0, n.jsx)(eb, { pauseResumeAction: l })
                : (0, n.jsx)(eA, { lastActiveAtMs: r, pauseResumeAction: l })),
            (a[0] = i),
            (a[1] = r),
            (a[2] = o),
            (a[3] = l),
            (a[4] = t))
          : (t = a[4]),
        t
      )
    }
    function eA(e) {
      let t,
        a,
        r,
        l = (0, s.c)(9),
        { lastActiveAtMs: i, pauseResumeAction: o } = e,
        d = (0, A.wv)()
      l[0] !== i || l[1] !== d
        ? ((t = (0, j.w)(new Date(i).toISOString(), d)), (l[0] = i), (l[1] = d), (l[2] = t))
        : (t = l[2])
      let { unit: u, value: m } = t,
        h = -m
      return (
        l[3] !== h || l[4] !== u
          ? ((a = (0, n.jsx)(c.A, {
              id: "restricted.aeon.summary.activeRelativeTimeNatural",
              defaultMessage: "Active {time}",
              values: { time: (0, n.jsx)(v, { numeric: "always", unit: u, value: h }, "active-relative-time") },
            })),
            (l[3] = h),
            (l[4] = u),
            (l[5] = a))
          : (a = l[5]),
        l[6] !== o || l[7] !== a
          ? ((r = (0, n.jsx)(eM, { pauseResumeAction: o, children: a })), (l[6] = o), (l[7] = a), (l[8] = r))
          : (r = l[8]),
        r
      )
    }
    function e_(e) {
      let t,
        a,
        r,
        l = (0, s.c)(15),
        { pausedAtMs: i, pauseResumeAction: o } = e,
        d = (0, A.wv)(),
        u = null == i ? null : i + 6e4,
        m = (0, A.Oc)(u),
        h = null != u && m.getTime() < u ? m : d
      if (null == i) {
        let e, t
        return (
          l[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(c.A, { id: "restricted.aeon.summary.paused", defaultMessage: "Paused" })), (l[0] = e))
            : (e = l[0]),
          l[1] !== o
            ? ((t = (0, n.jsx)(eM, { pauseResumeAction: o, children: e })), (l[1] = o), (l[2] = t))
            : (t = l[2]),
          t
        )
      }
      if (h.getTime() < i + 6e4) {
        let e, t
        return (
          l[3] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(c.A, {
                id: "restricted.aeon.summary.pausedJustNow",
                defaultMessage: "Paused just now",
              })),
              (l[3] = e))
            : (e = l[3]),
          l[4] !== o
            ? ((t = (0, n.jsx)(eM, { pauseResumeAction: o, children: e })), (l[4] = o), (l[5] = t))
            : (t = l[5]),
          t
        )
      }
      l[6] !== h || l[7] !== i
        ? ((t = (0, j.w)(new Date(i).toISOString(), h)), (l[6] = h), (l[7] = i), (l[8] = t))
        : (t = l[8])
      let { unit: p, value: f } = t,
        x = -f
      return (
        l[9] !== x || l[10] !== p
          ? ((a = (0, n.jsx)(c.A, {
              id: "restricted.aeon.summary.pausedRelativeTime",
              defaultMessage: "Paused {time}",
              values: { time: (0, n.jsx)(v, { numeric: "always", unit: p, value: x }, "paused-relative-time") },
            })),
            (l[9] = x),
            (l[10] = p),
            (l[11] = a))
          : (a = l[11]),
        l[12] !== o || l[13] !== a
          ? ((r = (0, n.jsx)(eM, { pauseResumeAction: o, children: a })), (l[12] = o), (l[13] = a), (l[14] = r))
          : (r = l[14]),
        r
      )
    }
    function ew(e) {
      let t,
        a,
        r,
        l = (0, s.c)(10),
        { conversationId: d, pauseResumeAction: u } = e,
        m = (0, i._U)(C.kt, d)
      l[0] !== d ? ((t = (e) => (0, S.sQ)(d, e)), (l[0] = d), (l[1] = t)) : (t = l[1])
      let h = t
      l[2] !== d ? ((a = () => (0, S.tJ)(d)), (l[2] = d), (l[3] = a)) : (a = l[3])
      let p = a,
        f = (0, o.useSyncExternalStore)(h, p, ek)
      if (m) {
        let e, t
        return (
          l[4] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(c.A, { ...I.A.adminPaused })), (l[4] = e))
            : (e = l[4]),
          l[5] !== u
            ? ((t = (0, n.jsx)(eM, { pauseResumeAction: u, children: e })), (l[5] = u), (l[6] = t))
            : (t = l[6]),
          t
        )
      }
      return (
        l[7] !== u || l[8] !== f
          ? ((r = (0, n.jsx)(e_, { pausedAtMs: f, pauseResumeAction: u })), (l[7] = u), (l[8] = f), (l[9] = r))
          : (r = l[9]),
        r
      )
    }
    function ek() {
      return null
    }
    function eM(e) {
      let t,
        a = (0, s.c)(5),
        { children: r, pauseResumeAction: l } = e
      if (null != l) {
        let e
        return (
          a[0] !== r || a[1] !== l
            ? ((e = (0, n.jsx)(P.J, { ...l, className: "leading-5 text-tertiary", statusLabel: r })),
              (a[0] = r),
              (a[1] = l),
              (a[2] = e))
            : (e = a[2]),
          e
        )
      }
      return (
        a[3] !== r
          ? ((t = (0, n.jsx)("p", { className: "leading-5 text-tertiary", children: r })), (a[3] = r), (a[4] = t))
          : (t = a[4]),
        t
      )
    }
    function eN(e) {
      let t,
        a,
        r,
        l,
        i,
        c,
        d,
        u = (0, s.c)(23),
        { activityStatus: m, conversationId: h, layout: p, showActivityStatus: f, showThreadControls: x } = e,
        g = void 0 === x || x,
        v = eC(h),
        y = (0, o.useRef)(null)
      return (
        u[0] !== h
          ? ((t = (e) => {
              let t = "name" === e || "compact-name" === e
              return (0, n.jsx)(N.AeonAppearancePicker, {
                ref: t ? void 0 : y,
                conversationId: h,
                variant: e,
                onTrigger: t ? (e) => y.current?.open(e) : void 0,
              })
            }),
            (u[0] = h),
            (u[1] = t))
          : (t = u[1]),
        u[2] !== p
          ? ((a =
              "hero" === p
                ? (0, n.jsx)("div", {
                    className: "invisible col-start-1 row-start-1",
                    "aria-hidden": !0,
                    children: (0, n.jsx)(eb, {}),
                  })
                : null),
            (u[2] = p),
            (u[3] = a))
          : (a = u[3]),
        u[4] !== m || u[5] !== h || u[6] !== f
          ? ((r = f
              ? (0, n.jsx)("div", {
                  className: "col-start-1 row-start-1 flex flex-col",
                  children: m ?? (0, n.jsx)(eS, { conversationId: h }, h),
                })
              : null),
            (u[4] = m),
            (u[5] = h),
            (u[6] = f),
            (u[7] = r))
          : (r = u[7]),
        u[8] !== a || u[9] !== r
          ? ((l = (0, n.jsxs)("div", { className: "grid", children: [a, r] })), (u[8] = a), (u[9] = r), (u[10] = l))
          : (l = u[10]),
        u[11] !== p || u[12] !== t || u[13] !== l
          ? ((i = (0, n.jsx)(ev, {
              description: null,
              layout: p,
              renderAppearancePicker: t,
              activityStatus: l,
              mode: "content",
            })),
            (u[11] = p),
            (u[12] = t),
            (u[13] = l),
            (u[14] = i))
          : (i = u[14]),
        u[15] !== h || u[16] !== v || u[17] !== p || u[18] !== g
          ? ((c = g
              ? (0, n.jsx)("div", {
                  hidden: "compact" === p,
                  children: (0, n.jsx)(D, { conversationId: h, isArchived: v }, h),
                })
              : null),
            (u[15] = h),
            (u[16] = v),
            (u[17] = p),
            (u[18] = g),
            (u[19] = c))
          : (c = u[19]),
        u[20] !== i || u[21] !== c
          ? ((d = (0, n.jsxs)(n.Fragment, { children: [i, c] })), (u[20] = i), (u[21] = c), (u[22] = d))
          : (d = u[22]),
        d
      )
    }
    let eI = (0, i.i1)(_.u, (e, { get: t }) => {
      let a = t(z.cloudAeonByThreadId$, e, { enabled: !1 }).data
      return t(eh.DB, { conversationId: e, roomId: (0, ef.s)(t, a) ?? void 0 })
    })
    function eS(e) {
      let t,
        a,
        r,
        l = (0, s.c)(13),
        { conversationId: o } = e,
        c = (0, i._U)(b.qX, o),
        d = (0, i._U)(eI, o),
        u = eC(o),
        m = (0, i._U)(C.dH, o)
      l[0] !== d
        ? ((t = null == d ? void 0 : (0, n.jsx)(ep.W, { heading: d.heading, state: d.state })), (l[0] = d), (l[1] = t))
        : (t = l[1])
      let h = null != d,
        p = "stopped" === m
      return (
        l[2] !== o || l[3] !== c || l[4] !== u || l[5] !== m
          ? ((a =
              "off" === m || "failed" === m
                ? void 0
                : {
                    conversationId: o,
                    executionHostId: c,
                    isActionEnabled: !u,
                    isResponseInProgress: "working" === m,
                  }),
            (l[2] = o),
            (l[3] = c),
            (l[4] = u),
            (l[5] = m),
            (l[6] = a))
          : (a = l[6]),
        l[7] !== o || l[8] !== t || l[9] !== h || l[10] !== p || l[11] !== a
          ? ((r = (0, n.jsx)(eP, {
              conversationId: o,
              liveActivityLabel: t,
              isActive: h,
              isPaused: p,
              pauseResumeAction: a,
            })),
            (l[7] = o),
            (l[8] = t),
            (l[9] = h),
            (l[10] = p),
            (l[11] = a),
            (l[12] = r))
          : (r = l[12]),
        r
      )
    }
    function eC(e) {
      let t = (0, i._U)(b.u4, e),
        a = (0, y.zy)()
      return t || a.state?.archivedConversationPreview === !0
    }
    function eP(e) {
      let t,
        a,
        r,
        l = (0, s.c)(18),
        { conversationId: c, liveActivityLabel: d, isActive: u, isPaused: m, pauseResumeAction: h } = e,
        p = (0, i.gh)(_.u),
        [f, x] = (0, o.useState)(null),
        g = (0, i._U)(b.P$, c),
        v = (0, i._U)(S.zf, c),
        y = (0, i._U)(U.DL, u && null != f ? null : c),
        j = (0, i._U)(S.Tu, c),
        A = (0, i._U)(S.rM, c),
        w = y ?? v ?? g
      if (
        (null == f && null != w && x(w),
        l[0] !== c || l[1] !== v || l[2] !== g || l[3] !== p
          ? ((t = () => {
              null == v && null != g && (0, S.dG)(p, c, g)
            }),
            (a = [c, v, g, p]),
            (l[0] = c),
            (l[1] = v),
            (l[2] = g),
            (l[3] = p),
            (l[4] = t),
            (l[5] = a))
          : ((t = l[4]), (a = l[5])),
        (0, o.useEffect)(t, a),
        m)
      ) {
        let e
        return (
          l[6] !== c || l[7] !== h
            ? ((e = (0, n.jsx)(ew, { conversationId: c, pauseResumeAction: h })), (l[6] = c), (l[7] = h), (l[8] = e))
            : (e = l[8]),
          e
        )
      }
      return (
        l[9] !== f ||
        l[10] !== u ||
        l[11] !== w ||
        l[12] !== j ||
        l[13] !== y ||
        l[14] !== d ||
        l[15] !== h ||
        l[16] !== A
          ? ((r =
              null != d
                ? (0, n.jsx)(eM, { pauseResumeAction: h, children: d })
                : (0, n.jsx)(ey, {
                    isActive: u,
                    lastActiveAtMs: f ?? w,
                    latestActivityAtMs: (function (...e) {
                      return e.reduce((e, t) => (null == t ? e : Math.max(e ?? t, t)), null)
                    })(y, j, A),
                    pauseResumeAction: h,
                  })),
            (l[9] = f),
            (l[10] = u),
            (l[11] = w),
            (l[12] = j),
            (l[13] = y),
            (l[14] = d),
            (l[15] = h),
            (l[16] = A),
            (l[17] = r))
          : (r = l[17]),
        r
      )
    }
  },
  z8vb(e, t, a) {
    var n = a("alUj"),
      s = a("niyd"),
      r = a("on57"),
      l = a("fo2r"),
      i = a("bVeK"),
      o = a("MVXB")
    a.d(
      t,
      {},
      {
        I: function (e) {
          let t,
            a,
            c,
            d = (0, s.c)(6),
            { identity: u, variant: m } = e,
            h = (0, l._U)(o.Vo, u ?? "orbit-draft"),
            p = null != u && !h && "opacity-0",
            f =
              "hero" === (void 0 === m ? "profile" : m)
                ? "right-0 bottom-0 size-7 text-default"
                : "-top-1 -right-1 size-5 text-codex-description"
          return (
            d[0] !== p || d[1] !== f
              ? ((t = (0, r.A)(
                  "pointer-events-none absolute flex items-center justify-center rounded-full border border-default bg-surface shadow-sm group-hover/avatar:opacity-100 group-focus-visible/avatar:opacity-100",
                  p,
                  f,
                )),
                (d[0] = p),
                (d[1] = f),
                (d[2] = t))
              : (t = d[2]),
            d[3] === Symbol.for("react.memo_cache_sentinel") ? ((a = (0, n.jsx)(i.Npl, {})), (d[3] = a)) : (a = d[3]),
            d[4] !== t ? ((c = (0, n.jsx)("span", { className: t, children: a })), (d[4] = t), (d[5] = c)) : (c = d[5]),
            c
          )
        },
      },
    )
  },
  MVXB(e, t, a) {
    var n = a("SZCv"),
      s = a.n(n),
      r = a("fo2r"),
      l = a("H5Qk"),
      i = a("Biv6"),
      o = a("PiU7"),
      c = a("m22M"),
      d = a("OWtl"),
      u = a("Nwp9"),
      m = a("McR2"),
      h = a("q3j5"),
      p = a("TYK1"),
      f = a("TMjP"),
      x = a("ho8L")
    let g = (0, l.zR)({
        id: "restricted.aeonAppearancePicker.createPetPrompt",
        defaultMessage: "Make a pet avatar for yourself based on something you know about me",
      }),
      v = (0, u.m3)("has-opened-dot-appearance-editor", !1),
      y = (0, r.i1)(d.u, (e, { get: t }) => {
        if ("orbit-draft" === e || t(v)) return !1
        let a = t(x.fR, { hostId: t(i.qX, e), threadId: e })
        if (void 0 === a) return !1
        let n = t(p.cloudAeonByThreadId$, e, { enabled: a }).data
        if (a && null == n) return !1
        let r = n?.display_name ?? t(c.NE, e)
        if (null == r || !(0, h.x)(r) || null != t(f.T, e)) return !1
        let l = t(m.UC, e)
        if (null != l) return s()(l.state, (0, o.gV)("gray"))
        let d = n?.avatar_id ?? n?.avatar
        return (
          (null == d || "default" === d) &&
          (n?.avatar_type == null ||
            "image" === n.avatar_type ||
            ("default" === n.avatar_type && (n.avatar_manifest?.tint ?? "gray") === "gray"))
        )
      })
    a.d(t, {}, { ND: g, Vo: y, s_: v })
  },
  NAxy(e, t, a) {
    var n = a("alUj"),
      s = a("niyd"),
      r = a("H5Qk"),
      l = a("VsZQ"),
      i = a("avF5"),
      o = a("bmdO"),
      c = a("jTFC")
    let d = (0, r.YK)({
      sunglasses: {
        id: "restricted.aeonAppearancePicker.avatar.sunglasses",
        defaultMessage: "Use the sunglasses avatar",
      },
      "bow-tie": { id: "restricted.aeonAppearancePicker.avatar.bow-tie", defaultMessage: "Use the bow tie avatar" },
      "balancing-ball": {
        id: "restricted.aeonAppearancePicker.avatar.balancing-ball",
        defaultMessage: "Use the blossom avatar",
      },
      cowboy: { id: "restricted.aeonAppearancePicker.avatar.cowboy", defaultMessage: "Use the cowboy hat avatar" },
      beanie: { id: "restricted.aeonAppearancePicker.avatar.beanie", defaultMessage: "Use the beanie avatar" },
      mustache: { id: "restricted.aeonAppearancePicker.avatar.mustache", defaultMessage: "Use the red avatar" },
      pirate: { id: "restricted.aeonAppearancePicker.avatar.pirate", defaultMessage: "Use the pirate avatar" },
      feather: { id: "restricted.aeonAppearancePicker.avatar.feather", defaultMessage: "Use the feather avatar" },
      monocle: { id: "restricted.aeonAppearancePicker.avatar.monocle", defaultMessage: "Use the monocle avatar" },
      "party-hat": {
        id: "restricted.aeonAppearancePicker.avatar.party-hat",
        defaultMessage: "Use the triangle avatar",
      },
      bowler: { id: "restricted.aeonAppearancePicker.avatar.bowler", defaultMessage: "Use the bowler hat avatar" },
      headphones: { id: "restricted.aeonAppearancePicker.avatar.headphones", defaultMessage: "Use the blob avatar" },
    })
    a.d(
      t,
      {},
      {
        Z: function (e) {
          let t,
            a,
            r,
            u = (0, s.c)(14),
            { className: m, selected: h, onChange: p, compact: f, disabled: x, legacy: g } = e,
            v = void 0 !== f && f,
            y = void 0 !== x && x,
            b = void 0 !== g && g,
            j = (0, l.A)()
          ;(u[0] !== j
            ? ((t = j.formatMessage(
                {
                  id: "restricted.aeonAppearancePicker.avatarGroup.productName.dot",
                  defaultMessage: "Your {productName}\u2019s avatar",
                },
                { productName: "dot" },
              )),
              (u[0] = j),
              (u[1] = t))
            : (t = u[1]),
            u[2] !== v || u[3] !== j || u[4] !== b
              ? ((a = o.ID.map((e, t) => ({
                  id: e,
                  icon: (0, n.jsx)(c.Xm, { className: v ? "size-full p-1" : "size-full", avatar: e }),
                  label: b
                    ? j.formatMessage(
                        { id: "restricted.aeonAppearancePicker.legacyAvatar", defaultMessage: "Use avatar {number}" },
                        { number: t + 1 },
                      )
                    : j.formatMessage(d[e]),
                }))),
                (u[2] = v),
                (u[3] = j),
                (u[4] = b),
                (u[5] = a))
              : (a = u[5]))
          let A = "pet" === h ? null : h
          return (
            u[6] !== m || u[7] !== v || u[8] !== y || u[9] !== p || u[10] !== t || u[11] !== a || u[12] !== A
              ? ((r = (0, n.jsx)(i.f, {
                  className: m,
                  "aria-label": t,
                  variant: "artwork",
                  fillArtwork: v,
                  disabled: y,
                  options: a,
                  selectedId: A,
                  onChange: p,
                })),
                (u[6] = m),
                (u[7] = v),
                (u[8] = y),
                (u[9] = p),
                (u[10] = t),
                (u[11] = a),
                (u[12] = A),
                (u[13] = r))
              : (r = u[13]),
            r
          )
        },
      },
    )
  },
  FGEQ(e, t, a) {
    var n = a("alUj"),
      s = a("niyd"),
      r = a("Id12"),
      l = a("CEvE"),
      i = a("fo2r"),
      o = a("VsZQ"),
      c = a("Uokk"),
      d = a("H5Qk"),
      u = a("ygO2"),
      m = a("uuN8"),
      h = a("MrQ5"),
      p = a("bVeK"),
      f = a("SGsN"),
      x = a("OWtl"),
      g = a("sMz9")
    let v = (0, d.YK)({ copy: { id: "restricted.aeon.email.actions.copy", defaultMessage: "Copy email address" } })
    a.d(
      t,
      {},
      {
        Q: function (e) {
          let t,
            a,
            r,
            l = (0, s.c)(8),
            { emailAddress: i } = e,
            c = (0, o.A)()
          return (
            l[0] !== c ? ((t = c.formatMessage(v.copy)), (l[0] = c), (l[1] = t)) : (t = l[1]),
            l[2] !== i ? ((a = (e) => (0, g.lW)(i, e)), (l[2] = i), (l[3] = a)) : (a = l[3]),
            l[4] !== i || l[5] !== t || l[6] !== a
              ? ((r = (0, n.jsx)(m.i, { iconOnly: !0, buttonText: t, onCopy: a }, i)),
                (l[4] = i),
                (l[5] = t),
                (l[6] = a),
                (l[7] = r))
              : (r = l[7]),
            r
          )
        },
        y: function (e) {
          let t,
            a,
            d,
            m,
            y,
            b,
            j,
            A,
            _,
            w,
            k = (0, s.c)(20),
            { emailAddress: M, removeDisabled: N, onRemove: I } = e,
            S = (0, i.gh)(x.u),
            C = (0, o.A)()
          return (
            k[0] !== C
              ? ((t = C.formatMessage({ id: "orbit.email.address.actions", defaultMessage: "Email address actions" })),
                (k[0] = C),
                (k[1] = t))
              : (t = k[1]),
            k[2] === Symbol.for("react.memo_cache_sentinel") ? ((a = (0, n.jsx)(p.l0Y, {})), (k[2] = a)) : (a = k[2]),
            k[3] !== t
              ? ((d = (0, n.jsx)(u.$, { size: "toolbar", color: "ghost", uniform: !0, "aria-label": t, children: a })),
                (k[3] = t),
                (k[4] = d))
              : (d = k[4]),
            k[5] !== M || k[6] !== S
              ? ((m = (e) => {
                  ;(0, g.lW)(M, e).then((e) => {
                    e &&
                      S.get(f.Id).info(
                        (0, n.jsx)(c.A, {
                          id: "orbit.email.actions.addressCopied",
                          defaultMessage: "Email address copied",
                        }),
                      )
                  })
                }),
                (k[5] = M),
                (k[6] = S),
                (k[7] = m))
              : (m = k[7]),
            k[8] === Symbol.for("react.memo_cache_sentinel")
              ? ((y = (0, n.jsx)(c.A, { ...v.copy })), (k[8] = y))
              : (y = k[8]),
            k[9] !== m
              ? ((b = (0, n.jsx)(h.ms.Item, { leftIconAsset: r.u, onClick: m, children: y })), (k[9] = m), (k[10] = b))
              : (b = k[10]),
            k[11] === Symbol.for("react.memo_cache_sentinel")
              ? ((j = (0, n.jsx)(h.ms.Separator, {})), (k[11] = j))
              : (j = k[11]),
            k[12] === Symbol.for("react.memo_cache_sentinel")
              ? ((A = (0, n.jsx)(c.A, {
                  id: "restricted.aeon.email.actions.disconnect",
                  defaultMessage: "Turn off email",
                })),
                (k[12] = A))
              : (A = k[12]),
            k[13] !== I || k[14] !== N
              ? ((_ = (0, n.jsx)(h.ms.Item, {
                  leftIconAsset: l.N,
                  tone: "destructive",
                  disabled: N,
                  onSelect: I,
                  children: A,
                })),
                (k[13] = I),
                (k[14] = N),
                (k[15] = _))
              : (_ = k[15]),
            k[16] !== d || k[17] !== b || k[18] !== _
              ? ((w = (0, n.jsxs)(h.Ab, { align: "end", triggerButton: d, children: [b, j, _] })),
                (k[16] = d),
                (k[17] = b),
                (k[18] = _),
                (k[19] = w))
              : (w = k[19]),
            w
          )
        },
      },
    )
  },
  Nw18(e, t, a) {
    var n = a("meUz"),
      s = a("ASxG"),
      r = a("Kwur"),
      l = a("VDGE")
    a("IIBl")
    let i = s.k5n([
      "ineligible",
      "workspace_disabled",
      "invalid_address",
      "disallowed_address",
      "address_unavailable",
      "orbit_name_not_allowed",
      "orbit_name_validation_unavailable",
      "quota_exceeded",
      "workspace_setup",
      "permission_required",
      "conflict",
      "access_denied",
      "unavailable",
    ])
    function o(e) {
      return e.trim().replace(/\s+/gu, " ")
    }
    a.d(
      t,
      {},
      {
        D0: function (e, t) {
          return r.Request.safePut("/tbo/{tbo_id}/channels/email", {
            parameters: { path: { tbo_id: e } },
            requestBody: t,
          })
        },
        DZ: function (e, t) {
          return r.Request.safeGet("/tbo/{tbo_id}/channels/email", { parameters: { path: { tbo_id: e } }, signal: t })
        },
        K2: function (e) {
          return r.Request.safeDelete("/tbo/{tbo_id}/channels/email", { parameters: { path: { tbo_id: e } } })
        },
        KO: function ({ aeonId: e, accountId: t, userId: a, folder: s }, l) {
          return r.Request.safeGet("/tbo/{tbo_id}/channels/email/activity", {
            parameters: { path: { tbo_id: e }, query: { activity_folder: s } },
            additionalHeaders: { [n.zBc]: t },
            expectedIdentity: { accountId: t, userId: a },
            expectedErrorStatuses: [403, 404, 409, 503],
            signal: l,
          })
        },
        T5: function (e) {
          if (!(e instanceof l.fk)) return { code: "unavailable" }
          let t = i.safeParse(e.errorCode ?? (0, n.$Cs)(e.message))
          return t.success
            ? { code: t.data }
            : [401, 403, 404].includes(e.status)
              ? { code: "access_denied" }
              : 409 === e.status
                ? { code: "conflict" }
                : { code: 422 === e.status ? "invalid_address" : "unavailable" }
        },
        XC: function (e) {
          if (null == e) return !0
          let t = o(e)
          return t.length > 0 && Array.from(t).length <= 24 && !/[\\\p{Cc}\p{Zl}\p{Zp}]/u.test(e)
        },
        bX: function ({ aeonId: e, accountId: t, userId: a, messageId: s }, l) {
          return r.Request.safeGet("/tbo/{tbo_id}/channels/email/activity/{message_id}", {
            parameters: { path: { tbo_id: e, message_id: s } },
            additionalHeaders: { [n.zBc]: t },
            expectedIdentity: { accountId: t, userId: a },
            expectedErrorStatuses: [403, 404, 409, 503],
            signal: l,
          })
        },
        fK: function (e) {
          return e?.code === "orbit_name_not_allowed"
            ? "rejected"
            : e?.code === "orbit_name_validation_unavailable"
              ? "unavailable"
              : void 0
        },
        hL: function (e, t) {
          return r.Request.safeGet("/tbo/{tbo_id}/channels/email/blocked-senders", {
            parameters: { path: { tbo_id: e } },
            signal: t,
          })
        },
        oE: o,
        pW: function (e, t) {
          return r.Request.safePost("/tbo/{tbo_id}/channels/email/blocked-senders", {
            parameters: { path: { tbo_id: e } },
            requestBody: t,
          })
        },
        qk: function (e) {
          return e instanceof l.fk
            ? 404 === e.status
              ? "email_activity_message_unavailable" === (e.errorCode ?? (0, n.$Cs)(e.message))
                ? "message"
                : "mailbox"
              : 401 === e.status || 403 === e.status
                ? "mailbox"
                : "retry"
            : "retry"
        },
        rj: function (e, t) {
          return r.Request.safePost("/tbo/{tbo_id}/channels/email/claim", {
            parameters: { path: { tbo_id: e } },
            requestBody: t,
          })
        },
        zz: function (e, t) {
          return r.Request.safeGet("/tbo/{tbo_id}/channels/email/options", {
            parameters: { path: { tbo_id: e } },
            signal: t,
          })
        },
      },
    )
  },
  ulgT(e, t, a) {
    let n = (0, a("H5Qk").YK)({
      settings: { id: "restricted.aeon.email.settings.loading", defaultMessage: "Loading email settings\u2026" },
      recent: { id: "restricted.aeon.email.activity.loading", defaultMessage: "Loading recent email\u2026" },
      message: { id: "restricted.aeonMessaging.email.loading", defaultMessage: "Loading email\u2026" },
      blockedSenders: {
        id: "restricted.aeon.email.blockedSenders.loading",
        defaultMessage: "Loading blocked senders\u2026",
      },
      offline: {
        id: "restricted.aeonMessaging.email.waitingForConnection",
        defaultMessage: "Waiting for a connection\u2026",
      },
    })
    a.d(t, {}, { L: n })
  },
  Pmvo(e, t, a) {
    var n = a("alUj"),
      s = a("niyd"),
      r = a("on57"),
      l = a("Uokk"),
      i = a("fUne"),
      o = a("evwP"),
      c = a("RNul"),
      d = a("ulgT")
    a.d(
      t,
      {},
      {
        n: function (e) {
          let t,
            a,
            u,
            m,
            h,
            p = (0, s.c)(11),
            { kind: f, describeDialog: x, centerInDialog: g } = e,
            v = void 0 !== x && x ? i.rr : "span",
            y = void 0 !== g && g && "inset-0 [@container_contact-setup_(min-height:20rem)]:absolute"
          ;(p[0] !== y
            ? ((t = (0, r.A)("pointer-events-none w-full flex-1 select-none", y)), (p[0] = y), (p[1] = t))
            : (t = p[1]),
            p[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((a = (0, n.jsx)("div", { "aria-hidden": "true", className: "flex", children: (0, n.jsx)(c.y, {}) })),
                (p[2] = a))
              : (a = p[2]))
          let b = d.L[f]
          return (
            p[3] !== b ? ((u = (0, n.jsx)(l.A, { ...b })), (p[3] = b), (p[4] = u)) : (u = p[4]),
            p[5] !== v || p[6] !== u
              ? ((m = (0, n.jsxs)("div", {
                  className: "flex items-center gap-2",
                  role: "status",
                  children: [a, (0, n.jsx)(v, { children: u })],
                })),
                (p[5] = v),
                (p[6] = u),
                (p[7] = m))
              : (m = p[7]),
            p[8] !== t || p[9] !== m
              ? ((h = (0, n.jsx)(o.W, { className: t, children: m })), (p[8] = t), (p[9] = m), (p[10] = h))
              : (h = p[10]),
            h
          )
        },
      },
    )
  },
  se9x(e, t, a) {
    var n = a("alUj"),
      s = a("niyd"),
      r = a("DcH0"),
      l = a("CPf1"),
      i = a("Pmvo")
    a.d(
      t,
      {},
      {
        s: function (e) {
          let t,
            a,
            o,
            c = (0, s.c)(5),
            { describeDialog: d } = e,
            u = void 0 !== d && d
          return (
            c[0] !== u
              ? ((t = (0, n.jsx)(l.kQ, {
                  description: null,
                  children: (0, n.jsx)(i.n, { kind: "settings", describeDialog: u }),
                })),
                (c[0] = u),
                (c[1] = t))
              : (t = c[1]),
            c[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((a = (0, n.jsx)(r._, {
                  "aria-hidden": !0,
                  className: "h-10 shrink-0 rounded-full",
                  variant: "solid",
                })),
                (c[2] = a))
              : (a = c[2]),
            c[3] !== t
              ? ((o = (0, n.jsxs)("div", { className: "flex flex-1 flex-col gap-6", children: [t, a] })),
                (c[3] = t),
                (c[4] = o))
              : (o = c[4]),
            o
          )
        },
      },
    )
  },
  YsvR(e, t, a) {
    var n = a("kjzf"),
      s = a("fo2r"),
      r = a("meUz"),
      l = a("SPnB"),
      i = a("Kwur"),
      o = a("OWtl"),
      c = a("Nw18")
    function d(e, t, a, s = !0) {
      return {
        enabled: null != e && null != t && null != a,
        queryKey: ["cloud-aeon-email", e, t, a],
        queryFn: null == a ? n.hT : ({ signal: e }) => (0, c.DZ)(a, e),
        retry: !1,
        refetchOnMount: s,
        retryOnMount: s,
        staleTime: 0,
      }
    }
    let u = (0, s.vU)(o.u, (e, { get: t }) =>
      d(t(l.chatGptAuthenticatedAccountId$), t(l.chatGptAuthenticatedUserId$), e, !1),
    )
    function m(e) {
      let { code: t } = (0, c.T5)(e)
      return "workspace_disabled" === t || "ineligible" === t
    }
    let h = (0, s.vU)(o.u, (e, { get: t }) => {
        let a = t(l.chatGptAuthenticatedAccountId$),
          n = t(l.chatGptAuthenticatedUserId$),
          s = t(u, e),
          r = s.isError && m(s.error)
        return {
          enabled: null != a && null != n && !r,
          queryKey: ["cloud-aeon-email-options", a, n, e],
          queryFn: ({ signal: t }) => (0, c.zz)(e, t),
          retry: !1,
          refetchOnMount: !0,
          staleTime: 0,
        }
      }),
      p = (0, s.c4)(o.u, (e, { get: t }) => {
        let a = t(l.chatGptAuthenticatedAccountId$),
          n = t(l.chatGptAuthenticatedUserId$),
          s = t(l.o8),
          o = ["cloud-aeon-email", a, n, e]
        return {
          mutationKey: ["cloud-aeon-email", a, n, e, "update"],
          scope: { id: JSON.stringify(o) },
          mutationFn: async (t) => {
            switch (t.type) {
              case "claim":
                return (0, c.rj)(e, t.body)
              case "link":
                return (0, c.D0)(e, t.body)
              case "settings":
                if (null == a || null == s) throw Error("Email settings require an authenticated user")
                return i.Request.safePatch("/tbo/{tbo_id}/channels/email", {
                  parameters: { path: { tbo_id: e } },
                  requestBody: t.body,
                  additionalHeaders: { [r.zBc]: a },
                  expectedIdentity: { accountId: a, userId: s },
                  expectedErrorStatuses: [400, 403, 404, 409, 422, 503],
                })
              case "unlink":
                await (0, c.K2)(e)
                return
            }
          },
          retry: !1,
          onSuccess: async (e, t, a, { client: n }) => {
            ;(await n.cancelQueries({ queryKey: o, exact: !0 }),
              null != e ? n.setQueryData(o, e) : await n.invalidateQueries({ queryKey: o, exact: !0 }))
          },
          onError: async (e, t, a, { client: n }) => {
            ;(await n.cancelQueries({ queryKey: o, exact: !0 }), await n.invalidateQueries({ queryKey: o, exact: !0 }))
          },
          onSettled: (e, t, s, r, { client: l }) => {
            "settings" !== s.type && l.invalidateQueries({ queryKey: ["cloud-aeon-email-options", a, n] })
          },
        }
      }),
      f = (0, s.vU)(o.u, (e, { get: t }) => {
        let a = t(l.chatGptAuthenticatedUserId$),
          n = t(l.chatGptAuthenticatedAccountId$)
        return {
          enabled: null != a && null != n,
          queryKey: ["dot-email-blocked-senders", n, a, e],
          queryFn: ({ signal: t }) => (0, c.hL)(e, t),
          retry: !1,
          staleTime: 0,
        }
      }),
      x = (0, s.vU)(o.u, (e, { get: t }) => ({
        queryKey: ["dot-email-activity", e.dialogId, e.accountId, e.userId, e.aeonId, e.inboxId, e.folder],
        queryFn:
          e.accountId === t(l.chatGptAuthenticatedAccountId$) && e.userId === t(l.o8)
            ? ({ signal: t }) => (0, c.KO)(e, t)
            : n.hT,
        gcTime: 1 / 0,
        staleTime: 1 / 0,
        retry: !1,
      })),
      g = (0, s.vU)(o.u, (e, { get: t }) => ({
        queryKey: [
          "dot-email-activity",
          e.dialogId,
          e.accountId,
          e.userId,
          e.aeonId,
          e.inboxId,
          "detail",
          e.messageId,
          e.openId,
        ],
        queryFn:
          e.accountId === t(l.chatGptAuthenticatedAccountId$) && e.userId === t(l.o8)
            ? ({ signal: t }) => (0, c.bX)(e, t)
            : n.hT,
        gcTime: 0,
        staleTime: 0,
        retry: !1,
      })),
      v = (0, s.c4)(o.u, (e, { get: t }) => {
        let a = ["dot-email-blocked-senders", t(l.chatGptAuthenticatedAccountId$), t(l.chatGptAuthenticatedUserId$), e]
        return {
          mutationKey: [...a, "update"],
          retry: !1,
          mutationFn: (t) => (0, c.pW)(e, t),
          onSettled: (e, t, n, s, { client: r }) => r.invalidateQueries({ queryKey: a, exact: !0 }),
        }
      })
    a.d(
      t,
      {},
      {
        Cy: function ({ data: e, error: t, isPending: a, fetchStatus: n }) {
          let s = m(t)
          return {
            denied: s,
            visible: !a && "idle" === n && !s,
            ready: null == t && e?.status === "linked" && 1 === e.narrow_email_consent_version,
          }
        },
        Fz: f,
        Ic: p,
        Oz: x,
        XC: d,
        Z0: h,
        dk: u,
        zL: g,
        zW: v,
      },
    )
  },
  a22I(e, t, a) {
    a.d(t, { g: () => M })
    var n = a("alUj"),
      s = a("niyd")
    let r = (0, a("xvF4").a)({
      name: "envelope-regular-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.25, y: 2.58374, width: 13.5, height: 10.833008 },
        visualBounds: { x: 1.25, y: 2.58374, width: 13.5, height: 10.833008 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.25, y: 2.58374, width: 13.5, height: 10.833008 },
        center: { x: 8, y: 8.000244 },
        insets: { top: 2.58374, right: 1.25, bottom: 2.583252, left: 1.25 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8, y: 8.000244 }, foreground: { x: 8, y: 8.000244 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M12.1375 2.5875c1.4375 0 2.6125 1.1625 2.6125 2.6125v5.6c0 1.45-1.175 2.6125-2.6125 2.6125h-8.275c-1.4375 0-2.6125-1.1625-2.6125-2.6125v-5.6c0-1.45 1.175-2.6125 2.6125-2.6125h8.275zM9.2125 9.4c-0.725 0.525-1.6875 0.5375-2.425 0.025l-4.0375-2.8125v4.1875c0 0.6125 0.5 1.1125 1.1125 1.1125h8.275c0.6125 0 1.1125-0.5 1.1125-1.1125v-4.3625l-4.0375 2.9625zM3.8625 4.0875c-0.4875 0-0.9 0.3125-1.05 0.75l4.8375 3.35c0.2 0.15 0.475 0.15 0.675 0l4.775-3.5c0 0 0.0125-0.0125 0.0125-0.0125-0.1875-0.35-0.55-0.5875-0.975-0.5875h-8.275z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    var l = a("lgC3"),
      i = a("on57"),
      o = a("fo2r"),
      c = a("AApV"),
      d = a("VsZQ"),
      u = a("Uokk"),
      m = a("ygO2"),
      h = a("uuN8"),
      p = a("fUne"),
      f = a("Ot7V"),
      x = a("HOLv"),
      g = a("bVeK"),
      v = a("qlCY"),
      y = a("sMz9"),
      b = a("v2mk"),
      j = a("jTFC"),
      A = a("TMjP"),
      _ = a("CPf1"),
      w = a("PI8O"),
      k = a("Mcjx")
    function M(e) {
      let t,
        a,
        r,
        l,
        i,
        o,
        x,
        g,
        v,
        j = (0, s.c)(37),
        { conversationId: A, method: k, destination: M, recipientName: C, preview: P } = e,
        U = (0, d.A)(),
        z = (0, c.useId)()
      j[0] !== k ? ((t = (0, b.E)(k, "slack", "teams")), (j[0] = k), (j[1] = t)) : (t = j[1])
      let T = t
      j[2] !== C ? ((a = C?.trim() || null), (j[2] = C), (j[3] = a)) : (a = j[3])
      let R = a
      return (
        j[4] !== R || j[5] !== A || j[6] !== M || j[7] !== T || j[8] !== k || j[9] !== P
          ? ((r =
              "text" === k
                ? (0, n.jsx)(_.kQ, {
                    description: null,
                    children: (0, n.jsx)(w.S, { destination: M, conversationId: A }),
                  })
                : (P ?? (0, n.jsx)(S, { conversationId: A, method: k, recipient: T ? R : M }))),
            (j[4] = R),
            (j[5] = A),
            (j[6] = M),
            (j[7] = T),
            (j[8] = k),
            (j[9] = P),
            (j[10] = r))
          : (r = j[10]),
        j[11] !== R || j[12] !== T || j[13] !== z
          ? ((l = T ? (0, n.jsx)(I, { id: z, recipient: R }) : null),
            (j[11] = R),
            (j[12] = T),
            (j[13] = z),
            (j[14] = l))
          : (l = j[14]),
        j[15] !== A || j[16] !== M || j[17] !== k
          ? ((i = "text" === k ? (0, n.jsx)(w.U, { destination: M, conversationId: A }) : null),
            (j[15] = A),
            (j[16] = M),
            (j[17] = k),
            (j[18] = i))
          : (i = j[18]),
        j[19] !== M || j[20] !== U || j[21] !== k
          ? ((o =
              "email" === k
                ? (0, n.jsxs)("div", {
                    className:
                      "flex h-10 min-w-0 items-center justify-between gap-2 overflow-hidden rounded-xl border border-default bg-primary-soft ps-3 pe-1",
                    role: "group",
                    "aria-label": U.formatMessage(
                      {
                        id: "restricted.aeon.contact.emailAddress.productName",
                        defaultMessage: "{dot}\u2019s email address",
                      },
                      { dot: "dot" },
                    ),
                    children: [
                      (0, n.jsx)("span", {
                        className: "min-w-0 truncate text-sm text-default select-text",
                        title: M,
                        children: M,
                      }),
                      (0, n.jsx)(
                        h.i,
                        { buttonText: !0, showIcon: !1, renderButton: N, onCopy: (e) => (0, y.lW)(M, e) },
                        M,
                      ),
                    ],
                  })
                : null),
            (j[19] = M),
            (j[20] = U),
            (j[21] = k),
            (j[22] = o))
          : (o = j[22]),
        j[23] !== k
          ? ((x =
              "email" === k
                ? (0, n.jsx)(p.HM, {
                    asChild: !0,
                    children: (0, n.jsx)(m.$, {
                      color: "primary",
                      size: "detailAction",
                      children: (0, n.jsx)(u.A, { id: "common.close", defaultMessage: "Close" }),
                    }),
                  })
                : null),
            (j[23] = k),
            (j[24] = x))
          : (x = j[24]),
        j[25] !== M || j[26] !== T || j[27] !== k || j[28] !== z
          ? ((g = T
              ? (0, n.jsx)("div", {
                  className: "flex gap-2",
                  children: (0, n.jsx)(m.z, {
                    className: "flex-1",
                    href: M,
                    target: "teams" === k ? "_blank" : void 0,
                    rel: "teams" === k ? "noopener noreferrer" : void 0,
                    color: "primary",
                    size: "detailAction",
                    "aria-describedby": z,
                    onClick: (e) =>
                      (0, f.PQ)({
                        event: e,
                        href: M,
                        initiator: "side_panel_menu",
                        openTarget: "slack" === k ? void 0 : "external-browser",
                      }),
                    children:
                      "teams" === k
                        ? (0, n.jsx)(u.A, { id: "restricted.aeon.contact.openTeams", defaultMessage: "Open Teams" })
                        : (0, n.jsx)(u.A, { id: "restricted.aeon.slack.setup.open", defaultMessage: "Open Slack" }),
                  }),
                })
              : null),
            (j[25] = M),
            (j[26] = T),
            (j[27] = k),
            (j[28] = z),
            (j[29] = g))
          : (g = j[29]),
        j[30] !== r || j[31] !== l || j[32] !== i || j[33] !== o || j[34] !== x || j[35] !== g
          ? ((v = (0, n.jsxs)("div", {
              className: "flex min-w-0 flex-1 flex-col gap-6",
              children: [r, l, i, o, x, g],
            })),
            (j[30] = r),
            (j[31] = l),
            (j[32] = i),
            (j[33] = o),
            (j[34] = x),
            (j[35] = g),
            (j[36] = v))
          : (v = j[36]),
        v
      )
    }
    function N(e) {
      return (0, n.jsx)(m.$, { ...e, color: "primary", radius: "full", size: "compact" })
    }
    function I(e) {
      let t,
        a,
        r = (0, s.c)(6),
        { id: l, recipient: i } = e,
        o = null != i
      return (
        r[0] !== i || r[1] !== o
          ? ((t = (0, n.jsx)(u.A, {
              id: "restricted.aeon.contact.channelRecipient.dot.productName",
              defaultMessage:
                "{hasRecipient, select, true {Message recipient: @{recipient}} other {Message recipient: your {dot}}}",
              values: { recipient: i, hasRecipient: o, dot: "dot" },
            })),
            (r[0] = i),
            (r[1] = o),
            (r[2] = t))
          : (t = r[2]),
        r[3] !== l || r[4] !== t
          ? ((a = (0, n.jsx)("span", { id: l, className: "sr-only", children: t })), (r[3] = l), (r[4] = t), (r[5] = a))
          : (a = r[5]),
        a
      )
    }
    function S(e) {
      var t
      let a,
        c,
        d,
        m,
        h,
        p,
        f,
        y,
        _,
        w,
        M,
        N,
        I,
        S,
        C,
        P,
        U,
        z,
        T,
        R,
        E,
        D,
        B = (0, s.c)(50),
        { conversationId: q, method: O, recipient: F } = e,
        G = (0, o._U)(A.T, q)
      B[0] !== O || B[1] !== F
        ? ((a = (0, b.E)(O, "slack", "teams")
            ? null == (t = F)
              ? (0, n.jsx)(u.A, {
                  id: "restricted.aeon.contact.unnamedChannelRecipient.productName",
                  defaultMessage: "your {dot}",
                  values: { dot: "dot" },
                })
              : `@${t}`
            : F),
          (B[0] = O),
          (B[1] = F),
          (B[2] = a))
        : (a = B[2])
      let $ = a,
        Q = "email" === O ? "p-3" : "h-55.5 px-6 @max-xs/contact-setup:h-88"
      B[3] !== Q
        ? ((c = (0, i.A)("min-w-0 shrink-0 overflow-hidden rounded-2xl bg-text/5 text-start select-none", Q)),
          (B[3] = Q),
          (B[4] = c))
        : (c = B[4])
      let L = "email" === O && k.A.emailMessage
      ;(B[5] !== L
        ? ((d = (0, i.A)(k.A.message, L, "border-default bg-surface shadow-sm")), (B[5] = L), (B[6] = d))
        : (d = B[6]),
        B[7] !== O
          ? ((m =
              "email" === O
                ? (0, n.jsxs)(n.Fragment, {
                    children: [
                      (0, n.jsx)("span", { className: k.A.messageBrandIcon, children: (0, n.jsx)(x.I, { asset: r }) }),
                      (0, n.jsx)(u.A, {
                        id: "restricted.aeon.contact.preview.emailHeading",
                        defaultMessage: "New message",
                      }),
                    ],
                  })
                : null),
            (B[7] = O),
            (B[8] = m))
          : (m = B[8]),
        B[9] !== O
          ? ((h =
              "slack" === O
                ? (0, n.jsxs)(n.Fragment, {
                    children: [
                      (0, n.jsx)("span", {
                        className: k.A.messageBrandIcon,
                        children: (0, n.jsx)(x.I, { asset: l.l }),
                      }),
                      (0, n.jsx)(u.A, {
                        id: "restricted.aeon.contact.preview.slackHeading",
                        defaultMessage: "Send Slack message",
                      }),
                    ],
                  })
                : null),
            (B[9] = O),
            (B[10] = h))
          : (h = B[10]),
        B[11] !== O
          ? ((p =
              "teams" === O
                ? (0, n.jsxs)(n.Fragment, {
                    children: [
                      (0, n.jsx)("img", { src: v, alt: "", width: 12, height: 12 }),
                      (0, n.jsx)(u.A, {
                        id: "restricted.aeon.contact.preview.teamsHeading",
                        defaultMessage: "Send Teams message",
                      }),
                    ],
                  })
                : null),
            (B[11] = O),
            (B[12] = p))
          : (p = B[12]),
        B[13] !== m || B[14] !== h || B[15] !== p
          ? ((f = (0, n.jsxs)("div", { className: k.A.messageHeading, children: [m, h, p] })),
            (B[13] = m),
            (B[14] = h),
            (B[15] = p),
            (B[16] = f))
          : (f = B[16]),
        B[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((y = (0, i.A)(k.A.messageSend, "shrink-0 rounded-full bg-primary-solid text-primary-solid")), (B[17] = y))
          : (y = B[17]),
        B[18] !== O
          ? ((_ = (0, n.jsx)("span", {
              className: y,
              children:
                "email" === O
                  ? (0, n.jsx)(u.A, { id: "restricted.aeon.contact.preview.emailSend", defaultMessage: "Send" })
                  : (0, n.jsx)(u.A, {
                      id: "restricted.aeon.contact.preview.sendMessage",
                      defaultMessage: "Send message",
                    }),
            })),
            (B[18] = O),
            (B[19] = _))
          : (_ = B[19]),
        B[20] !== _ || B[21] !== f
          ? ((w = (0, n.jsxs)("div", { className: k.A.messageHeader, children: [f, _] })),
            (B[20] = _),
            (B[21] = f),
            (B[22] = w))
          : (w = B[22]),
        B[23] === Symbol.for("react.memo_cache_sentinel")
          ? ((M = (0, i.A)(k.A.messageRecipients, "text-tertiary")),
            (N = (0, n.jsx)(u.A, { id: "restricted.aeon.contact.preview.to", defaultMessage: "To" })),
            (I = (0, i.A)(k.A.messageRecipient, "rounded-full border-default")),
            (B[23] = M),
            (B[24] = N),
            (B[25] = I))
          : ((M = B[23]), (N = B[24]), (I = B[25])))
      let K = G?.avatar ?? null
      return (
        B[26] !== q || B[27] !== K
          ? ((S = (0, n.jsx)(j.Xm, { className: k.A.messageAvatar, avatar: K, identity: q })),
            (B[26] = q),
            (B[27] = K),
            (B[28] = S))
          : (S = B[28]),
        B[29] !== $
          ? ((C = (0, n.jsx)("span", { className: "truncate text-default", children: $ })), (B[29] = $), (B[30] = C))
          : (C = B[30]),
        B[31] === Symbol.for("react.memo_cache_sentinel")
          ? ((P = (0, n.jsx)("span", { className: k.A.messageRemove, children: (0, n.jsx)(g.Gmf, {}) })), (B[31] = P))
          : (P = B[31]),
        B[32] !== S || B[33] !== C
          ? ((U = (0, n.jsxs)("span", { className: I, children: [S, C, P] })), (B[32] = S), (B[33] = C), (B[34] = U))
          : (U = B[34]),
        B[35] !== O
          ? ((z =
              "email" === O
                ? (0, n.jsx)("span", {
                    className: "ms-auto shrink-0",
                    children: (0, n.jsx)(u.A, {
                      id: "restricted.aeon.contact.preview.emailRecipients",
                      defaultMessage: "Cc Bcc",
                    }),
                  })
                : null),
            (B[35] = O),
            (B[36] = z))
          : (z = B[36]),
        B[37] !== U || B[38] !== z
          ? ((T = (0, n.jsxs)("div", { className: M, children: [N, U, z] })), (B[37] = U), (B[38] = z), (B[39] = T))
          : (T = B[39]),
        B[40] !== O
          ? ((R =
              "email" === O
                ? (0, n.jsxs)(n.Fragment, {
                    children: [
                      (0, n.jsx)("p", {
                        className: k.A.messageSubject,
                        children: (0, n.jsx)(u.A, {
                          id: "restricted.aeon.contact.preview.emailSubject",
                          defaultMessage: "Fwd: Trip details",
                        }),
                      }),
                      (0, n.jsxs)("div", {
                        className: (0, i.A)(k.A.messageBody, k.A.emailBody),
                        children: [
                          (0, n.jsx)("p", {
                            children: (0, n.jsx)(u.A, {
                              id: "restricted.aeon.contact.preview.emailGreeting",
                              defaultMessage: "Hey {name},",
                              values: { name: "dot" },
                            }),
                          }),
                          (0, n.jsx)("p", {
                            children: (0, n.jsx)(u.A, {
                              id: "restricted.aeon.contact.preview.emailSummaryRequest",
                              defaultMessage: "Can you turn these plans into a short itinerary?",
                            }),
                          }),
                        ],
                      }),
                    ],
                  })
                : (0, n.jsx)("p", {
                    className: (0, i.A)(k.A.messageBody, k.A.slackBody),
                    children: (0, n.jsx)(u.A, {
                      id: "restricted.aeon.contact.preview.slackBody",
                      defaultMessage:
                        "Let\u2019s move our meeting to Wednesday so I can join after the design onsite. Happy to find another time that works for you!",
                    }),
                  })),
            (B[40] = O),
            (B[41] = R))
          : (R = B[41]),
        B[42] !== w || B[43] !== T || B[44] !== R || B[45] !== d
          ? ((E = (0, n.jsx)("div", {
              className: "flex h-full min-w-0 items-center justify-center",
              children: (0, n.jsxs)("div", { className: d, children: [w, T, R] }),
            })),
            (B[42] = w),
            (B[43] = T),
            (B[44] = R),
            (B[45] = d),
            (B[46] = E))
          : (E = B[46]),
        B[47] !== E || B[48] !== c
          ? ((D = (0, n.jsx)("div", { className: c, "aria-hidden": !0, inert: !0, children: E })),
            (B[47] = E),
            (B[48] = c),
            (B[49] = D))
          : (D = B[49]),
        D
      )
    }
  },
  QdY6(e, t, a) {
    var n = a("alUj"),
      s = a("niyd"),
      r = a("on57"),
      l = a("fUne"),
      i = a("mUDD")
    a.d(
      t,
      {},
      {
        W: function (e) {
          let t,
            a,
            o,
            c,
            d,
            u,
            m,
            h = (0, s.c)(22),
            { title: p, children: f, hasDescription: x, size: g, onClose: v, onCloseAutoFocus: y } = e,
            b = void 0 !== x && x,
            j = "wideTall" === g ? g : void 0,
            A = "wideTall" === g ? void 0 : 440,
            _ = "compactTall" === g ? "h-96 max-h-[calc(100dvh/var(--codex-window-zoom)-2rem)]" : void 0
          ;(h[0] !== b ? ((t = b ? {} : { "aria-describedby": void 0 }), (h[0] = b), (h[1] = t)) : (t = h[1]),
            h[2] !== y || h[3] !== t
              ? ((a = { asChild: !0, shouldStopPointerDownPropagation: !1, ...t, onCloseAutoFocus: y }),
                (h[2] = y),
                (h[3] = t),
                (h[4] = a))
              : (a = h[4]),
            h[5] !== v
              ? ((o = (e) => {
                  e || v()
                }),
                (h[5] = v),
                (h[6] = o))
              : (o = h[6]))
          let w = null != g ? "@container-size/contact-setup" : "@container/contact-setup"
          return (
            h[7] !== w
              ? ((c = (0, r.A)(
                  w,
                  "flex flex-col gap-6 px-6 py-5 text-center text-base leading-normal tracking-normal",
                )),
                (h[7] = w),
                (h[8] = c))
              : (c = h[8]),
            h[9] !== p
              ? ((d = (0, n.jsx)(i.c7, { titleSize: "lg", title: (0, n.jsx)(l.L3, { children: p }) })),
                (h[9] = p),
                (h[10] = d))
              : (d = h[10]),
            h[11] !== f || h[12] !== d || h[13] !== c
              ? ((u = (0, n.jsxs)("div", { className: c, children: [d, f] })),
                (h[11] = f),
                (h[12] = d),
                (h[13] = c),
                (h[14] = u))
              : (u = h[14]),
            h[15] !== u || h[16] !== j || h[17] !== A || h[18] !== _ || h[19] !== a || h[20] !== o
              ? ((m = (0, n.jsx)(l.lG, {
                  open: !0,
                  variant: "opaque",
                  size: j,
                  widthHint: A,
                  contentClassName: _,
                  contentPosition: "scrollable",
                  contentProps: a,
                  onOpenChange: o,
                  children: u,
                })),
                (h[15] = u),
                (h[16] = j),
                (h[17] = A),
                (h[18] = _),
                (h[19] = a),
                (h[20] = o),
                (h[21] = m))
              : (m = h[21]),
            m
          )
        },
      },
    )
  },
  CPf1(e, t, a) {
    a.d(t, { mz: () => h, MV: () => f, kQ: () => m, vI: () => p })
    var n = a("alUj"),
      s = a("niyd")
    let r = (0, a("xvF4").a)({
      name: "circle-exclamationmark-regular-32",
      canvas: {
        width: 32,
        height: 32,
        viewBox: "0 0 32 32",
        frame: { x: 0, y: 0, width: 32, height: 32 },
        inkBounds: { x: 2.75, y: 2.75, width: 26.5, height: 26.5 },
        visualBounds: { x: 2.75, y: 2.75, width: 26.5, height: 26.5 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "circular",
        bounds: { x: 2.75, y: 2.75, width: 26.5, height: 26.5 },
        center: { x: 16, y: 16 },
        insets: { top: 2.75, right: 2.75, bottom: 2.75, left: 2.75 },
        anchors: { frame: { x: 16, y: 16 }, ink: { x: 16, y: 16 }, foreground: { x: 16, y: 16 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M17.8 20.575c0 1.025-0.825 1.825-1.85 1.825-1 0-1.825-0.8-1.825-1.825 0-1.025 0.825-1.825 1.825-1.825 1.025 0 1.85 0.8 1.85 1.825z" fill="currentColor"/> <path d="M26.75 16c0-5.925-4.825-10.75-10.75-10.75-5.925 0-10.75 4.825-10.75 10.75 0 5.925 4.825 10.75 10.75 10.75 5.925 0 10.75-4.825 10.75-10.75zM29.25 16c0 7.325-5.925 13.25-13.25 13.25-7.325 0-13.25-5.925-13.25-13.25 0-7.325 5.925-13.25 13.25-13.25 7.325 0 13.25 5.925 13.25 13.25z" fill="currentColor"/> <path d="M14.7 15.85v-5.675c0-0.7 0.575-1.25 1.25-1.25 0.7 0 1.25 0.55 1.25 1.25v5.675c0 0.675-0.55 1.25-1.25 1.25-0.675 0-1.25-0.575-1.25-1.25z" fill="currentColor"/>',
      ],
    })
    var l = a("Qp2d"),
      i = a("Uokk"),
      o = a("ygO2"),
      c = a("HOLv"),
      d = a("DcH0"),
      u = a("QdY6")
    function m(e) {
      let t,
        a,
        r,
        l,
        i,
        o = (0, s.c)(12),
        { children: c, description: d, disclaimer: u } = e
      return (
        o[0] !== c
          ? ((t = (0, n.jsx)("div", {
              className: "flex min-w-0 flex-1 flex-col items-center justify-center gap-2",
              children: c,
            })),
            (o[0] = c),
            (o[1] = t))
          : (t = o[1]),
        o[2] !== d
          ? ((a = null != d ? (0, n.jsx)("div", { className: "shrink-0", children: d }) : null), (o[2] = d), (o[3] = a))
          : (a = o[3]),
        o[4] !== t || o[5] !== a
          ? ((r = (0, n.jsxs)("div", {
              className:
                "flex min-h-55.5 min-w-0 flex-1 flex-col gap-3 rounded-2xl bg-text/5 px-6 py-5 @max-xs/contact-setup:min-h-88",
              children: [t, a],
            })),
            (o[4] = t),
            (o[5] = a),
            (o[6] = r))
          : (r = o[6]),
        o[7] !== u
          ? ((l = null != u ? (0, n.jsx)("div", { className: "shrink-0", children: u }) : null), (o[7] = u), (o[8] = l))
          : (l = o[8]),
        o[9] !== r || o[10] !== l
          ? ((i = (0, n.jsxs)("div", {
              className: "flex w-full min-w-0 flex-1 flex-col gap-3 text-center",
              children: [r, l],
            })),
            (o[9] = r),
            (o[10] = l),
            (o[11] = i))
          : (i = o[11]),
        i
      )
    }
    function h({
      title: e,
      description: t,
      icon: a = (0, n.jsx)(c.I, { asset: r, className: "text-secondary" }),
      titleAs: s = "h3",
      role: l,
    }) {
      return (0, n.jsxs)(m, {
        description: null,
        children: [
          a,
          (0, n.jsxs)("div", {
            className: "flex flex-col gap-3 select-none",
            children: [
              (0, n.jsx)(s, { className: "text-base font-semibold", children: e }),
              (0, n.jsx)("div", { className: "px-6 text-sm text-secondary", role: l, children: t }),
            ],
          }),
        ],
      })
    }
    function p(e) {
      let t,
        a,
        r,
        d,
        m,
        h,
        p,
        f,
        x,
        g = (0, s.c)(34),
        { title: v, description: y, onClose: b, secondaryAction: j, layout: A, onCloseAutoFocus: _ } = e,
        w = void 0 === A ? "tab" : A
      g[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, n.jsx)("span", {
            className: "flex size-14 items-center justify-center rounded-full bg-text/5 text-secondary",
            children: (0, n.jsx)(c.I, { asset: l.G }),
          })),
          (g[0] = t))
        : (t = g[0])
      let k = t
      g[1] !== v
        ? ((a = (0, n.jsxs)("span", { className: "flex flex-col items-center gap-4 pt-3", children: [k, v] })),
          (g[1] = v),
          (g[2] = a))
        : (a = g[2])
      let M = a
      ;(g[3] === Symbol.for("react.memo_cache_sentinel")
        ? ((r = (0, n.jsx)(i.A, { id: "orbit.contact.waiting.done", defaultMessage: "Done" })), (g[3] = r))
        : (r = g[3]),
        g[4] !== b
          ? ((d = (0, n.jsx)(o.$, {
              color: "primary",
              type: "button",
              size: "detailAction",
              className: "w-full",
              onClick: b,
              children: r,
            })),
            (g[4] = b),
            (g[5] = d))
          : (d = g[5]),
        g[6] !== j || g[7] !== d
          ? ((m = (0, n.jsxs)("div", { className: "flex flex-col items-center gap-2", children: [d, j] })),
            (g[6] = j),
            (g[7] = d),
            (g[8] = m))
          : (m = g[8]))
      let N = m
      if ("tab" === w) {
        let e, t, a, s
        return (
          g[9] !== v
            ? ((e = (0, n.jsx)("h3", { className: "heading-lg font-semibold", children: v })), (g[9] = v), (g[10] = e))
            : (e = g[10]),
          g[11] !== y
            ? ((t = (0, n.jsx)("p", {
                className: "mx-auto max-w-80 text-base leading-normal text-balance text-secondary",
                children: y,
              })),
              (g[11] = y),
              (g[12] = t))
            : (t = g[12]),
          g[13] !== e || g[14] !== t
            ? ((a = (0, n.jsxs)("div", {
                role: "status",
                className: "flex flex-col items-center gap-4 text-center",
                children: [k, e, t],
              })),
              (g[13] = e),
              (g[14] = t),
              (g[15] = a))
            : (a = g[15]),
          g[16] !== N || g[17] !== a
            ? ((s = (0, n.jsxs)("div", {
                className: "flex flex-col gap-6",
                "data-contact-setup-waiting": !0,
                children: [a, N],
              })),
              (g[16] = N),
              (g[17] = a),
              (g[18] = s))
            : (s = g[18]),
          s
        )
      }
      ;(g[19] !== M || g[20] !== w
        ? ((h = "embedded" === w && (0, n.jsx)("h3", { className: "heading-lg font-semibold", children: M })),
          (g[19] = M),
          (g[20] = w),
          (g[21] = h))
        : (h = g[21]),
        g[22] !== y
          ? ((p = (0, n.jsx)("p", {
              role: "status",
              className: "mx-auto max-w-80 text-base leading-normal text-secondary",
              children: y,
            })),
            (g[22] = y),
            (g[23] = p))
          : (p = g[23]),
        g[24] !== N || g[25] !== h || g[26] !== p
          ? ((f = (0, n.jsxs)("div", { className: "flex flex-col gap-6 text-center", children: [h, p, N] })),
            (g[24] = N),
            (g[25] = h),
            (g[26] = p),
            (g[27] = f))
          : (f = g[27]))
      let I = f
      return (
        g[28] !== I || g[29] !== M || g[30] !== w || g[31] !== b || g[32] !== _
          ? ((x = "dialog" === w ? (0, n.jsx)(u.W, { onClose: b, onCloseAutoFocus: _, title: M, children: I }) : I),
            (g[28] = I),
            (g[29] = M),
            (g[30] = w),
            (g[31] = b),
            (g[32] = _),
            (g[33] = x))
          : (x = g[33]),
        x
      )
    }
    function f() {
      let e,
        t,
        a,
        r = (0, s.c)(3)
      return (
        r[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(d._, {
              className: "mx-auto h-3 w-48 max-w-full rounded",
              variant: "prominent",
              "aria-hidden": !0,
            })),
            (r[0] = e))
          : (e = r[0]),
        r[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, n.jsx)(m, {
              description: e,
              children: (0, n.jsxs)("div", {
                className: "flex w-full flex-col items-center gap-3",
                "aria-hidden": !0,
                children: [
                  (0, n.jsx)(d._, { className: "h-7 w-32 max-w-full rounded-md", variant: "prominent" }),
                  (0, n.jsx)(d._, { className: "h-4 w-24 max-w-full rounded", variant: "prominent" }),
                ],
              }),
            })),
            (r[1] = t))
          : (t = r[1]),
        r[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, n.jsxs)("div", {
              className: "flex flex-1 flex-col gap-6",
              role: "status",
              children: [
                t,
                (0, n.jsx)(o.$, {
                  color: "primary",
                  size: "detailAction",
                  loading: !0,
                  disabled: !0,
                  children: (0, n.jsx)(i.A, { id: "restricted.aeon.contact.loading", defaultMessage: "Loading\u2026" }),
                }),
              ],
            })),
            (r[2] = a))
          : (a = r[2]),
        a
      )
    }
  },
  PI8O(e, t, a) {
    a.d(t, { U: () => I, S: () => N })
    var n = a("alUj"),
      s = a("niyd"),
      r = a("taIy"),
      l = a("fo2r"),
      i = a("VsZQ"),
      o = a("Uokk"),
      c = a("ygO2"),
      d = a("uuN8"),
      u = a("Ot7V"),
      m = a("bVeK"),
      h = a("XYHU"),
      p = a("q3j5"),
      f = a("gdZA"),
      x = a("amW0"),
      g = a("sMz9"),
      v = a("ceT1"),
      y = a("Yn57"),
      b = a("taWv"),
      j = a("AO3k"),
      A = a("McR2"),
      _ = a("zHp1")
    let w = (0, b.Qt)()
    function k(e) {
      let t,
        a,
        r,
        i = (0, s.c)(19),
        { value: o, ariaLabel: c, conversationId: d } = e,
        u = (0, l._U)(null == d ? null : A.i1, d),
        m = u?.kind === "snapshot" && null == u.inlineSrc
      i[0] !== m ? ((t = { enabled: m }), (i[0] = m), (i[1] = t)) : (t = i[1])
      let { src: h } = (0, _.vM)(u?.kind === "snapshot" ? u.assetPointer : "", w, t)
      if (u?.kind === "image") {
        let e,
          t = u.src === y
        ;(i[2] !== u.src || i[3] !== t
          ? ((e = { src: u.src, fillSilhouette: t }), (i[2] = u.src), (i[3] = t), (i[4] = e))
          : (e = i[4]),
          (a = e))
      } else if (u?.kind === "snapshot") {
        let e,
          t = u.inlineSrc ?? h ?? u.fallbackSrc,
          n = t === y
        ;(i[5] !== t || i[6] !== n
          ? ((e = { src: t, fillSilhouette: n }), (i[5] = t), (i[6] = n), (i[7] = e))
          : (e = i[7]),
          (a = e))
      } else if (u?.kind === "pet") {
        let e, t, n
        i[8] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, v._s)("idle", !0)), (i[8] = e)) : (e = i[8])
        let s = e.frames[0],
          r = v.Pq.columns,
          l = u.spriteRowCount ?? v.Pq.rows,
          o = s.rowIndex / l,
          c = 1 / l
        ;(i[9] !== o || i[10] !== c
          ? ((t = { x: s.columnIndex / r, y: o, width: 1 / r, height: c }), (i[9] = o), (i[10] = c), (i[11] = t))
          : (t = i[11]),
          i[12] !== u.spritesheetUrl || i[13] !== t
            ? ((n = { src: u.spritesheetUrl, crop: t }), (i[12] = u.spritesheetUrl), (i[13] = t), (i[14] = n))
            : (n = i[14]),
          (a = n))
      }
      return (
        i[15] !== c || i[16] !== a || i[17] !== o
          ? ((r = (0, n.jsx)(j.v, { value: o, ariaLabel: c, size: "compact", portrait: a, fallback: null })),
            (i[15] = c),
            (i[16] = a),
            (i[17] = o),
            (i[18] = r))
          : (r = i[18]),
        r
      )
    }
    function M(e, t, a, n) {
      let s = null == a || (0, p.x)(a) ? "Dot" : a.trim(),
        r = e.formatMessage(
          { id: "restricted.aeon.messaging.greeting.withoutSender", defaultMessage: "Hey {name}!" },
          { name: s },
        )
      return `sms:${t}${"messages" === n ? "&" : "?&"}body=${encodeURIComponent(r)}`
    }
    function N(e) {
      let t,
        a,
        c,
        u,
        h,
        v,
        y,
        b,
        j,
        A,
        _,
        w,
        N,
        I = (0, s.c)(36),
        { destination: S, orbitName: C, conversationId: P } = e,
        U = (0, i.A)(),
        z = (0, l._U)(f.zQ, P)
      if (I[0] !== P || I[1] !== S || I[2] !== U || I[3] !== C || I[4] !== z) {
        let e = (C ?? z)?.trim(),
          s = { name: e, hasName: !(0, p.x)(e) && (null != z || e !== U.formatMessage(x.z)), dot: "dot" },
          l = (0, r.l)(S),
          i = M(U, S, e, "qr")
        y = "flex min-w-0 flex-col items-center gap-3"
        let d = U.formatMessage(
          {
            id: "restricted.aeon.messaging.textQrCode.label.withName",
            defaultMessage: "QR code to text {hasName, select, true {{name}} other {your {dot}}}",
          },
          s,
        )
        ;(I[13] !== P || I[14] !== i || I[15] !== d
          ? ((b = (0, n.jsx)(k, { value: i, ariaLabel: d, conversationId: P })),
            (I[13] = P),
            (I[14] = i),
            (I[15] = d),
            (I[16] = b))
          : (b = I[16]),
          (v = "text-sm text-secondary select-none"),
          (t = o.A),
          (u = "restricted.aeon.messaging.textQrCode.scanToText.withName"),
          (h =
            "Scan the QR code to text {hasName, select, true {{name}} other {your {dot}}} at <number>{phoneNumber}</number>"),
          (a = s),
          (c = l?.countryCallingCode === "1" ? `+1 ${l.formatNational()}` : (l?.formatInternational() ?? S)),
          (I[0] = P),
          (I[1] = S),
          (I[2] = U),
          (I[3] = C),
          (I[4] = z),
          (I[5] = t),
          (I[6] = a),
          (I[7] = c),
          (I[8] = u),
          (I[9] = h),
          (I[10] = v),
          (I[11] = y),
          (I[12] = b))
      } else ((t = I[5]), (a = I[6]), (c = I[7]), (u = I[8]), (h = I[9]), (v = I[10]), (y = I[11]), (b = I[12]))
      return (
        I[17] !== S || I[18] !== U
          ? ((j = (e) =>
              (0, n.jsxs)(
                "span",
                {
                  className: "inline-flex items-center gap-1",
                  "data-dd-privacy": "mask",
                  children: [
                    e,
                    (0, n.jsx)(d.i, {
                      variant: "inline",
                      iconOnly: !0,
                      ariaLabel: U.formatMessage({
                        id: "restricted.aeon.messaging.textQrCode.copyPhoneNumber",
                        defaultMessage: "Copy phone number",
                      }),
                      icons: { copy: (0, n.jsx)(m.R3B, {}), copied: (0, n.jsx)(m.ALZ, {}) },
                      onCopy: (e) => (0, g.lW)(S, e),
                    }),
                  ],
                },
                "phone-number",
              )),
            (I[17] = S),
            (I[18] = U),
            (I[19] = j))
          : (j = I[19]),
        I[20] !== a || I[21] !== c || I[22] !== j
          ? ((A = { ...a, phoneNumber: c, number: j }), (I[20] = a), (I[21] = c), (I[22] = j), (I[23] = A))
          : (A = I[23]),
        I[24] !== t || I[25] !== u || I[26] !== h || I[27] !== A
          ? ((_ = (0, n.jsx)(t, { id: u, defaultMessage: h, values: A })),
            (I[24] = t),
            (I[25] = u),
            (I[26] = h),
            (I[27] = A),
            (I[28] = _))
          : (_ = I[28]),
        I[29] !== _ || I[30] !== v
          ? ((w = (0, n.jsx)("p", { className: v, children: _ })), (I[29] = _), (I[30] = v), (I[31] = w))
          : (w = I[31]),
        I[32] !== w || I[33] !== y || I[34] !== b
          ? ((N = (0, n.jsxs)("div", { className: y, children: [b, w] })),
            (I[32] = w),
            (I[33] = y),
            (I[34] = b),
            (I[35] = N))
          : (N = I[35]),
        N
      )
    }
    function I(e) {
      let t,
        a,
        r = (0, s.c)(8),
        { destination: l, orbitName: i, conversationId: o, size: c, children: d } = e,
        u = void 0 === c ? "detailAction" : c
      return (
        r[0] !== o || r[1] !== l || r[2] !== i || r[3] !== u
          ? ((t = (0, n.jsx)("div", {
              className: "flex gap-2",
              children: (0, n.jsx)(S, { destination: l, orbitName: i, conversationId: o, size: u }),
            })),
            (r[0] = o),
            (r[1] = l),
            (r[2] = i),
            (r[3] = u),
            (r[4] = t))
          : (t = r[4]),
        r[5] !== d || r[6] !== t
          ? ((a = (0, n.jsxs)("div", { className: "flex min-w-0 flex-col gap-3", children: [t, d] })),
            (r[5] = d),
            (r[6] = t),
            (r[7] = a))
          : (a = r[7]),
        a
      )
    }
    function S(e) {
      let t,
        a,
        r,
        d,
        m = (0, s.c)(17),
        { destination: p, orbitName: x, conversationId: v, size: y } = e,
        b = void 0 === y ? "detailAction" : y,
        j = (0, i.A)(),
        A = (0, l._U)(f.zQ, v),
        _ = x ?? A
      m[0] !== p || m[1] !== j || m[2] !== _
        ? ((t = M(j, p, _, "messages")), (m[0] = p), (m[1] = j), (m[2] = _), (m[3] = t))
        : (t = m[3])
      let w = t
      if ("macOS" !== (0, h.tR)()) {
        let e, t, a
        return (
          m[4] !== p ? ((e = (e) => void (0, g.lW)(p, e)), (m[4] = p), (m[5] = e)) : (e = m[5]),
          m[6] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, n.jsx)(o.A, {
                id: "restricted.aeon.messaging.textQrCode.copyNumber",
                defaultMessage: "Copy number",
              })),
              (m[6] = t))
            : (t = m[6]),
          m[7] !== b || m[8] !== e
            ? ((a = (0, n.jsx)(c.$, {
                className: "flex-1",
                color: "primary",
                size: b,
                type: "button",
                onClick: e,
                children: t,
              })),
              (m[7] = b),
              (m[8] = e),
              (m[9] = a))
            : (a = m[9]),
          a
        )
      }
      return (
        m[10] !== w
          ? ((a = (e) => (0, u.PQ)({ event: e, href: w, initiator: "side_panel_menu" })), (m[10] = w), (m[11] = a))
          : (a = m[11]),
        m[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, n.jsx)(o.A, {
              id: "restricted.aeon.messaging.success.openMessages",
              defaultMessage: "Open Messages",
            })),
            (m[12] = r))
          : (r = m[12]),
        m[13] !== w || m[14] !== b || m[15] !== a
          ? ((d = (0, n.jsx)(c.z, {
              className: "flex-1",
              href: w,
              color: "primary",
              size: b,
              onClick: a,
              children: r,
            })),
            (m[13] = w),
            (m[14] = b),
            (m[15] = a),
            (m[16] = d))
          : (d = m[16]),
        d
      )
    }
  },
  Qp2d(e, t, a) {
    let n = (0, a("xvF4").a)({
      name: "clock-regular-32",
      canvas: {
        width: 32,
        height: 32,
        viewBox: "0 0 32 32",
        frame: { x: 0, y: 0, width: 32, height: 32 },
        inkBounds: { x: 2.75, y: 2.75, width: 26.5, height: 26.5 },
        visualBounds: { x: 2.75, y: 2.75, width: 26.5, height: 26.5 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "circular",
        bounds: { x: 2.75, y: 2.75, width: 26.5, height: 26.5 },
        center: { x: 16, y: 16 },
        insets: { top: 2.75, right: 2.75, bottom: 2.75, left: 2.75 },
        anchors: { frame: { x: 16, y: 16 }, ink: { x: 16, y: 16 }, foreground: { x: 16, y: 16 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M16 8.075c0.7 0 1.25 0.575 1.25 1.25v6.475c0 0.45-0.175 0.9-0.525 1.225l-3.175 3.2c-0.25 0.225-0.575 0.35-0.875 0.35-0.7 0-1.25-0.55-1.25-1.25 0-0.3 0.125-0.625 0.35-0.875l2.975-2.975v-6.15c0-0.675 0.55-1.25 1.25-1.25z" fill="currentColor"/> <path d="M16 2.75c7.325 0 13.25 5.925 13.25 13.25 0 7.325-5.925 13.25-13.25 13.25-7.325 0-13.25-5.925-13.25-13.25 0-7.325 5.925-13.25 13.25-13.25zM16 5.25c-5.925 0-10.75 4.825-10.75 10.75 0 5.925 4.825 10.75 10.75 10.75 5.925 0 10.75-4.825 10.75-10.75 0-5.925-4.825-10.75-10.75-10.75z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { G: n })
  },
  lgC3(e, t, a) {
    let n = (0, a("xvF4").a)({
      name: "slack-color-regular-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.5, y: 1.5, width: 13, height: 13 },
        visualBounds: { x: 1.5, y: 1.5, width: 13, height: 13 },
      },
      paint: {
        kind: "multicolor",
        layers: [
          {
            role: "fixed",
            color: "#E01E5A",
            bounds: { x: 1.51001, y: 8.351807, width: 6.143066, height: 6.148193 },
            wideGamut: "color(display-p3 0.8784 0.1176 0.3529)",
          },
          {
            role: "fixed",
            color: "#36C5F0",
            bounds: { x: 1.5, y: 1.5, width: 6.153564, height: 6.158447 },
            wideGamut: "color(display-p3 0.2118 0.7725 0.9412)",
          },
          {
            role: "fixed",
            color: "#2EB67D",
            bounds: { x: 8.346436, y: 1.5, width: 6.143066, height: 6.158447 },
            wideGamut: "color(display-p3 0.1804 0.7137 0.4902)",
          },
          {
            role: "fixed",
            color: "#ECB22E",
            bounds: { x: 8.346436, y: 8.351807, width: 6.153564, height: 6.148193 },
            wideGamut: "color(display-p3 0.9255 0.6980 0.1804)",
          },
        ],
      },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.5, y: 1.5, width: 13, height: 13 },
        center: { x: 8, y: 8 },
        insets: { top: 1.5, right: 1.5, bottom: 1.5, left: 1.5 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8, y: 8 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M4.2375 9.7125c0 0.7625-0.6125 1.375-1.3625 1.375-0.75 0-1.3625-0.6125-1.3625-1.375 0-0.75 0.6125-1.3625 1.3625-1.3625h1.3625v1.3625zM4.925 9.7125c0-0.75 0.6125-1.3625 1.3625-1.3625 0.75 0 1.3625 0.6125 1.3625 1.3625v3.425c0 0.75-0.6125 1.3625-1.3625 1.3625-0.75 0-1.3625-0.6125-1.3625-1.3625v-3.425z" fill="#E01E5A"/> <path d="M6.2875 4.2375c-0.75 0-1.3625-0.6125-1.3625-1.375 0-0.75 0.6125-1.3625 1.3625-1.3625 0.75 0 1.3625 0.6125 1.3625 1.3625v1.375h-1.3625zM6.2875 4.925c0.75 0 1.3625 0.6125 1.3625 1.3625 0 0.7625-0.6125 1.375-1.3625 1.375h-3.425c-0.75 0-1.3625-0.6125-1.3625-1.375 0-0.75 0.6125-1.3625 1.3625-1.3625h3.425z" fill="#36C5F0"/> <path d="M11.7625 6.2875c0-0.75 0.6125-1.3625 1.3625-1.3625 0.75 0 1.3625 0.6125 1.3625 1.3625 0 0.7625-0.6125 1.375-1.3625 1.375h-1.3625v-1.375zM11.075 6.2875c0 0.7625-0.6125 1.375-1.3625 1.375-0.75 0-1.3625-0.6125-1.3625-1.375v-3.425c0-0.75 0.6125-1.3625 1.3625-1.3625 0.75 0 1.3625 0.6125 1.3625 1.3625v3.425z" fill="#2EB67D"/> <path d="M9.7125 11.7625c0.75 0 1.3625 0.6125 1.3625 1.375 0 0.75-0.6125 1.3625-1.3625 1.3625-0.75 0-1.3625-0.6125-1.3625-1.3625v-1.375h1.3625zM9.7125 11.0875c-0.75 0-1.3625-0.6125-1.3625-1.375 0-0.75 0.6125-1.3625 1.3625-1.3625h3.425c0.75 0 1.3625 0.6125 1.3625 1.3625 0 0.7625-0.6125 1.375-1.3625 1.375h-3.425z" fill="#ECB22E"/>',
      ],
    })
    a.d(t, {}, { l: n })
  },
  RhJk(e, t, a) {
    let n = (0, a("xvF4").a)({
      name: "unlink-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 0.807983, y: 0.808105, width: 14.383934, height: 14.383789 },
        visualBounds: { x: 0.807983, y: 0.808105, width: 14.383934, height: 14.383789 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 0.807983, y: 0.808105, width: 14.383934, height: 14.383789 },
        center: { x: 7.99995, y: 8 },
        insets: { top: 0.808105, right: 0.808083, bottom: 0.808106, left: 0.807983 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.99995, y: 8 }, foreground: { x: 7.99995, y: 8 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M11.2125 12.825c0.275-0.075 0.5625 0.1 0.625 0.3875l0.3375 1.325c0.075 0.2875-0.1 0.5625-0.375 0.6375-0.2875 0.075-0.575-0.1-0.6375-0.375l-0.3375-1.3375c-0.075-0.2875 0.1-0.5625 0.3875-0.6375z" fill="currentColor"/> <path d="M3.775 6.2c0.2-0.2 0.5375-0.2125 0.7375 0 0.2 0.2 0.2 0.5375 0 0.7375l-0.9 0.9125c-1.1875 1.175-1.2 3.1 0.1125 4.425 1.325 1.3125 3.25 1.3 4.425 0.1125l0.9125-0.9c0.2-0.2 0.5375-0.2 0.7375 0 0.2125 0.2 0.2125 0.5375 0 0.7375l-0.9 0.9125c-1.6125 1.6125-4.2125 1.5875-5.9125-0.125-1.7125-1.7-1.7375-4.3-0.125-5.9125l0.9125-0.9z" fill="currentColor"/> <path d="M13.4625 10.825l1.3375 0.3375c0.275 0.0625 0.45 0.35 0.375 0.6375-0.075 0.275-0.35 0.45-0.6375 0.375l-1.325-0.3375c-0.2875-0.0625-0.4625-0.35-0.3875-0.625 0.075-0.2875 0.35-0.4625 0.6375-0.3875z" fill="currentColor"/> <path d="M6.5375 8.725c0.2-0.2125 0.5375-0.2125 0.7375 0 0.2125 0.2 0.2125 0.5375 0 0.7375l-0.9 0.9125c-0.2125 0.2-0.5375 0.2-0.75 0-0.2-0.2125-0.2-0.5375 0-0.75l0.9125-0.9z" fill="currentColor"/> <path d="M7.1 2.8625c1.6125-1.6125 4.2125-1.5875 5.9125 0.125 1.7125 1.7 1.7375 4.3 0.125 5.9125l-0.9125 0.9c-0.2 0.2125-0.5375 0.2125-0.7375 0-0.2-0.2-0.2-0.5375 0-0.7375l0.9-0.9125c1.1875-1.175 1.2-3.1-0.1125-4.425-1.325-1.3125-3.25-1.3-4.425-0.1125l-0.9125 0.9c-0.2 0.2-0.5375 0.2-0.7375 0-0.2125-0.2-0.2125-0.5375 0-0.7375l0.9-0.9125z" fill="currentColor"/> <path d="M9.625 5.625c0.2125-0.2 0.5375-0.2 0.75 0 0.2 0.2125 0.2 0.5375 0 0.75l-0.9125 0.9c-0.2 0.2125-0.5375 0.2125-0.7375 0-0.2125-0.2-0.2125-0.5375 0-0.7375l0.9-0.9125z" fill="currentColor"/> <path d="M1.4625 3.825l1.3375 0.3375c0.275 0.0625 0.45 0.35 0.375 0.6375-0.075 0.275-0.35 0.45-0.6375 0.375l-1.325-0.3375c-0.2875-0.0625-0.4625-0.35-0.3875-0.625 0.075-0.2875 0.35-0.4625 0.6375-0.3875z" fill="currentColor"/> <path d="M4.2125 0.825c0.275-0.075 0.5625 0.1 0.625 0.3875l0.3375 1.325c0.075 0.2875-0.1 0.5625-0.375 0.6375-0.2875 0.075-0.575-0.1-0.6375-0.375l-0.3375-1.3375c-0.075-0.2875 0.1-0.5625 0.3875-0.6375z" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { P: n })
  },
  taIy(e, t, a) {
    var n = a("iiho"),
      s = a("UQVW")
    a.d(
      t,
      {},
      {
        l: function () {
          return (0, n.A)(s.A, arguments)
        },
      },
    )
  },
}
//# sourceMappingURL=241608.0eb655fbbb.js.map
