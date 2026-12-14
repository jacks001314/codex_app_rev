"use strict"
;((exports.ids = [719]),
  (exports.modules = {
    80780(e, t, a) {
      let n, r, i, s
      var o = a(4482),
        l = a(28230)
      ;(a(78335), a(12190), new WeakMap(), new WeakSet())
      var c = a(95398),
        p = a(37119)
      function u() {
        try {
          return (
            "1" ===
            (0, c.execFileSync)("/usr/sbin/sysctl", ["-in", "sysctl.proc_translated"], {
              encoding: "utf8",
              env: (0, l.IHi)(process.env),
              stdio: ["ignore", "pipe", "ignore"],
            }).trim()
          )
        } catch {
          return !1
        }
      }
      async function d() {
        try {
          return (0, p.F$)()
        } catch {
          try {
            return await p.LJ.load("")
          } catch {
            return p.LJ.createDefault()
          }
        }
      }
      var f = a(26395),
        g = a(52604),
        m = a(65734),
        h = a(36572),
        w = a(96858),
        y = a(34650),
        b = a(90871),
        v = a(18705),
        k = a(89477),
        S = a(86697),
        I = a.n(S),
        x = a(68543),
        F = a(37418),
        E = a(40893),
        A = a(21832)
      let P = "ChatGPT.app",
        _ = ["com.openai.chat-sparkle-updater", "com.openai.chat-sparkle-progress"]
      function C(
        e,
        {
          applicationsDirectory: t = "/Applications",
          hasExpectedOpenAISignature: a = N,
          stopLegacyUpdater: n = D,
        } = {},
      ) {
        if (S.basename(e) !== P) return { status: "not-needed" }
        let r = S.join(t, P),
          i = S.join(t, "ChatGPT Classic.app")
        try {
          let t = k.lstatSync(r, { throwIfNoEntry: !1 })
          if (null == t) return { status: "not-needed" }
          if (!t.isDirectory() || !a(e, "com.openai.codex")) return { status: "blocked" }
          if (a(r, "com.openai.codex")) return { status: "not-needed" }
          if (
            !a(r, "com.openai.chat") ||
            null != k.lstatSync(i, { throwIfNoEntry: !1 }) ||
            !n() ||
            !a(r, "com.openai.chat")
          )
            return { status: "blocked" }
          k.renameSync(r, i)
        } catch (e) {
          return (
            (0, l.tZQ)().warning("Failed to relocate legacy ChatGPT app", {
              safe: { errorType: e instanceof Error ? e.name : typeof e },
            }),
            { status: "blocked" }
          )
        }
        return {
          status: "relocated",
          restore: () => {
            try {
              if (null != k.lstatSync(r, { throwIfNoEntry: !1 }) || null == k.lstatSync(i, { throwIfNoEntry: !1 }))
                return
              k.renameSync(i, r)
            } catch (e) {
              ;(0, l.tZQ)().warning("Failed to restore legacy ChatGPT app", {
                safe: { errorType: e instanceof Error ? e.name : typeof e },
              })
            }
          },
        }
      }
      function D() {
        if ("function" != typeof process.getuid) return !1
        let e = `gui/${process.getuid()}`,
          t = (0, c.spawnSync)("/bin/launchctl", ["print", e], { stdio: "ignore" })
        if (null != t.error || 0 !== t.status) return !1
        for (let t of _) {
          let a = `${e}/${t}`,
            n = (0, c.spawnSync)("/bin/launchctl", ["print", a], { stdio: "ignore" })
          if (null != n.error || null == n.status) return !1
          if (0 !== n.status) continue
          let r = (0, c.spawnSync)("/bin/launchctl", ["bootout", a], { stdio: "ignore" })
          if (null != r.error || 0 !== r.status) return !1
        }
        return !0
      }
      function N(e, t) {
        try {
          return (
            (0, c.execFileSync)(
              "/usr/bin/codesign",
              [
                "--verify",
                "--deep",
                "--strict",
                `-R=identifier "${t}" and anchor apple generic and certificate leaf[subject.OU] = "2DC432GLL2"`,
                e,
              ],
              { stdio: "ignore" },
            ),
            !0
          )
        } catch {
          return !1
        }
      }
      let M = (0, F.promisify)(c.execFile),
        T = E.Ikc({
          images: E.YOg(
            E.Ikc({
              "image-path": E.YjP().optional(),
              "system-entities": E.YOg(E.Ikc({ "mount-point": E.YjP().optional() }).loose()).optional(),
            }).loose(),
          ).optional(),
        }).loose(),
        O = E.Ikc({ sourceDmgPath: E.YjP() }).loose()
      function L(e) {
        if (!("moveToApplicationsFolder" in o.app)) return "unavailable"
        ;(o.app.releaseSingleInstanceLock(), e())
        try {
          let e = o.app.moveToApplicationsFolder()
          return (e || o.app.requestSingleInstanceLock(), e ? "moved" : "canceled")
        } catch (e) {
          throw (o.app.requestSingleInstanceLock(), e)
        }
      }
      function W() {
        try {
          return (k.accessSync("/Applications", k.constants.W_OK), !0)
        } catch {
          return !1
        }
      }
      async function Q(e) {
        if (!V(process.execPath, e)) return null
        let t = S.join("/Applications", S.basename(e)),
          a = S.join("/Applications", `.${S.basename(e)}.codex-installing-${process.pid}`)
        try {
          return (
            k.rmSync(a, { force: !0, recursive: !0 }),
            await M("/usr/bin/ditto", [e, a]),
            k.existsSync(t) && (await o.shell.trashItem(t)),
            k.renameSync(a, t),
            t
          )
        } catch (e) {
          return (
            (function (e) {
              try {
                k.rmSync(e, { force: !0, recursive: !0 })
              } catch (e) {
                ;(0, l.tZQ)().warning("Failed to remove staging app bundle", {
                  safe: { errorType: e instanceof Error ? e.name : typeof e },
                })
              }
            })(a),
            (0, l.tZQ)().warning("Failed to copy app bundle to Applications folder", {
              safe: { errorType: e instanceof Error ? e.name : typeof e },
            }),
            null
          )
        }
      }
      async function R(e) {
        try {
          return (o.app.releaseSingleInstanceLock(), await M("/usr/bin/open", ["-n", e]), !0)
        } catch (e) {
          return (
            (0, l.tZQ)().warning("Failed to launch installed app bundle", {
              safe: { errorType: e instanceof Error ? e.name : typeof e },
            }),
            !1
          )
        }
      }
      async function q() {
        let e,
          t = !1,
          a = new o.BrowserWindow({
            width: 420,
            height: 176,
            resizable: !1,
            maximizable: !1,
            fullscreenable: !1,
            closable: !1,
            show: !1,
            title: `Installing ${o.app.getName()}`,
            webPreferences: { contextIsolation: !0, nodeIntegration: !1, sandbox: !0, spellcheck: !1, devTools: !1 },
          }),
          n = () => {
            ;((t = !0), a.setClosable(!0))
          }
        return (
          a.setMenuBarVisibility(!1),
          a.on("close", (e) => {
            t || e.preventDefault()
          }),
          a.on("closed", () => {
            t && o.app.quit()
          }),
          a.webContents.setWindowOpenHandler(() => ({ action: "deny" })),
          a.webContents.on("will-navigate", (e) => {
            e.preventDefault()
          }),
          await a.loadURL(
            `data:text/html;charset=utf-8,${encodeURIComponent(
              ((e = JSON.stringify(o.app.getName())),
              `<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    :root {
      color-scheme: light dark;
      --accent: #0a84ff;
      --background: #f5f5f7;
      --foreground: #1d1d1f;
      --muted: #6e6e73;
      --track: rgba(0, 0, 0, 0.12);
    }

    @media (prefers-color-scheme: dark) {
      :root {
        --background: #1e1e1e;
        --foreground: #f5f5f7;
        --muted: #a1a1a6;
        --track: rgba(255, 255, 255, 0.18);
      }
    }

    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      min-height: 100vh;
      display: flex;
      align-items: center;
      background: var(--background);
      color: var(--foreground);
      font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif;
    }

    main {
      width: 100%;
      padding: 28px 32px;
    }

    h1 {
      margin: 0;
      font-size: 17px;
      font-weight: 600;
      letter-spacing: 0;
    }

    p {
      margin: 8px 0 0;
      color: var(--muted);
      font-size: 13px;
      line-height: 1.45;
    }

    .progress {
      margin-top: 22px;
      height: 4px;
      overflow: hidden;
      border-radius: 999px;
      background: var(--track);
    }

    .progress::before {
      content: "";
      display: block;
      width: 45%;
      height: 100%;
      border-radius: inherit;
      background: var(--accent);
      animation: progress 1.1s linear infinite;
    }

    body[data-status="failed"] .progress {
      display: none;
    }

    @keyframes progress {
      0% {
        transform: translateX(-110%);
      }
      100% {
        transform: translateX(245%);
      }
    }
  </style>
</head>
<body data-status="installing">
  <main>
    <div id="installer-status" role="status" aria-live="polite" aria-atomic="true">
      <h1 id="title"></h1>
      <p id="detail"></p>
    </div>
    <div class="progress" role="progressbar" aria-label="Installation progress"></div>
  </main>
  <script>
    const appName = ${e};
    const statuses = {
      installing: {
        title: "Installing " + appName,
        detail: "Moving " + appName + " to Applications\u{2026}"
      },
      failed: {
        title: "Couldn't install " + appName,
        detail: "Close this window and double-click " + appName + " again to retry, or drag it to Applications if the move keeps failing"
      },
      openFailed: {
        title: appName + " is installed",
        detail: "Open " + appName + " from the Applications folder to finish setup"
      },
      opening: {
        title: "Opening " + appName,
        detail: "Launching " + appName + " from Applications\u{2026}"
      }
    };

    window.setInstallerStatus = (status) => {
      const nextStatus = statuses[status] ?? statuses.failed;
      const liveRegion = document.getElementById("installer-status");
      const isFailure = status === "failed" || status === "openFailed";
      liveRegion.setAttribute("role", isFailure ? "alert" : "status");
      liveRegion.setAttribute("aria-live", isFailure ? "assertive" : "polite");
      document.body.dataset.status = status;
      document.getElementById("title").textContent = nextStatus.title;
      document.getElementById("detail").textContent = nextStatus.detail;
    };

    window.addEventListener("load", () => {
      window.requestAnimationFrame(() => window.setInstallerStatus("installing"));
    });
  <\/script>
</body>
</html>`),
            )}`,
          ),
          a.isDestroyed() ||
            ((function (e) {
              let t = o.screen.getCursorScreenPoint(),
                { workArea: a } = o.screen.getDisplayNearestPoint(t),
                { width: n, height: r } = e.getBounds(),
                i = a.x + Math.max(0, a.width - n),
                s = a.y + Math.max(0, a.height - r),
                l = Math.min(i, Math.max(a.x, Math.round(t.x - n / 2))),
                c = Math.min(s, Math.max(a.y, Math.round(t.y - r / 2)))
              e.setPosition(l, c, !1)
            })(a),
            a.show(),
            a.focus()),
          {
            allowClose: n,
            setStatus: async (e) => {
              a.isDestroyed() ||
                (n(), await a.webContents.executeJavaScript(`window.setInstallerStatus(${JSON.stringify(e)})`))
            },
          }
        )
      }
      function G() {
        let e = U()
        if (!k.existsSync(e)) return null
        try {
          return O.parse(JSON.parse(k.readFileSync(e, "utf8"))).sourceDmgPath
        } catch (e) {
          return (
            (0, l.tZQ)().warning("Failed to read pending app source DMG cleanup", {
              safe: { errorType: e instanceof Error ? e.name : typeof e },
            }),
            null
          )
        }
      }
      function Z(e) {
        let t = U()
        ;(k.mkdirSync(S.dirname(t), { recursive: !0 }),
          k.writeFileSync(
            t,
            `${JSON.stringify({ sourceDmgPath: e })}
`,
            "utf8",
          ))
      }
      function B() {
        k.rmSync(U(), { force: !0 })
      }
      function U() {
        return S.join(o.app.getPath("userData"), "pending-source-dmg-cleanup.json")
      }
      function j() {
        let e = (0, A.b)()
        return e.startsWith("/Volumes/")
          ? (function (e, t) {
              let a = null,
                n = ""
              for (let r of t)
                if (".dmg" === S.extname(r.imagePath).toLowerCase())
                  for (let t of r.mountPoints) V(e, t) && t.length > n.length && ((a = r), (n = t))
              return a?.imagePath ?? null
            })(e, $())
          : null
      }
      function $() {
        let e = (0, c.execFileSync)("/usr/bin/hdiutil", ["info", "-plist"]),
          t = (0, c.execFileSync)("/usr/bin/plutil", ["-convert", "json", "-o", "-", "-"], {
            encoding: "utf8",
            input: e,
          })
        return (T.parse(JSON.parse(t)).images ?? []).flatMap((e) => {
          if (null == e["image-path"]) return []
          let t = (e["system-entities"] ?? []).flatMap((e) => (null == e["mount-point"] ? [] : [e["mount-point"]]))
          return 0 === t.length ? [] : [{ imagePath: e["image-path"], mountPoints: t }]
        })
      }
      function X(e) {
        for (let t of $())
          if (S.resolve(t.imagePath) === S.resolve(e)) {
            for (let e of t.mountPoints)
              if (
                !(function (e) {
                  try {
                    return ((0, c.execFileSync)("/usr/bin/hdiutil", ["detach", e]), !0)
                  } catch {
                    return !1
                  }
                })(e)
              )
                return !1
          }
        return !0
      }
      function V(e, t) {
        let a = S.relative(t, e)
        return "" === a || (!!a && !a.startsWith("..") && !S.isAbsolute(a))
      }
      var J = a(8892),
        Y = a(44035),
        z = a(30280),
        K = (a(42419), a(149)),
        H = a(74220),
        ee = a(40767),
        et = a(62263),
        ea = a(49424),
        en = a(12842),
        er = a(77445),
        ei = a(24676),
        es = a(70484)
      let eo = { "install-update": "Install Update", "check-for-updates": "Check for Updates", quit: "Quit" }
      if (null != process.versions.electron && "function" != typeof o.app.showTaskManager)
        throw Error("Codex requires the Owl app shell; stock Electron is no longer supported.")
      let el = "darwin" === process.platform,
        {
          buildFlavor: ec,
          distributionFlavor: ep,
          sqliteMigrationProvenance: eu,
        } = ((n = o.app.isPackaged ? (0, J.c)() : J.C),
        (r = m.x.resolve(n)),
        (i = "win32" === process.platform ? m.x.getWindowsDistributionFlavor(r, n("codexWindowsPackageIdentity")) : r),
        (s = {
          appVersion: o.app.getVersion(),
          buildFlavor: r,
          buildCommit: process.env.CODEX_BUILD_COMMIT?.trim() || n("codexBuildCommit"),
        }),
        { buildFlavor: r, distributionFlavor: i, sqliteMigrationProvenance: s })
      ;((0, z.Ky)(),
        (0, ee.p)(),
        o.app.setName((0, Y.V)(ep)),
        o.app.setPath(
          "userData",
          (0, b.F)({ appDataPath: o.app.getPath("appData"), buildFlavor: ep, env: process.env }),
        ),
        "win32" === process.platform &&
          (delete process.env.CODEX_WINDOWS_REGISTERED_CORE,
          delete process.env.CODEX_WINDOWS_SANDBOX_PACKAGE_FAMILY,
          o.app.setAppUserModelId((0, h.m)(ep))))
      let ed = (0, w.Hg)({
          isMacOS: el,
          isPackaged: o.app.isPackaged,
          hasExplicitUserDataPath: !!process.env.CODEX_ELECTRON_USER_DATA_PATH?.trim(),
        }),
        ef = o.app.isPackaged && !ed,
        eg = (0, ea.Yy)()
      if (!ed || o.app.requestSingleInstanceLock({ startupTask: "startup-task" === eg })) {
        let e = (0, g.q)(ec)
        ;((e.windowsActivation = eg),
          ed &&
            o.app.on("second-instance", (t, a, n, r) => {
              ;("object" == typeof r && null != r && "startupTask" in r && !0 === r.startupTask) ||
                e.queueSecondInstanceArgs(a)
            }),
          o.app.whenReady().then(async () => {
            if (ef && (await (0, y.cK)(process.argv, v.$o))) return void o.app.exit(0)
            ;(0, f.ry)()
            let { desktopSentry: t, appUpdates: n } = e
            if (
              (await (0, et.gw)(ec),
              !(await (async function ({
                appName: e,
                environment: t,
                readProcessTranslated: a = u,
                loadNativeIntl: n = d,
                showMessageBox: r = (e) => o.dialog.showMessageBox(e),
              }) {
                if (
                  !(function (e, t = u) {
                    return !!e.isPackaged && "darwin" === e.platform && "x64" === e.arch && t()
                  })(t, a)
                )
                  return !0
                try {
                  let t = await n(),
                    a = await r({
                      type: "warning",
                      buttons: [
                        t.formatMessage({ messageId: "desktop.intelLaunchWarning.quit", defaultMessage: "Quit" }),
                        t.formatMessage({
                          messageId: "desktop.intelLaunchWarning.continue",
                          defaultMessage: "Continue Anyway",
                        }),
                      ],
                      defaultId: 0,
                      cancelId: 0,
                      noLink: !0,
                      message: t.formatMessage({
                        messageId: "desktop.intelLaunchWarning.message",
                        defaultMessage: "{appName} is running the Intel build on an Apple Silicon Mac",
                        values: { appName: e },
                      }),
                      detail: t.formatMessage({
                        messageId: "desktop.intelLaunchWarning.detail",
                        defaultMessage:
                          "This build works through Rosetta, but the Apple Silicon build launches faster and performs better. Quit now to install the Apple Silicon build, or continue with the Intel build",
                      }),
                    })
                  return 1 === a.response
                } catch (e) {
                  return (
                    (0, l.tZQ)().warning("Failed to show Intel-on-Apple-Silicon launch warning", {
                      safe: { errorName: e instanceof Error ? e.name : null },
                    }),
                    !0
                  )
                }
              })({
                appName: o.app.getName(),
                environment: { arch: process.arch, isPackaged: o.app.isPackaged, platform: process.platform },
              })))
            )
              return void o.app.quit()
            if (
              (await (async function ({
                clearPendingSourceDmgPath: e = B,
                copyAppBundleToApplicationsFolder: t = Q,
                detachSourceDmg: a = X,
                getCurrentAppBundlePath: n = A.b,
                getPendingSourceDmgPath: r = G,
                getSourceDmgPath: i = j,
                isApplicationsFolderWritable: s = W,
                isPackaged: c = o.app.isPackaged,
                openInstalledAppBundle: p = R,
                platform: u = process.platform,
                quitCurrentApp: d = () => o.app.quit(),
                relocateLegacyChatGPTApp: f = C,
                setPendingSourceDmgPath: g = Z,
                showInstallerWindow: m = q,
                sourceDmgExists: h = k.existsSync,
                trashItem: w = (e) => o.shell.trashItem(e),
                isInApplicationsFolder: y = () =>
                  (function ({ getCurrentAppBundlePath: e }) {
                    try {
                      if ("isInApplicationsFolder" in o.app) return o.app.isInApplicationsFolder()
                    } catch (e) {
                      ;(0, l.tZQ)().warning("Failed to check app Applications folder status", {
                        safe: { errorType: e instanceof Error ? e.name : typeof e },
                      })
                    }
                    try {
                      return V(e(), "/Applications")
                    } catch {
                      return !1
                    }
                  })({ getCurrentAppBundlePath: n }),
                moveAppBundleToApplicationsFolder: b = L,
              } = {}) {
                if ("darwin" !== u || !c) return !1
                if (y())
                  return (
                    await (async function ({
                      clearPendingSourceDmgPath: e,
                      detachSourceDmg: t,
                      getPendingSourceDmgPath: a,
                      sourceDmgExists: n,
                      trashItem: r,
                    }) {
                      let i = a()
                      null == i ||
                        ((await (async function ({
                          detachSourceDmg: e,
                          sourceDmgExists: t,
                          sourceDmgPath: a,
                          trashItem: n,
                        }) {
                          if (!t(a)) return !0
                          let r = !1
                          for (let t = 1; t <= 25; t += 1) {
                            try {
                              if (e(a)) {
                                r = !0
                                break
                              }
                            } catch {}
                            t < 25 && (await (0, x.setTimeout)(250))
                          }
                          if (!r) return ((0, l.tZQ)().warning("Failed to detach app source DMG after retries"), !1)
                          try {
                            return (await n(a), !0)
                          } catch (e) {
                            return (
                              (0, l.tZQ)().warning("Failed to move app source DMG to Trash", {
                                safe: { errorType: e instanceof Error ? e.name : typeof e },
                              }),
                              !1
                            )
                          }
                        })({ detachSourceDmg: t, sourceDmgExists: n, sourceDmgPath: i, trashItem: r })) &&
                          e())
                    })({
                      clearPendingSourceDmgPath: e,
                      detachSourceDmg: a,
                      getPendingSourceDmgPath: r,
                      sourceDmgExists: h,
                      trashItem: w,
                    }),
                    !1
                  )
                let v = (function (e) {
                  try {
                    return e()
                  } catch (e) {
                    return (
                      (0, l.tZQ)().warning("Failed to find app source DMG", {
                        safe: { errorType: e instanceof Error ? e.name : typeof e },
                      }),
                      null
                    )
                  }
                })(i)
                if (null == v) return !1
                let S = await m()
                !(function ({ setPendingSourceDmgPath: e, sourceDmgPath: t }) {
                  try {
                    e(t)
                  } catch (e) {
                    ;(0, l.tZQ)().warning("Failed to remember app source DMG for cleanup", {
                      safe: { errorType: e instanceof Error ? e.name : typeof e },
                    })
                  }
                })({ setPendingSourceDmgPath: g, sourceDmgPath: v })
                let I = null
                try {
                  let a = n(),
                    r = f(a)
                  switch (r.status) {
                    case "blocked":
                      return (e(), await S.setStatus("failed"), !0)
                    case "not-needed":
                      break
                    case "relocated":
                      I = r.restore
                  }
                  switch (b(S.allowClose)) {
                    case "moved":
                      return ((I = null), !0)
                    case "canceled":
                      return (e(), await S.setStatus("failed"), !0)
                  }
                  if (!s()) return (e(), await S.setStatus("failed"), !0)
                  let i = await t(a)
                  if (null == i) return (e(), await S.setStatus("failed"), !0)
                  if (((I = null), await S.setStatus("opening"), !(await p(i))))
                    return (await S.setStatus("openFailed"), !0)
                  return (d(), !0)
                } catch (t) {
                  return (
                    e(),
                    (0, l.tZQ)().warning("Failed to install app in Applications folder", {
                      safe: { errorType: t instanceof Error ? t.name : typeof t },
                    }),
                    await S.setStatus("failed"),
                    !0
                  )
                } finally {
                  I?.()
                }
              })()) ||
              !(await (0, H.An)(eu, e.waitForInteractiveLaunch))
            )
              return
            let r =
                "win32" === process.platform &&
                o.app.isPackaged &&
                null != process.resourcesPath &&
                !process.env.CODEX_CLI_PATH?.trim() &&
                "1" ===
                  (0, J.C)("codexWindowsAppContainedCore", {
                    candidates: [I().join(process.resourcesPath, "app.asar", "package.json")],
                  }),
              i = (0, es.oF)(ec),
              s = !1
            if (r || i)
              try {
                var c, p
                let e,
                  t = (0, en.w)(),
                  a = t?.getCurrentPackageFamily()
                ;(o.app.isPackaged &&
                  null == a &&
                  (0, l.tZQ)().warning("windows_runtime_framework_identity_unavailable", {
                    safe: {
                      buildFlavor: ec,
                      appVersion: o.app.getVersion(),
                      architecture: process.arch,
                      failureReason: null == t ? "native-addon-unavailable" : "no-package-identity",
                      appContainedCoreBuild: r,
                      shouldUseWindowsRuntimeFrameworks: i,
                      hasDoNotDeElevateSwitch: o.app.commandLine.hasSwitch("do-not-de-elevate"),
                    },
                  }),
                  a && r && (process.env.CODEX_WINDOWS_SANDBOX_PACKAGE_FAMILY = a))
                let n = (0, K.Aw)(await (0, K.VB)((0, l.DnS)()), (await (0, er.e)()) != null),
                  u =
                    n.core ||
                    (r &&
                      null != a &&
                      ((c = process.getSystemVersion()),
                      (p = t?.getWindowsUpdateBuildRevision() ?? null),
                      (e = Number(c.split(".")[2])) > 26200 ||
                        ((26100 === e || 26200 === e) && null != p && p >= 9278)))
                ;((s = null != a && u), (0, l.Ges)(u), (0, es.t5)(n.primary))
              } catch (e) {
                ;((0, l.Ges)(null),
                  (0, es.qG)(!1),
                  (0, l.tZQ)().warning("windows_runtime_framework_gate_hydration_failed", {
                    safe: { buildFlavor: ec, ...(0, ei.l)(e) },
                    sensitive: { error: e },
                  }))
              }
            let m = { phase: "bootstrap-import-main" }
            try {
              if (
                (await n.initialize(),
                r && s && ((0, l.OSF)(process.resourcesPath), (process.env.CODEX_WINDOWS_REGISTERED_CORE = "1")),
                r || i)
              ) {
                let e = r && s ? "app-package" : "bundled"
                ;(0, l.tZQ)().info("windows_core_runtime_launch_selected", {
                  safe: {
                    buildFlavor: ec,
                    architecture: process.arch,
                    coreGateEnabledAtStartup: s,
                    selectedRuntimeSource: e,
                  },
                })
              }
              await (0, es.et)({ buildFlavor: ec }).catch((e) => {
                ;(0, l.tZQ)().warning("windows_primary_runtime_framework_activation_failed", {
                  safe: { buildFlavor: ec, ...(0, ei.l)(e) },
                  sensitive: { error: e },
                })
              })
              let { loadMain: e } = await a.e(916).then(() => a(9319)),
                { runMainAppStartup: t } = await e()
              await t()
            } catch (a) {
              for (let e of o.BrowserWindow.getAllWindows()) e.isDestroyed() || e.destroy()
              if (
                ((0, l.tZQ)().error("Desktop bootstrap failed to start the main app", {
                  safe: m,
                  sensitive: { error: a },
                }),
                t.captureException(a, { tags: m }),
                "1" === process.env.CODEX_ELECTRON_START_IN_BACKGROUND)
              )
                return void o.app.exit(1)
              ;(await n.startUpdaterAfterStartupFailure(),
                (await e.waitForInteractiveLaunch()) &&
                  (await (async function e(t) {
                    let { appUpdates: a } = (0, g.q)(),
                      n = a.getIsUpdateReady()
                        ? ["install-update", "quit"]
                        : a.hasUpdater()
                          ? ["check-for-updates", "quit"]
                          : ["quit"],
                      r = await o.dialog.showMessageBox({
                        type: "error",
                        buttons: n.map((e) => eo[e]),
                        defaultId: 0,
                        cancelId: n.length - 1,
                        message: `${o.app.getName()} failed to start.`,
                        detail: t instanceof Error ? t.message : "The main desktop app failed during startup.",
                        noLink: !0,
                      })
                    switch (n[r.response] ?? "quit") {
                      case "install-update":
                        await a.installUpdatesIfAvailable()
                        break
                      case "check-for-updates":
                        await a.checkForUpdates()
                        break
                      case "quit":
                        o.app.quit()
                        return
                    }
                    "win32" === process.platform && (await e(t))
                  })(a)))
            }
          }))
      } else
        ((0, l.tZQ)().info("Exiting second desktop instance", {
          safe: { packaged: o.app.isPackaged, platform: process.platform },
        }),
          o.app.exit(0))
    },
    45226(e, t, a) {
      ;(a.r(t),
        a.d(
          t,
          {},
          {
            startBootstrap: function () {
              return Promise.resolve().then(() => a(80780))
            },
          },
        ))
    },
  }))
//# sourceMappingURL=early-bootstrap-719-53eb3f84c2a5ec2a.js.map
