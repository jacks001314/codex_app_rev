export const __rspack_esm_ids = [594013]
export const __webpack_modules__ = {
  fGf2(e, t) {
    t.A = {
      palette: "palette-CKhGNn",
      fileHoverCard: "fileHoverCard-_SxMgK",
      filePill: "filePill-w54qyB",
      connectorIcon: "connectorIcon-XtxEBs",
      connectorFallback: "connectorFallback-pFpRwt",
      questionButton: "questionButton-LdbTc0",
    }
  },
  lc4k(e, t, a) {
    var i = a("alUj")
    ;(a("AApV"),
      (t.A = (e) =>
        (0, i.jsx)("svg", {
          width: 20,
          height: 20,
          viewBox: "0 0 20 20",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: (0, i.jsx)("path", {
            d: "M2.66831 12.6664V12.5004C2.66831 12.1331 2.96607 11.8353 3.33334 11.8353C3.70061 11.8353 3.99838 12.1331 3.99838 12.5004V12.6664C3.99838 13.3773 3.99929 13.8708 4.03061 14.2543C4.0613 14.6299 4.11812 14.8414 4.19858 14.9994L4.26889 15.1263C4.4452 15.4138 4.69823 15.6482 5.00034 15.8021L5.13022 15.8578C5.27399 15.9092 5.4635 15.9471 5.74545 15.9701C6.12897 16.0014 6.62231 16.0013 7.33334 16.0013H12.6664C13.3772 16.0013 13.8708 16.0014 14.2542 15.9701C14.6296 15.9394 14.8414 15.8825 14.9994 15.8021L15.1263 15.7308C15.4137 15.5545 15.6482 15.3014 15.8021 14.9994L15.8578 14.8695C15.9092 14.7258 15.947 14.5361 15.9701 14.2543C16.0014 13.8708 16.0013 13.3772 16.0013 12.6664V12.5004C16.0013 12.1332 16.2992 11.8355 16.6664 11.8353C17.0336 11.8353 17.3314 12.1331 17.3314 12.5004V12.6664C17.3314 13.3554 17.332 13.9125 17.2953 14.3627C17.2625 14.7636 17.1975 15.1248 17.0531 15.4613L16.9867 15.6039C16.7212 16.1248 16.3173 16.5606 15.8216 16.8646L15.6039 16.9867C15.2271 17.1787 14.8206 17.2579 14.3626 17.2953C13.9124 17.3321 13.3554 17.3314 12.6664 17.3314H7.33334C6.64425 17.3314 6.0873 17.3321 5.63706 17.2953C5.23651 17.2626 4.87562 17.1982 4.5394 17.0541L4.39682 16.9867C3.8757 16.7212 3.4392 16.3175 3.1351 15.8217L3.01303 15.6039C2.82106 15.2271 2.74186 14.8207 2.70444 14.3627C2.66767 13.9125 2.66831 13.3554 2.66831 12.6664ZM9.3353 3.33337C9.3353 2.9661 9.63307 2.66833 10.0003 2.66833C10.3675 2.66851 10.6654 2.96621 10.6654 3.33337V10.8939L12.8626 8.69666L12.9671 8.61169C13.2253 8.44097 13.5767 8.4693 13.804 8.69666C14.0634 8.95633 14.0635 9.37748 13.804 9.63708L10.4701 12.9701C10.3454 13.0947 10.1766 13.1653 10.0003 13.1654C9.82397 13.1654 9.65434 13.0948 9.52963 12.9701L6.19663 9.63708L6.11166 9.53259C5.9411 9.27445 5.96934 8.92394 6.19663 8.69666C6.42392 8.46937 6.77442 8.44113 7.03256 8.61169L7.13705 8.69666L9.3353 10.8949V3.33337Z",
            fill: "currentColor",
          }),
        })))
  },
  fake(e, t, a) {
    function i(e) {
      return null == e || "object" != typeof e || Array.isArray(e) ? void 0 : e
    }
    function l(e) {
      return "string" == typeof e && /^(?!\.{1,2}$)[a-zA-Z0-9._~!$&'()*+,;=:@-]{1,512}$/.test(e)
    }
    function o(e) {
      return Array.isArray(e) && e.length > 0 && e.every((e) => "string" == typeof e && e.length > 0)
    }
    a.d(
      t,
      {},
      {
        Ee: function (e) {
          return `Authentication for ${e} was requested and accepted. Retry this tool call now.`
        },
        hc: "internal://plugin-management-connector-auth",
        mZ: function (e, t) {
          return !0 === t.didConnect && t.linkId === e.link_id
        },
        pc: function (e, t) {
          return (function (e, t, a) {
            let n = i(e),
              s = i(t),
              r = i(s?.structuredContent),
              c = a && s?._meta === void 0 ? s?.meta : s?._meta,
              d = i(i(c)?._codex_apps),
              u = i(d?.connector_auth_request)
            if (
              null == n ||
              !l(n.connector_id) ||
              null == s ||
              (void 0 !== s.isError && !1 !== s.isError) ||
              r?.kind !== "connector_auth_request" ||
              3 !== r.version ||
              "requested" !== r.status ||
              "string" != typeof r.link_id ||
              !/^link_[0-9a-f]{32}$/.test(r.link_id) ||
              n.target_link_id !== r.link_id ||
              (a && r.connector_id !== n.connector_id) ||
              null == u
            )
              return null
            let { connector_id: m, auth_type: g, auth_strategy_id: f, auth_reason: _ } = u,
              p = a && null == u.connector_name ? void 0 : u.connector_name,
              y = a && null == u.requested_scopes ? void 0 : u.requested_scopes
            if (
              !l(m) ||
              (void 0 !== p && "string" != typeof p) ||
              (void 0 !== g && "OAUTH" !== g && "API_KEY" !== g && "NONE" !== g) ||
              (null != f && "string" != typeof f) ||
              ("oauth_upgrade_required" !== _ && "reauthentication_required" !== _) ||
              (void 0 !== y && !o(y)) ||
              ("oauth_upgrade_required" === _ ? "OAUTH" !== g || null == y : null != y)
            )
              return null
            if (a) {
              if (("NONE" === g && null != f) || ("API_KEY" === g && "apple.icloud_app_specific_password" !== f))
                return null
              let e = n.requested_scopes
              if (null == y) {
                if (null != e) return null
              } else if (!o(e) || y.some((e) => /\s/.test(e)) || !e.every((e) => y.includes(e))) return null
            }
            return {
              connector_id: m,
              link_id: r.link_id,
              auth_reason: _,
              ...(void 0 !== p && { connector_name: p }),
              ...(void 0 !== g && { auth_type: g }),
              ...(void 0 !== f && { auth_strategy_id: f }),
              ...(void 0 !== y && { requested_scopes: [...y] }),
            }
          })(e, t, !1)
        },
      },
    )
  },
  PrVQ(e, t, a) {
    var i = a("kSHG"),
      l = a("fo2r"),
      o = a("u2aY"),
      n = a("sS8e"),
      s = a("xSzB"),
      r = a("OWtl"),
      c = a("tSEg"),
      d = a("WFY2"),
      u = a("oo2L"),
      m = a("fake"),
      g = a("Sbyb")
    let f = (0, l.bD)(r.u, (e) => !1)
    a.d(
      t,
      {},
      {
        S: async function () {
          throw (0, n.zF)("This action is unavailable for the sign-in widget", i.O4.MethodNotFound)
        },
        u: function ({
          scope: e,
          productSku: t,
          hostId: a,
          sourceId: i,
          resourceUri: l,
          access: n,
          toolInput: r,
          toolResult: _,
          assertActive: p,
          onReconnected: y,
        }) {
          if (
            l !== m.hc ||
            null == _ ||
            null == n ||
            !("connectorId" in n.serverIdentity) ||
            n.serverIdentity.connectorId !== o.iq
          )
            return
          let h = (0, m.pc)(r, (0, s.O9)({ isCodexAppsServer: !0, toolResult: _ }))
          if (null == h) return
          let b =
            null == h.auth_type
              ? null
              : (0, u.H9)({
                  id: h.link_id,
                  connector_id: h.connector_id,
                  auth_type: h.auth_type,
                  auth_strategy_id: h.auth_strategy_id,
                })
          if ("API_KEY" === h.auth_type && null == b) return
          let v = (t) => {
            if ((t.throwIfAborted(), p?.(), e.get(c.Rj) || "current" !== n.status(e.get)))
              throw Error("Connector sign-in is unavailable for this widget")
          }
          return async (l) => {
            v(l)
            let o = await (0, g.requestMcpConnectSheet)(e, {
                connectorId: h.connector_id,
                hostId: a,
                oauthPresentation: void 0,
                productSku: t,
                startOAuthDirectly: "reauthentication_required" === h.auth_reason && "OAUTH" === b,
                payload: {
                  requireAuth: !0,
                  reauthLinkId: h.link_id,
                  authReason: h.auth_reason,
                  requestedScopes: h.requested_scopes,
                },
                beforeConnect: async () => (v(l), !0),
                signal: l,
              }),
              s = (0, m.mZ)(h, o)
            if (s && null != y) {
              let t = JSON.stringify([a, n.accountId, n.uiUserId, i, h.link_id])
              e.get(f, t) ||
                (v(l),
                e.set(f, t, !0),
                y(h.connector_name?.trim() || h.connector_id).catch((e) => {
                  d.v.warning("Failed to deliver connector reconnect follow-up", { safe: {}, sensitive: { error: e } })
                }))
            }
            return { didConnect: s }
          }
        },
      },
    )
  },
  bmU4(e, t, a) {
    var i = a("iRMi"),
      l = a("yGJW"),
      o = a("v2mk"),
      n = a("YTYy")
    let s = {
      pptx: i.CodexArtifactFileActionFormat.CODEX_ARTIFACT_FILE_ACTION_FORMAT_PPTX,
      xlsx: i.CodexArtifactFileActionFormat.CODEX_ARTIFACT_FILE_ACTION_FORMAT_XLSX,
      csv: i.CodexArtifactFileActionFormat.CODEX_ARTIFACT_FILE_ACTION_FORMAT_CSV,
      tsv: i.CodexArtifactFileActionFormat.CODEX_ARTIFACT_FILE_ACTION_FORMAT_TSV,
      pdf: i.CodexArtifactFileActionFormat.CODEX_ARTIFACT_FILE_ACTION_FORMAT_PDF,
      "native-slides": i.CodexArtifactFileActionFormat.CODEX_ARTIFACT_FILE_ACTION_FORMAT_NATIVE_SLIDES,
      "native-sheets": i.CodexArtifactFileActionFormat.CODEX_ARTIFACT_FILE_ACTION_FORMAT_NATIVE_SHEETS,
    }
    function r(e) {
      return (0, o.E)(e, "pptx", "xlsx", "csv", "tsv") ? e : void 0
    }
    a.d(
      t,
      {},
      {
        Do: function (e, t, a) {
          let i = r(e.importKind)
          if (null == i || t?.artifactInteractionExcluded === !0 || t?.sharedConversationId != null) return null
          let l = t?.target,
            o = null != l && "fileId" in l ? l.fileId : void 0,
            n = a?.libraryFileId ?? (null != l && "libraryFileId" in l ? l.libraryFileId : void 0)
          return {
            backing: "file",
            sourceFormat: i,
            threadId: t?.conversationId ?? e.threadId,
            turnId: e.originatingTurn?.turnId,
            fileId: null != o && /^(?:file-|file_|libfile_)[A-Za-z0-9_-]+$/.test(o) ? o : void 0,
            libraryFileId: null != n && /^(?:file-|file_|libfile_)[A-Za-z0-9_-]+$/.test(n) ? n : void 0,
          }
        },
        Rn: function (e) {
          let t = "bundleId" in e ? e.bundleId?.toLowerCase() : void 0
          return "com.microsoft.powerpoint" === t || "Microsoft PowerPoint" === e.label || "PowerPoint" === e.label
            ? i.CodexArtifactFileActionTargetApp.CODEX_ARTIFACT_FILE_ACTION_TARGET_APP_POWERPOINT
            : "com.microsoft.excel" === t || "Microsoft Excel" === e.label || "Excel" === e.label
              ? i.CodexArtifactFileActionTargetApp.CODEX_ARTIFACT_FILE_ACTION_TARGET_APP_EXCEL
              : "com.apple.iwork.keynote" === t || "Keynote" === e.label
                ? i.CodexArtifactFileActionTargetApp.CODEX_ARTIFACT_FILE_ACTION_TARGET_APP_KEYNOTE
                : "com.apple.iwork.numbers" === t || "Numbers" === e.label
                  ? i.CodexArtifactFileActionTargetApp.CODEX_ARTIFACT_FILE_ACTION_TARGET_APP_NUMBERS
                  : (0, o.E)(t, "org.libreoffice.script", "libreoffice-calc.desktop", "libreoffice-impress.desktop") ||
                      "LibreOffice" === e.label ||
                      "LibreOffice Calc" === e.label ||
                      "LibreOffice Impress" === e.label
                    ? i.CodexArtifactFileActionTargetApp.CODEX_ARTIFACT_FILE_ACTION_TARGET_APP_LIBREOFFICE
                    : "systemDefault" === e.id || "system-default" === e.id
                      ? i.CodexArtifactFileActionTargetApp.CODEX_ARTIFACT_FILE_ACTION_TARGET_APP_SYSTEM_DEFAULT
                      : i.CodexArtifactFileActionTargetApp.CODEX_ARTIFACT_FILE_ACTION_TARGET_APP_OTHER
        },
        U9: function (e, t, a, o) {
          if (null == t) return
          let r = t.threadId ?? void 0
          ;(0, l.yy)(e, i.CodexArtifactFileActionClicked, {
            artifactKind:
              "pptx" === t.sourceFormat || "native-slides" === t.sourceFormat
                ? i.CodexArtifactKind.CODEX_ARTIFACT_KIND_PRESENTATION
                : i.CodexArtifactKind.CODEX_ARTIFACT_KIND_SPREADSHEET,
            backing: {
              file: i.CodexArtifactFileActionBacking.CODEX_ARTIFACT_FILE_ACTION_BACKING_FILE,
              "native-page": i.CodexArtifactFileActionBacking.CODEX_ARTIFACT_FILE_ACTION_BACKING_NATIVE_PAGE,
              "artifact-session": i.CodexArtifactFileActionBacking.CODEX_ARTIFACT_FILE_ACTION_BACKING_ARTIFACT_SESSION,
            }[t.backing],
            sourceFormat: s[t.sourceFormat],
            surface:
              "output-card" === t.surface
                ? i.CodexArtifactFileActionSurface.CODEX_ARTIFACT_FILE_ACTION_SURFACE_OUTPUT_CARD
                : i.CodexArtifactFileActionSurface.CODEX_ARTIFACT_FILE_ACTION_SURFACE_VIEWER,
            action: {
              download: i.CodexArtifactFileAction.CODEX_ARTIFACT_FILE_ACTION_DOWNLOAD,
              export: i.CodexArtifactFileAction.CODEX_ARTIFACT_FILE_ACTION_EXPORT,
              "open-in-app": i.CodexArtifactFileAction.CODEX_ARTIFACT_FILE_ACTION_OPEN_IN_APP,
            }[a],
            targetFormat: null == o.format ? void 0 : s[o.format],
            targetApp: o.app,
            productExperience: (0, n.GY)(e, r),
            threadId: r,
            turnId: t.turnId ?? void 0,
            pageId: t.pageId,
            fileId: t.fileId,
            libraryFileId: t.libraryFileId,
          })
        },
        cg: r,
      },
    )
  },
  SY7h(e, t, a) {
    function i(e) {
      return e.toLocaleLowerCase().replace(/\s+/g, " ").trim()
    }
    a.d(
      t,
      {},
      {
        d: function (e, t) {
          let a = i(e)
          return 0 === a.length || i(t.join(" ")).includes(a)
        },
      },
    )
  },
  g6dD(e, t, a) {
    var i = a("alUj"),
      l = a("niyd"),
      o = a("AApV"),
      n = a("fyx9"),
      s = a("cKcF"),
      r = a("vLpE")
    function c() {
      return crypto.randomUUID()
    }
    a.d(
      t,
      {},
      {
        ScheduledTaskCreateDialog: function (e) {
          let t,
            a,
            d,
            u = (0, l.c)(6),
            { onDismiss: m } = e,
            [g] = (0, o.useState)(c)
          return (
            u[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = { pathname: (0, n.d0)(), routeTemplate: (0, n.d0)(), routeKind: "other" }), (u[0] = t))
              : (t = u[0]),
            u[1] !== g ? ((a = { origin: "scheduled_page_new_task", flow_id: g }), (u[1] = g), (u[2] = a)) : (a = u[2]),
            u[3] !== m || u[4] !== a
              ? ((d = (0, i.jsx)(r.R, {
                  route: t,
                  children: (0, i.jsx)(s.AutomationsLayoutPage, {
                    presentation: "create-dialog",
                    creationAttribution: a,
                    onDismiss: m,
                  }),
                })),
                (u[3] = m),
                (u[4] = a),
                (u[5] = d))
              : (d = u[5]),
            d
          )
        },
      },
    )
  },
  aiHW(e, t, a) {
    let i = "shadow:"
    function l(e) {
      if (null == e || "object" != typeof e) return !1
      let t = e.ownerDocument?.defaultView,
        a = t?.HTMLElement ?? ("u" < typeof HTMLElement ? null : HTMLElement)
      if (null != a && e instanceof a) return !0
      let i = t?.Node ?? ("u" < typeof Node ? null : Node)
      return (
        null != i &&
        e.nodeType === i.ELEMENT_NODE &&
        null != e.ownerDocument &&
        "function" == typeof e.getBoundingClientRect &&
        "string" == typeof e.tagName
      )
    }
    function o(e) {
      if (null == e || "object" != typeof e) return !1
      let t = e.ownerDocument?.defaultView,
        a = t?.HTMLIFrameElement ?? ("u" < typeof HTMLIFrameElement ? null : HTMLIFrameElement)
      return (null != a && e instanceof a) || (e.tagName?.toLowerCase() === "iframe" && "contentWindow" in e)
    }
    function n(e) {
      if (!o(e)) return null
      try {
        let t = e.contentWindow
        if (t?.document == null) return null
        return t
      } catch {
        return null
      }
    }
    function s(e, t) {
      let a = (function (e, t) {
        let a = t.startsWith(i) ? t.slice(i.length).split(">>>") : [t],
          o = e
        for (let [e, t] of a.entries()) {
          let i = o.querySelector(t)
          if (e === a.length - 1) return l(i) ? i : null
          if (!l(i) || null == i.shadowRoot) break
          o = i.shadowRoot
        }
        return null
      })(e, t)
      return o(a) ? a : null
    }
    ;(new WeakMap(),
      Symbol("denied-browser-frame-target"),
      a.d(
        t,
        {},
        {
          Ai: function (e) {
            let t = window,
              a = document
            for (let i of e) {
              let e = s(a, i)
              if (null == e) return null
              let l = n(e)
              if (null == l) return null
              ;((t = l), (a = l.document))
            }
            return t
          },
          b0: o,
          kt: n,
          lh: function (e) {
            var t
            if (null != e.assignedSlot) return e.assignedSlot
            if (null != e.parentElement) return e.parentElement
            let a = e.getRootNode()
            return (t = a).nodeType === Node.DOCUMENT_FRAGMENT_NODE &&
              "host" in t &&
              l(t.host) &&
              t.host.shadowRoot === t
              ? a.host
              : null
          },
          qI: s,
          sb: l,
        },
      ))
  },
  hL9c(e, t, a) {
    var i = a("alUj"),
      l = a("niyd"),
      o = a("JyQW"),
      n = a("Q2Lg"),
      s = a("on57"),
      r = a("AApV"),
      c = a("VsZQ"),
      d = a("HOLv"),
      u = a("X3K1"),
      m = a("T1PX"),
      g = a("RSwQ"),
      f = a("JwGC"),
      _ = a("AdZa"),
      p = a("YTSA"),
      y = a("HgLj"),
      h = a("jVko"),
      b = a("uW1E"),
      v = a("imn6"),
      w = a("YvRg"),
      k = a("JMW5")
    a.d(
      t,
      {},
      {
        x: function (e) {
          let t,
            a,
            x,
            C,
            A,
            I,
            R,
            M,
            j,
            T,
            z,
            E,
            F,
            N,
            O,
            L,
            S,
            D,
            P,
            U,
            V,
            H,
            B = (0, l.c)(132),
            {
              src: W,
              filename: X,
              referenceKey: G,
              alt: q,
              onRemove: K,
              loading: Z,
              loadingPercentage: Y,
              uploadProgress: Q,
              previewEnabled: $,
              previewPortalContainer: J,
              onPreviewCloseAutoFocus: ee,
              onPreviewOpen: et,
              onPreviewOpenChange: ea,
              previewItems: ei,
              previewOverlay: el,
              previewIndex: eo,
              compact: en,
              sizeClassName: es,
              imageLoading: er,
              onThumbnailLoad: ec,
              onThumbnailError: ed,
              variant: eu,
              transitionTargetId: em,
            } = e,
            eg = void 0 === eo ? 0 : eo,
            ef = void 0 !== en && en,
            e_ = void 0 === eu ? "default" : eu,
            ep = (0, c.A)()
          B[0] !== q || B[1] !== ep
            ? ((t =
                q ??
                ep.formatMessage({
                  id: "codex.localConversation.userImageAttachment",
                  defaultMessage: "User attachment",
                })),
              (B[0] = q),
              (B[1] = ep),
              (B[2] = t))
            : (t = B[2])
          let ey = t,
            eh = (0, m.I)(),
            eb = (0, r.useContext)(g.f),
            ev = (0, r.useRef)(null),
            ew = (0, r.useRef)(null),
            [ek, ex] = (0, r.useState)(null),
            eC = null != ek,
            [eA, eI] = (0, r.useState)(),
            eR = "composer" === e_ && null != Q,
            eM = (void 0 === $ || $) && null != W && !eR
          B[3] !== ea
            ? ((a = () => {
                ;(ex(null), ea?.(!1))
              }),
              (B[3] = ea),
              (B[4] = a))
            : (a = B[4])
          let ej = a,
            eT = (e) => {
              if (e && ez && eS?.overlayImage != null) {
                let e = eb?.target?.selectAttachment,
                  t = eS.overlayImage.attachmentId
                return "composer" === e_ && null != e && null != t && null != ev.current
                  ? void e(t, ev.current, () => {
                      ;(et?.(), eO(eg), ea?.(!0))
                    })
                  : void (0, _.Vy)({
                      source: ew.current,
                      reducedMotion: eh,
                      open: (e) => {
                        ;(et?.(), eI(() => e), eO(eg), ea?.(!0))
                      },
                    })
              }
              ;(e ? (et?.(), eO(eg)) : ex(null), ea?.(e))
            },
            ez = null != el && null == J,
            eE =
              ez && null == ei && null != W
                ? { alt: ey, attachmentSrc: W, readOnly: !0, referrerPolicy: "no-referrer", src: W, title: X }
                : void 0
          B[5] !== ey || B[6] !== eE || B[7] !== W
            ? ((x = null == W ? void 0 : { alt: ey, src: W, overlayImage: eE }),
              (B[5] = ey),
              (B[6] = eE),
              (B[7] = W),
              (B[8] = x))
            : (x = B[8])
          let eF = x
          B[9] !== eF || B[10] !== ei
            ? ((C = ei ?? (null == eF ? [] : [eF])), (B[9] = eF), (B[10] = ei), (B[11] = C))
            : (C = B[11])
          let eN = C,
            eO = (e) => {
              ex({ index: e, id: eN[e]?.id })
            },
            eL = ek?.index ?? eg
          if (ek?.id != null && eN[eL]?.id !== ek.id) {
            let e
            B[12] !== ek ? ((e = (e) => e.id === ek.id), (B[12] = ek), (B[13] = e)) : (e = B[13])
            let t = eN.findIndex(e)
            ;(t >= 0 && (eL = t), eO(eL))
          }
          let eS = eN[eg] ?? eF,
            eD = eN[eL] ?? eF
          B[14] !== X || B[15] !== ep
            ? ((A = X ?? ep.formatMessage({ id: "imageAttachment.defaultName", defaultMessage: "image" })),
              (B[14] = X),
              (B[15] = ep),
              (B[16] = A))
            : (A = B[16])
          let eP = A,
            eU = (0, r.useContext)(h.U)
          B[17] !== eU || B[18] !== eP || B[19] !== G
            ? ((I = (0, k.y)(eU, G, eP)), (B[17] = eU), (B[18] = eP), (B[19] = G), (B[20] = I))
            : (I = B[20])
          let eV = I,
            eH = (void 0 !== Z && Z) || null != Y || null != Q,
            eB = "intrinsic" === e_ ? "relative" : "absolute inset-0",
            eW = "composer" === e_ ? "rounded-2xl bg-surface-secondary" : "rounded-lg"
          ;(B[21] !== eB || B[22] !== eW
            ? ((R = (0, s.A)("composer-attachment-surface overflow-hidden", eB, eW)),
              (B[21] = eB),
              (B[22] = eW),
              (B[23] = R))
            : (R = B[23]),
            B[24] !== eP ||
            B[25] !== ey ||
            B[26] !== er ||
            B[27] !== ep ||
            B[28] !== ed ||
            B[29] !== ec ||
            B[30] !== eR ||
            B[31] !== W ||
            B[32] !== ew ||
            B[33] !== e_
              ? ((M =
                  !eR &&
                  (null == W
                    ? (0, i.jsx)("span", {
                        className: "block size-full",
                        role: "progressbar",
                        "aria-label": ep.formatMessage(
                          {
                            id: "imageAttachment.loadingPreviewAriaLabel",
                            defaultMessage: "Loading preview for {filename}",
                          },
                          { filename: eP },
                        ),
                        children: (0, i.jsx)(u.X, {
                          as: "span",
                          size: "fill",
                          variant: "composer" === e_ ? "edge-to-edge" : "chatgpt",
                        }),
                      })
                    : (0, i.jsx)("img", {
                        ref: ew,
                        src: W,
                        alt: ey,
                        loading: er,
                        onLoad: ec,
                        onError: ed,
                        className: "size-full rounded-[inherit] object-cover object-center",
                      }))),
                (B[24] = eP),
                (B[25] = ey),
                (B[26] = er),
                (B[27] = ep),
                (B[28] = ed),
                (B[29] = ec),
                (B[30] = eR),
                (B[31] = W),
                (B[32] = ew),
                (B[33] = e_),
                (B[34] = M))
              : (M = B[34]),
            B[35] !== eP || B[36] !== ep || B[37] !== eH || B[38] !== Y || B[39] !== eR || B[40] !== Q
              ? ((j =
                  eH &&
                  (0, i.jsx)(b.y, {
                    appearance: eR ? "skeleton" : "overlay",
                    label: ep.formatMessage(
                      { id: "imageAttachment.uploadingAriaLabel", defaultMessage: "Uploading {filename}" },
                      { filename: eP },
                    ),
                    percentage: Y,
                    upload: null == Q ? void 0 : { filename: eP, progress: Q },
                  })),
                (B[35] = eP),
                (B[36] = ep),
                (B[37] = eH),
                (B[38] = Y),
                (B[39] = eR),
                (B[40] = Q),
                (B[41] = j))
              : (j = B[41]),
            B[42] !== eP || B[43] !== eM || B[44] !== G || B[45] !== e_
              ? ((T = "composer" === e_ ? (0, i.jsx)(v.g, { filename: eP, interactive: eM, referenceKey: G }) : null),
                (B[42] = eP),
                (B[43] = eM),
                (B[44] = G),
                (B[45] = e_),
                (B[46] = T))
              : (T = B[46]),
            B[47] !== R || B[48] !== M || B[49] !== j || B[50] !== T
              ? ((z = (0, i.jsxs)("span", { className: R, children: [M, j, T] })),
                (B[47] = R),
                (B[48] = M),
                (B[49] = j),
                (B[50] = T),
                (B[51] = z))
              : (z = B[51]),
            B[52] !== eP || B[53] !== ep || B[54] !== K || B[55] !== eV || B[56] !== e_
              ? ((E =
                  K &&
                  (0, i.jsx)(w.a, {
                    className: "composer" === e_ ? "-top-0.5 -right-0.5" : void 0,
                    ariaLabel: ep.formatMessage(
                      { id: "imageAttachment.removeAriaLabel", defaultMessage: "Remove {filename}" },
                      { filename: eP },
                    ),
                    onRemove: () => {
                      ;(eV?.remove(), K())
                    },
                    variant: "composer" === e_ ? "card" : "default",
                  })),
                (B[52] = eP),
                (B[53] = ep),
                (B[54] = K),
                (B[55] = eV),
                (B[56] = e_),
                (B[57] = E))
              : (E = B[57]),
            B[58] !== z || B[59] !== E
              ? ((F = (0, i.jsxs)(i.Fragment, { children: [z, E] })), (B[58] = z), (B[59] = E), (B[60] = F))
              : (F = B[60]))
          let eX = F
          B[61] !== ef || B[62] !== eM || B[63] !== es || B[64] !== e_
            ? ((N = (0, s.A)(
                "composer-attachment-surface relative inline-flex flex-shrink-0 overflow-visible focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
                "composer" === e_
                  ? "group/composer-attachment size-30.5 rounded-2xl select-none"
                  : ["rounded-lg border border-strong", es ?? (ef ? "size-[54px]" : "size-20")],
                eM ? "cursor-interaction" : "cursor-default",
              )),
              (B[61] = ef),
              (B[62] = eM),
              (B[63] = es),
              (B[64] = e_),
              (B[65] = N))
            : (N = B[65])
          let eG = N
          if (!eM || null == eS || null == eD) {
            let e, t
            B[66] !== eX || B[67] !== eG || B[68] !== em
              ? ((e = (0, i.jsx)("div", { className: eG, "data-attachment-transition-target": em, children: eX })),
                (B[66] = eX),
                (B[67] = eG),
                (B[68] = em),
                (B[69] = e))
              : (e = B[69])
            let a = e
            return (
              B[70] !== a || B[71] !== eR || B[72] !== Q
                ? ((t = eR
                    ? (0, i.jsx)(o.m, {
                        content: (0, i.jsx)(b.v, { progress: Q }),
                        side: "bottom",
                        sideOffset: 4,
                        children: a,
                      })
                    : a),
                  (B[70] = a),
                  (B[71] = eR),
                  (B[72] = Q),
                  (B[73] = t))
                : (t = B[73]),
              t
            )
          }
          let eq = ez && null != eS.overlayImage ? void 0 : eS.onOpenEditor,
            eK = eV?.shortcut
          ;(B[74] !== eq || B[75] !== eV
            ? ((O = (e) => {
                !eV?.activate(e) && eq?.("image_click") && e.preventDefault()
              }),
              (B[74] = eq),
              (B[75] = eV),
              (B[76] = O))
            : (O = B[76]),
            B[77] !== eT || B[78] !== eq || B[79] !== eV
              ? ((L = (e) => {
                  e.target === e.currentTarget &&
                    (0, p.O)(e.key) &&
                    (e.preventDefault(), eV?.activate(e) || eq?.("image_click") || eT(!0))
                }),
                (B[77] = eT),
                (B[78] = eq),
                (B[79] = eV),
                (B[80] = L))
              : (L = B[80]),
            B[81] !== eP ||
            B[82] !== eX ||
            B[83] !== eG ||
            B[84] !== ev ||
            B[85] !== eK ||
            B[86] !== O ||
            B[87] !== L ||
            B[88] !== em
              ? ((S = (0, i.jsx)("div", {
                  ref: ev,
                  className: eG,
                  "data-attachment-transition-target": em,
                  role: "button",
                  "aria-label": eP,
                  "aria-keyshortcuts": eK,
                  tabIndex: 0,
                  onClick: O,
                  onKeyDown: L,
                  children: eX,
                })),
                (B[81] = eP),
                (B[82] = eX),
                (B[83] = eG),
                (B[84] = ev),
                (B[85] = eK),
                (B[86] = O),
                (B[87] = L),
                (B[88] = em),
                (B[89] = S))
              : (S = B[89]))
          let eZ = S
          B[90] !== eL || B[91] !== eO
            ? ((D = eL > 0 ? () => eO(eL - 1) : void 0), (B[90] = eL), (B[91] = eO), (B[92] = D))
            : (D = B[92])
          let eY = D
          B[93] !== eL || B[94] !== eN.length || B[95] !== eO
            ? ((P = eL + 1 < eN.length ? () => eO(eL + 1) : void 0),
              (B[93] = eL),
              (B[94] = eN.length),
              (B[95] = eO),
              (B[96] = P))
            : (P = B[96])
          let eQ = P,
            e$ = null
          if (eC && ez && null != eD.overlayImage) {
            let e,
              t,
              a = "composer" === e_
            if (
              (B[97] !== eD.overlayImage?.imageRef || B[98] !== eA
                ? ((e = (e) => (0, y.P)(eA, eD.overlayImage?.imageRef)(e)),
                  (B[97] = eD.overlayImage?.imageRef),
                  (B[98] = eA),
                  (B[99] = e))
                : (e = B[99]),
              B[100] !== el ||
                B[101] !== eL ||
                B[102] !== eD ||
                B[103] !== ej ||
                B[104] !== eQ ||
                B[105] !== ee ||
                B[106] !== eY ||
                B[107] !== eg ||
                B[108] !== ev ||
                B[109] !== a ||
                B[110] !== e ||
                B[111] !== ew)
            ) {
              let l = {
                openedFromComposer: a,
                image: { ...eD.overlayImage, imageRef: e },
                getThumbnail: () => (eL === eg ? ew.current : null),
                onClose: ej,
                onCloseAutoFocus: (e) => {
                  null != ee ? ee(e) : (e.preventDefault(), ev.current?.focus())
                },
                onPreviousImage: eY,
                onNextImage: eQ,
              }
              ;((t = eD.renderOverlay?.(l) ?? (0, i.jsx)(el, { ...l })),
                (B[100] = el),
                (B[101] = eL),
                (B[102] = eD),
                (B[103] = ej),
                (B[104] = eQ),
                (B[105] = ee),
                (B[106] = eY),
                (B[107] = eg),
                (B[108] = ev),
                (B[109] = a),
                (B[110] = e),
                (B[111] = ew),
                (B[112] = t))
            } else t = B[112]
            e$ = t
          }
          let eJ = eC && !(ez && null != eD.overlayImage)
          return (
            B[113] !== eD || B[114] !== eT || B[115] !== ep
              ? ((U =
                  null != eD.onOpenEditor && !1 !== eD.showEditButton
                    ? {
                        ariaLabel: ep.formatMessage({ id: "imageAttachment.editImage", defaultMessage: "Edit image" }),
                        icon: (0, i.jsx)(d.I, { "aria-hidden": !1, asset: n.h }),
                        onClick: () => {
                          eD.onOpenEditor?.("edit_button") && eT(!1)
                        },
                      }
                    : void 0),
                (B[113] = eD),
                (B[114] = eT),
                (B[115] = ep),
                (B[116] = U))
              : (U = B[116]),
            B[117] !== eD.alt ||
            B[118] !== eD.onDownloadInitiated ||
            B[119] !== eD.src ||
            B[120] !== eT ||
            B[121] !== eQ ||
            B[122] !== ee ||
            B[123] !== eY ||
            B[124] !== eZ ||
            B[125] !== J ||
            B[126] !== eJ ||
            B[127] !== U
              ? ((V = (0, i.jsx)(f.C, {
                  src: eD.src,
                  alt: eD.alt,
                  open: eJ,
                  onOpenChange: eT,
                  downloadSrc: eD.src,
                  onDownloadClick: eD.onDownloadInitiated,
                  imageDraggable: !1,
                  onCloseAutoFocus: ee,
                  editButton: U,
                  onPreviousImage: eY,
                  onNextImage: eQ,
                  portalContainer: J,
                  triggerContent: eZ,
                })),
                (B[117] = eD.alt),
                (B[118] = eD.onDownloadInitiated),
                (B[119] = eD.src),
                (B[120] = eT),
                (B[121] = eQ),
                (B[122] = ee),
                (B[123] = eY),
                (B[124] = eZ),
                (B[125] = J),
                (B[126] = eJ),
                (B[127] = U),
                (B[128] = V))
              : (V = B[128]),
            B[129] !== e$ || B[130] !== V
              ? ((H = (0, i.jsxs)(i.Fragment, { children: [e$, V] })), (B[129] = e$), (B[130] = V), (B[131] = H))
              : (H = B[131]),
            H
          )
        },
      },
    )
  },
  vYmP(e, t, a) {
    var i = a("alUj"),
      l = a("niyd"),
      o = a("on57"),
      n = a("AApV"),
      s = a("ZtSy"),
      r = a("fGf2")
    a.d(
      t,
      {},
      {
        N: function (e) {
          let t,
            a,
            c,
            d,
            u,
            m,
            g,
            f,
            _,
            p,
            y,
            h,
            b,
            v,
            w,
            k,
            x,
            C,
            A,
            I,
            R = (0, l.c)(47)
          R[0] !== e
            ? (({
                actionRef: a,
                onConfirmation: g,
                ref: f,
                ActionWrapper: p,
                ariaLabel: c,
                icon: d,
                isActive: y,
                isTerminalInline: u,
                label: m,
                supportingCountLabel: _,
                testId: b,
                variant: h,
                ...t
              } = e),
              (R[0] = e),
              (R[1] = t),
              (R[2] = a),
              (R[3] = c),
              (R[4] = d),
              (R[5] = u),
              (R[6] = m),
              (R[7] = g),
              (R[8] = f),
              (R[9] = _),
              (R[10] = p),
              (R[11] = y),
              (R[12] = h),
              (R[13] = b))
            : ((t = R[1]),
              (a = R[2]),
              (c = R[3]),
              (d = R[4]),
              (u = R[5]),
              (m = R[6]),
              (g = R[7]),
              (f = R[8]),
              (_ = R[9]),
              (p = R[10]),
              (y = R[11]),
              (h = R[12]),
              (b = R[13]))
          let M = void 0 === p ? n.Fragment : p,
            j = void 0 !== y && y,
            T = "file" === (void 0 === h ? "default" : h),
            z = "disabled" in t && t.disabled,
            E = z ? "cursor-default focus-visible:ring-2 focus-visible:ring-ring" : "group cursor-interaction",
            F = !T && !z && "hover:bg-secondary-soft-hover hover:text-default!",
            N = T && r.A.palette,
            O = T && r.A.filePill
          R[14] !== j || R[15] !== T || R[16] !== E || R[17] !== F || R[18] !== N || R[19] !== O
            ? ((v = (0, o.A)(
                "min-w-0 no-underline!",
                E,
                F,
                N,
                O,
                T
                  ? "relative flex h-[25px] items-center justify-center gap-1 px-2 text-[10px] leading-[13px] select-none"
                  : (0, o.A)(
                      "flex h-4.5 max-w-[15rem] overflow-hidden rounded-xl pe-2 ps-1 text-[9px] leading-none font-medium select-none",
                      j ? "bg-secondary-soft-hover text-default!" : "bg-secondary-soft text-secondary-solid!",
                    ),
              )),
              (R[14] = j),
              (R[15] = T),
              (R[16] = E),
              (R[17] = F),
              (R[18] = N),
              (R[19] = O),
              (R[20] = v))
            : (v = R[20])
          let L = v
          R[21] !== T || R[22] !== _
            ? ((w =
                null == _
                  ? null
                  : (0, i.jsx)("span", {
                      className: (0, o.A)(
                        "text-inherit",
                        T
                          ? "ms-0.5 inline-flex h-4 min-w-4 shrink-0 items-center justify-center rounded-full bg-text-tertiary/15 px-1 text-[8px] leading-none font-semibold group-hover:bg-text-tertiary/20"
                          : "-me-1 flex h-full shrink-0 items-center px-1",
                      ),
                      "aria-hidden": "true",
                      children: _,
                    })),
              (R[21] = T),
              (R[22] = _),
              (R[23] = w))
            : (w = R[23])
          let S = w
          R[24] !== d || R[25] !== T || R[26] !== m || R[27] !== S
            ? ((k = T
                ? (0, i.jsxs)(i.Fragment, {
                    children: [d, (0, i.jsx)("span", { className: "min-w-0 flex-auto truncate", children: m }), S],
                  })
                : (0, i.jsxs)("span", {
                    className: "relative start-0 bottom-0 flex h-full w-full items-center",
                    children: [
                      (0, i.jsxs)("span", {
                        className: "flex min-w-0 flex-1 items-center gap-1",
                        children: [
                          d,
                          (0, i.jsx)("span", {
                            className: "max-w-[15ch] min-w-0 grow truncate overflow-hidden text-center",
                            children: m,
                          }),
                        ],
                      }),
                      S,
                    ],
                  })),
              (R[24] = d),
              (R[25] = T),
              (R[26] = m),
              (R[27] = S),
              (R[28] = k))
            : (k = R[28])
          let D = k,
            P = T && "relative",
            U = T && u ? "align-middle" : "relative top-[-0.094rem] translate-y-0.5"
          return (
            R[29] !== P || R[30] !== U
              ? ((x = (0, o.A)("ms-1 inline-flex max-w-full min-w-0 items-center font-sans select-none", P, U)),
                (R[29] = P),
                (R[30] = U),
                (R[31] = x))
              : (x = R[31]),
            R[32] !== t || R[33] !== a || R[34] !== c || R[35] !== L || R[36] !== D || R[37] !== g || R[38] !== b
              ? ((C =
                  "href" in t
                    ? (0, i.jsx)(s.G, {
                        ref: a,
                        onConfirmation: g,
                        className: L,
                        href: t.href,
                        browserReferrerPolicy: t.browserReferrerPolicy,
                        initiator: "markdown_link_click",
                        "data-testid": b,
                        requiresConfirmation: t.requiresConfirmation,
                        showHoverActions: t.showHoverActions,
                        tooltipContent: t.tooltipContent,
                        "aria-label": c,
                        onActivate: t.onActivate,
                        onClick: t.onClick,
                        onAuxClick: t.onAuxClick,
                        onUnmodifiedClick: t.onUnmodifiedClick,
                        children: D,
                      })
                    : (0, i.jsx)("button", {
                        className: L,
                        "aria-label": c,
                        "aria-describedby": t.ariaDescribedBy,
                        "data-testid": b,
                        disabled: t.disabled && !t.focusableWhenDisabled,
                        "aria-disabled": (!!t.disabled && !!t.focusableWhenDisabled) || void 0,
                        type: "button",
                        onClick: t.disabled ? void 0 : t.onClick,
                        children: D,
                      })),
                (R[32] = t),
                (R[33] = a),
                (R[34] = c),
                (R[35] = L),
                (R[36] = D),
                (R[37] = g),
                (R[38] = b),
                (R[39] = C))
              : (C = R[39]),
            R[40] !== M || R[41] !== C
              ? ((A = (0, i.jsx)(M, { children: C })), (R[40] = M), (R[41] = C), (R[42] = A))
              : (A = R[42]),
            R[43] !== f || R[44] !== x || R[45] !== A
              ? ((I = (0, i.jsx)("span", { ref: f, className: x, children: A })),
                (R[43] = f),
                (R[44] = x),
                (R[45] = A),
                (R[46] = I))
              : (I = R[46]),
            I
          )
        },
      },
    )
  },
  ePaQ(e, t, a) {
    a.d(t, { E: () => p })
    var i = a("alUj"),
      l = a("niyd"),
      o = a("kSHG"),
      n = a("c4JK"),
      s = a("JyQW"),
      r = a("on57"),
      c = a("AApV"),
      d = a("KxMp"),
      u = a("bVeK"),
      m = a("zSQm"),
      g = a("WAdu")
    function f(e) {
      let t,
        a,
        o,
        n,
        s,
        r,
        c,
        d = (0, l.c)(24),
        { title: u, subtitle: m, notice: g, body: f, scrollBody: _, branding: p, followUp: y, actions: h } = e,
        b = void 0 !== _ && _
      d[0] !== f ? ((t = f?.includes("\n")), (d[0] = f), (d[1] = t)) : (t = d[1])
      let v = t,
        w = b ? -1 : void 0
      return (
        d[2] !== p
          ? ((a = (0, i.jsx)("div", { className: "branding-xlBboz", children: p })), (d[2] = p), (d[3] = a))
          : (a = d[3]),
        d[4] !== u
          ? ((o = (0, i.jsx)("div", { className: "title-M06RHU", children: u })), (d[4] = u), (d[5] = o))
          : (o = d[5]),
        d[6] !== m
          ? ((n = null != m && (0, i.jsx)("div", { className: "subtitle-gArrij", children: m })),
            (d[6] = m),
            (d[7] = n))
          : (n = d[7]),
        d[8] !== f || d[9] !== v || d[10] !== b || d[11] !== w || d[12] !== u
          ? ((s =
              null != f &&
              (0, i.jsx)("div", {
                className: v || b ? "multilineBody-ZwAWLW" : "body-M8UobH",
                role: "region",
                "aria-label": u,
                tabIndex: v ? 0 : w,
                children: f,
              })),
            (d[8] = f),
            (d[9] = v),
            (d[10] = b),
            (d[11] = w),
            (d[12] = u),
            (d[13] = s))
          : (s = d[13]),
        d[14] !== y
          ? ((r = null != y && (0, i.jsx)("div", { className: "followUp-otVo0x", children: y })),
            (d[14] = y),
            (d[15] = r))
          : (r = d[15]),
        d[16] !== h || d[17] !== g || d[18] !== a || d[19] !== o || d[20] !== n || d[21] !== s || d[22] !== r
          ? ((c = (0, i.jsxs)("div", { className: "content-cuuiWn", children: [a, o, n, g, s, h, r] })),
            (d[16] = h),
            (d[17] = g),
            (d[18] = a),
            (d[19] = o),
            (d[20] = n),
            (d[21] = s),
            (d[22] = r),
            (d[23] = c))
          : (c = d[23]),
        c
      )
    }
    var _ = a("Nfif")
    function p(e) {
      let t,
        a,
        o,
        r,
        d,
        u = (0, l.c)(36),
        {
          children: m,
          disabled: g,
          metadata: f,
          sourceAppId: _,
          followUp: p,
          keepOpen: b,
          openOnClick: v,
          closeOnTriggerClick: w,
          presentation: k,
          renderHoverCard: x,
          onPreviewClose: C,
        } = e,
        A = void 0 === w || w,
        [I, R] = (0, c.useState)(!1)
      if (null == f.hoverCard && null == x && "file" !== k && !v && A) {
        let e,
          t,
          a = !!b || void 0
        return (
          u[0] !== m
            ? ((e = (0, i.jsx)("span", { className: "inline-flex max-w-full", children: m })), (u[0] = m), (u[1] = e))
            : (e = u[1]),
          u[2] !== g || u[3] !== f.title || u[4] !== a || u[5] !== e
            ? ((t = (0, i.jsx)(s.m, { content: f.title, disabled: g, forceOpen: a, children: e })),
              (u[2] = g),
              (u[3] = f.title),
              (u[4] = a),
              (u[5] = e),
              (u[6] = t))
            : (t = u[6]),
          t
        )
      }
      let M = f.title
      if (null != x) {
        let e
        ;(u[7] !== p || u[8] !== f || u[9] !== k || u[10] !== x || u[11] !== _
          ? ((e = x({ metadata: f, sourceAppId: _, followUp: p, presentation: k })),
            (u[7] = p),
            (u[8] = f),
            (u[9] = k),
            (u[10] = x),
            (u[11] = _),
            (u[12] = e))
          : (e = u[12]),
          (M = e))
      } else if (null != f.hoverCard) {
        let e
        ;(u[13] !== p || u[14] !== f || u[15] !== k || u[16] !== _
          ? ((e = (0, i.jsx)(h, { metadata: f, sourceAppId: _, followUp: p, presentation: k })),
            (u[13] = p),
            (u[14] = f),
            (u[15] = k),
            (u[16] = _),
            (u[17] = e))
          : (e = u[17]),
          (M = e))
      }
      let j = !g && (b || I)
      ;(u[18] !== b || u[19] !== C
        ? ((t = (e) => {
            ;(R(e), e || b || C?.())
          }),
          (u[18] = b),
          (u[19] = C),
          (u[20] = t))
        : (t = u[20]),
        u[21] === Symbol.for("react.memo_cache_sentinel") ? ((a = () => R(!0)), (u[21] = a)) : (a = u[21]),
        u[22] !== m || u[23] !== A || u[24] !== v
          ? ((o = (0, i.jsx)(y, { openOnClick: v, closeOnTriggerClick: A, onOpen: a, children: m })),
            (u[22] = m),
            (u[23] = A),
            (u[24] = v),
            (u[25] = o))
          : (o = u[25]))
      let T = "file" === k ? 344 : 320,
        z = "file" === k ? 10 : 6
      return (
        u[26] !== M || u[27] !== f.title || u[28] !== T || u[29] !== z
          ? ((r = (0, i.jsx)(n.A.Content, {
              "aria-label": f.title,
              minWidth: "auto",
              maxWidth: T,
              align: "start",
              side: "bottom",
              sideOffset: z,
              children: M,
            })),
            (u[26] = M),
            (u[27] = f.title),
            (u[28] = T),
            (u[29] = z),
            (u[30] = r))
          : (r = u[30]),
        u[31] !== j || u[32] !== t || u[33] !== o || u[34] !== r
          ? ((d = (0, i.jsxs)(n.A, { showOnHover: !0, open: j, onOpenChange: t, children: [o, r] })),
            (u[31] = j),
            (u[32] = t),
            (u[33] = o),
            (u[34] = r),
            (u[35] = d))
          : (d = u[35]),
        d
      )
    }
    function y(e) {
      let t,
        a,
        o,
        s = (0, l.c)(10),
        { children: r, openOnClick: c, closeOnTriggerClick: d, onOpen: u } = e,
        { close: m } = (0, n.d)()
      return (
        s[0] !== m || s[1] !== d || s[2] !== u || s[3] !== c
          ? ((t = (e) => {
              ;(c && d) || (e.preventDefault(), c ? u() : m())
            }),
            (s[0] = m),
            (s[1] = d),
            (s[2] = u),
            (s[3] = c),
            (s[4] = t))
          : (t = s[4]),
        s[5] !== r
          ? ((a = (0, i.jsx)("span", {
              className: "group/mcp-source-citation inline-flex max-w-full",
              tabIndex: -1,
              children: r,
            })),
            (s[5] = r),
            (s[6] = a))
          : (a = s[6]),
        s[7] !== t || s[8] !== a
          ? ((o = (0, i.jsx)(n.A.Trigger, { onClick: t, children: a })), (s[7] = t), (s[8] = a), (s[9] = o))
          : (o = s[9]),
        o
      )
    }
    function h(e) {
      let t,
        a,
        n,
        s,
        p,
        y,
        h,
        b,
        v = (0, l.c)(53),
        { metadata: w, sourceAppId: k, followUp: x, presentation: C } = e,
        A = (0, c.useContext)(g.c)
      if (v[0] !== w.icons?.[0]) {
        let { data: e } = o.RH.safeParse(w.icons?.[0]),
          a = e?.src
        ;((t = null == a ? void 0 : (0, m.ex)(a)), (v[0] = w.icons?.[0]), (v[1] = t))
      } else t = v[1]
      let I = t
      v[2] === Symbol.for("react.memo_cache_sentinel") ? ((a = (0, i.jsx)(u.Wq_, {})), (v[2] = a)) : (a = v[2])
      let R = a
      if ("restricted" !== A) {
        if (null != w.url) {
          let e
          ;(v[3] !== w.url
            ? ((e = (0, i.jsx)(d._, { href: w.url, className: "size-4" })), (v[3] = w.url), (v[4] = e))
            : (e = v[4]),
            (R = e))
        } else if (null != I) {
          let e,
            t,
            a = null == k && "dark:brightness-0 dark:invert"
          ;(v[5] !== a
            ? ((e = (0, r.A)("size-4 shrink-0 rounded-sm object-contain", a)), (v[5] = a), (v[6] = e))
            : (e = v[6]),
            v[7] !== I || v[8] !== e
              ? ((t = (0, i.jsx)("img", {
                  alt: "",
                  className: e,
                  draggable: !1,
                  referrerPolicy: "no-referrer",
                  src: I,
                })),
                (v[7] = I),
                (v[8] = e),
                (v[9] = t))
              : (t = v[9]),
            (R = t))
        }
      }
      if ("file" === C && null != k) {
        let e,
          t,
          a = w.hoverCard?.title ?? w.title,
          l = w.hoverCard?.subtitle,
          o = w.hoverCard?.body
        return (
          v[10] !== k
            ? ((e = (0, i.jsx)(_.E, { appId: k, showName: !0, presentation: "file" })), (v[10] = k), (v[11] = e))
            : (e = v[11]),
          v[12] !== x || v[13] !== a || v[14] !== l || v[15] !== o || v[16] !== e
            ? ((t = (0, i.jsx)(f, { title: a, subtitle: l, body: o, branding: e, followUp: x })),
              (v[12] = x),
              (v[13] = a),
              (v[14] = l),
              (v[15] = o),
              (v[16] = e),
              (v[17] = t))
            : (t = v[17]),
          t
        )
      }
      if (null != k) {
        let e, t, a, l, o, n
        v[18] !== k
          ? ((e = (0, i.jsx)("div", {
              className: "flex min-w-0 items-center gap-1.5 text-xs leading-4 text-secondary",
              children: (0, i.jsx)(_.E, { appId: k, showName: !0 }),
            })),
            (v[18] = k),
            (v[19] = e))
          : (e = v[19])
        let s = w.hoverCard?.title ?? w.title
        return (
          v[20] !== s
            ? ((t = (0, i.jsx)("div", { className: "line-clamp-2 font-medium break-words", children: s })),
              (v[20] = s),
              (v[21] = t))
            : (t = v[21]),
          v[22] !== w.hoverCard
            ? ((a =
                w.hoverCard?.subtitle != null &&
                (0, i.jsx)("div", {
                  className: "line-clamp-2 break-words text-secondary",
                  children: w.hoverCard.subtitle,
                })),
              (v[22] = w.hoverCard),
              (v[23] = a))
            : (a = v[23]),
          v[24] !== w.hoverCard || v[25] !== w.title
            ? ((l =
                w.hoverCard?.body != null &&
                (0, i.jsx)("div", {
                  className: "max-h-48 min-h-0 overflow-y-auto break-words whitespace-pre-line text-secondary",
                  role: "region",
                  "aria-label": w.title,
                  tabIndex: 0,
                  children: w.hoverCard.body,
                })),
              (v[24] = w.hoverCard),
              (v[25] = w.title),
              (v[26] = l))
            : (l = v[26]),
          v[27] !== x ? ((o = null != x && (0, i.jsx)("div", { children: x })), (v[27] = x), (v[28] = o)) : (o = v[28]),
          v[29] !== e || v[30] !== t || v[31] !== a || v[32] !== l || v[33] !== o
            ? ((n = (0, i.jsxs)("div", {
                className:
                  "flex w-80 max-w-full min-w-0 flex-col gap-1.5 p-3 text-start text-sm leading-5 font-normal whitespace-normal text-default",
                children: [e, t, a, l, o],
              })),
              (v[29] = e),
              (v[30] = t),
              (v[31] = a),
              (v[32] = l),
              (v[33] = o),
              (v[34] = n))
            : (n = v[34]),
          n
        )
      }
      let M = w.hoverCard?.title ?? w.title
      return (
        v[35] !== M
          ? ((n = (0, i.jsx)("div", { className: "line-clamp-2 font-medium break-words", children: M })),
            (v[35] = M),
            (v[36] = n))
          : (n = v[36]),
        v[37] !== w.hoverCard
          ? ((s =
              w.hoverCard?.subtitle != null &&
              (0, i.jsx)("div", {
                className: "line-clamp-2 text-xs break-words text-secondary",
                children: w.hoverCard.subtitle,
              })),
            (v[37] = w.hoverCard),
            (v[38] = s))
          : (s = v[38]),
        v[39] !== n || v[40] !== s
          ? ((p = (0, i.jsxs)("div", { className: "shrink-0 pb-1", children: [n, s] })),
            (v[39] = n),
            (v[40] = s),
            (v[41] = p))
          : (p = v[41]),
        v[42] !== w.hoverCard || v[43] !== w.title
          ? ((y =
              w.hoverCard?.body != null &&
              (0, i.jsx)("div", {
                className:
                  "max-h-48 min-h-0 overflow-y-auto border-s-2 border-default ps-2 break-words whitespace-pre-wrap",
                role: "region",
                "aria-label": w.title,
                tabIndex: 0,
                children: w.hoverCard.body,
              })),
            (v[42] = w.hoverCard),
            (v[43] = w.title),
            (v[44] = y))
          : (y = v[44]),
        v[45] !== R || v[46] !== w.hoverCard?.title || v[47] !== w.title
          ? ((h =
              w.hoverCard?.title != null &&
              (0, i.jsxs)("div", {
                className: "flex min-w-0 shrink-0 items-center gap-2 text-secondary",
                children: [R, (0, i.jsx)("div", { className: "min-w-0 truncate", children: w.title })],
              })),
            (v[45] = R),
            (v[46] = w.hoverCard?.title),
            (v[47] = w.title),
            (v[48] = h))
          : (h = v[48]),
        v[49] !== p || v[50] !== y || v[51] !== h
          ? ((b = (0, i.jsxs)("div", {
              className:
                "flex min-w-0 flex-col gap-2 p-3 text-start text-sm leading-5 font-normal whitespace-normal text-default",
              children: [p, y, h],
            })),
            (v[49] = p),
            (v[50] = y),
            (v[51] = h),
            (v[52] = b))
          : (b = v[52]),
        b
      )
    }
  },
  JAYD(e, t, a) {
    var i = a("fo2r"),
      l = a("meUz"),
      o = a("OiCI"),
      n = a("Epxj"),
      s = a("OWtl")
    let r = (0, i.i1)(s.u, (e, { get: t }) => {
      let a = t(o.Sk)
      if (null == a) return !1
      let i = "string" == typeof e ? e : e.appId,
        s = t(n.qF, {
          accountId: a,
          hostId: l.iwv,
          roots: void 0,
          productContext: "string" == typeof e ? "chatgpt" : e.productContext,
        })
      return (
        !s.isPending &&
        !s.isError &&
        s.data?.some(
          ({ appIds: e, plugin: t }) =>
            e?.includes(i) && t.installed && t.enabled && "AVAILABLE" === t.availability && null == t.disabledReason,
        ) === !0
      )
    })
    a.d(t, {}, { C: r })
  },
  Nfif(e, t, a) {
    a.d(t, { E: () => y })
    var i = a("alUj"),
      l = a("niyd"),
      o = a("on57"),
      n = a("meUz"),
      s = a("AApV"),
      r = a("Uokk"),
      c = a("BQbE"),
      d = a("bVeK"),
      u = a("E6P3"),
      m = a("zSQm"),
      g = a("WAdu"),
      f = a("a6Zv"),
      _ = (e) =>
        (0, i.jsxs)("svg", {
          width: 12,
          height: 12,
          viewBox: "0 0 20 20",
          fill: "currentColor",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: [
            (0, i.jsx)("path", {
              fillRule: "evenodd",
              clipRule: "evenodd",
              d: "M14.4404 2.25293C16.3032 2.25306 17.8145 3.76317 17.8145 5.62598C17.8144 7.48871 16.3032 8.99889 14.4404 8.99902C13.7322 8.99896 13.0749 8.78025 12.5322 8.40723L8.39844 12.541C8.74099 13.0688 8.94043 13.698 8.94043 14.374C8.94035 16.2368 7.42929 17.7471 5.56641 17.7471C3.70368 17.7469 2.19344 16.2367 2.19336 14.374C2.19336 12.5112 3.70363 11.0012 5.56641 11.001C6.27216 11.001 6.92702 11.2183 7.46875 11.5889L11.6055 7.45215C11.2656 6.92567 11.0674 6.2992 11.0674 5.62598C11.0674 3.7632 12.5776 2.25311 14.4404 2.25293ZM5.56641 12.3311C4.43794 12.3312 3.52344 13.246 3.52344 14.374C3.52352 15.502 4.43799 16.4168 5.56641 16.417C6.69497 16.417 7.61027 15.5021 7.61035 14.374C7.61035 13.2459 6.69502 12.3311 5.56641 12.3311ZM14.4404 3.58301C13.312 3.58318 12.3975 4.49796 12.3975 5.62598C12.3975 6.75393 13.312 7.66877 14.4404 7.66895C15.5689 7.66881 16.4843 6.75395 16.4844 5.62598C16.4844 4.49793 15.5689 3.58314 14.4404 3.58301Z",
              fill: "currentColor",
            }),
            (0, i.jsx)("path", {
              fillRule: "evenodd",
              clipRule: "evenodd",
              d: "M14.4404 11.001C16.3032 11.0011 17.8145 12.5112 17.8145 14.374C17.8144 16.2368 16.3032 17.7469 14.4404 17.7471C12.5777 17.7469 11.0675 16.2367 11.0674 14.374C11.0674 12.5112 12.5776 11.0012 14.4404 11.001ZM14.4404 12.3311C13.312 12.3312 12.3975 13.246 12.3975 14.374C12.3975 15.502 13.312 16.4168 14.4404 16.417C15.5689 16.4169 16.4843 15.502 16.4844 14.374C16.4844 13.246 15.5689 12.3312 14.4404 12.3311Z",
              fill: "currentColor",
            }),
            (0, i.jsx)("path", {
              fillRule: "evenodd",
              clipRule: "evenodd",
              d: "M5.56641 2.25293C7.42934 2.25293 8.94043 3.76309 8.94043 5.62598C8.94035 7.48879 7.42929 8.99902 5.56641 8.99902C3.70368 8.99885 2.19344 7.48869 2.19336 5.62598C2.19336 3.7632 3.70363 2.25311 5.56641 2.25293ZM5.56641 3.58301C4.43794 3.58318 3.52344 4.49796 3.52344 5.62598C3.52352 6.75393 4.43799 7.66877 5.56641 7.66895C6.69497 7.66895 7.61027 6.75403 7.61035 5.62598C7.61035 4.49785 6.69502 3.58301 5.56641 3.58301Z",
              fill: "currentColor",
            }),
          ],
        }),
      p = a("fGf2")
    function y(e) {
      let t,
        a,
        y,
        h,
        b,
        v,
        w,
        k = (0, l.c)(21),
        { appId: x, showName: C, presentation: A } = e,
        I = void 0 !== C && C,
        R = (0, s.useContext)(g.c)
      k[0] !== x ? ((t = [x]), (k[0] = x), (k[1] = t)) : (t = k[1])
      let M = "restricted" !== R
      k[2] !== t || k[3] !== M
        ? ((a = { appIds: t, hostId: n.iwv, enabled: M }), (k[2] = t), (k[3] = M), (k[4] = a))
        : (a = k[4])
      let { data: j } = (0, c.KA)(a),
        T = j?.find((e) => e.id === x),
        z = (0, f.Y)() ? (T?.iconUrlDark ?? T?.iconUrl) : T?.iconUrl,
        E = null == z ? void 0 : (0, m.ex)(z)
      k[5] !== A
        ? ((y =
            "file" === A
              ? (0, i.jsx)("span", {
                  className: (0, o.A)(
                    p.A.connectorIcon,
                    p.A.connectorFallback,
                    "flex size-4.5 items-center justify-center text-secondary",
                  ),
                  children: (0, i.jsx)(_, { "aria-hidden": "true" }),
                })
              : (0, i.jsx)(d.Wq_, {})),
          (k[5] = A),
          (k[6] = y))
        : (y = k[6])
      let F = y
      k[7] !== F || k[8] !== R || k[9] !== A || k[10] !== E
        ? ((h =
            "restricted" !== R && null != E
              ? (0, i.jsx)(
                  u.R,
                  {
                    className: (0, o.A)("shrink-0", "file" === A ? [p.A.connectorIcon, "size-4.5"] : "size-4"),
                    alt: "",
                    src: E,
                    fallback: F,
                  },
                  E,
                )
              : F),
          (k[7] = F),
          (k[8] = R),
          (k[9] = A),
          (k[10] = E),
          (k[11] = h))
        : (h = k[11])
      let N = h
      return (
        k[12] !== N || k[13] !== A
          ? ((b = "file" === A ? (0, i.jsx)("span", { className: "size-4 shrink-0", children: N }) : N),
            (k[12] = N),
            (k[13] = A),
            (k[14] = b))
          : (b = k[14]),
        k[15] !== T?.name || k[16] !== I
          ? ((v = I && (T?.name ?? (0, i.jsx)(r.A, { id: "mcpCitation.ehrSource", defaultMessage: "EHR" }))),
            (k[15] = T?.name),
            (k[16] = I),
            (k[17] = v))
          : (v = k[17]),
        k[18] !== b || k[19] !== v
          ? ((w = (0, i.jsxs)(i.Fragment, { children: [b, v] })), (k[18] = b), (k[19] = v), (k[20] = w))
          : (w = k[20]),
        w
      )
    }
  },
  I7Ou(e, t, a) {
    var i = a("alUj"),
      l = a("niyd"),
      o = a("RNul"),
      n = a("AWNZ")
    a.d(
      t,
      {},
      {
        u: function (e) {
          let t,
            a,
            s = (0, l.c)(3),
            { children: r } = e
          return (
            s[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, i.jsx)(o.y, { className: "icon-xs shrink-0 text-secondary" })), (s[0] = t))
              : (t = s[0]),
            s[1] !== r
              ? ((a = (0, i.jsx)("div", {
                  role: "status",
                  children: (0, i.jsx)(n.ic, {
                    label: (0, i.jsxs)("span", {
                      className: "flex items-center gap-2 font-normal text-secondary",
                      children: [t, (0, i.jsx)("span", { className: "text-balance", children: r })],
                    }),
                    control: null,
                  }),
                })),
                (s[1] = r),
                (s[2] = a))
              : (a = s[2]),
            a
          )
        },
      },
    )
  },
  YufQ(e, t, a) {
    a.d(t, { $: () => v })
    var i = a("alUj"),
      l = a("niyd"),
      o = a("fo2r"),
      n = a("AApV"),
      s = a("VsZQ"),
      r = a("Uokk"),
      c = a("ygO2"),
      d = a("bVeK"),
      u = a("nzx4"),
      m = a("RNul"),
      g = a("VAbi"),
      f = a("v0Bz"),
      _ = a("qaaZ"),
      p = a("oyQi"),
      y = a("H5Qk")
    let h = {
      teams_human_robot_high_five: {
        categoryId: "people",
        label: (0, y.zR)({
          id: "teams.icons.teams_human_robot_high_five",
          defaultMessage: "Human and robot high five",
        }),
        keywords: ["teamwork", "collaboration", "robot", "ai", "high five"],
      },
      teams_round_meeting_table: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.teams_round_meeting_table", defaultMessage: "Meeting table" }),
        keywords: ["teamwork", "meeting", "table", "discussion", "collaboration"],
      },
      teams_relay_baton_handoff: {
        categoryId: "activities",
        label: (0, y.zR)({ id: "teams.icons.teams_relay_baton_handoff", defaultMessage: "Relay baton" }),
        keywords: ["teamwork", "relay", "baton", "handoff", "coordination"],
      },
      teams_penguin_huddle: {
        categoryId: "nature",
        label: (0, y.zR)({ id: "teams.icons.teams_penguin_huddle", defaultMessage: "Penguin huddle" }),
        keywords: ["teamwork", "penguin", "huddle", "community", "animal"],
      },
      teams_geese_formation: {
        categoryId: "nature",
        label: (0, y.zR)({ id: "teams.icons.teams_geese_formation", defaultMessage: "Flying geese" }),
        keywords: ["teamwork", "geese", "birds", "flight", "formation"],
      },
      teams_honeycomb_cluster: {
        categoryId: "nature",
        label: (0, y.zR)({ id: "teams.icons.teams_honeycomb_cluster", defaultMessage: "Honeycomb" }),
        keywords: ["teamwork", "honeycomb", "bees", "community", "network"],
      },
      teams_shared_knowledge_bookends: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.teams_shared_knowledge_bookends", defaultMessage: "Bookends" }),
        keywords: ["teamwork", "knowledge", "books", "library", "learning"],
      },
      teams_sticky_notes: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.teams_sticky_notes", defaultMessage: "Sticky notes" }),
        keywords: ["teamwork", "notes", "brainstorm", "ideas", "planning"],
      },
      productivity_calendar_page: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.productivity_calendar_page", defaultMessage: "Calendar" }),
        keywords: ["calendar", "schedule", "planning", "date"],
      },
      productivity_chat_message: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.productivity_chat_message", defaultMessage: "Chat message" }),
        keywords: ["chat", "message", "communication", "conversation"],
      },
      productivity_completed_task: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.productivity_completed_task", defaultMessage: "Completed task" }),
        keywords: ["task", "check", "done", "complete", "checklist"],
      },
      productivity_email_message: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.productivity_email_message", defaultMessage: "Email" }),
        keywords: ["email", "mail", "inbox", "message"],
      },
      productivity_focus_timer: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.productivity_focus_timer", defaultMessage: "Focus timer" }),
        keywords: ["focus", "timer", "time", "productivity"],
      },
      productivity_meeting_clock: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.productivity_meeting_clock", defaultMessage: "Meeting clock" }),
        keywords: ["meeting", "clock", "time", "schedule"],
      },
      productivity_notification_bell: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.productivity_notification_bell", defaultMessage: "Notification bell" }),
        keywords: ["notification", "bell", "alert", "reminder"],
      },
      productivity_presentation_board: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.productivity_presentation_board", defaultMessage: "Presentation board" }),
        keywords: ["presentation", "slides", "board", "teaching"],
      },
      productivity_project_kanban: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.productivity_project_kanban", defaultMessage: "Project board" }),
        keywords: ["project", "kanban", "board", "tasks", "planning"],
      },
      productivity_video_call_camera: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.productivity_video_call_camera", defaultMessage: "Video call" }),
        keywords: ["video", "call", "camera", "meeting"],
      },
      software_api_connector: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.software_api_connector", defaultMessage: "API connector" }),
        keywords: ["api", "connector", "integration", "software", "developer"],
      },
      software_bug: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.software_bug", defaultMessage: "Software bug" }),
        keywords: ["bug", "software", "debug", "testing", "quality"],
      },
      software_code_brackets: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.software_code_brackets", defaultMessage: "Code brackets" }),
        keywords: ["code", "brackets", "software", "developer", "engineering"],
      },
      software_release_package: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.software_release_package", defaultMessage: "Release package" }),
        keywords: ["release", "package", "shipping", "software", "delivery"],
      },
      software_server_rack: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.software_server_rack", defaultMessage: "Server rack" }),
        keywords: ["server", "infrastructure", "hosting", "backend", "software"],
      },
      software_system_gear: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.software_system_gear", defaultMessage: "System gear" }),
        keywords: ["system", "gear", "settings", "operations", "software"],
      },
      software_terminal_window: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.software_terminal_window", defaultMessage: "Terminal" }),
        keywords: ["terminal", "command", "shell", "developer", "software"],
      },
      software_version_branch: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.software_version_branch", defaultMessage: "Version branch" }),
        keywords: ["version", "branch", "git", "code", "software"],
      },
      ai_audio_transcriber: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.ai_audio_transcriber", defaultMessage: "Audio transcription" }),
        keywords: ["ai", "audio", "transcription", "speech", "recording"],
      },
      ai_automation_gear: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.ai_automation_gear", defaultMessage: "Automation gear" }),
        keywords: ["ai", "automation", "gear", "workflow", "operations"],
      },
      ai_chatbot_orb: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.ai_chatbot_orb", defaultMessage: "Chatbot" }),
        keywords: ["ai", "chatbot", "assistant", "conversation"],
      },
      ai_generated_image: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.ai_generated_image", defaultMessage: "Generated image" }),
        keywords: ["ai", "image", "generation", "picture", "art"],
      },
      ai_model_cube: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.ai_model_cube", defaultMessage: "Model cube" }),
        keywords: ["ai", "model", "cube", "machine learning"],
      },
      ai_neural_network: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.ai_neural_network", defaultMessage: "Neural network" }),
        keywords: ["ai", "neural", "network", "machine learning", "research"],
      },
      data_analytics_dashboard: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.data_analytics_dashboard", defaultMessage: "Analytics dashboard" }),
        keywords: ["analytics", "dashboard", "data", "metrics", "reporting"],
      },
      data_analytics_database: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.data_analytics_database", defaultMessage: "Database" }),
        keywords: ["database", "data", "storage", "analytics"],
      },
      data_analytics_spreadsheet: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.data_analytics_spreadsheet", defaultMessage: "Spreadsheet" }),
        keywords: ["spreadsheet", "data", "table", "analysis"],
      },
      data_analytics_pie_chart: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.data_analytics_pie_chart", defaultMessage: "Pie chart" }),
        keywords: ["pie", "chart", "data", "analytics", "proportion"],
      },
      data_analytics_scatter_plot: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.data_analytics_scatter_plot", defaultMessage: "Scatter plot" }),
        keywords: ["scatter", "plot", "data", "analytics", "research"],
      },
      data_analytics_forecast_trend: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.data_analytics_forecast_trend", defaultMessage: "Forecast trend" }),
        keywords: ["forecast", "trend", "data", "analytics", "prediction"],
      },
      data_analytics_data_magnifier: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.data_analytics_data_magnifier", defaultMessage: "Data magnifier" }),
        keywords: ["data", "magnifier", "search", "analysis", "research"],
      },
      data_analytics_business_report: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.data_analytics_business_report", defaultMessage: "Business report" }),
        keywords: ["business", "report", "data", "analytics", "results"],
      },
      design_color_wheel: {
        categoryId: "activities",
        label: (0, y.zR)({ id: "teams.icons.design_color_wheel", defaultMessage: "Color wheel" }),
        keywords: ["design", "color", "wheel", "palette", "art"],
      },
      design_color_swatches: {
        categoryId: "activities",
        label: (0, y.zR)({ id: "teams.icons.design_color_swatches", defaultMessage: "Color swatches" }),
        keywords: ["design", "color", "swatches", "palette", "branding"],
      },
      design_typography_block: {
        categoryId: "activities",
        label: (0, y.zR)({ id: "teams.icons.design_typography_block", defaultMessage: "Typography" }),
        keywords: ["design", "typography", "font", "letter", "text"],
      },
      design_vector_pen_tool: {
        categoryId: "activities",
        label: (0, y.zR)({ id: "teams.icons.design_vector_pen_tool", defaultMessage: "Vector pen" }),
        keywords: ["design", "vector", "pen", "drawing", "illustration"],
      },
      design_layer_stack: {
        categoryId: "activities",
        label: (0, y.zR)({ id: "teams.icons.design_layer_stack", defaultMessage: "Design layers" }),
        keywords: ["design", "layers", "stack", "composition"],
      },
      design_image_editing_photo_pencil: {
        categoryId: "activities",
        label: (0, y.zR)({ id: "teams.icons.design_image_editing_photo_pencil", defaultMessage: "Photo editing" }),
        keywords: ["design", "image", "photo", "editing", "pencil"],
      },
      art_craft_artist_palette: {
        categoryId: "activities",
        label: (0, y.zR)({ id: "teams.icons.art_craft_artist_palette", defaultMessage: "Artist palette" }),
        keywords: ["art", "craft", "palette", "painting", "creative"],
      },
      art_craft_colored_pencils: {
        categoryId: "activities",
        label: (0, y.zR)({ id: "teams.icons.art_craft_colored_pencils", defaultMessage: "Colored pencils" }),
        keywords: ["art", "craft", "pencils", "drawing", "creative"],
      },
      career_handshake: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.career_handshake", defaultMessage: "Handshake" }),
        keywords: ["career", "handshake", "partnership", "agreement", "teamwork"],
      },
      career_target: {
        categoryId: "activities",
        label: (0, y.zR)({ id: "teams.icons.career_target", defaultMessage: "Target" }),
        keywords: ["career", "target", "goal", "objective", "focus"],
      },
      career_project_roadmap: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.career_project_roadmap", defaultMessage: "Project roadmap" }),
        keywords: ["career", "project", "roadmap", "strategy", "planning"],
      },
      career_team_avatars: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.career_team_avatars", defaultMessage: "Team members" }),
        keywords: ["career", "team", "members", "people", "community"],
      },
      work_office_laptop: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.work_office_laptop", defaultMessage: "Laptop" }),
        keywords: ["work", "office", "laptop", "computer", "technology"],
      },
      work_office_employee_badge: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.work_office_employee_badge", defaultMessage: "Employee badge" }),
        keywords: ["work", "office", "employee", "badge", "identity"],
      },
      work_office_desk_notebook: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.work_office_desk_notebook", defaultMessage: "Desk notebook" }),
        keywords: ["work", "office", "notebook", "notes", "writing"],
      },
      work_office_work_briefcase: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.work_office_work_briefcase", defaultMessage: "Briefcase" }),
        keywords: ["work", "office", "briefcase", "business", "career"],
      },
      finance_growth_chart: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.finance_growth_chart", defaultMessage: "Growth chart" }),
        keywords: ["finance", "growth", "chart", "business", "revenue"],
      },
      security_shield: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.security_shield", defaultMessage: "Security shield" }),
        keywords: ["security", "shield", "protection", "trust", "safety"],
      },
      security_passkey: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.security_passkey", defaultMessage: "Passkey" }),
        keywords: ["security", "passkey", "key", "login", "authentication"],
      },
      security_fingerprint: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.security_fingerprint", defaultMessage: "Fingerprint" }),
        keywords: ["security", "fingerprint", "identity", "authentication"],
      },
      finance_piggy_bank: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.finance_piggy_bank", defaultMessage: "Piggy bank" }),
        keywords: ["finance", "piggy bank", "savings", "budget", "money"],
      },
      finance_stack_of_coins: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.finance_stack_of_coins", defaultMessage: "Coins" }),
        keywords: ["finance", "coins", "money", "budget", "savings"],
      },
      finance_invoice: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.finance_invoice", defaultMessage: "Invoice" }),
        keywords: ["finance", "invoice", "billing", "payment", "business"],
      },
      science_astronomy_telescope: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.science_astronomy_telescope", defaultMessage: "Telescope" }),
        keywords: ["science", "astronomy", "telescope", "space", "exploration"],
      },
      science_atom_model: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.science_atom_model", defaultMessage: "Atom" }),
        keywords: ["science", "atom", "physics", "research"],
      },
      science_dna_helix: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.science_dna_helix", defaultMessage: "DNA helix" }),
        keywords: ["science", "dna", "biology", "genetics", "research"],
      },
      science_lab_flask: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.science_lab_flask", defaultMessage: "Lab flask" }),
        keywords: ["science", "lab", "flask", "chemistry", "experiment"],
      },
      science_rocket_ship: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.science_rocket_ship", defaultMessage: "Rocket" }),
        keywords: ["science", "rocket", "space", "launch", "exploration"],
      },
      science_ringed_planet: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.science_ringed_planet", defaultMessage: "Ringed planet" }),
        keywords: ["science", "planet", "space", "saturn", "astronomy"],
      },
      science_space_satellite: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.science_space_satellite", defaultMessage: "Satellite" }),
        keywords: ["science", "satellite", "space", "orbit", "communication"],
      },
      education_microscope: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.education_microscope", defaultMessage: "Microscope" }),
        keywords: ["education", "science", "microscope", "research", "biology"],
      },
      animal_butterfly: {
        categoryId: "nature",
        label: (0, y.zR)({ id: "teams.icons.animal_butterfly", defaultMessage: "Butterfly" }),
        keywords: ["animal", "butterfly", "nature", "wings", "transformation"],
      },
      animal_dolphin: {
        categoryId: "nature",
        label: (0, y.zR)({ id: "teams.icons.animal_dolphin", defaultMessage: "Dolphin" }),
        keywords: ["animal", "dolphin", "ocean", "sea", "nature"],
      },
      animal_elephant: {
        categoryId: "nature",
        label: (0, y.zR)({ id: "teams.icons.animal_elephant", defaultMessage: "Elephant" }),
        keywords: ["animal", "elephant", "wildlife", "nature"],
      },
      animal_honey_bee: {
        categoryId: "nature",
        label: (0, y.zR)({ id: "teams.icons.animal_honey_bee", defaultMessage: "Honeybee" }),
        keywords: ["animal", "bee", "honey", "nature", "teamwork"],
      },
      animal_ladybug: {
        categoryId: "nature",
        label: (0, y.zR)({ id: "teams.icons.animal_ladybug", defaultMessage: "Ladybug" }),
        keywords: ["animal", "ladybug", "insect", "nature", "garden"],
      },
      animal_owl: {
        categoryId: "nature",
        label: (0, y.zR)({ id: "teams.icons.animal_owl", defaultMessage: "Owl" }),
        keywords: ["animal", "owl", "bird", "nature", "wisdom"],
      },
      animal_sea_turtle: {
        categoryId: "nature",
        label: (0, y.zR)({ id: "teams.icons.animal_sea_turtle", defaultMessage: "Sea turtle" }),
        keywords: ["animal", "turtle", "ocean", "sea", "nature"],
      },
      animal_tiger: {
        categoryId: "nature",
        label: (0, y.zR)({ id: "teams.icons.animal_tiger", defaultMessage: "Tiger" }),
        keywords: ["animal", "tiger", "cat", "wildlife", "nature"],
      },
      pet_cat_face: {
        categoryId: "nature",
        label: (0, y.zR)({ id: "teams.icons.pet_cat_face", defaultMessage: "Cat" }),
        keywords: ["pet", "cat", "animal", "kitten"],
      },
      pet_dog_face: {
        categoryId: "nature",
        label: (0, y.zR)({ id: "teams.icons.pet_dog_face", defaultMessage: "Dog" }),
        keywords: ["pet", "dog", "animal", "puppy"],
      },
      environment_science_recycling_loop: {
        categoryId: "nature",
        label: (0, y.zR)({ id: "teams.icons.environment_science_recycling_loop", defaultMessage: "Recycling" }),
        keywords: ["environment", "recycling", "sustainability", "reuse", "nature"],
      },
      weather_rainbow: {
        categoryId: "nature",
        label: (0, y.zR)({ id: "teams.icons.weather_rainbow", defaultMessage: "Rainbow" }),
        keywords: ["weather", "rainbow", "color", "nature"],
      },
      weather_sunny_forecast: {
        categoryId: "nature",
        label: (0, y.zR)({ id: "teams.icons.weather_sunny_forecast", defaultMessage: "Sunshine" }),
        keywords: ["weather", "sun", "sunny", "forecast", "nature"],
      },
      drink_coffee_cup: {
        categoryId: "food",
        label: (0, y.zR)({ id: "teams.icons.drink_coffee_cup", defaultMessage: "Coffee cup" }),
        keywords: ["drink", "coffee", "cup", "cafe", "break"],
      },
      entertainment_game_controller: {
        categoryId: "activities",
        label: (0, y.zR)({ id: "teams.icons.entertainment_game_controller", defaultMessage: "Game controller" }),
        keywords: ["entertainment", "game", "controller", "gaming", "play"],
      },
      entertainment_puzzle_piece: {
        categoryId: "activities",
        label: (0, y.zR)({ id: "teams.icons.entertainment_puzzle_piece", defaultMessage: "Puzzle piece" }),
        keywords: ["entertainment", "puzzle", "piece", "problem solving", "play"],
      },
      music_headphones: {
        categoryId: "activities",
        label: (0, y.zR)({ id: "teams.icons.music_headphones", defaultMessage: "Headphones" }),
        keywords: ["music", "headphones", "audio", "listening", "sound"],
      },
      music_note: {
        categoryId: "activities",
        label: (0, y.zR)({ id: "teams.icons.music_note", defaultMessage: "Music note" }),
        keywords: ["music", "note", "sound", "song"],
      },
      celebration_winner_trophy: {
        categoryId: "activities",
        label: (0, y.zR)({ id: "teams.icons.celebration_winner_trophy", defaultMessage: "Trophy" }),
        keywords: ["celebration", "trophy", "winner", "award", "success"],
      },
      celebration_confetti_popper: {
        categoryId: "activities",
        label: (0, y.zR)({ id: "teams.icons.celebration_confetti_popper", defaultMessage: "Confetti popper" }),
        keywords: ["celebration", "confetti", "party", "success", "launch"],
      },
      sport_soccer_ball: {
        categoryId: "activities",
        label: (0, y.zR)({ id: "teams.icons.sport_soccer_ball", defaultMessage: "Soccer ball" }),
        keywords: ["sport", "soccer", "football", "ball", "team"],
      },
      sport_basketball: {
        categoryId: "activities",
        label: (0, y.zR)({ id: "teams.icons.sport_basketball", defaultMessage: "Basketball" }),
        keywords: ["sport", "basketball", "ball", "team", "game"],
      },
      fitness_dumbbell: {
        categoryId: "activities",
        label: (0, y.zR)({ id: "teams.icons.fitness_dumbbell", defaultMessage: "Dumbbell" }),
        keywords: ["fitness", "dumbbell", "exercise", "strength", "health"],
      },
      place_mountain: {
        categoryId: "travel",
        label: (0, y.zR)({ id: "teams.icons.place_mountain", defaultMessage: "Mountain" }),
        keywords: ["place", "mountain", "nature", "adventure", "summit"],
      },
      travel_navigation_compass: {
        categoryId: "travel",
        label: (0, y.zR)({ id: "teams.icons.travel_navigation_compass", defaultMessage: "Compass" }),
        keywords: ["travel", "navigation", "compass", "direction", "exploration"],
      },
      travel_airplane: {
        categoryId: "travel",
        label: (0, y.zR)({ id: "teams.icons.travel_airplane", defaultMessage: "Airplane" }),
        keywords: ["travel", "airplane", "plane", "flight", "journey"],
      },
      travel_camera: {
        categoryId: "travel",
        label: (0, y.zR)({ id: "teams.icons.travel_camera", defaultMessage: "Camera" }),
        keywords: ["travel", "camera", "photography", "photo", "creative"],
      },
      education_classroom_globe: {
        categoryId: "travel",
        label: (0, y.zR)({ id: "teams.icons.education_classroom_globe", defaultMessage: "Globe" }),
        keywords: ["education", "globe", "world", "earth", "global"],
      },
      food_meal_pizza_slice: {
        categoryId: "food",
        label: (0, y.zR)({ id: "teams.icons.food_meal_pizza_slice", defaultMessage: "Pizza slice" }),
        keywords: ["food", "meal", "pizza", "lunch", "party"],
      },
    }
    var b = a("nvO1")
    function v(e) {
      let t,
        a,
        o,
        r,
        m,
        g,
        f,
        _,
        y = (0, l.c)(30),
        {
          accountId: h,
          avatar: b,
          defaultOpen: v,
          disabled: k,
          modal: x,
          onSelect: C,
          placeholder: A,
          showEditIcon: I,
          size: R,
        } = e,
        M = void 0 !== k && k,
        j = void 0 !== x && x,
        T = void 0 !== I && I,
        z = void 0 === R ? "inline" : R,
        E = (0, s.A)(),
        [F, N] = (0, n.useState)(void 0 !== v && v)
      y[0] !== E
        ? ((t = E.formatMessage({ id: "settings.teams.avatar.choose", defaultMessage: "Choose team avatar" })),
          (y[0] = E),
          (y[1] = t))
        : (t = y[1])
      let O = t,
        L = F && !M,
        S = null == A ? "ghost" : "secondary",
        D = null == A ? "large" : "extraLarge"
      ;(y[2] !== b || y[3] !== A
        ? ((a = null == b && null != A ? A : (0, i.jsx)(p.n, { avatar: b, size: "large" })),
          (y[2] = b),
          (y[3] = A),
          (y[4] = a))
        : (a = y[4]),
        y[5] !== T ? ((o = T ? (0, i.jsx)(d.Npl, {}) : null), (y[5] = T), (y[6] = o)) : (o = y[6]),
        y[7] !== M || y[8] !== O || y[9] !== z || y[10] !== a || y[11] !== o || y[12] !== S || y[13] !== D
          ? ((r = (0, i.jsx)(u.Wv, {
              asChild: !0,
              children: (0, i.jsxs)(c.$, {
                className: "self-start",
                "aria-label": O,
                color: S,
                disabled: M,
                radius: D,
                size: z,
                children: [a, o],
              }),
            })),
            (y[7] = M),
            (y[8] = O),
            (y[9] = z),
            (y[10] = a),
            (y[11] = o),
            (y[12] = S),
            (y[13] = D),
            (y[14] = r))
          : (r = y[14]))
      let P = b?.avatar_id
      return (
        y[15] !== b?.avatar_id || y[16] !== C
          ? ((m = (e) => {
              ;(e.avatar_id !== b?.avatar_id && C(e), N(!1))
            }),
            (y[15] = b?.avatar_id),
            (y[16] = C),
            (y[17] = m))
          : (m = y[17]),
        y[18] !== h || y[19] !== P || y[20] !== m
          ? ((g = (0, i.jsx)(w, { accountId: h, selectedId: P, onSelect: m })),
            (y[18] = h),
            (y[19] = P),
            (y[20] = m),
            (y[21] = g))
          : (g = y[21]),
        y[22] !== O || y[23] !== g
          ? ((f = (0, i.jsx)(u.hl, { className: "z-50 outline-hidden", "aria-label": O, unstyled: !0, children: g })),
            (y[22] = O),
            (y[23] = g),
            (y[24] = f))
          : (f = y[24]),
        y[25] !== j || y[26] !== r || y[27] !== f || y[28] !== L
          ? ((_ = (0, i.jsxs)(u.AM, { modal: j, open: L, onOpenChange: N, children: [r, f] })),
            (y[25] = j),
            (y[26] = r),
            (y[27] = f),
            (y[28] = L),
            (y[29] = _))
          : (_ = y[29]),
        _
      )
    }
    function w(e) {
      let t,
        a,
        n,
        d,
        u = (0, l.c)(15),
        { accountId: p, selectedId: y, onSelect: v } = e,
        w = (0, s.A)(),
        { data: k, error: x, refetch: C } = (0, o._U)(b.Vx, p)
      if (null == k) {
        let e
        return (
          u[0] !== x || u[1] !== C
            ? ((e = (0, i.jsx)(f.Q, {
                children: (0, i.jsx)("div", {
                  className: "flex items-center gap-2 p-2 text-sm text-secondary select-none",
                  role: "status",
                  children:
                    null == x
                      ? (0, i.jsxs)(i.Fragment, {
                          children: [
                            (0, i.jsx)(m.y, {}),
                            (0, i.jsx)(r.A, {
                              id: "settings.teams.avatar.loading",
                              defaultMessage: "Loading avatars\u2026",
                            }),
                          ],
                        })
                      : (0, i.jsxs)("div", {
                          className: "flex flex-col gap-2",
                          children: [
                            (0, i.jsx)(r.A, {
                              id: "settings.teams.avatar.loadError",
                              defaultMessage: "Couldn't load avatars",
                            }),
                            (0, i.jsx)(c.$, {
                              color: "secondary",
                              onClick: () => void C(),
                              children: (0, i.jsx)(r.A, { ..._.T.retry }),
                            }),
                          ],
                        }),
                }),
              })),
              (u[0] = x),
              (u[1] = C),
              (u[2] = e))
            : (e = u[2]),
          e
        )
      }
      if (u[3] !== k.items || u[4] !== w) {
        var A
        ;((A = k.items),
          (t = A.flatMap((e) => {
            let t = h[e.avatar_id]
            return null == t || null == e.url
              ? []
              : [
                  {
                    kind: "teamIcon",
                    value: e.avatar_id,
                    metadata: {
                      categoryId: t.categoryId,
                      label: w.formatMessage(t.label),
                      keywords: t.keywords,
                      url: e.url,
                    },
                  },
                ]
          })),
          (u[3] = k.items),
          (u[4] = w),
          (u[5] = t))
      } else t = u[5]
      return (
        u[6] !== y || u[7] !== t
          ? ((a = { teamIcons: { selectedIcon: y, choices: t } }), (u[6] = y), (u[7] = t), (u[8] = a))
          : (a = u[8]),
        u[9] !== k.items || u[10] !== v
          ? ((n = (e) => {
              if ("teamIcon" !== e.kind) return
              let t = k.items.find((t) => t.avatar_id === e.value)
              null != t && v(t)
            }),
            (u[9] = k.items),
            (u[10] = v),
            (u[11] = n))
          : (n = u[11]),
        u[12] !== a || u[13] !== n
          ? ((d = (0, i.jsx)(g.T, { capabilities: a, onSelect: n })), (u[12] = a), (u[13] = n), (u[14] = d))
          : (d = u[14]),
        d
      )
    }
  },
  rYAI(e, t, a) {
    var i = a("fo2r"),
      l = a("SPnB"),
      o = a("OFP1"),
      n = a("OWtl"),
      s = a("OMIV")
    let r = (0, i.i1)(n.u, (e, { get: t }) => {
      if (!t(s.JW, "105093358")) return null
      if (t(l.chatGptAuthenticatedAccountId$) !== e) return "unavailable"
      let { data: a, isPending: i, isError: n } = t(o.Jk, e)
      return i
        ? "loading"
        : n || a?.permissions == null
          ? "unavailable"
          : a.permissions.includes("chatgpt.workspace.team.create")
            ? null
            : "denied"
    })
    a.d(t, {}, { j: r })
  },
  hTIG(e, t, a) {
    var i = a("alUj"),
      l = a("niyd"),
      o = a("fo2r"),
      n = a("AApV"),
      s = a("Uokk"),
      r = a("VsZQ"),
      c = a("H5Qk"),
      d = a("SPnB"),
      u = a("ygO2"),
      m = a("fUne"),
      g = a("mUDD"),
      f = a("bVeK"),
      _ = a("zLIa"),
      p = a("kjQz"),
      y = a("OWtl"),
      h = a("qaaZ"),
      b = a("YufQ"),
      v = a("nvO1"),
      w = a("soaw"),
      k = a("VDGE")
    function x(e) {
      let t,
        a,
        o,
        r,
        c,
        d,
        f,
        _,
        p,
        y,
        h,
        b,
        v,
        k = (0, l.c)(55),
        {
          title: x,
          description: C,
          submitLabel: A,
          secondaryLabel: I,
          showCancel: R,
          footerLeading: M,
          danger: j,
          onSubmit: T,
          onSuccess: z,
          onClose: E,
          onSkip: F,
          secondaryAction: N,
          getErrorMessage: O,
          validationError: L,
          children: S,
          contentProps: D,
          contentOverflow: P,
          size: U,
        } = e,
        V = void 0 === R || R,
        H = void 0 === U ? "compact" : U,
        B = (0, w.a)(),
        [W, X] = (0, n.useState)(null),
        G = "pending" === W,
        q = G ? null : (L ?? W),
        K = !G
      ;(k[0] !== G || k[1] !== E
        ? ((t = (e) => {
            e || G || E()
          }),
          (k[0] = G),
          (k[1] = E),
          (k[2] = t))
        : (t = k[2]),
        k[3] !== O || k[4] !== B || k[5] !== G || k[6] !== T || k[7] !== z
          ? ((a = (e) => {
              ;(e.preventDefault(),
                e.stopPropagation(),
                G ||
                  null == T ||
                  (X("pending"),
                  T()
                    .then((e) => {
                      B() && (X(null), z(e))
                    })
                    .catch((e) => {
                      B() && X(O(e))
                    })))
            }),
            (k[3] = O),
            (k[4] = B),
            (k[5] = G),
            (k[6] = T),
            (k[7] = z),
            (k[8] = a))
          : (a = k[8]),
        k[9] !== x ? ((o = (0, i.jsx)(m.L3, { children: x })), (k[9] = x), (k[10] = o)) : (o = k[10]),
        k[11] !== C
          ? ((r = null == C ? void 0 : (0, i.jsx)(m.rr, { children: C })), (k[11] = C), (k[12] = r))
          : (r = k[12]),
        k[13] !== o || k[14] !== r
          ? ((c = (0, i.jsx)(g.OO, { children: (0, i.jsx)(g.c7, { title: o, subtitle: r }) })),
            (k[13] = o),
            (k[14] = r),
            (k[15] = c))
          : (c = k[15]),
        k[16] !== S || k[17] !== G ? ((d = S?.(G)), (k[16] = S), (k[17] = G), (k[18] = d)) : (d = k[18]),
        k[19] !== q
          ? ((f =
              null != q
                ? (0, i.jsx)(g.OO, {
                    children: (0, i.jsx)("div", {
                      className: "text-sm text-danger",
                      role: "alert",
                      children: (0, i.jsx)(s.A, { ...q }),
                    }),
                  })
                : null),
            (k[19] = q),
            (k[20] = f))
          : (f = k[20]),
        k[21] !== G || k[22] !== N ? ((_ = N?.(G)), (k[21] = G), (k[22] = N), (k[23] = _)) : (_ = k[23]),
        k[24] !== G || k[25] !== E || k[26] !== F || k[27] !== N || k[28] !== I || k[29] !== V
          ? ((p =
              (V && null == N) || null != F
                ? (0, i.jsx)(u.$, {
                    color: "secondary",
                    disabled: G,
                    onClick: F ?? E,
                    type: "button",
                    children:
                      I ??
                      (null != F
                        ? (0, i.jsx)(s.A, { id: "settings.teams.setup.members.button.skip", defaultMessage: "Skip" })
                        : (0, i.jsx)(s.A, { id: "settings.teams.dialog.cancel", defaultMessage: "Cancel" })),
                  })
                : null),
            (k[24] = G),
            (k[25] = E),
            (k[26] = F),
            (k[27] = N),
            (k[28] = I),
            (k[29] = V),
            (k[30] = p))
          : (p = k[30]))
      let Z = void 0 !== j && j ? "danger" : "primary",
        Y = null == T
      return (
        k[31] !== G || k[32] !== A || k[33] !== Z || k[34] !== Y
          ? ((y = (0, i.jsx)(u.$, { color: Z, disabled: Y, loading: G, type: "submit", children: A })),
            (k[31] = G),
            (k[32] = A),
            (k[33] = Z),
            (k[34] = Y),
            (k[35] = y))
          : (y = k[35]),
        k[36] !== M || k[37] !== _ || k[38] !== p || k[39] !== y
          ? ((h = (0, i.jsx)(g.OO, { children: (0, i.jsxs)(g.Es, { children: [M, _, p, y] }) })),
            (k[36] = M),
            (k[37] = _),
            (k[38] = p),
            (k[39] = y),
            (k[40] = h))
          : (h = k[40]),
        k[41] !== d || k[42] !== f || k[43] !== h || k[44] !== a || k[45] !== c
          ? ((b = (0, i.jsxs)(g.R4, { as: "form", onSubmit: a, children: [c, d, f, h] })),
            (k[41] = d),
            (k[42] = f),
            (k[43] = h),
            (k[44] = a),
            (k[45] = c),
            (k[46] = b))
          : (b = k[46]),
        k[47] !== P || k[48] !== D || k[49] !== G || k[50] !== H || k[51] !== b || k[52] !== K || k[53] !== t
          ? ((v = (0, i.jsx)(m.lG, {
              open: !0,
              contentOverflow: P,
              contentProps: D,
              shouldIgnoreClickOutside: G,
              showDialogClose: K,
              size: H,
              onOpenChange: t,
              children: b,
            })),
            (k[47] = P),
            (k[48] = D),
            (k[49] = G),
            (k[50] = H),
            (k[51] = b),
            (k[52] = K),
            (k[53] = t),
            (k[54] = v))
          : (v = k[54]),
        v
      )
    }
    function C(e) {
      return k.fk.hasStatus(e, 403) ? h.T.deleteForbidden : h.T.deleteError
    }
    a.d(
      t,
      {},
      {
        HU: function (e) {
          let t,
            a,
            n,
            r,
            c,
            d = (0, l.c)(15),
            { accountId: u, canDelete: m, team: g, onClose: f, onDeleted: _ } = e,
            p = (0, o.gh)(y.u)
          ;(d[0] !== g.name
            ? ((t = (0, i.jsx)(s.A, {
                id: "settings.teams.delete.title",
                defaultMessage: "Delete {teamName}?",
                values: { teamName: g.name },
              })),
              (d[0] = g.name),
              (d[1] = t))
            : (t = d[1]),
            d[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((a = (0, i.jsx)(s.A, {
                  id: "settings.teams.delete.description",
                  defaultMessage: "This team will be permanently deleted",
                })),
                (n = (0, i.jsx)(s.A, { ...h.T.delete })),
                (d[2] = a),
                (d[3] = n))
              : ((a = d[2]), (n = d[3])),
            d[4] !== u || d[5] !== m || d[6] !== _ || d[7] !== p || d[8] !== g.id
              ? ((r = m
                  ? async () => {
                      ;(await p.get(v.jo).mutateAsync({ accountId: u, teamId: g.id }), _())
                    }
                  : void 0),
                (d[4] = u),
                (d[5] = m),
                (d[6] = _),
                (d[7] = p),
                (d[8] = g.id),
                (d[9] = r))
              : (r = d[9]))
          let b = m ? void 0 : h.T.deleteForbidden
          return (
            d[10] !== f || d[11] !== t || d[12] !== r || d[13] !== b
              ? ((c = (0, i.jsx)(x, {
                  danger: !0,
                  title: t,
                  description: a,
                  submitLabel: n,
                  getErrorMessage: C,
                  onClose: f,
                  onSuccess: f,
                  onSubmit: r,
                  validationError: b,
                })),
                (d[10] = f),
                (d[11] = t),
                (d[12] = r),
                (d[13] = b),
                (d[14] = c))
              : (c = d[14]),
            c
          )
        },
        Ik: x,
        c6: function (e) {
          let t,
            a,
            u,
            m,
            w,
            C,
            A,
            I,
            R = (0, l.c)(38),
            { accountId: M, team: j, onClose: T, onSaved: z } = e,
            E = (0, o.gh)(y.u),
            F = (0, r.A)(),
            [N, O] = (0, n.useState)(j?.name ?? ""),
            [L, S] = (0, n.useState)(j?.description ?? ""),
            [D, P] = (0, n.useState)()
          R[0] !== j
            ? ((t =
                null == j
                  ? { size: "iconLarge", label: "sr-only", rows: 3, variant: "compact" }
                  : { size: "medium", variant: "default" }),
              (R[0] = j),
              (R[1] = t))
            : (t = R[1])
          let U = t,
            V = null != j
          return (
            R[2] !== j
              ? ((a =
                  null == j
                    ? (0, i.jsx)(s.A, { id: "settings.teams.create.title", defaultMessage: "Create a team" })
                    : (0, i.jsx)(s.A, { ...h.T.edit })),
                (u =
                  null == j
                    ? (0, i.jsx)(s.A, { id: "settings.teams.create.submit", defaultMessage: "Create" })
                    : (0, i.jsx)(s.A, { id: "settings.teams.edit.submit", defaultMessage: "Save changes" })),
                (m = (e) =>
                  null == j && k.fk.hasStatus(e, 403)
                    ? (0, c.zR)({
                        id: "settings.teams.create.forbidden",
                        defaultMessage: "You don't have permission to create teams in this workspace",
                      })
                    : k.fk.hasStatus(e, 409)
                      ? h.T.nameConflict
                      : k.fk.hasStatus(e, 403)
                        ? h.T.saveForbidden
                        : h.T.saveError),
                (R[2] = j),
                (R[3] = a),
                (R[4] = u),
                (R[5] = m))
              : ((a = R[3]), (u = R[4]), (m = R[5])),
            R[6] !== M || R[7] !== T || R[8] !== z || R[9] !== E
              ? ((w = (e) => {
                  E.get(d.chatGptAuthenticatedAccountId$) !== M ? T() : (T(), z?.(e))
                }),
                (R[6] = M),
                (R[7] = T),
                (R[8] = z),
                (R[9] = E),
                (R[10] = w))
              : (w = R[10]),
            R[11] !== M || R[12] !== D || R[13] !== L || R[14] !== N || R[15] !== E || R[16] !== j
              ? ((C =
                  "" === N.trim()
                    ? void 0
                    : async () => {
                        let e =
                          null == j
                            ? p.y.start(
                                "team_create",
                                {},
                                {
                                  restricted: !0,
                                  timeoutMs: 3e4,
                                  shouldEmitAnalytics: () => E.get(d.chatGptAuthenticatedAccountId$) === M,
                                },
                              )
                            : null
                        try {
                          let t = await E.get(v.jr).mutateAsync({
                            accountId: M,
                            teamId: j?.id ?? null,
                            fields: {
                              name: N.trim(),
                              description: L.trim(),
                              avatar: null == D ? void 0 : { type: D.type, avatar_id: D.avatar_id },
                            },
                          })
                          return (e?.end(), t)
                        } catch (t) {
                          throw (e?.fail("create_failed"), t)
                        }
                      }),
                (R[11] = M),
                (R[12] = D),
                (R[13] = L),
                (R[14] = N),
                (R[15] = E),
                (R[16] = j),
                (R[17] = C))
              : (C = R[17]),
            R[18] !== M ||
            R[19] !== D ||
            R[20] !== L ||
            R[21] !== U.label ||
            R[22] !== U.rows ||
            R[23] !== U.size ||
            R[24] !== U.variant ||
            R[25] !== F ||
            R[26] !== N ||
            R[27] !== j
              ? ((A = (e) =>
                  (0, i.jsxs)(i.Fragment, {
                    children: [
                      (0, i.jsx)(g.OO, {
                        spacing: "large",
                        children: (0, i.jsx)(b.$, {
                          accountId: M,
                          avatar: D ?? j?.avatar,
                          disabled: e,
                          modal: !0,
                          onSelect: P,
                          placeholder: null == j ? (0, i.jsx)(f.pYT, {}) : void 0,
                          showEditIcon: null != j,
                          size: U.size,
                        }),
                      }),
                      (0, i.jsx)(g.OO, {
                        spacing: "large",
                        children: (0, i.jsxs)("label", {
                          className: "flex flex-col gap-2 text-sm font-medium text-default",
                          children: [
                            (0, i.jsx)("span", {
                              className: U.label,
                              children: (0, i.jsx)(s.A, {
                                id: "settings.teams.create.nameLabel",
                                defaultMessage: "Name",
                              }),
                            }),
                            (0, i.jsx)(_.pd, {
                              autoFocus: !0,
                              disabled: e,
                              maxLength: 200,
                              placeholder:
                                null == j
                                  ? F.formatMessage({
                                      id: "settings.teams.create.namePlaceholder",
                                      defaultMessage: "Team name",
                                    })
                                  : void 0,
                              onChange: (e) => O(e.target.value),
                              required: !0,
                              value: N,
                            }),
                          ],
                        }),
                      }),
                      (0, i.jsx)(g.OO, {
                        spacing: "large",
                        children: (0, i.jsxs)("label", {
                          className: "flex flex-col gap-2 text-sm font-medium text-default",
                          children: [
                            (0, i.jsx)("span", {
                              className: U.label,
                              children: (0, i.jsx)(s.A, {
                                id: "settings.teams.create.descriptionLabel",
                                defaultMessage: "Description",
                              }),
                            }),
                            (0, i.jsx)(_.TM, {
                              disabled: e,
                              focusIndicator: "border",
                              maxLength: 2e3,
                              placeholder:
                                null == j
                                  ? F.formatMessage({
                                      id: "settings.teams.create.descriptionPlaceholder",
                                      defaultMessage: "Description\u2014what does your team work on?",
                                    })
                                  : void 0,
                              onChange: (e) => S(e.target.value),
                              rows: U.rows,
                              value: L,
                              variant: U.variant,
                            }),
                          ],
                        }),
                      }),
                    ],
                  })),
                (R[18] = M),
                (R[19] = D),
                (R[20] = L),
                (R[21] = U.label),
                (R[22] = U.rows),
                (R[23] = U.size),
                (R[24] = U.variant),
                (R[25] = F),
                (R[26] = N),
                (R[27] = j),
                (R[28] = A))
              : (A = R[28]),
            R[29] !== T ||
            R[30] !== V ||
            R[31] !== a ||
            R[32] !== u ||
            R[33] !== m ||
            R[34] !== w ||
            R[35] !== C ||
            R[36] !== A
              ? ((I = (0, i.jsx)(x, {
                  size: "feature",
                  showCancel: V,
                  title: a,
                  submitLabel: u,
                  getErrorMessage: m,
                  onClose: T,
                  onSuccess: w,
                  onSubmit: C,
                  children: A,
                })),
                (R[29] = T),
                (R[30] = V),
                (R[31] = a),
                (R[32] = u),
                (R[33] = m),
                (R[34] = w),
                (R[35] = C),
                (R[36] = A),
                (R[37] = I))
              : (I = R[37]),
            I
          )
        },
      },
    )
  },
  moQb(e, t, a) {
    let i = (0, a("AApV").createContext)(null)
    a.d(t, {}, { U: i })
  },
  DcsM(e, t, a) {
    let i = (0, a("xvF4").a)({
      name: "clock-light-24",
      canvas: {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        frame: { x: 0, y: 0, width: 24, height: 24 },
        inkBounds: { x: 2.25, y: 2.25, width: 19.5, height: 19.5 },
        visualBounds: { x: 2.25, y: 2.25, width: 19.5, height: 19.5 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "circular",
        bounds: { x: 2.25, y: 2.25, width: 19.5, height: 19.5 },
        center: { x: 12, y: 12 },
        insets: { top: 2.25, right: 2.25, bottom: 2.25, left: 2.25 },
        anchors: { frame: { x: 12, y: 12 }, ink: { x: 12, y: 12 }, foreground: { x: 12, y: 12 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M12 6.24375c0.4125 0 0.75 0.3375 0.75 0.75v4.8c0 0.3375-0.13125 0.65625-0.375 0.88125l-2.34375 2.3625c-0.15 0.13125-0.3375 0.20625-0.525 0.20625-0.4125 0-0.75-0.3375-0.75-0.75 0-0.1875 0.075-0.375 0.20625-0.525l2.2875-2.2875v-4.6875c0-0.4125 0.3375-0.75 0.75-0.75z" fill="currentColor"/> <path d="M12 2.25c5.38125 0 9.75 4.36875 9.75 9.75 0 5.38125-4.36875 9.75-9.75 9.75-5.38125 0-9.75-4.36875-9.75-9.75 0-5.38125 4.36875-9.75 9.75-9.75zM12 3.75c-4.55625 0-8.25 3.69375-8.25 8.25 0 4.55625 3.69375 8.25 8.25 8.25 4.55625 0 8.25-3.69375 8.25-8.25 0-4.55625-3.69375-8.25-8.25-8.25z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { p: i })
  },
}
//# sourceMappingURL=594013.9f5af10233.js.map
