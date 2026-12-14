"use strict"
;((exports.ids = [862]),
  (exports.modules = {
    9037(e, t, n) {
      let i
      n.d(t, { createOpenInWorkerDependencies: () => ti })
      var r = n(5398),
        o = n(9477),
        s = n(2524),
        l = n(2228),
        a = n(6697),
        c = n.n(a),
        u = n(7418),
        p = n(7036)
      let d = (0, u.promisify)(r.execFile)
      var f = n(5822),
        m = n(9204),
        g = n(411)
      let h = g.Ikc({ iconSmallForAppPath: g.IeY((e) => "function" == typeof e) }),
        w = new Map(),
        b = (0, f.createRequire)(__filename),
        x = (0, m.$C)("windows-native-app-icon")
      var y = n(3127),
        v = n(5656)
      function k(e) {
        return e.startsWith("apps/") ? `/${e}` : e
      }
      var S = n(2055)
      let D = "win32" === process.platform
      function A(...e) {
        for (let [t, n] of e.entries()) {
          let i = S.K.resolve(n)
          if (null != i && (0, o.existsSync)(i)) return D && t > 0 ? (C(e.slice(0, t)) ?? i) : i
        }
        return D ? C(e) : null
      }
      function P(e, t, n) {
        return new Promise((i, o) => {
          var s, l, a
          let c = (0, p.I)(n?.env ?? process.env),
            u =
              ((s = process.platform),
              (l = S.K.resolve(e, { env: c }) ?? e),
              (a = process.env.ComSpec),
              "win32" === s && /\.(cmd|bat)$/i.test(l)
                ? { command: a ?? "cmd.exe", args: ["/d", "/s", "/c", l, ...t] }
                : { command: l, args: t }),
            d = (0, r.spawn)(u.command, u.args, {
              stdio: n?.stdin == null ? "ignore" : ["pipe", "ignore", "ignore"],
              env: c,
            })
          ;(d.on("error", o),
            d.stdin?.on("error", o),
            d.stdin?.end(n?.stdin),
            d.on("close", (n) => {
              n ? o(Error(`${e} exited with code ${n ?? "unknown"} (${t.join(" ")})`)) : i()
            }))
        })
      }
      function C(e) {
        let t = (0, r.spawnSync)("where.exe", e, { windowsHide: !0, encoding: "utf8", env: (0, p.I)(process.env) })
        return 0 !== t.status || "string" != typeof t.stdout
          ? null
          : (t.stdout
              .split(/\r?\n/)
              .map((e) => e.trim())
              .find((e) => e.length > 0) ?? null)
      }
      function j(e, t) {
        if ("win32" !== t) return c().posix.isAbsolute(e)
        let n = c().win32.parse(e).root
        return c().win32.isAbsolute(e) && (n.includes(":") || n.startsWith("\\\\"))
      }
      g.YjP().regex(/^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/)
      let _ = "/Applications",
        $ = (0, a.join)((0, l.homedir)(), "Applications"),
        E = [_, $]
      function I(e) {
        return e.startsWith(`${_}/`) ? [e, (0, a.join)($, e.slice(`${_}/`.length))] : [e]
      }
      function T(e) {
        if ("darwin" !== process.platform) return null
        for (let t of e) for (let e of I(t)) if ((0, o.existsSync)(e)) return e
        return null
      }
      function L(e, t) {
        return O(e, "Contents", "MacOS", t)
      }
      function O(e, ...t) {
        if ("darwin" !== process.platform) return null
        let n = e.toLowerCase()
        for (let e of E) {
          let i
          try {
            i = (0, o.readdirSync)(e)
          } catch {
            continue
          }
          for (let r of i) {
            let i = r.toLowerCase()
            if (!i.startsWith(n) || !i.endsWith(".app")) continue
            let s = (0, a.join)(e, r, ...t)
            if ((0, o.existsSync)(s)) return s
          }
        }
        return null
      }
      let M = process.env.LOCALAPPDATA ?? (0, a.join)((0, l.homedir)(), "AppData", "Local"),
        N = [(0, a.join)(M, "Programs"), process.env.ProgramFiles, process.env["ProgramFiles(x86)"]].flatMap((e) =>
          e ? [e] : [],
        ),
        R = (0, a.join)(M, "Microsoft", "WindowsApps"),
        W = [
          process.env.APPDATA
            ? (0, a.join)(process.env.APPDATA, "Microsoft", "Windows", "Start Menu", "Programs")
            : null,
          process.env.ProgramData
            ? (0, a.join)(process.env.ProgramData, "Microsoft", "Windows", "Start Menu", "Programs")
            : null,
        ].flatMap((e) => (e ? [e] : [])),
        F = (e) =>
          null != process.env[e]
            ? (0, a.join)(process.env[e], "Microsoft Visual Studio", "Installer", "vswhere.exe")
            : null,
        B = [F("ProgramFiles(x86)"), F("ProgramFiles")].flatMap((e) => (e ? [e] : []))
      function G(e) {
        var t
        return ((t = e), N.flatMap((e) => t.map((t) => (0, a.join)(e, ...t)))).find(o.existsSync) ?? null
      }
      function H(e) {
        if (!(0, o.existsSync)(e)) return null
        if ((0, a.extname)(e)) return e
        for (let t of [".cmd", ".bat", ".exe"]) {
          let n = `${e}${t}`
          if ((0, o.existsSync)(n)) return n
        }
        return e
      }
      function z(e, t) {
        let n = (0, a.dirname)(e)
        if ("bin" === (0, a.basename)(n).toLowerCase()) {
          let e = (0, a.join)((0, a.dirname)(n), t)
          if ((0, o.existsSync)(e)) return e
        }
        let i = (0, a.join)(n, t)
        return (0, o.existsSync)(i) ? i : null
      }
      function U(e) {
        return H((0, a.join)(R, e))
      }
      function V({ pathCommand: e, executableName: t, installDirName: n }) {
        if (e) {
          let n = H(e)
          if (n) return z(n, t) ?? ((0, a.basename)(n).toLowerCase() === t.toLowerCase() ? n : null)
        }
        return G([[n, t]])
      }
      function Z(e) {
        let t = new Set(e.map((e) => e.toLowerCase()))
        for (let e of W) {
          let n = (function e(t, n) {
            if (!(0, o.existsSync)(t)) return null
            for (let i of (0, o.readdirSync)(t, { withFileTypes: !0 })) {
              let r = (0, a.join)(t, i.name)
              if (i.isFile() && n.has(i.name.toLowerCase())) return r
              if (!i.isDirectory()) continue
              let o = e(r, n)
              if (o) return o
            }
            return null
          })(e, t)
          if (n) return n
        }
        return null
      }
      ;(0, u.promisify)(r.execFile)
      let X = null
      function J(e) {
        if (null == A("gio")) return null
        let t = (function () {
          let e,
            t,
            n,
            [i, ...r] =
              ((t =
                null != (e = process.env.XDG_DATA_HOME) && (0, a.isAbsolute)(e)
                  ? e
                  : (0, a.join)((0, l.homedir)(), ".local", "share")),
              [
                t,
                ...(null == (n = process.env.XDG_DATA_DIRS) || 0 === n.length
                  ? ["/usr/local/share", "/usr/share"]
                  : n.split(":").filter(a.isAbsolute)),
              ]),
            s = Array.from(
              new Set(
                [
                  i,
                  (0, a.join)((0, l.homedir)(), ".local", "share", "flatpak", "exports", "share"),
                  ...r,
                  "/var/lib/flatpak/exports/share",
                  "/var/lib/snapd/desktop",
                ].map((e) => (0, a.join)(e, "applications")),
              ),
            ),
            c = (process.env.XDG_CURRENT_DESKTOP ?? "").split(":").filter((e) => e.length > 0),
            u = JSON.stringify([s, c])
          if (X?.key === u && X.expiresAt > Date.now()) return X.entries
          let p = new Map()
          for (let e of s)
            !(function e(t, n, i, r) {
              let s
              try {
                s = (0, o.readdirSync)(i, { withFileTypes: !0 })
              } catch {
                return
              }
              for (let l of s) {
                let s = (0, a.join)(i, l.name)
                if (l.isDirectory()) {
                  e(t, n, s, r)
                  continue
                }
                if (".desktop" !== (0, a.extname)(l.name)) continue
                if (l.isSymbolicLink())
                  try {
                    if (!(0, o.statSync)(s).isFile()) continue
                  } catch {
                    continue
                  }
                else if (!l.isFile()) continue
                let c = (0, a.relative)(n, s).split(a.sep).join("-")
                t.has(c) ||
                  t.set(
                    c,
                    (function (e, t, n) {
                      let i
                      try {
                        i = (0, o.readFileSync)(e, "utf8")
                      } catch {
                        return null
                      }
                      let r = new Map(
                          (function* (e, t) {
                            let n = !1
                            for (let i of e.split(/\r?\n/u)) {
                              let e = i.trim()
                              if (e.startsWith("[") && e.endsWith("]")) {
                                n = e === t
                                continue
                              }
                              if (!n || e.startsWith("#")) continue
                              let r = e.indexOf("=")
                              r > 0 && (yield [e.slice(0, r).trim(), e.slice(r + 1).trim()])
                            }
                          })(i, "[Desktop Entry]"),
                        ),
                        s = r.get("Exec")
                      if (
                        "true" === r.get("Hidden") ||
                        "Application" !== r.get("Type") ||
                        (!s && "true" !== r.get("DBusActivatable"))
                      )
                        return null
                      let l = r.get("OnlyShowIn")?.split(";").filter(Boolean),
                        c = r.get("NotShowIn")?.split(";").filter(Boolean),
                        u = null == l
                      for (let e of n) {
                        if (l?.includes(e)) {
                          u = !0
                          break
                        }
                        if (c?.includes(e)) {
                          u = !1
                          break
                        }
                      }
                      if (!u) return null
                      let p = r.get("TryExec")
                      return p &&
                        !(function (e) {
                          if (!(0, a.isAbsolute)(e)) return null != A(e)
                          try {
                            return ((0, o.accessSync)(e, o.constants.X_OK), !0)
                          } catch {
                            return !1
                          }
                        })(p)
                        ? null
                        : {
                            desktopId: t,
                            desktopPath: e,
                            displayName: r.get("Name") ?? t.slice(0, -8),
                            executableIdentity: s ?? null,
                            icon: r.get("Icon") ?? null,
                          }
                    })(s, c, r),
                  )
              }
            })(p, e, e, c)
          return ((X = { entries: p, expiresAt: Date.now() + 1e3, key: u }), p)
        })()
        for (let n of e) {
          let e = t.get(n)
          if (null != e) return e.desktopPath
        }
        return null
      }
      var K = n(8778),
        Y = n(5778)
      n(8335)
      let q = g.Ikc({
        sshAlias: g.YjP().nullable(),
        sshHost: g.YjP(),
        sshPort: g.aig().nullable(),
        identity: g.YjP().nullable(),
      })
      function Q(e) {
        let t = q.safeParse(e.ssh_websocket_v0)
        return t.success ? t.data : null
      }
      function ee(e) {
        let t = e.trim()
        return t.split(/[:/]/).at(-1)?.trim() || t
      }
      function et(e) {
        return e?.sshAlias?.trim() || null
      }
      function en(e) {
        return e.at(-1)?.trim() || null
      }
      function ei(e, t) {
        var n
        let i,
          r,
          o,
          s =
            ((r = (i = (n = e).lastIndexOf("@")) >= 0 ? n.slice(0, i + 1) : ""),
            !(o = i >= 0 ? n.slice(i + 1) : n).includes(":") || o.startsWith("[") ? n : `${r}[${o}]`)
        return null == t ? s : `${s}:${t}`
      }
      let er = (e, t, n, i, r) => {
        if (null != n && (0, K.rs)(n) && (null != i || null != r))
          return (function ({ hostConfig: e, remoteWorkspaceRoot: t, remotePath: n, location: i }) {
            var r, o, s, l
            let a
            if (e.kind === K.V5) throw Error("Remote control does not support VS Code remote open yet.")
            return (
              (r = `ssh-remote+${(function (e) {
                if ("ssh" === e.kind) {
                  let t = et(Q(e))
                  if (t) return t
                  let n = en(Array.isArray(e.terminal_command) ? e.terminal_command : [])
                  if (n) return n
                }
                return e.name?.trim() || ee(e.id)
              })(e)}`),
              (o = t?.trim() || void 0),
              (s = n?.trim() || void 0),
              (l = i),
              (a = []),
              null != o && a.push("--folder-uri", eo(r, o)),
              null != s && null != l
                ? a.push("--remote", r, "--goto", `${s}:${l.line}:${l.column}`)
                : null != s && a.push("--file-uri", eo(r, s)),
              a
            )
          })({ hostConfig: n, location: t, remoteWorkspaceRoot: i, remotePath: r })
        let o = "win32" === process.platform ? (0, Y.o4)(e) : null,
          s = null == o ? e : (0, Y.cB)(e),
          l = null == o ? [] : ["--remote", `wsl+${o}`]
        return (
          (t || "win32" !== process.platform) && l.push("--goto"),
          l.push(t ? `${s}:${t.line}:${t.column}` : s),
          l
        )
      }
      function eo(e, t) {
        let n = (t.startsWith("/") ? t : `/${t}`).split("/").map(encodeURIComponent).join("/")
        return `vscode-remote://${e}${n}`
      }
      function es({ id: e, label: t, icon: n, kind: i, hidden: r, darwin: o, win32: s, linux: l }) {
        function a(e) {
          if (null != e) return { hidden: r, ...e, label: e.label ?? t, icon: e.icon ?? n, kind: e.kind ?? i }
        }
        return { id: e, platforms: { darwin: a(o), win32: a(s), linux: a(l) } }
      }
      function el({
        id: e,
        label: t,
        icon: n,
        darwinDetect: i,
        win32Detect: r,
        linuxDetect: o,
        darwinEnv: s,
        darwinArgs: l,
        hidden: a,
      }) {
        return {
          id: e,
          platforms: {
            darwin: i
              ? { label: t, icon: n, kind: "editor", hidden: a, detect: i, env: s, args: l ?? er, supportsSsh: !0 }
              : void 0,
            win32: r ? { label: t, icon: n, kind: "editor", hidden: a, detect: r, args: er, supportsSsh: !0 } : void 0,
            linux: o
              ? {
                  label: t,
                  icon: n,
                  kind: "editor",
                  hidden: a,
                  detect: o,
                  args: er,
                  supportsSsh: !0,
                  open: (e) => ec(e, er),
                }
              : void 0,
          },
        }
      }
      function ea(e, t) {
        for (let t of e) {
          let e = A(t)
          if (null != e) return e
        }
        return J(t)
      }
      async function ec({ command: e, path: t, location: n, hostConfig: i, remoteWorkspaceRoot: r, remotePath: o }, s) {
        if (".desktop" === (0, a.extname)(e)) {
          let n = A("gio")
          if (null == n) throw Error("Linux desktop application launcher is unavailable")
          await P(n, ["launch", e, t])
          return
        }
        await P(e, s(t, n, i, r, o))
      }
      let eu = el({
        id: "antigravity",
        label: "Antigravity",
        icon: "apps/antigravity.png",
        darwinDetect: () => T(["/Applications/Antigravity.app/Contents/Resources/app/bin/antigravity"]),
        win32Detect: function () {
          let e = A("antigravity.exe", "antigravity.cmd", "antigravity")
          return e
            ? H(e)
            : G([
                ["Antigravity", "Antigravity.exe"],
                ["antigravity", "Antigravity.exe"],
                ["Antigravity", "bin", "antigravity.cmd"],
                ["antigravity", "bin", "antigravity.cmd"],
                ["Antigravity", "resources", "app", "bin", "antigravity.cmd"],
                ["antigravity", "resources", "app", "bin", "antigravity.cmd"],
              ])
        },
        linuxDetect: () => ea(["antigravity-ide"], ["antigravity-ide.desktop"]),
      })
      var ep = n(7065),
        ed = n(4304)
      let ef = {
          alacritty: { directory: "--working-directory", execute: "-e" },
          ghostty: { directory: "--working-directory=", execute: "-e" },
          "gnome-terminal": { directory: "--working-directory", execute: "--" },
          kgx: { directory: "--working-directory", execute: "-e" },
          kitty: { directory: "--directory", execute: null },
          konsole: { directory: "--workdir", execute: "-e" },
          "mate-terminal": { directory: "--working-directory", execute: "--execute" },
          tilix: { directory: "--working-directory", execute: "-e" },
          "x-terminal-emulator": { directory: null, execute: "-e" },
          "xfce4-terminal": { directory: "--working-directory", execute: "--execute" },
          zutty: { directory: null, execute: "-e" },
        },
        em = (0, ep.vB)("open-in-targets"),
        eg = {
          id: "terminal",
          platforms: {
            ...eh({
              id: "terminal",
              label: "Terminal",
              icon: "apps/terminal.png",
              darwin: { appPaths: ["/System/Applications/Utilities/Terminal.app"], appName: "Terminal" },
              linux: {
                commandNames: [
                  "kgx",
                  "gnome-terminal",
                  "konsole",
                  "xfce4-terminal",
                  "mate-terminal",
                  "tilix",
                  "alacritty",
                  "x-terminal-emulator",
                ],
              },
            }).platforms,
            win32: {
              label: "Terminal",
              icon: "apps/microsoft-terminal.png",
              kind: "terminal",
              detect: ek,
              iconPath: () => null,
              args: eS,
              open: ({ command: e, path: t }) => eD(e, eS(t)),
            },
          },
        }
      function eh({ id: e, label: t, icon: n, darwin: i, linux: r }) {
        return {
          id: e,
          platforms: {
            darwin: {
              label: t,
              icon: n,
              kind: "terminal",
              detect: () => (T(i.appPaths) ? "/usr/bin/open" : null),
              args: (e) => ["-a", i.appName, eb(e)],
              open: async ({ command: t, path: n, location: r }) => {
                ;(await (async function (e, t, n) {
                  var i, r
                  let s,
                    l,
                    a = eA()
                  if (!a || !(0, o.existsSync)(t) || (0, o.statSync)(t).isDirectory()) return !1
                  let c =
                    ((i = e),
                    (r = eP(a, t, n)),
                    (s = process.env.SHELL?.trim() || "/bin/zsh"),
                    (l = r.replace(/\\/g, "\\\\").replace(/"/g, '\\"')),
                    "kitty" === i
                      ? { command: "/usr/bin/open", args: ["-na", "kitty.app", "--args", s, "-lc", r] }
                      : "ghostty" === i
                        ? { command: "/usr/bin/open", args: ["-na", "Ghostty.app", "--args", "-e", s, "-lc", r] }
                        : "terminal" === i
                          ? {
                              command: "/usr/bin/osascript",
                              args: ["-e", `tell application "Terminal" to do script "${l}"`],
                            }
                          : "iterm2" === i
                            ? {
                                command: "/usr/bin/osascript",
                                args: [
                                  "-e",
                                  `tell application "iTerm"
create window with default profile
tell current session of current window to write text "${l}"
end tell`,
                                ],
                              }
                            : null)
                  if (null == c) return !1
                  try {
                    return (await P(c.command, c.args), !0)
                  } catch (n) {
                    return (
                      em().warning(
                        "Failed to run $EDITOR command for terminal target; falling back to opening directory",
                        { safe: { targetId: e }, sensitive: { error: n, path: t } },
                      ),
                      !1
                    )
                  }
                })(e, n, r)) || (await P(t, ["-a", i.appName, eb(n)]))
              },
            },
            linux:
              null == r
                ? void 0
                : {
                    label: t,
                    icon: n,
                    kind: "terminal",
                    detect: () =>
                      (function (e) {
                        for (let t of e) {
                          let e = A(t)
                          if (null != e) return e
                        }
                        return null
                      })(r.commandNames),
                    args: (e) => ew(r.commandNames[0], e),
                    open: ({ command: e, path: t, location: n }) =>
                      (async function (e, t, n) {
                        let i = (0, a.basename)(e)
                        if (!Object.hasOwn(ef, i)) throw Error(`Unsupported Linux terminal command: ${i}`)
                        await P(e, ew(i, t, eA(), n))
                      })(e, t, n),
                  },
          },
        }
      }
      function ew(e, t, n, i) {
        let r,
          s = eb(t),
          { directory: l, execute: a } = ef[e],
          c = []
        l?.endsWith("=") ? c.push(l + s) : null != l && c.push(l, s)
        let u = process.env.SHELL?.trim() || "/bin/sh"
        if (null != n && (0, o.existsSync)(t) && (0, o.statSync)(t).isFile()) r = eP(n, t, i)
        else {
          if (null != l) return c
          r = `cd ${(0, ed.hD)(s)} && exec ${(0, ed.hD)(u)}`
        }
        return (null != a && c.push(a), c.push(u, "-lc", r), c)
      }
      function eb(e) {
        return (0, o.existsSync)(e) && (0, o.statSync)(e).isDirectory() ? e : (0, a.dirname)(e)
      }
      let ex = ["nvim", "vim", "nano", "less"],
        ey = "wt.exe",
        ev = ["Terminal.lnk", "Windows Terminal.lnk"]
      async function ek(e) {
        if (A(ey) || U(ey)) return ey
        let t = Z(ev)
        return t ? (H((await e(t)).target) ?? ey) : null
      }
      function eS(e) {
        return ["-d", eb(e)]
      }
      function eD(e, t) {
        return new Promise((n, i) => {
          let o,
            s,
            l = (0, p.I)(
              ((o = null != process.env.Path ? "Path" : "PATH"),
              (s = (process.env[o] ?? "").split(";").filter(Boolean)).some(
                (e) => e.toLowerCase() === R.toLowerCase(),
              ) || s.unshift(R),
              { ...process.env, [o]: s.join(";") }),
            ),
            a = (0, r.spawn)(
              S.K.resolve(e, { env: l }) ?? e,
              t.map((e) => e.replaceAll(";", "\\;")),
              { detached: !0, stdio: "ignore", env: l },
            )
          ;(a.once("error", i),
            a.once("spawn", () => {
              ;(a.unref(), n())
            }))
        })
      }
      function eA() {
        let e = process.env.VISUAL?.trim()
        if (e) return e
        let t = process.env.EDITOR?.trim()
        if (t) return t
        for (let e of ex) {
          let t = A(e)
          if (t) return t
        }
        return null
      }
      function eP(e, t, n) {
        var i
        let r = (0, a.dirname)(t),
          o = (function (e) {
            try {
              let t = (0, ed.lD)(e),
                n = t.at(0)?.trim()
              if (!n) return null
              return {
                args: t,
                executableName: (0, a.basename)(n)
                  .replace(/\.exe$/i, "")
                  .toLowerCase(),
              }
            } catch {
              return null
            }
          })(e)
        if (null == o) return `cd ${(0, ed.hD)(r)} && ${e} ${(0, ed.hD)(t)}`
        let s =
            ((i = o.executableName),
            n
              ? "nvim" === i || "vim" === i
                ? [`+call cursor(${n.line},${n.column})`]
                : "nano" === i
                  ? [`+${n.line},${n.column}`]
                  : "less" === i
                    ? [`+${n.line}g`]
                    : []
              : []),
          l = o.args.indexOf("--"),
          c = l < 0 ? [...o.args, ...s, t] : [...o.args.slice(0, l), ...s, ...o.args.slice(l), t]
        return `cd ${(0, ed.hD)(r)} && ${(0, ed.fj)(c)}`
      }
      let eC = es({
          id: "cmder",
          label: "Cmder",
          icon: "apps/cmder.png",
          kind: "terminal",
          win32: {
            detect: async function (e) {
              let t = process.env.CMDER_ROOT?.trim()
              if (t) {
                let e = (0, a.join)(t, "Cmder.exe")
                if ((0, o.existsSync)(e)) return e
              }
              let n = A("cmder.exe", "cmder")
              if (n) return H(n)
              let i = Z(["Cmder.lnk"])
              return i ? H((await e(i)).target) : null
            },
            args: (e) => ["/START", eb(e)],
          },
        }),
        ej = el({
          id: "cursor",
          label: "Cursor",
          icon: "apps/cursor.png",
          darwinDetect: () => e_()?.electronBin ?? null,
          win32Detect: function () {
            let e = A("cursor")
            if (e) {
              let t = H(e)
              if (t) {
                if ("cursor.exe" === (0, a.basename)(t).toLowerCase()) return t
                let e = (0, a.dirname)(t)
                if ("bin" === (0, a.basename)(e).toLowerCase()) {
                  let t = (0, a.dirname)(e)
                  if ("app" === (0, a.basename)(t).toLowerCase()) {
                    let e = (0, a.dirname)(t)
                    if ("resources" === (0, a.basename)(e).toLowerCase()) {
                      let t = (0, a.join)((0, a.dirname)(e), "Cursor.exe")
                      if ((0, o.existsSync)(t)) return t
                    }
                  }
                }
              }
            }
            return G([["Cursor", "Cursor.exe"]])
          },
          linuxDetect: () => ea(["cursor"], ["cursor.desktop"]),
          darwinEnv: () => {
            let e = { ...process.env }
            return (
              (e.VSCODE_NODE_OPTIONS = e.NODE_OPTIONS),
              (e.VSCODE_NODE_REPL_EXTERNAL_MODULE = e.NODE_REPL_EXTERNAL_MODULE),
              delete e.NODE_OPTIONS,
              delete e.NODE_REPL_EXTERNAL_MODULE,
              (e.ELECTRON_RUN_AS_NODE = "1"),
              e
            )
          },
          darwinArgs: (...e) => {
            let t = e_()
            if (!t) throw Error("Cursor CLI entrypoint not available")
            return [t.cliJs, ...er(...e)]
          },
        })
      function e_() {
        if ("darwin" !== process.platform) return null
        let e = ["/Applications/Cursor.app", "/Applications/Cursor Preview.app", "/Applications/Cursor Nightly.app"],
          t = O("Cursor")
        for (let n of (t && e.push(t), e))
          for (let e of I(n)) {
            let t = (0, a.join)(e, "Contents", "MacOS", "Cursor"),
              n = (0, a.join)(e, "Contents", "Resources", "app", "out", "cli.js")
            if ((0, o.existsSync)(t) && (0, o.existsSync)(n)) return { electronBin: t, cliJs: n }
          }
        return null
      }
      let e$ = el({
          id: "devin",
          label: "Devin Desktop",
          icon: "apps/devin.svg",
          darwinDetect: () => T(["/Applications/Devin.app/Contents/Resources/app/bin/devin-desktop"]),
        }),
        eE = (e, t) => (null == t ? [e] : [`+${t.line}:${t.column}`, e])
      var eI = n(5566)
      let eT = es({
        id: "fileManager",
        label: "Finder",
        icon: "apps/finder.png",
        kind: "fileManager",
        darwin: { detect: () => "/usr/bin/open", args: (e) => ["-R", e] },
        win32: {
          label: "File Explorer",
          icon: "apps/file-explorer.png",
          detect: function () {
            let e = process.env.SystemRoot ?? process.env.windir
            if (e) {
              let t = (0, a.join)(e, "explorer.exe")
              if ((0, o.existsSync)(t)) return t
            }
            return "explorer.exe"
          },
          args: (e) => {
            let t = eO(e)
            return t.isFile ? ["/select,", t.path] : [t.path]
          },
          open: async ({ path: e, hostConfig: t, remotePath: n, remoteWorkspaceRoot: i }) =>
            eL(null != t && (0, K.$S)(t) ? (0, eI.MV)(n ?? i ?? e, t.distro) : e),
        },
        linux: {
          label: "File Manager",
          icon: "apps/file-explorer.png",
          detect: () => "file-manager",
          args: (e) => [e],
          open: async ({ path: e }) => eL(e),
        },
      })
      async function eL(e) {
        let { shell: t } = await Promise.resolve().then(() => n.t(4482, 23)),
          i = eO(e)
        if (i.isFile) return void t.showItemInFolder(i.path)
        let r = await t.openPath(i.path)
        if (r) throw Error(r)
      }
      function eO(e) {
        let t = e
        for (; !(0, o.existsSync)(t);) {
          let n = (0, a.dirname)(t)
          if (n === t) return { path: e, isFile: !1 }
          t = n
        }
        return { path: t, isFile: (0, o.statSync)(t).isFile() }
      }
      let eM = eh({
          id: "ghostty",
          label: "Ghostty",
          icon: "apps/ghostty.png",
          darwin: { appPaths: ["/Applications/Ghostty.app"], appName: "Ghostty" },
          linux: { commandNames: ["ghostty"] },
        }),
        eN = es({
          id: "gitBash",
          label: "Git Bash",
          icon: "apps/vscode.png",
          kind: "terminal",
          win32: {
            detect: function () {
              let e = A("git-bash.exe", "git-bash")
              if (e) {
                let t = H(e)
                if (t) return z(t, "git-bash.exe") ?? t
              }
              return G([
                ["Git", "git-bash.exe"],
                ["Git", "bin", "bash.exe"],
              ])
            },
            iconPath: function (e) {
              let t = Z(["Git Bash.lnk"])
              if (t) return t
              let n = G([["Git", "git-bash.exe"]])
              return n || (e ? (z(e, "git-bash.exe") ?? e) : null)
            },
            args: (e) => [`--cd=${eb(e)}`],
          },
        }),
        eR = es({
          id: "githubDesktop",
          label: "GitHub Desktop",
          icon: "apps/vscode.png",
          kind: "editor",
          win32: {
            detect: function () {
              let e = A("github.exe", "github")
              if (e) {
                let t = H(e)
                if (t) return z(t, "GitHubDesktop.exe") ?? t
              }
              let t = process.env.LOCALAPPDATA ?? `${(0, l.homedir)()}\\AppData\\Local`
              for (let e of [
                ["GitHubDesktop", "GitHubDesktop.exe"],
                ["GitHub Desktop", "GitHubDesktop.exe"],
              ]) {
                let n = (0, a.join)(t, ...e)
                if ((0, o.existsSync)(n)) return n
              }
              return G([
                ["GitHub Desktop", "GitHubDesktop.exe"],
                ["GitHubDesktop", "GitHubDesktop.exe"],
              ])
            },
            args: (e) => [eb(e)],
          },
        }),
        eW = eh({
          id: "iterm2",
          label: "iTerm2",
          icon: "apps/iterm2.png",
          darwin: { appPaths: ["/Applications/iTerm.app", "/Applications/iTerm2.app"], appName: "iTerm" },
        }),
        eF = (0, ep.vB)("open-in-targets"),
        eB = (0, a.join)((0, l.homedir)(), "Library", "Application Support", "JetBrains", "Toolbox", "apps"),
        eG = [process.env.ProgramFiles, process.env["ProgramFiles(x86)"]].flatMap((e) =>
          e ? [(0, a.join)(e, "JetBrains")] : [],
        ),
        eH = [
          {
            id: "androidStudio",
            label: "Android Studio",
            icon: "apps/android-studio.png",
            executable: "studio",
            windowsInstallDirPrefixes: ["android studio"],
            windowsFallbackPaths: [
              ["Android", "Android Studio", "bin", "studio64.exe"],
              ["Android", "Android Studio", "bin", "studio.exe"],
            ],
            linuxDesktopIds: [
              "jetbrains-studio.desktop",
              "android-studio.desktop",
              "com.google.AndroidStudio.desktop",
              "android-studio_android-studio.desktop",
            ],
          },
          {
            id: "intellij",
            label: "IntelliJ IDEA",
            icon: "apps/intellij.png",
            executable: "idea",
            windowsInstallDirPrefixes: ["intellij idea", "idea"],
            linuxDesktopIds: [
              "jetbrains-idea.desktop",
              "jetbrains-idea-ce.desktop",
              "com.jetbrains.IntelliJ-IDEA-Ultimate.desktop",
              "com.jetbrains.IntelliJ-IDEA-Community.desktop",
              "intellij-idea_intellij-idea.desktop",
              "intellij-idea-ultimate_intellij-idea-ultimate.desktop",
              "intellij-idea-community_intellij-idea-community.desktop",
            ],
          },
          {
            id: "rider",
            label: "Rider",
            icon: "apps/rider.png",
            executable: "rider",
            windowsInstallDirPrefixes: ["rider"],
            linuxDesktopIds: ["jetbrains-rider.desktop", "com.jetbrains.Rider.desktop", "rider_rider.desktop"],
          },
          {
            id: "goland",
            label: "GoLand",
            icon: "apps/goland.png",
            executable: "goland",
            linuxDesktopIds: ["jetbrains-goland.desktop", "com.jetbrains.GoLand.desktop", "goland_goland.desktop"],
          },
          {
            id: "rustrover",
            label: "RustRover",
            icon: "apps/rustrover.png",
            executable: "rustrover",
            linuxDesktopIds: [
              "jetbrains-rustrover.desktop",
              "com.jetbrains.RustRover.desktop",
              "rustrover_rustrover.desktop",
            ],
          },
          {
            id: "pycharm",
            label: "PyCharm",
            icon: "apps/pycharm.png",
            executable: "pycharm",
            windowsInstallDirPrefixes: ["pycharm"],
            linuxDesktopIds: [
              "jetbrains-pycharm.desktop",
              "jetbrains-pycharm-ce.desktop",
              "com.jetbrains.PyCharm-Professional.desktop",
              "com.jetbrains.PyCharm-Community.desktop",
              "pycharm_pycharm.desktop",
              "pycharm-professional_pycharm-professional.desktop",
              "pycharm-community_pycharm-community.desktop",
            ],
          },
          {
            id: "webstorm",
            label: "WebStorm",
            icon: "apps/webstorm.svg",
            executable: "webstorm",
            windowsInstallDirPrefixes: ["webstorm"],
            linuxDesktopIds: [
              "jetbrains-webstorm.desktop",
              "com.jetbrains.WebStorm.desktop",
              "webstorm_webstorm.desktop",
            ],
          },
          {
            id: "phpstorm",
            label: "PhpStorm",
            icon: "apps/phpstorm.png",
            executable: "phpstorm",
            windowsInstallDirPrefixes: ["phpstorm"],
            linuxDesktopIds: [
              "jetbrains-phpstorm.desktop",
              "com.jetbrains.PhpStorm.desktop",
              "phpstorm_phpstorm.desktop",
            ],
          },
        ],
        ez = null,
        eU = eH.map(function (e) {
          let { id: t, label: n, icon: i, executable: r, windowsInstallDirPrefixes: s, windowsFallbackPaths: c } = e
          return {
            id: t,
            platforms: {
              darwin: {
                label: n,
                icon: i,
                kind: "editor",
                detect: () =>
                  (function ({ id: e, label: t, executable: n }) {
                    return (
                      T([`/Applications/${t}.app/Contents/MacOS/${n}`]) ??
                      L(t, n) ??
                      (function () {
                        if (ez) return ez
                        try {
                          ez = (function (e) {
                            let t = new Map()
                            if ("darwin" !== process.platform) return t
                            for (let n of eV(e)) {
                              let i = (0, a.join)(e, n)
                              for (let e of eV(i)) {
                                let n = (0, a.join)(i, e)
                                for (let e of eV(n)) {
                                  let i = (0, a.join)(n, e)
                                  for (let e of eV(i)) {
                                    let n = e.toLowerCase()
                                    if (n.endsWith(".app"))
                                      for (let { id: r, label: s, executable: l } of eH) {
                                        if (t.has(r) || !n.startsWith(s.toLowerCase())) continue
                                        let c = (0, a.join)(i, e, "Contents", "MacOS", l)
                                        ;(0, o.existsSync)(c) && t.set(r, c)
                                      }
                                  }
                                }
                              }
                            }
                            return t
                          })(eB)
                        } catch (e) {
                          ;(eF().debug("Failed to discover JetBrains Toolbox installations", {
                            safe: {},
                            sensitive: { error: e },
                          }),
                            (ez = new Map()))
                        }
                        return ez
                      })().get(e) ??
                      null
                    )
                  })(e),
                args: eZ,
              },
              win32: s
                ? {
                    label: n,
                    icon: i,
                    kind: "editor",
                    detect: () =>
                      (function (e, t, n) {
                        let i = [`${e}64.exe`, `${e}.exe`]
                        for (let t of [...i, e]) {
                          let e = A(t)
                          if (!e) continue
                          let n = H(e)
                          if (n) return n
                        }
                        let r = (function ({ installDirPrefixes: e, installExecutables: t }) {
                          let n = e.map((e) => e.toLowerCase())
                          for (let e of eG)
                            for (let i of eV(e)) {
                              let r = i.toLowerCase()
                              if (n.some((e) => r.startsWith(e)))
                                for (let n of t) {
                                  let t = (0, a.join)(e, i, "bin", n)
                                  if ((0, o.existsSync)(t)) return t
                                }
                            }
                          return null
                        })({ installDirPrefixes: t, installExecutables: i })
                        return r || (n ? G(n) : null)
                      })(r, s, c),
                    args: eZ,
                  }
                : void 0,
              linux: {
                label: n,
                icon: i,
                kind: "editor",
                detect: () =>
                  (function ({ id: e, executable: t, linuxDesktopIds: n }) {
                    for (let n of "intellij" === e ? [t, `${t}.sh`, "intellij-idea"] : [t, `${t}.sh`]) {
                      let e = A(n)
                      if (null != e) return e
                    }
                    let i = (0, a.join)((0, l.homedir)(), ".local", "share", "JetBrains", "Toolbox", "scripts", t)
                    return (0, o.existsSync)(i) ? i : J(n)
                  })(e),
                args: eZ,
                open: (e) => ec(e, eZ),
              },
            },
          }
        })
      function eV(e) {
        try {
          return (0, o.readdirSync)(e).sort((e, t) => t.localeCompare(e))
        } catch {
          return []
        }
      }
      function eZ(e, t) {
        return t ? ["--line", t.line.toString(), "--column", t.column.toString(), e] : [e]
      }
      let eX = eh({
        id: "kitty",
        label: "Kitty",
        icon: "apps/kitty.png",
        darwin: { appPaths: ["/Applications/kitty.app"], appName: "kitty" },
        linux: { commandNames: ["kitty"] },
      })
      function eJ(e, t, n, i, r) {
        if (null != n && (0, K.Ti)(n)) {
          let e = (function (e) {
            let t = Q(e),
              n = et(t)
            if (n) return n
            if (null != t) {
              if (t.identity?.trim()) return null
              let e = t.sshHost.trim()
              if (e.length > 0) return ei(e, t.sshPort)
            }
            let i = Array.isArray(e.terminal_command) ? e.terminal_command : []
            if (i.some((e) => "-i" === e || /^-i\S+/.test(e))) return null
            let r = en(i)
            return r
              ? ei(
                  r,
                  (function (e) {
                    let t = e.find((e) => /^-p\d+$/.test(e))
                    if (null != t) return Number(t.slice(2))
                    let n = e.indexOf("-p"),
                      i = n >= 0 ? e[n + 1] : null
                    return null != i && /^\d+$/.test(i) ? Number(i) : null
                  })(i),
                )
              : e.name?.trim() || ee(e.id)
          })(n)
          if (null == e) throw Error("Zed SSH open is not available for this host.")
          let o = (function (e, t) {
            let n = e.trim(),
              i = t?.trim()
            if (!n || !i) return null
            let r = (i.startsWith("/") ? i : `/${i}`).split("/").map(encodeURIComponent).join("/")
            return `ssh://${n}${r}`
          })(e, r?.trim() || i)
          if (null != o) return [eK(o, t)]
          throw Error("Missing remote path for Zed SSH open.")
        }
        return [eK(e, t)]
      }
      function eK(e, t) {
        return t ? `${e}:${t.line}:${t.column}` : e
      }
      let eY = es({
          id: "sublimeText",
          label: "Sublime Text",
          icon: "apps/sublime-text.png",
          kind: "editor",
          darwin: {
            detect: function () {
              let e = A("subl")
              if (e) return e
              let t = O("Sublime Text")
              if (t) {
                let e = (0, a.join)(t, "Contents", "SharedSupport", "bin", "subl")
                if ((0, o.existsSync)(e)) return e
              }
              return T(["/Applications/Sublime Text.app/Contents/SharedSupport/bin/subl"])
            },
            args: eJ,
          },
          win32: {
            detect: function () {
              let e = A("subl.exe", "subl")
              if (e) {
                let t = H(e)
                if (t) return z(t, "sublime_text.exe") ?? t
              }
              return G([
                ["Sublime Text", "sublime_text.exe"],
                ["Sublime Text", "subl.exe"],
              ])
            },
            args: eJ,
          },
          linux: {
            detect: () =>
              ea(
                ["subl", "sublime_text"],
                ["sublime_text.desktop", "com.sublimetext.three.desktop", "sublime-text_subl.desktop"],
              ),
            args: eJ,
            open: (e) => ec(e, eJ),
          },
        }),
        eq = es({
          id: "systemDefault",
          label: "Default app",
          icon: "apps/file-explorer.png",
          kind: "systemDefault",
          hidden: !0,
          darwin: {
            detect: () => "system-default",
            iconPath: () => null,
            args: (e) => [e],
            open: async ({ appPath: e, path: t }) =>
              (async function (e, t) {
                await P("/usr/bin/open", null != t ? ["-a", t, e] : [e])
              })(t, e),
          },
          win32: {
            detect: () => "system-default",
            iconPath: () => null,
            args: (e) => [e],
            open: async ({ path: e }) => eQ(e),
          },
          linux: {
            detect: () => "system-default",
            iconPath: () => null,
            args: (e) => [e],
            open: async ({ appPath: e, path: t }) =>
              (async function (e, t) {
                if (null == t) return void (await eQ(e))
                if (!(0, a.isAbsolute)(t) || ".desktop" !== (0, a.extname)(t))
                  throw Error("Invalid Linux desktop application path")
                let n = A("gio")
                if (null == n) throw Error("Linux desktop application launcher is unavailable")
                await P(n, ["launch", t, e])
              })(t, e),
          },
        })
      async function eQ(e) {
        let { shell: t } = await Promise.resolve().then(() => n.t(4482, 23)),
          i = await t.openPath(e)
        if (i) throw Error(i)
      }
      let e0 = ["2022", "2019", "2017"],
        e2 = ["Community", "Professional", "Enterprise", "Preview", "BuildTools"],
        e3 = es({
          id: "visualStudio",
          label: "Visual Studio",
          icon: "apps/vscode.png",
          kind: "editor",
          win32: {
            detect: function () {
              let e = A("devenv.exe", "devenv")
              if (e) return H(e)
              let t = G(
                e0.flatMap((e) => e2.map((t) => ["Microsoft Visual Studio", e, t, "Common7", "IDE", "devenv.exe"])),
              )
              if (t) return t
              let n = B.find((e) => (0, o.existsSync)(e))
              if (null == n) return null
              let i = (0, r.spawnSync)(
                n,
                ["-products", "*", "-all", "-find", "**\\Common7\\IDE\\devenv.exe", "-utf8", "-nologo", "-prerelease"],
                { windowsHide: !0, encoding: "utf8", env: (0, p.I)(process.env) },
              )
              return 0 !== i.status || "string" != typeof i.stdout
                ? null
                : (i.stdout
                    .split(/\r?\n/)
                    .map((e) => e.trim())
                    .find((e) => e.length > 0 && (0, o.existsSync)(e)) ?? null)
            },
            args: (e) => [e],
          },
        }),
        e1 = el({
          id: "vscode",
          label: "VS Code",
          icon: "apps/vscode.png",
          darwinDetect: () =>
            T([
              "/Applications/Visual Studio Code.app/Contents/Resources/app/bin/code",
              "/Applications/Code.app/Contents/Resources/app/bin/code",
            ]),
          win32Detect: function () {
            return V({ pathCommand: A("code"), executableName: "Code.exe", installDirName: "Microsoft VS Code" })
          },
          linuxDetect: () =>
            ea(
              ["code", "code-oss"],
              [
                "code.desktop",
                "code-oss.desktop",
                "com.visualstudio.code.desktop",
                "com.visualstudio.code-oss.desktop",
                "code_code.desktop",
              ],
            ),
        }),
        e4 = el({
          id: "vscodeInsiders",
          label: "VS Code Insiders",
          icon: "apps/vscode-insiders.png",
          darwinDetect: () =>
            T([
              "/Applications/Visual Studio Code - Insiders.app/Contents/Resources/app/bin/code",
              "/Applications/Code - Insiders.app/Contents/Resources/app/bin/code",
            ]),
          win32Detect: function () {
            return V({
              pathCommand: A("code-insiders"),
              executableName: "Code - Insiders.exe",
              installDirName: "Microsoft VS Code Insiders",
            })
          },
          linuxDetect: () =>
            ea(
              ["code-insiders"],
              [
                "code-insiders.desktop",
                "com.visualstudio.code.insiders.desktop",
                "code-insiders_code-insiders.desktop",
              ],
            ),
        }),
        e8 = eh({
          id: "warp",
          label: "Warp",
          icon: "apps/warp.png",
          darwin: { appPaths: ["/Applications/Warp.app"], appName: "Warp" },
        }),
        e6 = el({
          id: "windsurf",
          label: "Windsurf",
          icon: "apps/windsurf.png",
          darwinDetect: () => T(["/Applications/Windsurf.app/Contents/Resources/app/bin/windsurf"]),
          linuxDetect: () => ea(["windsurf"], ["windsurf.desktop"]),
        }),
        e7 = "wsl.exe",
        e5 = es({
          id: "wsl",
          label: "WSL",
          icon: "apps/terminal.png",
          kind: "terminal",
          win32: {
            detect: async function (e) {
              return (await (0, eI.Bw)()) == null ? null : ek(e)
            },
            iconPath: function () {
              return Z(["WSL.lnk"]) ?? U(e7)
            },
            args: e9,
            open: ({ command: e, path: t }) => eD(e, e9(t)),
          },
        })
      function e9(e) {
        let t = eb(e),
          n = [...eS(e), e7],
          i = (0, Y.o4)(t)
        return (null != i && n.push("-d", i), n)
      }
      let te = (0, ep.vB)("open-in-targets")
      function tt() {
        if ("darwin" !== process.platform) return null
        let e = O("Xcode") ?? T(["/Applications/Xcode.app"]),
          t = null
        try {
          let e = (0, r.spawnSync)("/usr/bin/xcode-select", ["-p"], {
              encoding: "utf8",
              env: (0, p.I)(process.env),
              timeout: 1e3,
            }),
            n = e.stdout?.trim()
          if (0 === e.status && n) {
            let e = (0, a.join)(n, "usr", "bin", "xed")
            ;(0, o.existsSync)(e) && (t = e)
          }
        } catch (e) {
          te().debug("Failed to resolve Xcode via xcode-select", { safe: {}, sensitive: { error: e } })
        }
        if (null == t && e) {
          let n = (0, a.join)(e, "Contents", "Developer", "usr", "bin", "xed")
          ;(0, o.existsSync)(n) && (t = n)
        }
        return null == t && null == e ? null : { appPath: e, xedPath: t }
      }
      let tn = new Map(
        [
          e1,
          e4,
          e3,
          ej,
          e$,
          {
            id: "bbedit",
            platforms: {
              darwin: {
                label: "BBEdit",
                icon: "apps/bbedit.png",
                kind: "editor",
                detect: () => (O("BBEdit") || T(["/Applications/BBEdit.app"]) ? "/usr/bin/open" : null),
                args: (e) => ["-a", "BBEdit", e],
              },
            },
          },
          {
            id: "emacs",
            platforms: {
              darwin: {
                label: "Emacs",
                icon: "apps/emacs.png",
                kind: "editor",
                detect: () => (O("Emacs") || T(["/Applications/Emacs.app"]) ? "/usr/bin/open" : null),
                args: (e) => ["-a", "Emacs", e],
              },
              linux: {
                label: "Emacs",
                icon: "apps/emacs.png",
                kind: "editor",
                detect: () =>
                  ea(["emacs", "emacsclient"], ["emacs.desktop", "emacsclient.desktop", "org.gnu.emacs.desktop"]),
                args: eE,
                open: (e) => ec(e, eE),
              },
            },
          },
          eY,
          {
            id: "zed",
            platforms: {
              darwin: {
                label: "Zed",
                icon: "apps/zed.png",
                kind: "editor",
                detect: function () {
                  return (
                    A("zed") ??
                    T([
                      "/Applications/Zed.app/Contents/MacOS/zed",
                      "/Applications/Zed Preview.app/Contents/MacOS/zed",
                      "/Applications/Zed Nightly.app/Contents/MacOS/zed",
                    ]) ??
                    L("Zed", "zed")
                  )
                },
                args: eJ,
                open: async function ({
                  command: e,
                  path: t,
                  location: n,
                  hostConfig: i,
                  remoteWorkspaceRoot: r,
                  remotePath: o,
                }) {
                  let s,
                    l = eJ(t, n, i, r, o),
                    a = l[0] ?? t,
                    c = null == n ? a : (eJ(t, null, i, r, o)[0] ?? a),
                    u = -1 === (s = e.indexOf(".app/Contents/MacOS/")) ? null : e.slice(0, s + 4)
                  if (u) {
                    if ((await P("/usr/bin/open", ["-a", u, c]), !n)) return
                    let t = A("zed") ?? e
                    try {
                      await P(t, l)
                    } catch {}
                    return
                  }
                  await P(e, l)
                },
              },
              win32: {
                label: "Zed",
                icon: "apps/zed.png",
                kind: "editor",
                detect: function () {
                  let e = A("zed.exe", "zed")
                  return e ? H(e) : G([["Zed", "Zed.exe"]])
                },
                args: eJ,
              },
              linux: {
                label: "Zed",
                icon: "apps/zed.png",
                kind: "editor",
                detect: () => ea(["zed"], ["dev.zed.Zed.desktop", "dev.zed.Zed-Preview.desktop", "zed.desktop"]),
                args: eJ,
                open: (e) => ec(e, eJ),
              },
            },
          },
          e6,
          eu,
          eR,
          eq,
          eT,
          eg,
          eN,
          eC,
          e5,
          eW,
          eX,
          eM,
          e8,
          {
            id: "xcode",
            platforms: {
              darwin: {
                label: "Xcode",
                icon: "apps/xcode.png",
                kind: "editor",
                detect: () => {
                  let e = tt()
                  return e?.xedPath ?? e?.appPath ?? null
                },
                args: (e) => [e],
                open: async ({ path: e, location: t }) => {
                  await (async function (e, t) {
                    let n = tt()
                    if (!n) throw Error('Open target "xcode" is not available')
                    if (n.xedPath) {
                      let i = (function (e) {
                          let t = e
                          ;((0, o.existsSync)(e) && (0, o.statSync)(e).isDirectory()) || (t = (0, a.dirname)(e))
                          let n = null
                          for (;;) {
                            let e
                            try {
                              e = (0, o.readdirSync)(t)
                            } catch {
                              e = []
                            }
                            let i = e.find((e) => e.endsWith(".xcworkspace"))
                            if (i) return (0, a.join)(t, i)
                            let r = e.find((e) => e.endsWith(".xcodeproj"))
                            if (r) return (0, a.join)(t, r)
                            null == n && e.includes("Package.swift") && (n = t)
                            let s = (0, a.dirname)(t)
                            if (s === t) return n
                            t = s
                          }
                        })(e),
                        r = []
                      ;(i && r.push("--project", i),
                        t && r.push("--line", t.line.toString()),
                        r.push(e),
                        te().debug("Opening path in Xcode via xed", {
                          safe: {},
                          sensitive: { xedPath: n.xedPath, args: r, xcodeContainerPath: i, path: e },
                        }),
                        await P(n.xedPath, r))
                      return
                    }
                    if (null == n.appPath) throw Error('Open target "xcode" is not available')
                    ;(te().debug("Opening path in Xcode via LaunchServices fallback", {
                      safe: {},
                      sensitive: { appPath: n.appPath, path: e },
                    }),
                      await P("/usr/bin/open", ["-a", n.appPath, e]))
                  })(e, t)
                },
              },
            },
          },
          ...eU,
          {
            id: "textmate",
            platforms: {
              darwin: {
                label: "TextMate",
                icon: "apps/textmate.png",
                kind: "editor",
                detect: () => (O("TextMate") || T(["/Applications/TextMate.app"]) ? "/usr/bin/open" : null),
                args: function (e, t) {
                  if (!t) return ["-a", "TextMate", e]
                  let n = new URL("txmt://open/")
                  return (
                    n.searchParams.set("url", (0, y.pathToFileURL)(e).toString()),
                    n.searchParams.set("line", t.line.toString()),
                    n.searchParams.set("column", t.column.toString()),
                    ["-a", "TextMate", n.toString()]
                  )
                },
              },
            },
          },
        ].flatMap((e) => {
          let t = e.platforms[process.platform]
          return null == t ? [] : [[e.id, { id: e.id, ...t }]]
        }),
      )
      function ti(e, t) {
        return {
          detectTarget: async ({ target: t, customTarget: n }) => {
            var i
            return null == n
              ? tr(t).detect(e)
              : j((i = n.command), process.platform)
                ? (0, o.existsSync)(i)
                  ? i
                  : null
                : A(i)
          },
          getTargetIcon: async ({ target: n, command: r, customTarget: a }) => {
            if (null != a)
              return k(
                (function (e, t, n = !0) {
                  var i, r, s
                  let l, a
                  if (
                    (l = (i = e).startsWith("/") ? i.slice(1) : i).startsWith("apps/") &&
                    !l.split("/").includes("..")
                  )
                    return k(e)
                  if (((r = e), /^data:image\/(?:png|jpe?g|gif|webp|bmp|x-icon|vnd\.microsoft\.icon);base64,/i.test(r)))
                    return e
                  let c = (function (e, t, n) {
                    if (e.startsWith("file:"))
                      try {
                        return (0, y.fileURLToPath)(e)
                      } catch {
                        return null
                      }
                    return j(e, t) && ("win32" === t || !n || (0, o.existsSync)(e)) ? e : null
                  })(e, t, n)
                  return null != c
                    ? ((s = c),
                      (a = encodeURI((0, v.H7)((0, v.AQ)(s)))
                        .replaceAll("#", "%23")
                        .replaceAll("?", "%3F")),
                      `app://fs/@fs${a}`)
                    : k("apps/vscode.png")
                })(a.icon, process.platform),
              )
            let u = tr(n)
            if ("darwin" === process.platform && "systemDefault" === n)
              return (
                null == i &&
                  (i = (async function (e) {
                    let t = await (0, s.mkdtemp)(c().join((0, l.tmpdir)(), "codex-app-icon-")),
                      n = c().join(t, "icon.png")
                    try {
                      await d("/usr/bin/sips", ["-s", "format", "png", e, "--out", n], {
                        env: (0, p.I)(process.env),
                        timeout: 5e3,
                      })
                      let t = await (0, s.readFile)(n)
                      if (0 === t.byteLength) return null
                      return `data:image/png;base64,${t.toString("base64")}`
                    } catch {
                      return null
                    } finally {
                      await (0, s.rm)(t, { force: !0, recursive: !0 })
                    }
                  })("/System/Library/CoreServices/CoreTypes.bundle/Contents/Resources/GenericApplicationIcon.icns")),
                (await i) ?? k(u.icon)
              )
            if ("win32" !== process.platform || null == r) return k(u.icon)
            let f = u.iconPath ? u.iconPath(r) : r
            return (
              f?.toLowerCase().endsWith(".lnk") &&
                (f = await (async function (e, t) {
                  let n = await t(e)
                  return (
                    (function (e) {
                      if (!e) return null
                      let t = e.trim().replace(/^"(.*)"$/, "$1"),
                        n = t.lastIndexOf(",")
                      return n < 0 || !Number.isInteger(Number(t.slice(n + 1))) ? t : t.slice(0, n)
                    })(n.icon) ??
                    (n.target || null)
                  )
                })(f, e)),
              (null == f
                ? null
                : await (async function (
                    e,
                    { addon: t, electronAppPath: n = c().join(__dirname, ".."), resourcesPath: i },
                  ) {
                    let r = (function (e) {
                      let t = e.trim(),
                        n = "process:"
                      if (t.toLowerCase().startsWith(n)) {
                        let e = t.slice(n.length).trim()
                        if (e.includes("\\") || e.includes("/")) return e
                      }
                      return t
                    })(e)
                    if ("" === r) return null
                    let s = r.toLowerCase(),
                      l = w.get(s)
                    if (null != l) return (w.delete(s), w.set(s, l), l)
                    let a = (async function (e, { addon: t, electronAppPath: n, resourcesPath: i }) {
                      let r
                      try {
                        return await Promise.race([
                          Promise.resolve().then(() =>
                            (
                              t ??
                              (function ({ electronAppPath: e, resourcesPath: t }) {
                                for (let n of [
                                  ...(null == t ? [] : [c().join(t, "native", "computer-use-app-icons.node")]),
                                  c().join(
                                    e,
                                    "native",
                                    "computer-use-app-icons-addon",
                                    "build",
                                    `Release-${process.arch}`,
                                    "computer_use_app_icons.node",
                                  ),
                                ])
                                  if ((0, o.existsSync)(n))
                                    try {
                                      return h.parse(b(n))
                                    } catch (e) {
                                      throw (
                                        x.warning("windows_app_icon_addon_load_failed", {
                                          safe: {
                                            arch: process.arch,
                                            platform: process.platform,
                                            nodeVersion: process.versions.node,
                                          },
                                          sensitive: { addonPath: n, runtimeExecutable: process.execPath, error: e },
                                        }),
                                        e
                                      )
                                    }
                                throw (
                                  x.warning("windows_app_icon_addon_missing", {
                                    safe: { arch: process.arch, platform: process.platform },
                                    sensitive: { electronAppPath: e, resourcesPath: t },
                                  }),
                                  Error("Windows native desktop app icons addon is unavailable")
                                )
                              })({ electronAppPath: n, resourcesPath: i })
                            ).iconSmallForAppPath(e),
                          ),
                          new Promise((e) => {
                            r = setTimeout(() => {
                              ;(x.info("windows_app_icon_timed_out", { safe: {}, sensitive: {} }), e(null))
                            }, 1e4)
                          }),
                        ])
                      } catch (e) {
                        return (x.info("windows_app_icon_failed", { safe: {}, sensitive: { error: e } }), null)
                      } finally {
                        clearTimeout(r)
                      }
                    })(r, { addon: t, electronAppPath: n, resourcesPath: i }).then((e) => (null == e && w.delete(s), e))
                    for (w.set(s, a); w.size > 100;) {
                      let e = w.keys().next().value
                      if (null == e) break
                      w.delete(e)
                    }
                    return a
                  })(f, { resourcesPath: t })) ?? k(u.icon)
            )
          },
        }
      }
      function tr(e) {
        let t = tn.get(e)
        if (null == t) throw Error(`Unknown open target "${e}"`)
        return t
      }
    },
  }))
//# sourceMappingURL=worker-862-2552257e795ccd53.js.map
