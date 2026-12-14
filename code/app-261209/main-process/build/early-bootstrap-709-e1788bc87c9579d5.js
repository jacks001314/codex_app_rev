"use strict"
;((exports.ids = [709]),
  (exports.modules = {
    64497(e, t, a) {
      var n = a(86697),
        o = a(4482),
        r = a(29074),
        s = a(34650),
        i = a(10631)
      let l = /^--(?:permission|allow-(?:net|ipc|fs-read|fs-write|addons|child-process|worker|inspector|wasi))(?:=|$)/
      function c() {
        return "win32" === process.platform
          ? [(0, r.nQ)()]
          : [(0, r.nQ)(), (0, r.I4)(), (0, n.join)((0, r.Dn)(), "app-server-control", "app-server-control.sock")]
      }
      a.d(
        t,
        {},
        {
          V: function (e) {
            if (null == process.versions.electron) return !0
            let t = o.app.commandLine.hasSwitch(i.Q)
            if ("unrestricted" === e.kind && !t) return !0
            if ("restricted" === e.kind && t)
              return (
                (function (e) {
                  if (
                    "restricted" === e.kind &&
                    null != process.versions.electron &&
                    (process.permission?.has("net") !== !1 || !c().every((e) => process.permission?.has("ipc", e)))
                  )
                    throw Error("Owl did not activate the required Node network permissions.")
                })(e),
                !0
              )
            let a = process.argv.slice(1).filter((e) => e !== `--${i.Q}` && !l.test(e))
            return (
              "restricted" === e.kind &&
                (a.unshift(
                  `--${i.Q}`,
                  "--permission",
                  "--allow-fs-read=*",
                  "--allow-fs-write=*",
                  "--allow-addons",
                  "--allow-child-process",
                  "--allow-worker",
                  ...c().map((e) => `--allow-ipc=${e}`),
                ),
                delete process.env.NODE_OPTIONS),
              (0, s.XO)(),
              o.app.relaunch({ args: a }),
              o.app.exit(0),
              !1
            )
          },
        },
      )
    },
    99586(e, t, a) {
      var n = a(35418),
        o = a(40893)
      let r = o.Ikc({
        requirements: o
          .Ikc({
            application: o
              .Ikc({
                network: o
                  .Ikc({
                    enabled: o.zMY(),
                    domains: o.g1P(
                      o
                        .YjP()
                        .max(253)
                        .regex(/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)*[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/),
                      o.k5n(["allow", "deny"]),
                    ),
                  })
                  .nullable(),
              })
              .nullable()
              .optional(),
          })
          .nullable(),
      })
      a.d(
        t,
        {},
        {
          $o: function (e, t) {
            if ("POST" !== t) return !1
            let a = URL.parse(e)
            return (
              a?.origin === "https://ab.chatgpt.com" &&
              "/v1/initialize" === a.pathname &&
              "" === a.username &&
              "" === a.password &&
              "" === a.hash
            )
          },
          bA: function (e, t) {
            let a = r.safeParse(t)
            if (!a.success)
              throw Error(
                "Application network requirements are invalid or unavailable. Update the app server to a version that exposes application requirements.",
              )
            if (
              null != a.data.requirements &&
              void 0 === a.data.requirements.application &&
              !(null != e && (0, n.DE9)(e) && (0, n.rT6)(e, n.MjT) >= 0 && 0 > (0, n.rT6)(e, "0.154.0-alpha.1"))
            )
              throw Error("This app server did not provide application network requirements.")
            let o = a.data.requirements?.application?.network
            return o?.enabled !== !0
              ? { kind: "unrestricted" }
              : {
                  kind: "restricted",
                  allowedDomains: new Set(
                    Object.entries(o.domains)
                      .filter(([, e]) => "allow" === e)
                      .map(([e]) => e),
                  ),
                }
          },
          tS: function (e, t) {
            let a
            try {
              a = "string" == typeof t ? new URL(t) : t
            } catch {
              return !1
            }
            return (
              !!["app:", "codex-sandbox:", "data:", "blob:", "file:", "about:"].includes(a.protocol) ||
              (null != e &&
                ("unrestricted" === e.kind ||
                  (("https:" === a.protocol || "wss:" === a.protocol) &&
                    e.allowedDomains.has(a.hostname.replace(/\.$/, "")))))
            )
          },
        },
      )
    },
    93572(e, t, a) {
      a.d(
        t,
        {},
        {
          M: {
            title: {
              messageId: "desktop.workspacePolicyRecovery.title",
              defaultMessage: "Organization settings could not be loaded",
            },
            detail: {
              messageId: "desktop.workspacePolicyRecovery.detail",
              defaultMessage:
                "The app is paused until your organization settings can be loaded safely. A network connection, proxy, or firewall may be preventing access. Check your connection and try again, or sign out to use another account. If the problem continues, contact your IT administrator",
            },
            configTitle: {
              messageId: "desktop.workspacePolicyRecovery.configTitle",
              defaultMessage: "ChatGPT configuration could not be loaded",
            },
            configDetailWithLocation: {
              messageId: "desktop.workspacePolicyRecovery.configDetailWithLocation",
              defaultMessage:
                "ChatGPT cannot start until its configuration is fixed. Open the file below, fix the reported issue, save it, then choose Retry. If your organization manages this file, contact your IT administrator.{paragraphBreak}{location}{lineBreak}{detail}",
            },
            configDetailWithoutLocation: {
              messageId: "desktop.workspacePolicyRecovery.configDetailWithoutLocation",
              defaultMessage:
                "ChatGPT cannot start until its configuration is fixed. Check config.toml in the app\u2019s configuration folder for the issue below, save your changes, then choose Retry. If you cannot find the setting or your organization manages it, contact your IT administrator.{paragraphBreak}{detail}",
            },
            retry: { messageId: "desktop.workspacePolicyRecovery.retry", defaultMessage: "Retry" },
            signInTitle: {
              messageId: "desktop.managedConfig.signIn.title",
              defaultMessage: "Sign in to your organization's configuration server",
            },
            signInFailed: {
              messageId: "desktop.managedConfig.signIn.failed",
              defaultMessage: "Couldn\u2019t sign in to your organization\u2019s configuration server",
            },
            signInDetail: {
              messageId: "desktop.managedConfig.signIn.startup",
              defaultMessage: "Sign in with your browser to load the settings your organization requires.",
            },
            signIn: { messageId: "desktop.managedConfig.signIn.button", defaultMessage: "Sign in" },
            signOut: { messageId: "desktop.workspacePolicyRecovery.signOut", defaultMessage: "Sign out" },
            quit: { messageId: "desktop.workspacePolicyRecovery.quit", defaultMessage: "Quit" },
          },
        },
      )
    },
    86620(e, t, a) {
      a.d(t, { E: () => b, initializeNodeNetworkPermissions: () => E })
      var n = a(42524),
        o = a(86697),
        r = a(4482),
        s = a(29074),
        i = a(67726),
        l = a(75211),
        c = a(15248),
        u = a(66439),
        d = a(7045),
        p = a(83463),
        f = a(40893),
        g = a(37119),
        m = a(93572)
      let h = { kind: "configServer" },
        w = f.Ikc({ target: f.Ikc({ kind: f.euz("configServer") }), status: f.euz("started"), authUrl: f.OZ5() }),
        y = f.Ikc({ prompt: f.chJ() })
      async function k(e) {
        let t = e.session,
          a = null != t
        delete e.session
        let n = "initial",
          s = () => t?.close()
        r.app.once("before-quit", s)
        try {
          for (
            await r.app.whenReady(), await (0, g.dh)((0, o.join)(r.app.getAppPath(), ".."));
            await (async function (e) {
              let t = (0, g.F$)(),
                { response: a } = await r.dialog.showMessageBox({
                  type: "initial" === e ? "info" : "warning",
                  message: t.formatMessage("initial" === e ? m.M.signInTitle : m.M.signInFailed),
                  detail: t.formatMessage(m.M.signInDetail),
                  buttons: [t.formatMessage("initial" === e ? m.M.signIn : m.M.retry), t.formatMessage(m.M.quit)],
                  defaultId: 0,
                  cancelId: 1,
                  noLink: !0,
                })
              return 0 === a
            })(n);
          ) {
            let o = setTimeout(s, 3e5)
            try {
              return (
                (t = t ?? e.openOAuth()),
                await (async function (e) {
                  let t = (0, p.u)(),
                    a = !1,
                    n = e.subscribe((n, o) => {
                      if ("account/gatewayOAuth/changed" !== n || a || e.signal.aborted) return
                      let s = w.safeParse(o)
                      s.success &&
                        ((a = !0),
                        (async function (e) {
                          let t = new URL(e),
                            a =
                              "localhost" === t.hostname ||
                              "[::1]" === t.hostname ||
                              (4 === (0, d.isIP)(t.hostname) && t.hostname.startsWith("127."))
                          if (t.username || t.password || !("https:" === t.protocol || ("http:" === t.protocol && a)))
                            throw Error("Invalid configuration server sign-in URL")
                          await r.shell.openExternal(t.href)
                        })(s.data.authUrl).catch(t.reject))
                    })
                  try {
                    let a = await Promise.race([e.request("account/gatewayOAuth/login", { target: h }), t.promise])
                    y.parse(a)
                  } catch (t) {
                    throw (e.signal.aborted || (await e.request("account/gatewayOAuth/cancel").catch(() => {})), t)
                  } finally {
                    n()
                  }
                })(t),
                a && (e.session = t),
                "retry"
              )
            } catch {
              ;(s(), (t = void 0), (n = "retry"))
            } finally {
              clearTimeout(o)
            }
          }
          return "quit"
        } finally {
          ;(r.app.removeListener("before-quit", s), e.session || s())
        }
      }
      var v = a(64497),
        I = a(99586)
      let P = null
      function b() {
        return P
      }
      async function E() {
        ;((P = null),
          await (0, u.z1)(),
          null != process.env.CODEX_HOME && (process.env.CODEX_HOME = (0, o.resolve)(process.env.CODEX_HOME)))
        let e = !1,
          t = !1,
          d = !1,
          p = 0,
          f = null,
          g = null
        for (;;) {
          p += 1
          let u = "home-creation"
          try {
            ;(t ||
              ("win32" === process.platform && r.app.isPackaged
                ? await (async function () {
                    let e = (0, s.Dn)()
                    if ((await (0, n.mkdir)(e, { recursive: !0 })) !== void 0)
                      try {
                        await (0, n.writeFile)((0, o.join)(e, ".desktop-created"), "", { flag: "wx" })
                      } catch (e) {
                        if (e instanceof Error && "code" in e && "EEXIST" === e.code) return
                        ;(0, s.getLogger)().warning("Failed to record Windows desktop home ownership", {
                          safe: {},
                          sensitive: { error: e },
                        })
                      }
                  })()
                : await (0, n.mkdir)((0, s.Dn)(), { recursive: !0 }),
              (t = !0)),
              (u = "preparation"),
              (g =
                g ??
                Promise.resolve()
                  .then(() =>
                    (0, s.NU)(
                      {
                        hostConfig: l.a,
                        spawnInsideWsl: !1,
                        repoRoot: (0, o.join)(r.app.getAppPath(), ".."),
                        resourcesPath: (0, i.b)({
                          isPackaged: r.app.isPackaged,
                          env: process.env,
                          resourcesPath: process.resourcesPath,
                        }),
                      },
                      r.app.getVersion(),
                    ),
                  )
                  .catch((e) => {
                    throw ((g = null), e)
                  })))
            let a = await (async function (e) {
              let t,
                a = performance.now()
              try {
                let n = await Promise.race([
                  e,
                  new Promise((e, a) => {
                    t = setTimeout(() => {
                      a(new s.kK("timeout"))
                    }, 12e4)
                  }),
                ])
                if (performance.now() - a >= 12e4) throw new s.kK("timeout")
                return n
              } finally {
                clearTimeout(t)
              }
            })(g)
            ;((u = "policy-read"), (f = f ?? performance.now() + 6e4), (d = d || e))
            let { appServerVersion: c, response: p } = await (0, s.oZ)(a, {
              signOut: e,
              timeoutMs: Math.max(1, Math.min(3e4, f - performance.now())),
            })
            u = "policy-validation"
            let m = (0, I.bA)(c, p)
            if (((u = "node-permissions"), !(0, v.V)(m))) return !1
            return ((P = m), !0)
          } catch (m) {
            if (null != g && m instanceof s.kK && "config-server-login" === m.reason) {
              if ("quit" === (await g.then(k))) return (r.app.exit(0), !1)
              ;((e = !1), (f = null), (p = 0))
              continue
            }
            if (!d && (0, c.R)(m)) {
              ;((e = !0), (p = 0), (f = null))
              continue
            }
            let t = m instanceof s.kK ? m.reason : u,
              n = 1e3 * 2 ** (p - 1),
              o =
                "policy-read" === u &&
                null != f &&
                !e &&
                m instanceof s.kK &&
                m.retryable &&
                p < 3 &&
                performance.now() + n < f
            if (
              ((0, s.getLogger)().warning("Desktop startup policy read failed", {
                safe: { reason: t, phase: u, attempt: p, retrying: o },
              }),
              o)
            ) {
              await new Promise((e) => setTimeout(e, n))
              continue
            }
            let { showStartupRecoveryDialog: i } = await a.e(113).then(() => a(87496)),
              l = await i(m instanceof s.UX ? m.configError : null)
            if ("quit" === l) return (r.app.exit(0), !1)
            ;((e = "sign-out" === l), (p = 0), (f = null), "preparation" !== u && (g = null))
          }
        }
      }
    },
    67726(e, t, a) {
      let n = "CODEX_ELECTRON_RESOURCES_PATH"
      a.d(
        t,
        {},
        {
          Z: n,
          b: function ({ env: e, isPackaged: t, resourcesPath: a }) {
            return t ? a : e[n]?.trim() || a
          },
        },
      )
    },
    75211(e, t, a) {
      a.d(t, {}, { a: { id: "local", display_name: "Local", kind: "local" } })
    },
    37119(e, t, a) {
      var n = a(42524),
        o = a(86697),
        r = a(4482),
        s = a(35418),
        i = a(40893)
      let l = i.g1P(i.YjP(), i.YjP()),
        c = null,
        u = 0,
        d = new Set()
      class p {
        messages
        constructor(e) {
          this.messages = e
        }
        static async load(e, t = r.app.getLocale(), a) {
          let i = t.trim().replace(/_/g, "-"),
            [c, u] = i.toLowerCase().split("-"),
            d = null == u ? c : `${c}-${u.toUpperCase()}`,
            f = c ? new Intl.Locale(c).maximize().region : void 0,
            g =
              a ??
              (r.app.isPackaged
                ? (0, o.join)(r.app.getAppPath(), "native-menu-locales")
                : (0, o.join)(e, "webview", "src", "locales")),
            m = Array.from(
              new Set((0, s.N$8)(i) ? [s.eeL] : [i, d, ...(0, s.bS0)(i), null == f ? void 0 : `${c}-${f}`, c]),
            )
              .filter((e) => null != e)
              .map((e) => (0, o.join)(g, `${e}.json`))
          return new p(
            (
              await Promise.all(
                m.map(async (e) => {
                  try {
                    return l.parse(JSON.parse(await (0, n.readFile)(e, "utf-8")))
                  } catch (e) {
                    if (e instanceof Error && "code" in e && "ENOENT" === e.code) return null
                    throw e
                  }
                }),
              )
            ).find((e) => null != e) ?? null,
          )
        }
        static createDefault() {
          return new p(null)
        }
        replaceMessagesFrom(e) {
          this.messages = e.messages
        }
        formatMessage({ messageId: e, defaultMessage: t, values: a }) {
          return (this.messages?.[e] ?? t).replace(/\{(\w+)\}/g, (e, t) => a?.[t] ?? e)
        }
      }
      a.d(
        t,
        {},
        {
          F$: function () {
            if (null == c) throw Error("NativeIntl has not been configured.")
            return c.nativeIntl
          },
          LJ: p,
          dh: async function (e, t, a) {
            let n = ++u,
              o = t
            try {
              if (((o = o ?? r.app.getLocale()), c?.repoRoot === e && c.locale === o)) return
              let t = await p.load(e, o, a)
              if (n !== u) return
              let s = c?.nativeIntl
              ;(s?.replaceMessagesFrom(t), (c = { repoRoot: e, locale: o, nativeIntl: s ?? t }))
            } catch {
              if (n !== u) return
              let e = p.createDefault(),
                t = c?.nativeIntl
              ;(t?.replaceMessagesFrom(e), (c = { repoRoot: null, locale: o ?? "en", nativeIntl: t ?? e }))
            }
            for (let e of d) e()
          },
          fN: function () {
            return c?.locale ?? r.app.getLocale()
          },
        },
      )
    },
    15248(e, t, a) {
      var n = a(35418),
        o = a(29074),
        r = a(40893)
      let s = new Set(
          [
            "Your access token could not be refreshed because your refresh token has expired. Please log out and sign in again.",
            "Your access token could not be refreshed because your refresh token was already used. Please log out and sign in again.",
            "Your access token could not be refreshed because your refresh token was revoked. Please log out and sign in again.",
            "Your access token could not be refreshed. Please log out and sign in again.",
          ].map((e) => `failed to read configuration layers: ${e}`),
        ),
        i = r.Ikc({ message: r.YjP() })
      a.d(
        t,
        {},
        {
          R: function e(t) {
            let a = i.safeParse(t)
            return (
              (0, n.sQ3)(t) ||
              (t instanceof o.kK && "auth" === t.reason) ||
              (a.success && s.has(a.data.message)) ||
              (t instanceof Error && null != t.cause && e(t.cause))
            )
          },
        },
      )
    },
    66439(e, t, a) {
      let n, o
      a.d(t, { z1: () => f, Yq: () => m, hq: () => g })
      var r = a(86697),
        s = a(4482),
        i = a(29074)
      let l = new Set([
          "INIT_CWD",
          "npm_command",
          "npm_execpath",
          "npm_node_execpath",
          "PNPM_PACKAGE_NAME",
          "PNPM_SCRIPT_SRC_DIR",
        ]),
        c = ["npm_config_", "npm_lifecycle_", "npm_package_"]
      function u(e) {
        for (let t of Object.keys(e)) {
          let a = t.toLowerCase()
          ;(l.has(t) || c.some((e) => a.startsWith(e))) && delete e[t]
        }
      }
      let d = process.env.CODEX_ELECTRON_USER_DATA_PATH?.trim() ? process.env.CODEX_HOME : void 0,
        p = new Set()
      function f() {
        return m({ retryFailed: !1 })
      }
      function g(e) {
        let t = { ...process.env },
          a = () => {
            let a = { ...process.env },
              n = {}
            for (let e of new Set([...Object.keys(t), ...Object.keys(a)])) t[e] !== a[e] && (n[e] = a[e] ?? null)
            ;((t = a), Object.keys(n).length > 0 && e(n))
          }
        return (
          p.add(a),
          () => {
            p.delete(a)
          }
        )
      }
      async function m({ caller: e = "startup", retryFailed: t = !0, timeoutMs: a = 5e3 } = {}) {
        if (null != o && ("loaded" === o.status || !t)) return { ...o, caller: e, resultSource: "cache" }
        if (null != n && n.timeoutMs >= a) return { ...(await n.promise), caller: e }
        let l = {
          timeoutMs: a,
          promise: (async function (e, t) {
            var a
            let n,
              o,
              l = Date.now()
            s.app.isPackaged || (u(process.env), p.forEach((e) => e()))
            let c = await ((a = t),
            (o = new AbortController()),
            Promise.race([
              (0, i.MN)({ interactive: !0, extraEnv: { [i.$z]: "1" }, signal: o.signal }).then(
                (e) => ({ status: "loaded", userEnv: e }),
                (e) => ({ status: "failed", detail: e instanceof Error ? e.message : String(e) }),
              ),
              new Promise((e) => {
                n = setTimeout(() => {
                  ;(o.abort(), e({ status: "timed_out", detail: `Timed out after ${a}ms.` }))
                }, a).unref()
              }),
            ]).finally(() => clearTimeout(n)))
            "loaded" === c.status &&
              ((function (e) {
                for (let [t, a] of Object.entries(e))
                  "CODEX_ACCESS_TOKEN" !== ("win32" === process.platform ? t.toUpperCase() : t) && (process.env[t] = a)
                null != d && (process.env.CODEX_HOME = d)
              })(c.userEnv),
              s.app.isPackaged || u(process.env),
              p.forEach((e) => e()))
            let f = process.env.PATH ?? null,
              g = {
                caller: e,
                durationMs: Date.now() - l,
                pathEntryCount: f ? f.split(r.delimiter).length : 0,
                resultSource: "load",
                timeoutMs: t,
              },
              { status: m } = c
            if ("loaded" === m) return { ...g, status: m, path: f }
            let { detail: h } = c
            return (
              (0, i.getLogger)().warning("Failed to load shell env", {
                safe: { ...g, status: m },
                sensitive: { detail: h, path: f },
              }),
              { ...g, status: m, path: f, detail: h }
            )
          })(e, a),
        }
        n = l
        try {
          var c
          let e = await l.promise
          return ((c = e), ("loaded" === c.status || o?.status !== "loaded") && (o = c), e)
        } finally {
          n === l && (n = void 0)
        }
      }
    },
  }))
//# sourceMappingURL=early-bootstrap-709-e1788bc87c9579d5.js.map
