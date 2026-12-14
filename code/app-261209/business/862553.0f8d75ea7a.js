export const __rspack_esm_ids = [862553]
export const __webpack_modules__ = {
  mIK0(e, s, t) {
    var l = t("alUj"),
      a = t("niyd"),
      i = t("Bzbu"),
      n = t("V6y6"),
      r = t("wBBm"),
      o = t("AApV"),
      d = t("VsZQ"),
      c = t("Uokk"),
      f = t("H5Qk"),
      u = t("h6fL"),
      p = t("Kwur"),
      x = t("MM0V"),
      m = t("uuN8"),
      h = t("mUDD"),
      g = t("HOLv"),
      b = t("nzx4"),
      j = t("RNul"),
      y = t("zLIa"),
      _ = t("ZEx5"),
      w = t("sMz9"),
      P = t("ty20"),
      A = t("kIbj"),
      M = t("WIbF"),
      k = t("g2zx"),
      S = t("XEoY"),
      v = t("G6H4"),
      N = t("Fl1P"),
      F = t("tzGG"),
      T = t("VVBW")
    function C(e) {
      return (0, l.jsx)(P.d, { ...e, color: "ghost", size: "composerSm", uniform: !0, loading: !0 === e["aria-busy"] })
    }
    let I = (0, f.YK)({
      password: { id: "businessProfiles.feeds.sftp.password", defaultMessage: "Password" },
      ssh_key: { id: "businessProfiles.feeds.sftp.sshKey", defaultMessage: "SSH key" },
      publicKey: { id: "businessProfiles.feeds.sftp.publicKey", defaultMessage: "SSH public key" },
      host: { id: "businessProfiles.feeds.sftp.host", defaultMessage: "Host" },
      port: { id: "businessProfiles.feeds.sftp.port", defaultMessage: "Port" },
      username: { id: "businessProfiles.feeds.sftp.username", defaultMessage: "Username" },
      root_path: { id: "businessProfiles.feeds.sftp.uploadPath", defaultMessage: "Upload path" },
    })
    t.d(
      s,
      {},
      {
        FeedSftpFlow: function (e) {
          let s,
            t,
            f,
            z,
            B,
            G,
            D,
            E,
            H,
            K,
            q,
            U,
            R,
            W,
            V,
            L,
            Z,
            Q,
            O,
            Y,
            X,
            $,
            J,
            ee,
            es,
            et,
            el,
            ea,
            ei,
            en,
            er,
            eo,
            ed,
            ec,
            ef,
            eu,
            ep = (0, a.c)(174),
            {
              accountId: ex,
              manager: em,
              initialFeedId: eh,
              existingFeedName: eg,
              getFeedId: eb,
              configuration: ej,
              onBack: ey,
              onClose: e_,
            } = e,
            { userId: ew } = (0, u.As)(),
            eP = (0, d.A)(),
            eA = (0, n.jE)(),
            eM = em.profile.business_profile_id
          ep[0] !== ex || ep[1] !== eM || ep[2] !== ew
            ? ((s = { accountId: ex, userId: ew, profileId: eM }),
              (ep[0] = ex),
              (ep[1] = eM),
              (ep[2] = ew),
              (ep[3] = s))
            : (s = ep[3])
          let ek = s
          ep[4] !== eP
            ? ((t = eP.formatMessage({ id: "businessProfiles.feeds.sftp.unavailableValue", defaultMessage: "-" })),
              (ep[4] = eP),
              (ep[5] = t))
            : (t = ep[5])
          let eS = t,
            [ev, eN] = (0, o.useState)("choose"),
            [eF, eT] = (0, o.useState)(ej),
            [eC, eI] = (0, o.useState)(eh),
            [ez, eB] = (0, o.useState)("password"),
            [eG, eD] = (0, o.useState)(""),
            [eE, eH] = (0, o.useState)(null),
            [eK, eq] = (0, o.useState)(!1),
            [eU, eR] = (0, o.useState)(!ej?.configured),
            [eW, eV] = (0, o.useState)(null)
          ep[6] !== ex || ep[7] !== eM || ep[8] !== eA
            ? ((f = function (e, s) {
                return (
                  eA.setQueryData(["business-profiles", ex, eM, "sftp", e], { ...s, password: null }),
                  eA.invalidateQueries({
                    queryKey: ["business-profiles", ex, eM, "feed-connection-summaries"],
                    predicate: (s) => Array.isArray(s.queryKey[4]) && s.queryKey[4].includes(e),
                  }),
                  s
                )
              }),
              (ep[6] = ex),
              (ep[7] = eM),
              (ep[8] = eA),
              (ep[9] = f))
            : (f = ep[9])
          let eL = f
          ep[10] === Symbol.for("react.memo_cache_sentinel")
            ? ((z = (e) => {
                ;(0, S.a)(e) && (eH(null), eT(void 0), eq(!1), eN("configure"))
              }),
              (ep[10] = z))
            : (z = ep[10])
          let eZ = z
          ep[11] !== ex ||
          ep[12] !== ez ||
          ep[13] !== eL ||
          ep[14] !== eb ||
          ep[15] !== eM ||
          ep[16] !== ek ||
          ep[17] !== eF?.configured ||
          ep[18] !== eG
            ? ((B = {
                mutationFn: async (e) => {
                  let s = await eb()
                  return (eI(s),
                  eF?.configured ||
                    (await p.Request.safePost(
                      "/shopping/business-profiles/{business_profile_id}/feeds/{feed_id}/sftp",
                      {
                        additionalHeaders: { "ChatGPT-Account-ID": ex },
                        parameters: { path: { business_profile_id: eM, feed_id: s } },
                        requestBody: {
                          authentication_method: ez,
                          ssh_public_key: "ssh_key" === ez ? eG.trim() : void 0,
                        },
                        expectedErrorStatuses: [400, 401, 403, 404, 409, 422],
                      },
                    )
                      .catch((0, N.Z)({ ...ek, feedId: s }, "sftp_details"))
                      .then((e) => eL(s, e))),
                  "ssh_key" === ez)
                    ? p.Request.safePost(
                        "/shopping/business-profiles/{business_profile_id}/feeds/{feed_id}/sftp/ssh-key",
                        {
                          additionalHeaders: { "ChatGPT-Account-ID": ex },
                          parameters: { path: { business_profile_id: eM, feed_id: s } },
                          requestBody: { ssh_public_key: eG.trim() },
                          expectedErrorStatuses: [400, 401, 403, 404, 409, 422],
                        },
                      )
                        .catch((0, N.Z)({ ...ek, feedId: s }, "sftp_ssh_key"))
                        .then((e) => eL(s, e))
                    : p.Request.safePost(
                        "/shopping/business-profiles/{business_profile_id}/feeds/{feed_id}/sftp/password-reset",
                        {
                          additionalHeaders: { "ChatGPT-Account-ID": ex },
                          parameters: { path: { business_profile_id: eM, feed_id: s } },
                          expectedErrorStatuses: [400, 401, 403, 404, 409],
                        },
                      )
                        .catch((0, N.Z)({ ...ek, feedId: s }, "sftp_password"))
                        .then((e) => eL(s, e))
                },
                retry: !1,
                gcTime: 0,
                onError: eZ,
              }),
              (ep[11] = ex),
              (ep[12] = ez),
              (ep[13] = eL),
              (ep[14] = eb),
              (ep[15] = eM),
              (ep[16] = ek),
              (ep[17] = eF?.configured),
              (ep[18] = eG),
              (ep[19] = B))
            : (B = ep[19])
          let { mutate: eQ, isPending: eO, variables: eY, error: eX, reset: e$ } = (0, r.n)(B)
          ep[20] !== ex || ep[21] !== eL || ep[22] !== eb || ep[23] !== eM || ep[24] !== ek
            ? ((G = {
                mutationFn: async (e) => {
                  let s = await eb()
                  return (
                    eI(s),
                    p.Request.safePatch("/shopping/business-profiles/{business_profile_id}/feeds/{feed_id}/sftp", {
                      additionalHeaders: { "ChatGPT-Account-ID": ex },
                      parameters: { path: { business_profile_id: eM, feed_id: s } },
                      requestBody: { enabled: e },
                      expectedErrorStatuses: [400, 401, 403, 404, 409],
                    })
                      .catch((0, N.Z)({ ...ek, feedId: s }, "sftp_details"))
                      .then((e) => eL(s, e))
                  )
                },
                retry: !1,
                gcTime: 0,
                onError: eZ,
              }),
              (ep[20] = ex),
              (ep[21] = eL),
              (ep[22] = eb),
              (ep[23] = eM),
              (ep[24] = ek),
              (ep[25] = G))
            : (G = ep[25])
          let { mutate: eJ, isPending: e1, variables: e0, error: e4, reset: e2 } = (0, r.n)(G),
            e6 = eO || e1,
            e3 = "password" === ez && eU,
            e5 = eO && e3
          ep[26] !== e1 || ep[27] !== e6 || ep[28] !== e0 || ep[29] !== eJ || ep[30] !== eF
            ? ((D =
                eF?.configured && eF.enabled
                  ? (0, l.jsx)(P.d, {
                      color: "ghost",
                      loading: e1 && !1 === e0,
                      disabled: e6,
                      onClick: () =>
                        eJ(!1, {
                          onSuccess: (e) => {
                            ;(eT({ ...e, password: null }), eV(!1), eH(null), eq(!1))
                          },
                        }),
                      children: (0, l.jsx)(c.A, {
                        id: "businessProfiles.feeds.sftp.disable",
                        defaultMessage: "Disable SFTP access and ingestion",
                      }),
                    })
                  : null),
              (ep[26] = e1),
              (ep[27] = e6),
              (ep[28] = e0),
              (ep[29] = eJ),
              (ep[30] = eF),
              (ep[31] = D))
            : (D = ep[31])
          let e7 = D
          ep[32] !== eW || ep[33] !== e4
            ? ((E =
                !1 === eW && null == e4
                  ? (0, l.jsx)("p", {
                      role: "status",
                      className: "text-sm text-secondary",
                      children: (0, l.jsx)(c.A, {
                        id: "businessProfiles.feeds.sftp.intakeDisabled",
                        defaultMessage:
                          "SFTP access and intake disabled. Already-dispatched products may still finish processing",
                      }),
                    })
                  : null),
              (ep[32] = eW),
              (ep[33] = e4),
              (ep[34] = E))
            : (E = ep[34])
          let e8 = E
          ep[35] !== eJ
            ? ((H = function () {
                eJ(!0, {
                  onSuccess: (e) => {
                    ;(eT({ ...e, password: null }), eV(!0), eH(null), eN("connected"))
                  },
                })
              }),
              (ep[35] = eJ),
              (ep[36] = H))
            : (H = ep[36])
          let e9 = H
          ep[37] !== ez || ep[38] !== e9 || ep[39] !== e2 || ep[40] !== eQ
            ? ((K = function (e) {
                eQ(e ? "connect" : "generate", {
                  onSuccess: (s) => {
                    ;(eT({ ...s, password: null }),
                      eH(s.password ?? null),
                      null != s.password && eR(!1),
                      eq("ssh_key" === ez || null != s.password),
                      eV(null),
                      e2(),
                      eN("configure"),
                      e && e9())
                  },
                })
              }),
              (ep[37] = ez),
              (ep[38] = e9),
              (ep[39] = e2),
              (ep[40] = eQ),
              (ep[41] = K))
            : (K = ep[41])
          let se = K
          ;(ep[42] === Symbol.for("react.memo_cache_sentinel")
            ? ((q = (0, l.jsx)("h2", {
                className: "text-sm font-medium select-none",
                children: (0, l.jsx)(c.A, {
                  id: "businessProfiles.feeds.sftp.connectionInfo",
                  defaultMessage: "Connection info",
                }),
              })),
              (ep[42] = q))
            : (q = ep[42]),
            ep[43] === Symbol.for("react.memo_cache_sentinel")
              ? ((U = (0, l.jsx)("dt", {
                  className: "text-secondary",
                  children: (0, l.jsx)(c.A, {
                    id: "businessProfiles.feeds.sftp.productFeed",
                    defaultMessage: "Product feed",
                  }),
                })),
                (ep[43] = U))
              : (U = ep[43]))
          let ss = eC ?? eS
          ;(ep[44] !== ss
            ? ((R = (0, l.jsxs)("div", {
                className: "flex min-w-0 flex-wrap justify-between gap-2",
                children: [U, (0, l.jsx)("dd", { className: "min-w-0 break-all", children: ss })],
              })),
              (ep[44] = ss),
              (ep[45] = R))
            : (R = ep[45]),
            ep[46] === Symbol.for("react.memo_cache_sentinel")
              ? ((W = ["host", "username", "root_path", "port"]), (ep[46] = W))
              : (W = ep[46]),
            ep[47] !== eS || ep[48] !== eF
              ? ((V = W.map((e) =>
                  (0, l.jsxs)(
                    "div",
                    {
                      className: "flex min-w-0 flex-wrap justify-between gap-2 border-t border-default pt-3",
                      children: [
                        (0, l.jsx)("dt", { className: "text-secondary", children: (0, l.jsx)(c.A, { ...I[e] }) }),
                        (0, l.jsx)("dd", {
                          className: "min-w-0 break-all",
                          children: eF?.configured ? (eF[e] ?? eS) : eS,
                        }),
                      ],
                    },
                    e,
                  ),
                )),
                (ep[47] = eS),
                (ep[48] = eF),
                (ep[49] = V))
              : (V = ep[49]),
            ep[50] !== R || ep[51] !== V
              ? ((L = (0, l.jsxs)(h.RW, {
                  children: [
                    q,
                    (0, l.jsxs)("dl", {
                      className: "flex flex-col gap-3 rounded-xl border border-default p-6 text-sm select-text",
                      children: [R, V],
                    }),
                  ],
                })),
                (ep[50] = R),
                (ep[51] = V),
                (ep[52] = L))
              : (L = ep[52]))
          let st = L
          if ("connected" === ev) {
            let e, s, t, a, i, n, r
            return (
              ep[53] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, l.jsx)("h1", {
                    className: "text-heading-lg leading-tight font-normal md:text-heading-app",
                    children: (0, l.jsx)(c.A, {
                      id: "businessProfiles.feeds.sftp.connectedTitle",
                      defaultMessage: "Your SFTP feed is connected",
                    }),
                  })),
                  (ep[53] = e))
                : (e = ep[53]),
              ep[54] === Symbol.for("react.memo_cache_sentinel")
                ? ((s = (0, l.jsxs)("div", {
                    role: "status",
                    className: "flex flex-col gap-2",
                    children: [
                      e,
                      (0, l.jsx)("p", {
                        className: "text-base text-secondary",
                        children: (0, l.jsx)(c.A, {
                          id: "businessProfiles.feeds.sftp.connectedDescription",
                          defaultMessage:
                            "We\u2019ll import completed files you upload. Check upload history for processing results",
                        }),
                      }),
                    ],
                  })),
                  (ep[54] = s))
                : (s = ep[54]),
              ep[55] !== st
                ? ((t = (0, l.jsx)("div", { className: "w-full", children: st })), (ep[55] = st), (ep[56] = t))
                : (t = ep[56]),
              ep[57] === Symbol.for("react.memo_cache_sentinel")
                ? ((a = (0, l.jsx)(c.A, {
                    id: "businessProfiles.feeds.sftp.backToBusiness",
                    defaultMessage: "Back to business page",
                  })),
                  (ep[57] = a))
                : (a = ep[57]),
              ep[58] !== e_
                ? ((i = (0, l.jsx)(P.d, {
                    color: "primary",
                    size: "formAction",
                    radius: "full",
                    onClick: e_,
                    children: a,
                  })),
                  (ep[58] = e_),
                  (ep[59] = i))
                : (i = ep[59]),
              ep[60] !== t || ep[61] !== i
                ? ((n = (0, l.jsxs)("div", {
                    className: "m-auto flex w-full max-w-xl flex-col items-start gap-6 px-8 py-20 select-none",
                    children: [s, t, i],
                  })),
                  (ep[60] = t),
                  (ep[61] = i),
                  (ep[62] = n))
                : (n = ep[62]),
              ep[63] !== e_ || ep[64] !== n
                ? ((r = (0, l.jsx)(T.I, { onExit: e_, children: n })), (ep[63] = e_), (ep[64] = n), (ep[65] = r))
                : (r = ep[65]),
              r
            )
          }
          if (null != eg) {
            let e, s, t, a, n, r, o, d, f, u, p, m
            ep[66] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, l.jsx)(c.A, {
                  id: "businessProfiles.feeds.sftp.updateTitle",
                  defaultMessage: "Update products with SFTP",
                })),
                (ep[66] = e))
              : (e = ep[66])
            let h = e
            ;(ep[67] === Symbol.for("react.memo_cache_sentinel")
              ? ((s = (0, l.jsx)("h1", {
                  className: "text-heading-lg leading-tight font-normal md:text-heading-app",
                  children: h,
                })),
                (ep[67] = s))
              : (s = ep[67]),
              ep[68] === Symbol.for("react.memo_cache_sentinel")
                ? ((t = (0, l.jsxs)("div", {
                    className: "flex flex-col gap-1",
                    children: [
                      s,
                      (0, l.jsx)("p", {
                        className: "text-base text-secondary",
                        children: (0, l.jsx)(c.A, {
                          id: "businessProfiles.feeds.sftp.updateConnectionHelp",
                          defaultMessage:
                            "Upload your file using the connection below. When you continue, we\u2019ll check the connection and import new files.",
                        }),
                      }),
                    ],
                  })),
                  (ep[68] = t))
                : (t = ep[68]),
              ep[69] !== st || ep[70] !== eF?.configured
                ? ((a = eF?.configured
                    ? st
                    : (0, l.jsx)(x.l, {
                        role: "alert",
                        type: "error",
                        variant: "settings",
                        layout: "verticalIcon",
                        icon: (0, l.jsx)(g.I, { asset: i.b, className: "text-danger" }),
                        content: (0, l.jsx)(c.A, {
                          id: "businessProfiles.feeds.sftp.updateUnavailable",
                          defaultMessage: "SFTP uploads are unavailable for this feed.",
                        }),
                      })),
                  (ep[69] = st),
                  (ep[70] = eF?.configured),
                  (ep[71] = a))
                : (a = ep[71]),
              ep[72] !== e4
                ? ((n = null != e4 ? (0, l.jsx)(F.AB, { error: e4 }) : null), (ep[72] = e4), (ep[73] = n))
                : (n = ep[73]),
              ep[74] === Symbol.for("react.memo_cache_sentinel")
                ? ((r = (0, l.jsx)(c.A, { id: "businessProfiles.feeds.sftp.back", defaultMessage: "Back" })),
                  (ep[74] = r))
                : (r = ep[74]),
              ep[75] !== e1 || ep[76] !== ey
                ? ((o = (0, l.jsx)(P.d, {
                    color: "outlineGhost",
                    size: "formAction",
                    radius: "full",
                    disabled: e1,
                    onClick: ey,
                    children: r,
                  })),
                  (ep[75] = e1),
                  (ep[76] = ey),
                  (ep[77] = o))
                : (o = ep[77]))
            let b = !eF?.configured || e1
            return (
              ep[78] === Symbol.for("react.memo_cache_sentinel")
                ? ((d = (0, l.jsx)(c.A, {
                    id: "businessProfiles.feeds.sftp.connectImport",
                    defaultMessage: "Connect and import",
                  })),
                  (ep[78] = d))
                : (d = ep[78]),
              ep[79] !== e1 || ep[80] !== e9 || ep[81] !== b
                ? ((f = (0, l.jsx)(P.d, {
                    color: "primary",
                    size: "formAction",
                    radius: "full",
                    loading: e1,
                    disabled: b,
                    onClick: e9,
                    children: d,
                  })),
                  (ep[79] = e1),
                  (ep[80] = e9),
                  (ep[81] = b),
                  (ep[82] = f))
                : (f = ep[82]),
              ep[83] !== o || ep[84] !== f
                ? ((u = (0, l.jsxs)("div", { className: "flex gap-2", children: [o, f] })),
                  (ep[83] = o),
                  (ep[84] = f),
                  (ep[85] = u))
                : (u = ep[85]),
              ep[86] !== a || ep[87] !== n || ep[88] !== u
                ? ((p = (0, l.jsxs)("div", {
                    className: "m-auto flex w-full max-w-xl flex-col gap-6 px-8 py-20",
                    children: [t, a, n, u],
                  })),
                  (ep[86] = a),
                  (ep[87] = n),
                  (ep[88] = u),
                  (ep[89] = p))
                : (p = ep[89]),
              ep[90] !== e1 || ep[91] !== e_ || ep[92] !== p
                ? ((m = (0, l.jsx)(T.I, { onExit: e_, title: h, busy: e1, children: p })),
                  (ep[90] = e1),
                  (ep[91] = e_),
                  (ep[92] = p),
                  (ep[93] = m))
                : (m = ep[93]),
              m
            )
          }
          ;(ep[94] !== em ? ((Z = (0, l.jsx)(k.G, { manager: em })), (ep[94] = em), (ep[95] = Z)) : (Z = ep[95]),
            ep[96] !== ez ||
            ep[97] !== eK ||
            ep[98] !== e9 ||
            ep[99] !== e3 ||
            ep[100] !== e6 ||
            ep[101] !== se ||
            ep[102] !== eF?.configured ||
            ep[103] !== ev
              ? ((Q = (e) => {
                  ;(e.preventDefault(),
                    !e6 &&
                      ("choose" === ev
                        ? (eN("configure"), e3 && se(!1))
                        : "ssh_key" !== ez || eK
                          ? eF?.configured && !e3 && e9()
                          : se(!0)))
                }),
                (ep[96] = ez),
                (ep[97] = eK),
                (ep[98] = e9),
                (ep[99] = e3),
                (ep[100] = e6),
                (ep[101] = se),
                (ep[102] = eF?.configured),
                (ep[103] = ev),
                (ep[104] = Q))
              : (Q = ep[104]),
            ep[105] !== ev
              ? ((O = (0, l.jsx)("h1", {
                  className: "text-heading-lg leading-tight font-normal md:text-heading-app",
                  children:
                    "choose" === ev
                      ? (0, l.jsx)(c.A, {
                          id: "businessProfiles.feeds.sftp.connectTitle",
                          defaultMessage: "Connect with SFTP",
                        })
                      : (0, l.jsx)(c.A, {
                          id: "businessProfiles.feeds.sftp.configureTitle",
                          defaultMessage: "Configure SFTP",
                        }),
                })),
                (Y =
                  "configure" === ev
                    ? (0, l.jsx)("p", {
                        className: "text-base text-secondary",
                        children: (0, l.jsx)(c.A, {
                          id: "businessProfiles.feeds.sftp.configureDescription",
                          defaultMessage:
                            "Use these details to configure SFTP. We\u2019ll import completed product files after you connect. Aim for shards under about 500 MB with up to 500,000 products each.",
                        }),
                      })
                    : null),
                (ep[105] = ev),
                (ep[106] = O),
                (ep[107] = Y))
              : ((O = ep[106]), (Y = ep[107])),
            ep[108] !== O || ep[109] !== Y
              ? ((X = (0, l.jsxs)("div", { className: "flex flex-col gap-1 select-none", children: [O, Y] })),
                (ep[108] = O),
                (ep[109] = Y),
                (ep[110] = X))
              : (X = ep[110]),
            ep[111] !== ez ||
            ep[112] !== st ||
            ep[113] !== eY ||
            ep[114] !== eK ||
            ep[115] !== e5 ||
            ep[116] !== eP ||
            ep[117] !== eE ||
            ep[118] !== e6 ||
            ep[119] !== e$ ||
            ep[120] !== e2 ||
            ep[121] !== se ||
            ep[122] !== eO ||
            ep[123] !== eF?.configured ||
            ep[124] !== eG ||
            ep[125] !== ev
              ? (($ =
                  "choose" === ev
                    ? (0, l.jsx)("fieldset", {
                        disabled: e6,
                        children: (0, l.jsx)(_.t, {
                          variant: "outlined",
                          children: ["password", "ssh_key"].map((e) =>
                            (0, l.jsx)(
                              A.t,
                              {
                                id: `feed-sftp-${e}`,
                                ariaLabel: eP.formatMessage(I[e]),
                                label: (0, l.jsx)(c.A, { ...I[e] }),
                                description:
                                  "password" === e
                                    ? (0, l.jsx)(c.A, {
                                        id: "businessProfiles.feeds.sftp.passwordOption",
                                        defaultMessage: "Generate a password and save it in your SFTP client",
                                      })
                                    : (0, l.jsx)(c.A, {
                                        id: "businessProfiles.feeds.sftp.sshOption",
                                        defaultMessage:
                                          "Paste a public key. SFTP client will use the matching private key",
                                      }),
                                name: "feed-sftp-authentication",
                                value: e,
                                checked: ez === e,
                                onChange: () => {
                                  e !== ez && (eB(e), eq(!1), eH(null), eD(""), e$(), e2(), eV(null))
                                },
                              },
                              e,
                            ),
                          ),
                        }),
                      })
                    : (0, l.jsxs)(l.Fragment, {
                        children: [
                          (0, l.jsxs)(h.RW, {
                            children: [
                              "ssh_key" === ez
                                ? (0, l.jsxs)(l.Fragment, {
                                    children: [
                                      (0, l.jsx)("label", {
                                        htmlFor: "feed-sftp-public-key",
                                        className: "text-sm font-medium select-none",
                                        children: (0, l.jsx)(c.A, { ...I.publicKey }),
                                      }),
                                      (0, l.jsx)(y.TM, {
                                        id: "feed-sftp-public-key",
                                        variant: "outlined",
                                        rows: 3,
                                        required: !0,
                                        maxLength: 8192,
                                        disabled: e6 || eK,
                                        value: eG,
                                        onChange: (e) => eD(e.target.value),
                                        placeholder: eP.formatMessage({
                                          id: "businessProfiles.feeds.sftp.keyPlaceholder",
                                          defaultMessage: "Enter your configured SSH public key",
                                        }),
                                      }),
                                    ],
                                  })
                                : (0, l.jsxs)(l.Fragment, {
                                    children: [
                                      (0, l.jsx)("label", {
                                        htmlFor: "feed-sftp-password",
                                        className: "text-sm font-medium select-none",
                                        children: (0, l.jsx)(c.A, { ...I.password }),
                                      }),
                                      e5
                                        ? (0, l.jsx)("div", {
                                            className:
                                              "flex items-center justify-center rounded-xl border border-default px-6 py-4",
                                            role: "status",
                                            "aria-label": eP.formatMessage({
                                              id: "businessProfiles.feeds.sftp.generatingPassword",
                                              defaultMessage: "Generating password\u2026",
                                            }),
                                            children: (0, l.jsx)(j.y, {}),
                                          })
                                        : null,
                                      null != eE
                                        ? (0, l.jsxs)("div", {
                                            className:
                                              "flex items-center gap-3 rounded-xl border border-default px-6 py-4",
                                            children: [
                                              (0, l.jsx)("output", {
                                                id: "feed-sftp-password",
                                                className: "min-w-0 flex-1 text-sm break-all select-text",
                                                "aria-label": eP.formatMessage({
                                                  id: "businessProfiles.feeds.sftp.oneTimePassword",
                                                  defaultMessage: "Generated password",
                                                }),
                                                children: eE,
                                              }),
                                              (0, l.jsx)(m.i, {
                                                iconOnly: !0,
                                                variant: "codeBlock",
                                                renderButton: C,
                                                ariaLabel: eP.formatMessage({
                                                  id: "businessProfiles.feeds.sftp.copyCredential",
                                                  defaultMessage: "Copy password",
                                                }),
                                                onCopy: (e) => (0, w.lW)(eE, e),
                                              }),
                                            ],
                                          })
                                        : null,
                                      null != eE || e5
                                        ? null
                                        : (0, l.jsx)(P.d, {
                                            color: "outlineGhost",
                                            size: "formAction",
                                            radius: "full",
                                            loading: eO && "generate" === eY,
                                            disabled: e6,
                                            onClick: () => se(!1),
                                            children: (0, l.jsx)(c.A, {
                                              id: "businessProfiles.feeds.sftp.generatePassword",
                                              defaultMessage: "Generate new password",
                                            }),
                                          }),
                                    ],
                                  }),
                              (0, l.jsxs)("div", {
                                className: "flex flex-wrap items-center gap-x-1",
                                children: [
                                  "password" === ez
                                    ? (0, l.jsx)("p", {
                                        className: "text-xs text-tertiary",
                                        children:
                                          null == eE && eF?.configured
                                            ? (0, l.jsx)(c.A, {
                                                id: "businessProfiles.feeds.sftp.passwordResetHelp",
                                                defaultMessage: "Generating a new password replaces the previous one",
                                              })
                                            : (0, l.jsx)(c.A, {
                                                id: "businessProfiles.feeds.sftp.passwordHelp",
                                                defaultMessage:
                                                  "Passwords are only shown once. Save yours before continuing",
                                              }),
                                      })
                                    : null,
                                  (0, l.jsxs)(b.AM, {
                                    children: [
                                      (0, l.jsx)(b.Wv, {
                                        asChild: !0,
                                        children: (0, l.jsx)(P.d, {
                                          color: "ghostTertiary",
                                          size: "compact",
                                          children: (0, l.jsx)(c.A, {
                                            id: "businessProfiles.feeds.sftp.viewDocs",
                                            defaultMessage: "View docs",
                                          }),
                                        }),
                                      }),
                                      (0, l.jsx)(b.hl, {
                                        size: "large",
                                        children: (0, l.jsxs)("div", {
                                          className: "p-3",
                                          children: [
                                            (0, l.jsxs)("ol", {
                                              className:
                                                "flex list-decimal flex-col gap-2 ps-5 text-sm text-secondary select-text",
                                              children: [
                                                (0, l.jsx)("li", {
                                                  children: (0, l.jsx)(c.A, {
                                                    id: "businessProfiles.feeds.sftp.uploadPartInstruction",
                                                    defaultMessage:
                                                      "Upload catalog.csv.gz.part in the root directory and finish the transfer before renaming it to catalog.csv.gz",
                                                  }),
                                                }),
                                                (0, l.jsx)("li", {
                                                  children: (0, l.jsx)(c.A, {
                                                    id: "businessProfiles.feeds.sftp.refreshPartInstruction",
                                                    defaultMessage:
                                                      "To refresh, upload the new .part file, remove the old final file, then rename the new file. Keep the .part file present until the rename",
                                                  }),
                                                }),
                                                (0, l.jsx)("li", {
                                                  children: (0, l.jsx)(c.A, {
                                                    id: "businessProfiles.feeds.sftp.waitForCompleteInstruction",
                                                    defaultMessage:
                                                      "Do not upload directly to the final filename. Processing waits while any .part file remains; an upload appears in history only after completion is detected",
                                                  }),
                                                }),
                                              ],
                                            }),
                                            (0, l.jsx)(v.zQ, {}),
                                          ],
                                        }),
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                          st,
                        ],
                      })),
                (ep[111] = ez),
                (ep[112] = st),
                (ep[113] = eY),
                (ep[114] = eK),
                (ep[115] = e5),
                (ep[116] = eP),
                (ep[117] = eE),
                (ep[118] = e6),
                (ep[119] = e$),
                (ep[120] = e2),
                (ep[121] = se),
                (ep[122] = eO),
                (ep[123] = eF?.configured),
                (ep[124] = eG),
                (ep[125] = ev),
                (ep[126] = $))
              : ($ = ep[126]),
            ep[127] !== eX
              ? ((J = null != eX ? (0, l.jsx)(F.AB, { error: eX }) : null), (ep[127] = eX), (ep[128] = J))
              : (J = ep[128]),
            ep[129] !== e4
              ? ((ee =
                  null != e4
                    ? (0, l.jsxs)(l.Fragment, {
                        children: [
                          (0, l.jsx)(F.AB, { error: e4 }),
                          (0, l.jsx)("p", {
                            className: "text-sm text-secondary",
                            children: (0, l.jsx)(c.A, {
                              id: "businessProfiles.feeds.sftp.intakeFailed",
                              defaultMessage:
                                "The intake change was not confirmed. Retry the same action; you do not need to generate credentials again",
                            }),
                          }),
                        ],
                      })
                    : null),
                (ep[129] = e4),
                (ep[130] = ee))
              : (ee = ep[130]),
            ep[131] !== ey || ep[132] !== ev
              ? ((es = () => {
                  "choose" === ev ? ey() : eN("choose")
                }),
                (ep[131] = ey),
                (ep[132] = ev),
                (ep[133] = es))
              : (es = ep[133]),
            ep[134] === Symbol.for("react.memo_cache_sentinel")
              ? ((et = (0, l.jsx)(c.A, { id: "businessProfiles.feeds.sftp.back", defaultMessage: "Back" })),
                (ep[134] = et))
              : (et = ep[134]),
            ep[135] !== e6 || ep[136] !== es
              ? ((el = (0, l.jsx)(P.d, {
                  color: "outlineGhost",
                  size: "formAction",
                  radius: "full",
                  disabled: e6,
                  onClick: es,
                  children: et,
                })),
                (ep[135] = e6),
                (ep[136] = es),
                (ep[137] = el))
              : (el = ep[137]))
          let sl = (eO && "connect" === eY) || (e1 && !0 === e0),
            sa = e6 || ("configure" === ev && "password" === ez && (!eF?.configured || e3))
          ;(ep[138] !== ev
            ? ((ea =
                "choose" === ev &&
                (0, l.jsx)(c.A, { id: "businessProfiles.feeds.sftp.continue", defaultMessage: "Continue" })),
              (ep[138] = ev),
              (ep[139] = ea))
            : (ea = ep[139]),
            ep[140] !== ev
              ? ((ei =
                  "configure" === ev &&
                  (0, l.jsx)(c.A, {
                    id: "businessProfiles.feeds.sftp.connectImport",
                    defaultMessage: "Connect and import",
                  })),
                (ep[140] = ev),
                (ep[141] = ei))
              : (ei = ep[141]),
            ep[142] !== sl || ep[143] !== sa || ep[144] !== ea || ep[145] !== ei
              ? ((en = (0, l.jsxs)(P.d, {
                  color: "primary",
                  size: "formAction",
                  radius: "full",
                  type: "submit",
                  loading: sl,
                  disabled: sa,
                  children: [ea, ei],
                })),
                (ep[142] = sl),
                (ep[143] = sa),
                (ep[144] = ea),
                (ep[145] = ei),
                (ep[146] = en))
              : (en = ep[146]),
            ep[147] !== el || ep[148] !== en
              ? ((er = (0, l.jsxs)("div", { className: "flex flex-wrap gap-2 select-none", children: [el, en] })),
                (ep[147] = el),
                (ep[148] = en),
                (ep[149] = er))
              : (er = ep[149]),
            ep[150] !== Q || ep[151] !== X || ep[152] !== $ || ep[153] !== J || ep[154] !== ee || ep[155] !== er
              ? ((eo = (0, l.jsxs)("form", {
                  className: "m-auto flex w-full max-w-xl flex-col gap-6 px-8 py-20",
                  onSubmit: Q,
                  children: [X, $, J, ee, er],
                })),
                (ep[150] = Q),
                (ep[151] = X),
                (ep[152] = $),
                (ep[153] = J),
                (ep[154] = ee),
                (ep[155] = er),
                (ep[156] = eo))
              : (eo = ep[156]),
            ep[157] !== e_ || ep[158] !== e6 || ep[159] !== Z || ep[160] !== eo
              ? ((ed = (0, l.jsx)(T.I, { onExit: e_, busy: e6, preview: Z, children: eo })),
                (ep[157] = e_),
                (ep[158] = e6),
                (ep[159] = Z),
                (ep[160] = eo),
                (ep[161] = ed))
              : (ed = ep[161]))
          let si = ed
          return (
            ep[162] !== e4
              ? ((ec = null != e4 ? (0, l.jsx)(F.AB, { error: e4 }) : null), (ep[162] = e4), (ep[163] = ec))
              : (ec = ep[163]),
            ep[164] !== e7 || ep[165] !== e8 || ep[166] !== ec
              ? ((ef = (0, l.jsxs)(l.Fragment, { children: [ec, e8, e7] })),
                (ep[164] = e7),
                (ep[165] = e8),
                (ep[166] = ec),
                (ep[167] = ef))
              : (ef = ep[167]),
            ep[168] !== ex || ep[169] !== em || ep[170] !== e_ || ep[171] !== si || ep[172] !== ef
              ? ((eu = (0, l.jsx)(M.K, { accountId: ex, manager: em, onExit: e_, fallbackActions: ef, children: si })),
                (ep[168] = ex),
                (ep[169] = em),
                (ep[170] = e_),
                (ep[171] = si),
                (ep[172] = ef),
                (ep[173] = eu))
              : (eu = ep[173]),
            eu
          )
        },
      },
    )
  },
}
//# sourceMappingURL=862553.0f8d75ea7a.js.map
