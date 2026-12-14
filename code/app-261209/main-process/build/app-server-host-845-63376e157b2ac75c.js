"use strict"
;((exports.ids = [845]),
  (exports.modules = {
    53049(e, t, i) {
      var s = i(10931)
      let r = s.YjP().regex(/^[^\p{Cc}\p{Cf}\p{Cs}\u2028\u2029]*$/u),
        n = s
          .YjP()
          .max(64)
          .regex(/^[A-Za-z][A-Za-z0-9_-]*(?: [A-Za-z0-9_-]+)*$/)
          .refine((e) => "__proto__" !== e && "constructor" !== e && "prototype" !== e),
        o = s.KCZ([r.max(256), s.aig(), s.zMY(), s.chJ()]),
        a = s.g1P(n, o),
        h = r.max(128).refine((e) => e.trim().length > 0)
      i.d(
        t,
        {},
        {
          ME: function (e) {
            if (null != e && "object" == typeof e)
              try {
                var t
                let i = Object.getPrototypeOf(e)
                if (i !== Object.prototype && null != i) return
                let s = Object.getOwnPropertyDescriptors(e),
                  r = Reflect.ownKeys(s)
                if (
                  r.length > 6 ||
                  r.some((e) => !n.safeParse(e).success) ||
                  Object.values(s).some((e) => !e.enumerable || !Object.hasOwn(e, "value"))
                )
                  return
                let o = a.safeParse(Object.fromEntries(Object.entries(s).map(([e, t]) => [e, t.value])))
                if (
                  !o.success ||
                  !((t = JSON.stringify(o.data)).length <= 2048 && new TextEncoder().encode(t).byteLength <= 2048)
                )
                  return
                return o.data
              } catch {
                return
              }
          },
          Qv: function (e) {
            let t = h.safeParse(e)
            return t.success ? t.data : void 0
          },
        },
      )
    },
    89356(e, t, i) {
      var s = i(10931)
      i(98489)
      var r = i(182)
      ;[...new Set(["automation_update", "create_thread", "send_message_to_thread", "fork_thread", "handoff_thread"])]
      let n = s.Ikc({
        contentItems: s.YOg(
          s.gMt("type", [
            s.Ikc({ text: s.YjP(), type: s.euz("inputText") }),
            s.Ikc({ imageUrl: s.YjP(), type: s.euz("inputImage") }),
            s.Ikc({ audioUrl: s.YjP(), type: s.euz("inputAudio") }),
          ]),
        ),
        success: s.zMY(),
      })
      i.d(t, {
        $0: () => "mcp_servers.codex_app.enabled_tools",
        Hl: () => "plugins.codex-app-tools@openai-bundled.mcp_servers.codex_app.enabled_tools",
        K2: () => n,
        qD: () => r.qD,
      })
    },
    182(e, t, i) {
      i.d(t, {}, { Dv: "read_thread", PD: "codex_app", qD: ["codex_app", "plugin_management"] })
    },
    40135(e, t, i) {
      i.d(t, { r5: () => o, PL: () => n, L$: () => a })
      var s = i(10931)
      ;(i(53049), s.YjP().max(240))
      let r = s.Ikc({ type: s.euz("vscode-capn-rpc-message"), sessionId: s.YjP(), message: s.L5J() })
      ;(s.Ikc({ type: s.euz("vscode-capn-rpc-connect"), sessionId: s.YjP() }),
        s.gMt("type", [
          r,
          s.Ikc({ type: s.euz("vscode-webview-visibility-changed"), sessionId: s.YjP(), visible: s.zMY() }),
        ]))
      let n = 0x2d00000,
        o = "client-new-thread:"
      function a(e) {
        return e.startsWith(o)
      }
    },
    69242(e, t, i) {
      i(78335)
      var s = i(89477)
      ;(i(62228),
        i(86697),
        i(48412),
        process.platform,
        i.d(
          t,
          {},
          {
            VC: function (e) {
              s.mkdirSync(e, { mode: 448, recursive: !0 })
              let t = s.lstatSync(e),
                i = process.getuid?.()
              if (null == i || !t.isDirectory() || t.uid !== i)
                throw Error("Codex IPC directory is not owned by the current user")
              return (s.chmodSync(e, 448), i)
            },
          },
        ))
    },
    15252(e, t, i) {
      i.d(t, { WslTransport: () => rC })
      var s = i(94923),
        r = i(98489),
        n = i(97065),
        o = i(21747),
        a = i(86697),
        h = i(31145),
        l = i(56786),
        d = i(99029),
        c = i(49899),
        u = i(78335),
        p = i(42524),
        m = i.n(p)
      i(4482)
      var f = i(87284),
        y = i(26315),
        g = i(10931),
        b = i(3035),
        w = i(8636)
      let E = "openai-bundled"
      ;(b.z,
        w.Q2.BROWSER_USE_BUNDLED_PLUGIN_AUTO_INSTALL_DISABLED,
        w.Q2.COMPUTER_USE_BUNDLED_PLUGIN_AUTO_INSTALL_DISABLED)
      var v = i(95398),
        _ = i(89477)
      i(6467)
      var S = i(37418),
        k = i(59325),
        R = i(33168),
        O = i(62228)
      ;(i(48427),
        i(53258),
        g.Ikc({ path: g.YjP().trim().min(1).optional() }),
        g.Ikc({
          extensions: g
            .Ikc({ opsettings: g.g1P(g.YjP(), g.L5J()).optional(), settings: g.g1P(g.YjP(), g.L5J()).optional() })
            .optional(),
        }),
        process.platform)
      let P = process.env.LOCALAPPDATA ?? (0, a.join)((0, O.homedir)(), "AppData", "Local")
      ;([(0, a.join)(P, "Programs"), process.env.ProgramFiles, process.env["ProgramFiles(x86)"]].flatMap((e) =>
        e ? [e] : [],
      ),
        (0, a.join)(P, "Microsoft", "WindowsApps"),
        [
          process.env.APPDATA
            ? (0, a.join)(process.env.APPDATA, "Microsoft", "Windows", "Start Menu", "Programs")
            : null,
          process.env.ProgramData
            ? (0, a.join)(process.env.ProgramData, "Microsoft", "Windows", "Start Menu", "Programs")
            : null,
        ].flatMap((e) => (e ? [e] : [])))
      let x = (e) =>
        null != process.env[e]
          ? (0, a.join)(process.env[e], "Microsoft Visual Studio", "Installer", "vswhere.exe")
          : null
      ;([x("ProgramFiles(x86)"), x("ProgramFiles")].flatMap((e) => (e ? [e] : [])),
        g.OZ5().refine((e) => "https:" === new URL(e).protocol, { error: "Invalid Chromium browser URL" }),
        g._H3({}))
      let I = ["plugins"],
        L = [".agents", "plugins", "marketplace.json"],
        T = g
          .YjP()
          .trim()
          .min(1)
          .refine(
            (e) => "." !== e && ".." !== e && !e.includes("/") && !e.includes("\\"),
            "Expected a single marketplace name.",
          ),
        D = g._H3({
          name: g.YjP().trim().min(1),
          source: g.Ikc({ source: g.euz("local"), path: g.YjP().trim().min(1) }),
        }),
        A = g._H3({
          name: T.refine(function (e) {
            return e === E
          }, "Expected an OpenAI bundled marketplace name."),
          interface: g.L5J().optional(),
          plugins: g.YOg(D),
        })
      g._H3({ name: T, interface: g.L5J().optional(), plugins: g.YOg(D) })
      let C = g._H3({
          bundledContentVariant: g.YjP().trim().min(1).optional(),
          name: g.YjP(),
          version: g.YjP().trim().min(1),
        }),
        N = g.PVZ([g.YjP().trim().min(1)]).rest(g.YjP().trim().min(1))
      g.Ikc({
        browserExtensions: g.YOg(
          g.Ikc({
            browserFamily: g.IeY((e) => "string" == typeof e && (0, k.rUV)(e)),
            extensionIds: N,
            storeExtensionId: g.YjP().trim().min(1).nullable().optional(),
          }),
        ),
        extensionIds: N,
      })
      let B = (0, n.$C)("BundledPluginsMarketplace")
      async function j(e) {
        return (async function (e) {
          let t = (0, a.join)(e.marketplaceRoot, ...L)
          if (!(0, _.existsSync)(t)) return !1
          try {
            let i = await e.marketplaceSchema.parseAsync(JSON.parse(await m().readFile(t, "utf8")))
            return (
              await Promise.all(
                i.plugins.map(async (t) =>
                  (async function (e) {
                    let t = (0, a.join)(e.pluginRoot, ".codex-plugin", "plugin.json")
                    if (!(0, _.existsSync)(t)) return !1
                    try {
                      return (await C.parseAsync(JSON.parse(await m().readFile(t, "utf8")))).name === e.pluginName
                    } catch {
                      return !1
                    }
                  })({ pluginName: t.name, pluginRoot: (0, a.resolve)(e.marketplaceRoot, t.source.path) }),
                ),
              )
            ).every((e) => e)
          } catch (t) {
            var i, s
            return (
              null != e.marketplaceName &&
                null != e.marketplaceRootKind &&
                ((i = {
                  error: t,
                  marketplaceName: e.marketplaceName,
                  marketplaceRoot: e.marketplaceRoot,
                  marketplaceRootKind: e.marketplaceRootKind,
                }),
                B.warning("plugin_marketplace_manifest_read_failed", {
                  safe: {
                    errorCategory:
                      (s = i.error) instanceof SyntaxError
                        ? "corrupt_json"
                        : s instanceof R.G
                          ? "invalid_schema"
                          : "read_failed",
                    marketplaceName: i.marketplaceName,
                    marketplaceRootKind: i.marketplaceRootKind,
                  },
                  sensitive: { error: i.error, marketplaceRoot: i.marketplaceRoot },
                })),
              !1
            )
          }
        })({
          marketplaceName: e.marketplaceName,
          marketplaceRoot: e.marketplaceRoot,
          marketplaceRootKind: "bundled_resource",
          marketplaceSchema: A,
        })
      }
      ;((0, S.promisify)(v.execFile), g.Ikc({ stderr: g.YjP().regex(/: Interrupted system call$/m) }))
      var M = i(19948)
      g.Ikc({
        mcpServers: g.Ikc({
          codex_app: g
            .Ikc({ command: g.YjP(), cwd: g.YjP(), env: g.g1P(g.YjP(), g.YjP()).optional() })
            .catchall(g.Pq9()),
        }),
      })
      let z = (0, n.$C)("codex-app-tools-mcp")
      function F(e, ...t) {
        return [
          "-c",
          `trap 'echo "Codex app tools could not start the bundled Windows runtime. Check that WSL interoperability is enabled." >&2' 0
node=$(/usr/bin/wslpath -u "$1") || exit 1
shift
exec "$node" "$@"`,
          "codex-app-tools",
          e,
          ...t,
        ]
      }
      var U = i(34618),
        Y = i(4304)
      i(75617)
      var $ = i(26238)
      i(22949)
      var H = i(66261),
        W = i(94383),
        Z = i(93351),
        G = i(32892),
        K = i(62003),
        q = i(64770),
        V = i(1158),
        X = i(33925),
        J = i.t(X, 2),
        Q = i(52420),
        ee = Object.defineProperty,
        et = "object" == typeof process && process ? process : { stdout: null, stderr: null },
        ei = (e) => !!e && "object" == typeof e && (e instanceof eF || e instanceof $ || es(e) || er(e)),
        es = (e) =>
          !!e &&
          "object" == typeof e &&
          e instanceof Z.EventEmitter &&
          "function" == typeof e.pipe &&
          e.pipe !== $.Writable.prototype.pipe,
        er = (e) =>
          !!e &&
          "object" == typeof e &&
          e instanceof Z.EventEmitter &&
          "function" == typeof e.write &&
          "function" == typeof e.end,
        en = Symbol("EOF"),
        eo = Symbol("maybeEmitEnd"),
        ea = Symbol("emittedEnd"),
        eh = Symbol("emittingEnd"),
        el = Symbol("emittedError"),
        ed = Symbol("closed"),
        ec = Symbol("read"),
        eu = Symbol("flush"),
        ep = Symbol("flushChunk"),
        em = Symbol("encoding"),
        ef = Symbol("decoder"),
        ey = Symbol("flowing"),
        eg = Symbol("paused"),
        eb = Symbol("resume"),
        ew = Symbol("buffer"),
        eE = Symbol("pipes"),
        ev = Symbol("bufferLength"),
        e_ = Symbol("bufferPush"),
        eS = Symbol("bufferShift"),
        ek = Symbol("objectMode"),
        eR = Symbol("destroyed"),
        eO = Symbol("error"),
        eP = Symbol("emitData"),
        ex = Symbol("emitEnd"),
        eI = Symbol("emitEnd2"),
        eL = Symbol("async"),
        eT = Symbol("abort"),
        eD = Symbol("aborted"),
        eA = Symbol("signal"),
        eC = Symbol("dataListeners"),
        eN = Symbol("discarded"),
        eB = (e) => Promise.resolve().then(e),
        ej = (e) => e(),
        eM = class {
          src
          dest
          opts
          ondrain
          constructor(e, t, i) {
            ;((this.src = e),
              (this.dest = t),
              (this.opts = i),
              (this.ondrain = () => e[eb]()),
              this.dest.on("drain", this.ondrain))
          }
          unpipe() {
            this.dest.removeListener("drain", this.ondrain)
          }
          proxyErrors(e) {}
          end() {
            ;(this.unpipe(), this.opts.end && this.dest.end())
          }
        },
        ez = class extends eM {
          unpipe() {
            ;(this.src.removeListener("error", this.proxyErrors), super.unpipe())
          }
          constructor(e, t, i) {
            ;(super(e, t, i), (this.proxyErrors = (e) => this.dest.emit("error", e)), e.on("error", this.proxyErrors))
          }
        },
        eF = class extends Z.EventEmitter {
          [ey] = !1;
          [eg] = !1;
          [eE] = [];
          [ew] = [];
          [ek];
          [em];
          [eL];
          [ef];
          [en] = !1;
          [ea] = !1;
          [eh] = !1;
          [ed] = !1;
          [el] = null;
          [ev] = 0;
          [eR] = !1;
          [eA];
          [eD] = !1;
          [eC] = 0;
          [eN] = !1
          writable = !0
          readable = !0
          constructor(...e) {
            let t = e[0] || {}
            if ((super(), t.objectMode && "string" == typeof t.encoding))
              throw TypeError("Encoding and objectMode may not be used together")
            ;(t.objectMode
              ? ((this[ek] = !0), (this[em] = null))
              : !t.objectMode && t.encoding && "buffer" !== t.encoding
                ? ((this[em] = t.encoding), (this[ek] = !1))
                : ((this[ek] = !1), (this[em] = null)),
              (this[eL] = !!t.async),
              (this[ef] = this[em] ? new G.StringDecoder(this[em]) : null),
              t && !0 === t.debugExposeBuffer && Object.defineProperty(this, "buffer", { get: () => this[ew] }),
              t && !0 === t.debugExposePipes && Object.defineProperty(this, "pipes", { get: () => this[eE] }))
            let { signal: i } = t
            i && ((this[eA] = i), i.aborted ? this[eT]() : i.addEventListener("abort", () => this[eT]()))
          }
          get bufferLength() {
            return this[ev]
          }
          get encoding() {
            return this[em]
          }
          set encoding(e) {
            throw Error("Encoding must be set at instantiation time")
          }
          setEncoding(e) {
            throw Error("Encoding must be set at instantiation time")
          }
          get objectMode() {
            return this[ek]
          }
          set objectMode(e) {
            throw Error("objectMode must be set at instantiation time")
          }
          get async() {
            return this[eL]
          }
          set async(e) {
            this[eL] = this[eL] || !!e
          }
          [eT]() {
            ;((this[eD] = !0), this.emit("abort", this[eA]?.reason), this.destroy(this[eA]?.reason))
          }
          get aborted() {
            return this[eD]
          }
          set aborted(e) {}
          write(e, t, i) {
            if (this[eD]) return !1
            if (this[en]) throw Error("write after end")
            if (this[eR])
              return (
                this.emit(
                  "error",
                  Object.assign(Error("Cannot call write after a stream was destroyed"), {
                    code: "ERR_STREAM_DESTROYED",
                  }),
                ),
                !0
              )
            ;("function" == typeof t && ((i = t), (t = "utf8")), t || (t = "utf8"))
            let s = this[eL] ? eB : ej
            if (!this[ek] && !Buffer.isBuffer(e)) {
              let t
              if (((t = e), !Buffer.isBuffer(t) && ArrayBuffer.isView(t)))
                e = Buffer.from(e.buffer, e.byteOffset, e.byteLength)
              else {
                let t
                if (
                  (t = e) instanceof ArrayBuffer ||
                  (t &&
                    "object" == typeof t &&
                    t.constructor &&
                    "ArrayBuffer" === t.constructor.name &&
                    t.byteLength >= 0)
                )
                  e = Buffer.from(e)
                else if ("string" != typeof e) throw Error("Non-contiguous data written to non-objectMode stream")
              }
            }
            return (
              this[ek]
                ? (this[ey] && 0 !== this[ev] && this[eu](!0), this[ey] ? this.emit("data", e) : this[e_](e))
                : e.length &&
                  ("string" == typeof e && (t !== this[em] || this[ef]?.lastNeed) && (e = Buffer.from(e, t)),
                  Buffer.isBuffer(e) && this[em] && (e = this[ef].write(e)),
                  this[ey] && 0 !== this[ev] && this[eu](!0),
                  this[ey] ? this.emit("data", e) : this[e_](e)),
              0 !== this[ev] && this.emit("readable"),
              i && s(i),
              this[ey]
            )
          }
          read(e) {
            if (this[eR]) return null
            if (((this[eN] = !1), 0 === this[ev] || 0 === e || (e && e > this[ev]))) return (this[eo](), null)
            ;(this[ek] && (e = null),
              this[ew].length > 1 &&
                !this[ek] &&
                (this[ew] = [this[em] ? this[ew].join("") : Buffer.concat(this[ew], this[ev])]))
            let t = this[ec](e || null, this[ew][0])
            return (this[eo](), t)
          }
          [ec](e, t) {
            if (this[ek]) this[eS]()
            else {
              let i = t
              e === i.length || null === e
                ? this[eS]()
                : ("string" == typeof i
                    ? ((this[ew][0] = i.slice(e)), (t = i.slice(0, e)))
                    : ((this[ew][0] = i.subarray(e)), (t = i.subarray(0, e))),
                  (this[ev] -= e))
            }
            return (this.emit("data", t), this[ew].length || this[en] || this.emit("drain"), t)
          }
          end(e, t, i) {
            return (
              "function" == typeof e && ((i = e), (e = void 0)),
              "function" == typeof t && ((i = t), (t = "utf8")),
              void 0 !== e && this.write(e, t),
              i && this.once("end", i),
              (this[en] = !0),
              (this.writable = !1),
              (this[ey] || !this[eg]) && this[eo](),
              this
            )
          }
          [eb]() {
            this[eR] ||
              (this[eC] || this[eE].length || (this[eN] = !0),
              (this[eg] = !1),
              (this[ey] = !0),
              this.emit("resume"),
              this[ew].length ? this[eu]() : this[en] ? this[eo]() : this.emit("drain"))
          }
          resume() {
            return this[eb]()
          }
          pause() {
            ;((this[ey] = !1), (this[eg] = !0), (this[eN] = !1))
          }
          get destroyed() {
            return this[eR]
          }
          get flowing() {
            return this[ey]
          }
          get paused() {
            return this[eg]
          }
          [e_](e) {
            ;(this[ek] ? (this[ev] += 1) : (this[ev] += e.length), this[ew].push(e))
          }
          [eS]() {
            return (this[ek] ? (this[ev] -= 1) : (this[ev] -= this[ew][0].length), this[ew].shift())
          }
          [eu](e = !1) {
            do;
            while (this[ep](this[eS]()) && this[ew].length)
            e || this[ew].length || this[en] || this.emit("drain")
          }
          [ep](e) {
            return (this.emit("data", e), this[ey])
          }
          pipe(e, t) {
            if (this[eR]) return e
            this[eN] = !1
            let i = this[ea]
            return (
              (t = t || {}),
              e === et.stdout || e === et.stderr ? (t.end = !1) : (t.end = !1 !== t.end),
              (t.proxyErrors = !!t.proxyErrors),
              i
                ? t.end && e.end()
                : (this[eE].push(t.proxyErrors ? new ez(this, e, t) : new eM(this, e, t)),
                  this[eL] ? eB(() => this[eb]()) : this[eb]()),
              e
            )
          }
          unpipe(e) {
            let t = this[eE].find((t) => t.dest === e)
            t &&
              (1 === this[eE].length
                ? (this[ey] && 0 === this[eC] && (this[ey] = !1), (this[eE] = []))
                : this[eE].splice(this[eE].indexOf(t), 1),
              t.unpipe())
          }
          addListener(e, t) {
            return this.on(e, t)
          }
          on(e, t) {
            let i = super.on(e, t)
            if ("data" === e) ((this[eN] = !1), this[eC]++, this[eE].length || this[ey] || this[eb]())
            else if ("readable" === e && 0 !== this[ev]) super.emit("readable")
            else
              ("end" === e || "finish" === e || "prefinish" === e) && this[ea]
                ? (super.emit(e), this.removeAllListeners(e))
                : "error" === e && this[el] && (this[eL] ? eB(() => t.call(this, this[el])) : t.call(this, this[el]))
            return i
          }
          removeListener(e, t) {
            return this.off(e, t)
          }
          off(e, t) {
            let i = super.off(e, t)
            return (
              "data" === e &&
                ((this[eC] = this.listeners("data").length),
                0 !== this[eC] || this[eN] || this[eE].length || (this[ey] = !1)),
              i
            )
          }
          removeAllListeners(e) {
            let t = super.removeAllListeners(e)
            return (
              ("data" === e || void 0 === e) && ((this[eC] = 0), this[eN] || this[eE].length || (this[ey] = !1)),
              t
            )
          }
          get emittedEnd() {
            return this[ea]
          }
          [eo]() {
            this[eh] ||
              this[ea] ||
              this[eR] ||
              0 !== this[ew].length ||
              !this[en] ||
              ((this[eh] = !0),
              this.emit("end"),
              this.emit("prefinish"),
              this.emit("finish"),
              this[ed] && this.emit("close"),
              (this[eh] = !1))
          }
          emit(e, ...t) {
            let i = t[0]
            if ("error" !== e && "close" !== e && e !== eR && this[eR]) return !1
            if ("data" === e) return (!!this[ek] || !!i) && (this[eL] ? (eB(() => this[eP](i)), !0) : this[eP](i))
            if ("end" === e) return this[ex]()
            if ("close" === e) {
              if (((this[ed] = !0), !this[ea] && !this[eR])) return !1
              let e = super.emit("close")
              return (this.removeAllListeners("close"), e)
            }
            if ("error" === e) {
              ;((this[el] = i), super.emit(eO, i))
              let e = (!this[eA] || !!this.listeners("error").length) && super.emit("error", i)
              return (this[eo](), e)
            }
            if ("resume" === e) {
              let e = super.emit("resume")
              return (this[eo](), e)
            }
            if ("finish" === e || "prefinish" === e) {
              let t = super.emit(e)
              return (this.removeAllListeners(e), t)
            }
            let s = super.emit(e, ...t)
            return (this[eo](), s)
          }
          [eP](e) {
            for (let t of this[eE]) !1 === t.dest.write(e) && this.pause()
            let t = !this[eN] && super.emit("data", e)
            return (this[eo](), t)
          }
          [ex]() {
            return (
              !this[ea] && ((this[ea] = !0), (this.readable = !1), this[eL] ? (eB(() => this[eI]()), !0) : this[eI]())
            )
          }
          [eI]() {
            if (this[ef]) {
              let e = this[ef].end()
              if (e) {
                for (let t of this[eE]) t.dest.write(e)
                this[eN] || super.emit("data", e)
              }
            }
            for (let e of this[eE]) e.end()
            let e = super.emit("end")
            return (this.removeAllListeners("end"), e)
          }
          async collect() {
            let e = Object.assign([], { dataLength: 0 })
            this[ek] || (e.dataLength = 0)
            let t = this.promise()
            return (
              this.on("data", (t) => {
                ;(e.push(t), this[ek] || (e.dataLength += t.length))
              }),
              await t,
              e
            )
          }
          async concat() {
            if (this[ek]) throw Error("cannot concat in objectMode")
            let e = await this.collect()
            return this[em] ? e.join("") : Buffer.concat(e, e.dataLength)
          }
          async promise() {
            return new Promise((e, t) => {
              ;(this.on(eR, () => t(Error("stream destroyed"))),
                this.on("error", (e) => t(e)),
                this.on("end", () => e()))
            })
          }
          [Symbol.asyncIterator]() {
            this[eN] = !1
            let e = !1,
              t = async () => (this.pause(), (e = !0), { value: void 0, done: !0 })
            return {
              next: () => {
                if (e) return t()
                let i = this.read()
                if (null !== i) return Promise.resolve({ done: !1, value: i })
                if (this[en]) return t()
                let s,
                  r,
                  n = (e) => {
                    ;(this.off("data", o), this.off("end", a), this.off(eR, h), t(), r(e))
                  },
                  o = (e) => {
                    ;(this.off("error", n),
                      this.off("end", a),
                      this.off(eR, h),
                      this.pause(),
                      s({ value: e, done: !!this[en] }))
                  },
                  a = () => {
                    ;(this.off("error", n), this.off("data", o), this.off(eR, h), t(), s({ done: !0, value: void 0 }))
                  },
                  h = () => n(Error("stream destroyed"))
                return new Promise((e, t) => {
                  ;((r = t),
                    (s = e),
                    this.once(eR, h),
                    this.once("error", n),
                    this.once("end", a),
                    this.once("data", o))
                })
              },
              throw: t,
              return: t,
              [Symbol.asyncIterator]() {
                return this
              },
              [Symbol.asyncDispose]: async () => {},
            }
          }
          [Symbol.iterator]() {
            this[eN] = !1
            let e = !1,
              t = () => (
                this.pause(),
                this.off(eO, t),
                this.off(eR, t),
                this.off("end", t),
                (e = !0),
                { done: !0, value: void 0 }
              ),
              i = () => {
                if (e) return t()
                let i = this.read()
                return null === i ? t() : { done: !1, value: i }
              }
            return (
              this.once("end", t),
              this.once(eO, t),
              this.once(eR, t),
              {
                next: i,
                throw: t,
                return: t,
                [Symbol.iterator]() {
                  return this
                },
                [Symbol.dispose]: () => {},
              }
            )
          }
          destroy(e) {
            return (
              this[eR] ||
                ((this[eR] = !0),
                (this[eN] = !0),
                (this[ew].length = 0),
                (this[ev] = 0),
                "function" != typeof this.close || this[ed] || this.close()),
              e ? this.emit("error", e) : this.emit(eR),
              this
            )
          }
          static get isStream() {
            return ei
          }
        },
        eU = W.writev,
        eY = Symbol("_autoClose"),
        e$ = Symbol("_close"),
        eH = Symbol("_ended"),
        eW = Symbol("_fd"),
        eZ = Symbol("_finished"),
        eG = Symbol("_flags"),
        eK = Symbol("_flush"),
        eq = Symbol("_handleChunk"),
        eV = Symbol("_makeBuf"),
        eX = Symbol("_mode"),
        eJ = Symbol("_needDrain"),
        eQ = Symbol("_onerror"),
        e0 = Symbol("_onopen"),
        e1 = Symbol("_onread"),
        e2 = Symbol("_onwrite"),
        e5 = Symbol("_open"),
        e3 = Symbol("_path"),
        e4 = Symbol("_pos"),
        e8 = Symbol("_queue"),
        e9 = Symbol("_read"),
        e6 = Symbol("_readSize"),
        e7 = Symbol("_reading"),
        te = Symbol("_remain"),
        tt = Symbol("_size"),
        ti = Symbol("_write"),
        ts = Symbol("_writing"),
        tr = Symbol("_defaultFlag"),
        tn = Symbol("_errored"),
        to = class extends eF {
          [tn] = !1;
          [eW];
          [e3];
          [e6];
          [e7] = !1;
          [tt];
          [te];
          [eY]
          constructor(e, t) {
            if ((super((t = t || {})), (this.readable = !0), (this.writable = !1), "string" != typeof e))
              throw TypeError("path must be a string")
            ;((this[tn] = !1),
              (this[eW] = "number" == typeof t.fd ? t.fd : void 0),
              (this[e3] = e),
              (this[e6] = t.readSize || 0x1000000),
              (this[e7] = !1),
              (this[tt] = "number" == typeof t.size ? t.size : 1 / 0),
              (this[te] = this[tt]),
              (this[eY] = "boolean" != typeof t.autoClose || t.autoClose),
              "number" == typeof this[eW] ? this[e9]() : this[e5]())
          }
          get fd() {
            return this[eW]
          }
          get path() {
            return this[e3]
          }
          write() {
            throw TypeError("this is a readable stream")
          }
          end() {
            throw TypeError("this is a readable stream")
          }
          [e5]() {
            W.open(this[e3], "r", (e, t) => this[e0](e, t))
          }
          [e0](e, t) {
            e ? this[eQ](e) : ((this[eW] = t), this.emit("open", t), this[e9]())
          }
          [eV]() {
            return Buffer.allocUnsafe(Math.min(this[e6], this[te]))
          }
          [e9]() {
            if (!this[e7]) {
              this[e7] = !0
              let e = this[eV]()
              if (0 === e.length) return process.nextTick(() => this[e1](null, 0, e))
              W.read(this[eW], e, 0, e.length, null, (e, t, i) => this[e1](e, t, i))
            }
          }
          [e1](e, t, i) {
            ;((this[e7] = !1), e ? this[eQ](e) : this[eq](t, i) && this[e9]())
          }
          [e$]() {
            if (this[eY] && "number" == typeof this[eW]) {
              let e = this[eW]
              ;((this[eW] = void 0), W.close(e, (e) => (e ? this.emit("error", e) : this.emit("close"))))
            }
          }
          [eQ](e) {
            ;((this[e7] = !0), this[e$](), this.emit("error", e))
          }
          [eq](e, t) {
            let i = !1
            return (
              (this[te] -= e),
              e > 0 && (i = super.write(e < t.length ? t.subarray(0, e) : t)),
              (0 === e || this[te] <= 0) && ((i = !1), this[e$](), super.end()),
              i
            )
          }
          emit(e, ...t) {
            switch (e) {
              case "prefinish":
              case "finish":
                return !1
              case "drain":
                return ("number" == typeof this[eW] && this[e9](), !1)
              case "error":
                return !this[tn] && ((this[tn] = !0), super.emit(e, ...t))
              default:
                return super.emit(e, ...t)
            }
          }
        },
        ta = class extends to {
          [e5]() {
            let e = !0
            try {
              ;(this[e0](null, W.openSync(this[e3], "r")), (e = !1))
            } finally {
              e && this[e$]()
            }
          }
          [e9]() {
            let e = !0
            try {
              if (!this[e7]) {
                for (this[e7] = !0; ;) {
                  let e = this[eV](),
                    t = 0 === e.length ? 0 : W.readSync(this[eW], e, 0, e.length, null)
                  if (!this[eq](t, e)) break
                }
                this[e7] = !1
              }
              e = !1
            } finally {
              e && this[e$]()
            }
          }
          [e$]() {
            if (this[eY] && "number" == typeof this[eW]) {
              let e = this[eW]
              ;((this[eW] = void 0), W.closeSync(e), this.emit("close"))
            }
          }
        },
        th = class extends H {
          readable = !1
          writable = !0;
          [tn] = !1;
          [ts] = !1;
          [eH] = !1;
          [e8] = [];
          [eJ] = !1;
          [e3];
          [eX];
          [eY];
          [eW];
          [tr];
          [eG];
          [eZ] = !1;
          [e4]
          constructor(e, t) {
            ;(super((t = t || {})),
              (this[e3] = e),
              (this[eW] = "number" == typeof t.fd ? t.fd : void 0),
              (this[eX] = void 0 === t.mode ? 438 : t.mode),
              (this[e4] = "number" == typeof t.start ? t.start : void 0),
              (this[eY] = "boolean" != typeof t.autoClose || t.autoClose))
            let i = void 0 !== this[e4] ? "r+" : "w"
            ;((this[tr] = void 0 === t.flags),
              (this[eG] = void 0 === t.flags ? i : t.flags),
              void 0 === this[eW] && this[e5]())
          }
          emit(e, ...t) {
            if ("error" === e) {
              if (this[tn]) return !1
              this[tn] = !0
            }
            return super.emit(e, ...t)
          }
          get fd() {
            return this[eW]
          }
          get path() {
            return this[e3]
          }
          [eQ](e) {
            ;(this[e$](), (this[ts] = !0), this.emit("error", e))
          }
          [e5]() {
            W.open(this[e3], this[eG], this[eX], (e, t) => this[e0](e, t))
          }
          [e0](e, t) {
            this[tr] && "r+" === this[eG] && e && "ENOENT" === e.code
              ? ((this[eG] = "w"), this[e5]())
              : e
                ? this[eQ](e)
                : ((this[eW] = t), this.emit("open", t), this[ts] || this[eK]())
          }
          end(e, t) {
            return (
              e && this.write(e, t),
              (this[eH] = !0),
              this[ts] || this[e8].length || "number" != typeof this[eW] || this[e2](null, 0),
              this
            )
          }
          write(e, t) {
            return (
              "string" == typeof e && (e = Buffer.from(e, t)),
              this[eH]
                ? (this.emit("error", Error("write() after end()")), !1)
                : void 0 === this[eW] || this[ts] || this[e8].length
                  ? (this[e8].push(e), (this[eJ] = !0), !1)
                  : ((this[ts] = !0), this[ti](e), !0)
            )
          }
          [ti](e) {
            W.write(this[eW], e, 0, e.length, this[e4], (e, t) => this[e2](e, t))
          }
          [e2](e, t) {
            e
              ? this[eQ](e)
              : (void 0 !== this[e4] && "number" == typeof t && (this[e4] += t),
                this[e8].length
                  ? this[eK]()
                  : ((this[ts] = !1),
                    this[eH] && !this[eZ]
                      ? ((this[eZ] = !0), this[e$](), this.emit("finish"))
                      : this[eJ] && ((this[eJ] = !1), this.emit("drain"))))
          }
          [eK]() {
            if (0 === this[e8].length) this[eH] && this[e2](null, 0)
            else if (1 === this[e8].length) this[ti](this[e8].pop())
            else {
              let e = this[e8]
              ;((this[e8] = []), eU(this[eW], e, this[e4], (e, t) => this[e2](e, t)))
            }
          }
          [e$]() {
            if (this[eY] && "number" == typeof this[eW]) {
              let e = this[eW]
              ;((this[eW] = void 0), W.close(e, (e) => (e ? this.emit("error", e) : this.emit("close"))))
            }
          }
        },
        tl = class extends th {
          [e5]() {
            let e
            if (this[tr] && "r+" === this[eG])
              try {
                e = W.openSync(this[e3], this[eG], this[eX])
              } catch (e) {
                if (e?.code === "ENOENT") return ((this[eG] = "w"), this[e5]())
                throw e
              }
            else e = W.openSync(this[e3], this[eG], this[eX])
            this[e0](null, e)
          }
          [e$]() {
            if (this[eY] && "number" == typeof this[eW]) {
              let e = this[eW]
              ;((this[eW] = void 0), W.closeSync(e), this.emit("close"))
            }
          }
          [ti](e) {
            let t = !0
            try {
              ;(this[e2](null, W.writeSync(this[eW], e, 0, e.length, this[e4])), (t = !1))
            } finally {
              if (t)
                try {
                  this[e$]()
                } catch {}
            }
          }
        },
        td = new Map([
          ["C", "cwd"],
          ["f", "file"],
          ["z", "gzip"],
          ["P", "preservePaths"],
          ["U", "unlink"],
          ["strip-components", "strip"],
          ["stripComponents", "strip"],
          ["keep-newer", "newer"],
          ["keepNewer", "newer"],
          ["keep-newer-files", "newer"],
          ["keepNewerFiles", "newer"],
          ["k", "keep"],
          ["keep-existing", "keep"],
          ["keepExisting", "keep"],
          ["m", "noMtime"],
          ["no-mtime", "noMtime"],
          ["p", "preserveOwner"],
          ["L", "follow"],
          ["h", "follow"],
          ["onentry", "onReadEntry"],
        ]),
        tc = (e) => td.get(e) || e,
        tu = (e = {}) => {
          if (!e) return {}
          let t = {}
          for (let [i, s] of Object.entries(e)) t[tc(i)] = s
          return (void 0 === t.chmod && !1 === t.noChmod && (t.chmod = !0), delete t.noChmod, t)
        },
        tp = (e, t, i, s, r) =>
          Object.assign(
            (n = [], o, a) => {
              ;(Array.isArray(n) && ((o = n), (n = {})),
                "function" == typeof o && ((a = o), (o = void 0)),
                (o = o ? Array.from(o) : []))
              let h = tu(n)
              if ((r?.(h, o), h.sync && h.file)) {
                if ("function" == typeof a) throw TypeError("callback not supported for sync tar functions")
                return e(h, o)
              }
              if (h.sync || !h.file)
                if (!h.sync || h.file) {
                  if (!h.sync && !h.file) {
                    if ("function" == typeof a) throw TypeError("callback only supported with file option")
                    return s(h, o)
                  }
                } else {
                  if ("function" == typeof a) throw TypeError("callback not supported for sync tar functions")
                  return i(h, o)
                }
              else {
                let e = t(h, o)
                return a ? e.then(() => a(), a) : e
              }
              throw Error("impossible options??")
            },
            { syncFile: e, asyncFile: t, syncNoFile: i, asyncNoFile: s, validate: r },
          ),
        tm = X.constants || { ZLIB_VERNUM: 4736 },
        tf = Object.freeze(
          Object.assign(
            Object.create(null),
            {
              Z_NO_FLUSH: 0,
              Z_PARTIAL_FLUSH: 1,
              Z_SYNC_FLUSH: 2,
              Z_FULL_FLUSH: 3,
              Z_FINISH: 4,
              Z_BLOCK: 5,
              Z_OK: 0,
              Z_STREAM_END: 1,
              Z_NEED_DICT: 2,
              Z_ERRNO: -1,
              Z_STREAM_ERROR: -2,
              Z_DATA_ERROR: -3,
              Z_MEM_ERROR: -4,
              Z_BUF_ERROR: -5,
              Z_VERSION_ERROR: -6,
              Z_NO_COMPRESSION: 0,
              Z_BEST_SPEED: 1,
              Z_BEST_COMPRESSION: 9,
              Z_DEFAULT_COMPRESSION: -1,
              Z_FILTERED: 1,
              Z_HUFFMAN_ONLY: 2,
              Z_RLE: 3,
              Z_FIXED: 4,
              Z_DEFAULT_STRATEGY: 0,
              DEFLATE: 1,
              INFLATE: 2,
              GZIP: 3,
              GUNZIP: 4,
              DEFLATERAW: 5,
              INFLATERAW: 6,
              UNZIP: 7,
              BROTLI_DECODE: 8,
              BROTLI_ENCODE: 9,
              Z_MIN_WINDOWBITS: 8,
              Z_MAX_WINDOWBITS: 15,
              Z_DEFAULT_WINDOWBITS: 15,
              Z_MIN_CHUNK: 64,
              Z_MAX_CHUNK: 1 / 0,
              Z_DEFAULT_CHUNK: 16384,
              Z_MIN_MEMLEVEL: 1,
              Z_MAX_MEMLEVEL: 9,
              Z_DEFAULT_MEMLEVEL: 8,
              Z_MIN_LEVEL: -1,
              Z_MAX_LEVEL: 9,
              Z_DEFAULT_LEVEL: -1,
              BROTLI_OPERATION_PROCESS: 0,
              BROTLI_OPERATION_FLUSH: 1,
              BROTLI_OPERATION_FINISH: 2,
              BROTLI_OPERATION_EMIT_METADATA: 3,
              BROTLI_MODE_GENERIC: 0,
              BROTLI_MODE_TEXT: 1,
              BROTLI_MODE_FONT: 2,
              BROTLI_DEFAULT_MODE: 0,
              BROTLI_MIN_QUALITY: 0,
              BROTLI_MAX_QUALITY: 11,
              BROTLI_DEFAULT_QUALITY: 11,
              BROTLI_MIN_WINDOW_BITS: 10,
              BROTLI_MAX_WINDOW_BITS: 24,
              BROTLI_LARGE_MAX_WINDOW_BITS: 30,
              BROTLI_DEFAULT_WINDOW: 22,
              BROTLI_MIN_INPUT_BLOCK_BITS: 16,
              BROTLI_MAX_INPUT_BLOCK_BITS: 24,
              BROTLI_PARAM_MODE: 0,
              BROTLI_PARAM_QUALITY: 1,
              BROTLI_PARAM_LGWIN: 2,
              BROTLI_PARAM_LGBLOCK: 3,
              BROTLI_PARAM_DISABLE_LITERAL_CONTEXT_MODELING: 4,
              BROTLI_PARAM_SIZE_HINT: 5,
              BROTLI_PARAM_LARGE_WINDOW: 6,
              BROTLI_PARAM_NPOSTFIX: 7,
              BROTLI_PARAM_NDIRECT: 8,
              BROTLI_DECODER_RESULT_ERROR: 0,
              BROTLI_DECODER_RESULT_SUCCESS: 1,
              BROTLI_DECODER_RESULT_NEEDS_MORE_INPUT: 2,
              BROTLI_DECODER_RESULT_NEEDS_MORE_OUTPUT: 3,
              BROTLI_DECODER_PARAM_DISABLE_RING_BUFFER_REALLOCATION: 0,
              BROTLI_DECODER_PARAM_LARGE_WINDOW: 1,
              BROTLI_DECODER_NO_ERROR: 0,
              BROTLI_DECODER_SUCCESS: 1,
              BROTLI_DECODER_NEEDS_MORE_INPUT: 2,
              BROTLI_DECODER_NEEDS_MORE_OUTPUT: 3,
              BROTLI_DECODER_ERROR_FORMAT_EXUBERANT_NIBBLE: -1,
              BROTLI_DECODER_ERROR_FORMAT_RESERVED: -2,
              BROTLI_DECODER_ERROR_FORMAT_EXUBERANT_META_NIBBLE: -3,
              BROTLI_DECODER_ERROR_FORMAT_SIMPLE_HUFFMAN_ALPHABET: -4,
              BROTLI_DECODER_ERROR_FORMAT_SIMPLE_HUFFMAN_SAME: -5,
              BROTLI_DECODER_ERROR_FORMAT_CL_SPACE: -6,
              BROTLI_DECODER_ERROR_FORMAT_HUFFMAN_SPACE: -7,
              BROTLI_DECODER_ERROR_FORMAT_CONTEXT_MAP_REPEAT: -8,
              BROTLI_DECODER_ERROR_FORMAT_BLOCK_LENGTH_1: -9,
              BROTLI_DECODER_ERROR_FORMAT_BLOCK_LENGTH_2: -10,
              BROTLI_DECODER_ERROR_FORMAT_TRANSFORM: -11,
              BROTLI_DECODER_ERROR_FORMAT_DICTIONARY: -12,
              BROTLI_DECODER_ERROR_FORMAT_WINDOW_BITS: -13,
              BROTLI_DECODER_ERROR_FORMAT_PADDING_1: -14,
              BROTLI_DECODER_ERROR_FORMAT_PADDING_2: -15,
              BROTLI_DECODER_ERROR_FORMAT_DISTANCE: -16,
              BROTLI_DECODER_ERROR_DICTIONARY_NOT_SET: -19,
              BROTLI_DECODER_ERROR_INVALID_ARGUMENTS: -20,
              BROTLI_DECODER_ERROR_ALLOC_CONTEXT_MODES: -21,
              BROTLI_DECODER_ERROR_ALLOC_TREE_GROUPS: -22,
              BROTLI_DECODER_ERROR_ALLOC_CONTEXT_MAP: -25,
              BROTLI_DECODER_ERROR_ALLOC_RING_BUFFER_1: -26,
              BROTLI_DECODER_ERROR_ALLOC_RING_BUFFER_2: -27,
              BROTLI_DECODER_ERROR_ALLOC_BLOCK_TYPE_TREES: -30,
              BROTLI_DECODER_ERROR_UNREACHABLE: -31,
            },
            tm,
          ),
        ),
        ty = V.Buffer.concat,
        tg = Object.getOwnPropertyDescriptor(V.Buffer, "concat"),
        tb = (e) => e,
        tw =
          tg?.writable === !0 || tg?.set !== void 0
            ? (e) => {
                V.Buffer.concat = e ? tb : ty
              }
            : (e) => {},
        tE = Symbol("_superWrite"),
        tv = class extends Error {
          code
          errno
          constructor(e, t) {
            ;(super("zlib: " + e.message, { cause: e }),
              (this.code = e.code),
              (this.errno = e.errno),
              this.code || (this.code = "ZLIB_ERROR"),
              (this.message = "zlib: " + e.message),
              Error.captureStackTrace(this, t ?? this.constructor))
          }
          get name() {
            return "ZlibError"
          }
        },
        t_ = Symbol("flushFlag"),
        tS = class extends eF {
          #e = !1
          #t = !1
          #i
          #s
          #r
          #n
          #o
          get sawError() {
            return this.#e
          }
          get handle() {
            return this.#n
          }
          get flushFlag() {
            return this.#i
          }
          constructor(e, t) {
            if (!e || "object" != typeof e) throw TypeError("invalid options for ZlibBase constructor")
            if (
              (super(e),
              (this.#i = e.flush ?? 0),
              (this.#s = e.finishFlush ?? 0),
              (this.#r = e.fullFlushFlag ?? 0),
              "function" != typeof J[t])
            )
              throw TypeError("Compression method not supported: " + t)
            try {
              this.#n = new J[t](e)
            } catch (e) {
              throw new tv(e, this.constructor)
            }
            ;((this.#o = (e) => {
              this.#e || ((this.#e = !0), this.close(), this.emit("error", e))
            }),
              this.#n?.on("error", (e) => this.#o(new tv(e))),
              this.once("end", () => this.close))
          }
          close() {
            this.#n && (this.#n.close(), (this.#n = void 0), this.emit("close"))
          }
          reset() {
            if (!this.#e) return (q(this.#n, "zlib binding closed"), this.#n.reset?.())
          }
          flush(e) {
            this.ended ||
              ("number" != typeof e && (e = this.#r), this.write(Object.assign(V.Buffer.alloc(0), { [t_]: e })))
          }
          end(e, t, i) {
            return (
              "function" == typeof e && ((i = e), (t = void 0), (e = void 0)),
              "function" == typeof t && ((i = t), (t = void 0)),
              e && (t ? this.write(e, t) : this.write(e)),
              this.flush(this.#s),
              (this.#t = !0),
              super.end(i)
            )
          }
          get ended() {
            return this.#t
          }
          [tE](e) {
            return super.write(e)
          }
          write(e, t, i) {
            let s, r
            if (
              ("function" == typeof t && ((i = t), (t = "utf8")),
              "string" == typeof e && (e = V.Buffer.from(e, t)),
              this.#e)
            )
              return
            q(this.#n, "zlib binding closed")
            let n = this.#n._handle,
              o = n.close
            n.close = () => {}
            let a = this.#n.close
            ;((this.#n.close = () => {}), tw(!0))
            try {
              let t = "number" == typeof e[t_] ? e[t_] : this.#i
              ;((s = this.#n._processChunk(e, t)), tw(!1))
            } catch (e) {
              ;(tw(!1), this.#o(new tv(e, this.write)))
            } finally {
              this.#n &&
                ((this.#n._handle = n), (n.close = o), (this.#n.close = a), this.#n.removeAllListeners("error"))
            }
            if ((this.#n && this.#n.on("error", (e) => this.#o(new tv(e, this.write))), s))
              if (Array.isArray(s) && s.length > 0) {
                let e = s[0]
                r = this[tE](V.Buffer.from(e))
                for (let e = 1; e < s.length; e++) r = this[tE](s[e])
              } else r = this[tE](V.Buffer.from(s))
            return (i && i(), r)
          }
        },
        tk = class extends tS {
          #e
          #t
          constructor(e, t) {
            ;(((e = e || {}).flush = e.flush || tf.Z_NO_FLUSH),
              (e.finishFlush = e.finishFlush || tf.Z_FINISH),
              (e.fullFlushFlag = tf.Z_FULL_FLUSH),
              super(e, t),
              (this.#e = e.level),
              (this.#t = e.strategy))
          }
          params(e, t) {
            if (!this.sawError) {
              if (!this.handle) throw Error("cannot switch params when binding is closed")
              if (!this.handle.params) throw Error("not supported in this implementation")
              if (this.#e !== e || this.#t !== t) {
                ;(this.flush(tf.Z_SYNC_FLUSH), q(this.handle, "zlib binding closed"))
                let i = this.handle.flush
                this.handle.flush = (e, t) => {
                  ;("function" == typeof e && ((t = e), (e = this.flushFlag)), this.flush(e), t?.())
                }
                try {
                  this.handle.params(e, t)
                } finally {
                  this.handle.flush = i
                }
                this.handle && ((this.#e = e), (this.#t = t))
              }
            }
          }
        },
        tR = class extends tk {
          #e
          constructor(e) {
            ;(super(e, "Gzip"), (this.#e = e && !!e.portable))
          }
          [tE](e) {
            return (this.#e && ((this.#e = !1), (e[9] = 255)), super[tE](e))
          }
        },
        tO = class extends tk {
          constructor(e) {
            super(e, "Unzip")
          }
        },
        tP = class extends tS {
          constructor(e, t) {
            ;(((e = e || {}).flush = e.flush || tf.BROTLI_OPERATION_PROCESS),
              (e.finishFlush = e.finishFlush || tf.BROTLI_OPERATION_FINISH),
              (e.fullFlushFlag = tf.BROTLI_OPERATION_FLUSH),
              super(e, t))
          }
        },
        tx = class extends tP {
          constructor(e) {
            super(e, "BrotliCompress")
          }
        },
        tI = class extends tP {
          constructor(e) {
            super(e, "BrotliDecompress")
          }
        },
        tL = class extends tS {
          constructor(e, t) {
            ;(((e = e || {}).flush = e.flush || tf.ZSTD_e_continue),
              (e.finishFlush = e.finishFlush || tf.ZSTD_e_end),
              (e.fullFlushFlag = tf.ZSTD_e_flush),
              super(e, t))
          }
        },
        tT = class extends tL {
          constructor(e) {
            super(e, "ZstdCompress")
          }
        },
        tD = class extends tL {
          constructor(e) {
            super(e, "ZstdDecompress")
          }
        },
        tA = (e) => (255 ^ e) & 255,
        tC = (e) => ((255 ^ e) + 1) & 255,
        tN = {},
        tB = { code: () => tY, isCode: () => tM, isName: () => tz, name: () => tU, normalFsTypes: () => tF }
      for (var tj in tB) ee(tN, tj, { get: tB[tj], enumerable: !0 })
      var tM = (e) => tU.has(e),
        tz = (e) => tY.has(e),
        tF = new Set(["0", "", "1", "2", "3", "4", "5", "6", "7", "D"]),
        tU = new Map([
          ["0", "File"],
          ["", "OldFile"],
          ["1", "Link"],
          ["2", "SymbolicLink"],
          ["3", "CharacterDevice"],
          ["4", "BlockDevice"],
          ["5", "Directory"],
          ["6", "FIFO"],
          ["7", "ContiguousFile"],
          ["g", "GlobalExtendedHeader"],
          ["x", "ExtendedHeader"],
          ["A", "SolarisACL"],
          ["D", "GNUDumpDir"],
          ["I", "Inode"],
          ["K", "NextFileHasLongLinkpath"],
          ["L", "NextFileHasLongPath"],
          ["M", "ContinuationFile"],
          ["N", "OldGnuLongPath"],
          ["S", "SparseFile"],
          ["V", "TapeVolumeHeader"],
          ["X", "OldExtendedHeader"],
        ]),
        tY = new Map(Array.from(tU).map((e) => [e[1], e[0]])),
        t$ = class {
          cksumValid = !1
          needPax = !1
          nullBlock = !1
          block
          path
          mode
          uid
          gid
          size
          cksum
          #e = "Unsupported"
          linkpath
          uname
          gname
          devmaj = 0
          devmin = 0
          atime
          ctime
          mtime
          charset
          comment
          constructor(e, t = 0, i, s) {
            Buffer.isBuffer(e) ? this.decode(e, t || 0, i, s) : e && this.#t(e)
          }
          decode(e, t, i, s) {
            if ((t || (t = 0), !e || !(e.length >= t + 512))) throw Error("need 512 bytes for header")
            let r = tW(e, t + 156, 1),
              n = tF.has(r),
              o = n ? i : void 0,
              a = n ? s : void 0
            if (
              ((this.path = o?.path ?? tW(e, t, 100)),
              (this.mode = o?.mode ?? a?.mode ?? tK(e, t + 100, 8)),
              (this.uid = o?.uid ?? a?.uid ?? tK(e, t + 108, 8)),
              (this.gid = o?.gid ?? a?.gid ?? tK(e, t + 116, 8)),
              (this.size = o?.size ?? a?.size ?? tK(e, t + 124, 12)),
              (this.mtime = o?.mtime ?? a?.mtime ?? tZ(e, t + 136, 12)),
              (this.cksum = tK(e, t + 148, 12)),
              a && this.#t(a, !0),
              o && this.#t(o),
              tM(r) && (this.#e = r || "0"),
              "0" === this.#e && "/" === this.path.slice(-1) && (this.#e = "5"),
              "5" === this.#e && (this.size = 0),
              (this.linkpath = tW(e, t + 157, 100)),
              "ustar\x0000" === e.subarray(t + 257, t + 265).toString())
            )
              if (
                ((this.uname = o?.uname ?? a?.uname ?? tW(e, t + 265, 32)),
                (this.gname = o?.gname ?? a?.gname ?? tW(e, t + 297, 32)),
                (this.devmaj = o?.devmaj ?? a?.devmaj ?? tK(e, t + 329, 8) ?? 0),
                (this.devmin = o?.devmin ?? a?.devmin ?? tK(e, t + 337, 8) ?? 0),
                0 !== e[t + 475])
              ) {
                let i = tW(e, t + 345, 155)
                this.path = i + "/" + this.path
              } else {
                let r = tW(e, t + 345, 130)
                ;(r && (this.path = r + "/" + this.path),
                  (this.atime = i?.atime ?? s?.atime ?? tZ(e, t + 476, 12)),
                  (this.ctime = i?.ctime ?? s?.ctime ?? tZ(e, t + 488, 12)))
              }
            let h = 256
            for (let i = t; i < t + 148; i++) h += e[i]
            for (let i = t + 156; i < t + 512; i++) h += e[i]
            ;((this.cksumValid = h === this.cksum), void 0 === this.cksum && 256 === h && (this.nullBlock = !0))
          }
          #t(e, t = !1) {
            Object.assign(
              this,
              Object.fromEntries(
                Object.entries(e).filter(
                  ([e, i]) => !(null == i || ("path" === e && t) || ("linkpath" === e && t) || "global" === e),
                ),
              ),
            )
          }
          encode(e, t = 0) {
            if (
              (e || (e = this.block = Buffer.alloc(512)),
              "Unsupported" === this.#e && (this.#e = "0"),
              !(e.length >= t + 512))
            )
              throw Error("need 512 bytes for header")
            let i = this.ctime || this.atime ? 130 : 155,
              s = tH(this.path || "", i),
              r = s[0],
              n = s[1]
            ;((this.needPax = !!s[2]),
              (this.needPax = t5(e, t, 100, r) || this.needPax),
              (this.needPax = tX(e, t + 100, 8, this.mode) || this.needPax),
              (this.needPax = tX(e, t + 108, 8, this.uid) || this.needPax),
              (this.needPax = tX(e, t + 116, 8, this.gid) || this.needPax),
              (this.needPax = tX(e, t + 124, 12, this.size) || this.needPax),
              (this.needPax = t1(e, t + 136, 12, this.mtime) || this.needPax),
              (e[t + 156] = Number(this.#e.codePointAt(0))),
              (this.needPax = t5(e, t + 157, 100, this.linkpath) || this.needPax),
              e.write("ustar\x0000", t + 257, 8),
              (this.needPax = t5(e, t + 265, 32, this.uname) || this.needPax),
              (this.needPax = t5(e, t + 297, 32, this.gname) || this.needPax),
              (this.needPax = tX(e, t + 329, 8, this.devmaj) || this.needPax),
              (this.needPax = tX(e, t + 337, 8, this.devmin) || this.needPax),
              (this.needPax = t5(e, t + 345, i, n) || this.needPax),
              0 !== e[t + 475]
                ? (this.needPax = t5(e, t + 345, 155, n) || this.needPax)
                : ((this.needPax = t5(e, t + 345, 130, n) || this.needPax),
                  (this.needPax = t1(e, t + 476, 12, this.atime) || this.needPax),
                  (this.needPax = t1(e, t + 488, 12, this.ctime) || this.needPax)))
            let o = 256
            for (let i = t; i < t + 148; i++) o += e[i]
            for (let i = t + 156; i < t + 512; i++) o += e[i]
            return ((this.cksum = o), tX(e, t + 148, 8, this.cksum), (this.cksumValid = !0), this.needPax)
          }
          get type() {
            return "Unsupported" === this.#e ? this.#e : tU.get(this.#e)
          }
          get typeKey() {
            return this.#e
          }
          set type(e) {
            let t = String(tY.get(e))
            if (tM(t) || "Unsupported" === t) this.#e = t
            else if (tM(e)) this.#e = e
            else throw TypeError("invalid entry type: " + e)
          }
        },
        tH = (e, t) => {
          let i = e,
            s = "",
            r,
            n = a.posix.parse(e).root || "."
          if (100 > Buffer.byteLength(i)) r = [i, s, !1]
          else {
            ;((s = a.posix.dirname(i)), (i = a.posix.basename(i)))
            do
              100 >= Buffer.byteLength(i) && Buffer.byteLength(s) <= t
                ? (r = [i, s, !1])
                : Buffer.byteLength(i) > 100 && Buffer.byteLength(s) <= t
                  ? (r = [i.slice(0, 99), s, !0])
                  : ((i = a.posix.join(a.posix.basename(s), i)), (s = a.posix.dirname(s)))
            while (s !== n && void 0 === r)
            r || (r = [e.slice(0, 99), "", !0])
          }
          return r
        },
        tW = (e, t, i) =>
          e
            .subarray(t, t + i)
            .toString("utf8")
            .replace(/\0.*/, ""),
        tZ = (e, t, i) => tG(tK(e, t, i)),
        tG = (e) => (void 0 === e ? void 0 : new Date(1e3 * e)),
        tK = (e, t, i) =>
          128 & Number(e[t])
            ? ((e) => {
                let t = e[0],
                  i =
                    128 === t
                      ? ((e) => {
                          for (var t = e.length, i = 0, s = t - 1; s > -1; s--) {
                            var r = Number(e[s])
                            0 !== r && (i += r * Math.pow(256, t - s - 1))
                          }
                          return i
                        })(e.subarray(1, e.length))
                      : 255 === t
                        ? ((e) => {
                            for (var t = e.length, i = 0, s = !1, r = t - 1; r > -1; r--) {
                              var n,
                                o = Number(e[r])
                              ;(s ? (n = tA(o)) : 0 === o ? (n = o) : ((s = !0), (n = tC(o))),
                                0 !== n && (i -= n * Math.pow(256, t - r - 1)))
                            }
                            return i
                          })(e)
                        : null
                if (null === i) throw Error("invalid base256 encoding")
                if (!Number.isSafeInteger(i)) throw Error("parsed number outside of javascript safe integer range")
                return i
              })(e.subarray(t, t + i))
            : tq(e, t, i),
        tq = (e, t, i) => {
          let s
          return isNaN(
            (s = parseInt(
              e
                .subarray(t, t + i)
                .toString("utf8")
                .replace(/\0.*$/, "")
                .trim(),
              8,
            )),
          )
            ? void 0
            : s
        },
        tV = { 12: 0x1ffffffff, 8: 2097151 },
        tX = (e, t, i, s) =>
          void 0 !== s &&
          (s > tV[i] || s < 0
            ? (((e, t) => {
                if (Number.isSafeInteger(e))
                  e < 0
                    ? ((e, t) => {
                        t[0] = 255
                        var i = !1
                        e *= -1
                        for (var s = t.length; s > 1; s--) {
                          var r = 255 & e
                          ;((e = Math.floor(e / 256)),
                            i ? (t[s - 1] = tA(r)) : 0 === r ? (t[s - 1] = 0) : ((i = !0), (t[s - 1] = tC(r))))
                        }
                      })(e, t)
                    : ((e, t) => {
                        t[0] = 128
                        for (var i = t.length; i > 1; i--) ((t[i - 1] = 255 & e), (e = Math.floor(e / 256)))
                      })(e, t)
                else throw Error("cannot encode number outside of javascript safe integer range")
              })(s, e.subarray(t, t + i)),
              !0)
            : (tJ(e, t, i, s), !1)),
        tJ = (e, t, i, s) => e.write(tQ(s, i), t, i, "ascii"),
        tQ = (e, t) => t0(Math.floor(e).toString(8), t),
        t0 = (e, t) => (e.length === t - 1 ? e : Array(t - e.length - 1).join("0") + e + " ") + "\0",
        t1 = (e, t, i, s) => void 0 !== s && tX(e, t, i, s.getTime() / 1e3),
        t2 = Array(156).join("\0"),
        t5 = (e, t, i, s) =>
          void 0 !== s && (e.write(s + t2, t, i, "utf8"), s.length !== Buffer.byteLength(s) || s.length > i),
        t3 = class e {
          atime
          mtime
          ctime
          charset
          comment
          gid
          uid
          gname
          uname
          linkpath
          dev
          ino
          nlink
          path
          size
          mode
          global
          constructor(e, t = !1) {
            ;((this.atime = e.atime),
              (this.charset = e.charset),
              (this.comment = e.comment),
              (this.ctime = e.ctime),
              (this.dev = e.dev),
              (this.gid = e.gid),
              (this.global = t),
              (this.gname = e.gname),
              (this.ino = e.ino),
              (this.linkpath = e.linkpath),
              (this.mtime = e.mtime),
              (this.nlink = e.nlink),
              (this.path = e.path),
              (this.size = e.size),
              (this.uid = e.uid),
              (this.uname = e.uname))
          }
          encode() {
            let e = this.encodeBody()
            if ("" === e) return Buffer.allocUnsafe(0)
            let t = Buffer.byteLength(e),
              i = 512 * Math.ceil(1 + t / 512),
              s = Buffer.allocUnsafe(i)
            for (let e = 0; e < 512; e++) s[e] = 0
            ;(new t$({
              path: ("PaxHeader/" + (0, a.basename)(this.path ?? "")).slice(0, 99),
              mode: this.mode || 420,
              uid: this.uid,
              gid: this.gid,
              size: t,
              mtime: this.mtime,
              type: this.global ? "GlobalExtendedHeader" : "ExtendedHeader",
              linkpath: "",
              uname: this.uname || "",
              gname: this.gname || "",
              devmaj: 0,
              devmin: 0,
              atime: this.atime,
              ctime: this.ctime,
            }).encode(s),
              s.write(e, 512, t, "utf8"))
            for (let e = t + 512; e < s.length; e++) s[e] = 0
            return s
          }
          encodeBody() {
            return (
              this.encodeField("path") +
              this.encodeField("ctime") +
              this.encodeField("atime") +
              this.encodeField("dev") +
              this.encodeField("ino") +
              this.encodeField("nlink") +
              this.encodeField("charset") +
              this.encodeField("comment") +
              this.encodeField("gid") +
              this.encodeField("gname") +
              this.encodeField("linkpath") +
              this.encodeField("mtime") +
              this.encodeField("size") +
              this.encodeField("uid") +
              this.encodeField("uname")
            )
          }
          encodeField(e) {
            if (void 0 === this[e]) return ""
            let t = this[e],
              i =
                " " +
                ("dev" === e || "ino" === e || "nlink" === e ? "SCHILY." : "") +
                e +
                "=" +
                (t instanceof Date ? t.getTime() / 1e3 : t) +
                `
`,
              s = Buffer.byteLength(i),
              r = Math.floor(Math.log(s) / Math.log(10)) + 1
            return (s + r >= Math.pow(10, r) && (r += 1), r + s + i)
          }
          static parse(t, i, s = !1) {
            return new e(t4(t8(t), i), s)
          }
        },
        t4 = (e, t) => (t ? Object.assign({}, t, e) : e),
        t8 = (e) =>
          e
            .replace(/\n$/, "")
            .split(
              `
`,
            )
            .reduce(t9, Object.create(null)),
        t9 = (e, t) => {
          let i = parseInt(t, 10)
          if (i !== Buffer.byteLength(t) + 1) return e
          let s = (t = t.slice((i + " ").length)).split("="),
            r = s.shift()
          if (!r) return e
          let n = r.replace(/^SCHILY\.(dev|ino|nlink)/, "$1"),
            o = s.join("=")
          return (
            (e[n] = /^([A-Z]+\.)?([mac]|birth|creation)time$/.test(n)
              ? new Date(1e3 * Number(o))
              : /^[0-9]+$/.test(o)
                ? +o
                : o),
            e
          )
        },
        t6 =
          "win32" !== (process.env.TESTING_TAR_FAKE_PLATFORM || process.platform)
            ? (e) => e
            : (e) => e && e.replaceAll(/\\/g, "/"),
        t7 = class extends eF {
          extended
          globalExtended
          header
          startBlockSize
          blockRemain
          remain
          type
          meta = !1
          ignore = !1
          path
          mode
          uid
          gid
          uname
          gname
          size = 0
          mtime
          atime
          ctime
          linkpath
          dev
          ino
          nlink
          invalid = !1
          absolute
          unsupported = !1
          constructor(e, t, i) {
            switch (
              (super({}),
              this.pause(),
              (this.extended = t),
              (this.globalExtended = i),
              (this.header = e),
              (this.remain = e.size ?? 0),
              (this.startBlockSize = 512 * Math.ceil(this.remain / 512)),
              (this.blockRemain = this.startBlockSize),
              (this.type = e.type),
              this.type)
            ) {
              case "File":
              case "OldFile":
              case "Link":
              case "SymbolicLink":
              case "CharacterDevice":
              case "BlockDevice":
              case "Directory":
              case "FIFO":
              case "ContiguousFile":
              case "GNUDumpDir":
                break
              case "NextFileHasLongLinkpath":
              case "NextFileHasLongPath":
              case "OldGnuLongPath":
              case "GlobalExtendedHeader":
              case "ExtendedHeader":
              case "OldExtendedHeader":
                this.meta = !0
                break
              default:
                this.ignore = !0
            }
            if (!e.path) throw Error("no path provided for tar.ReadEntry")
            ;((this.path = t6(e.path)),
              (this.mode = e.mode),
              this.mode && (this.mode = 4095 & this.mode),
              (this.uid = e.uid),
              (this.gid = e.gid),
              (this.uname = e.uname),
              (this.gname = e.gname),
              (this.size = this.remain),
              (this.mtime = e.mtime),
              (this.atime = e.atime),
              (this.ctime = e.ctime),
              (this.linkpath = e.linkpath ? t6(e.linkpath) : void 0),
              (this.uname = e.uname),
              (this.gname = e.gname),
              t && this.#e(t),
              i && this.#e(i, !0))
          }
          write(e) {
            let t = e.length
            if (t > this.blockRemain) throw Error("writing more to entry than is appropriate")
            let i = this.remain,
              s = this.blockRemain
            return (
              (this.remain = Math.max(0, i - t)),
              (this.blockRemain = Math.max(0, s - t)),
              !!this.ignore || (i >= t ? super.write(e) : super.write(e.subarray(0, i)))
            )
          }
          #e(e, t = !1) {
            ;(e.path && (e.path = t6(e.path)),
              e.linkpath && (e.linkpath = t6(e.linkpath)),
              Object.assign(
                this,
                Object.fromEntries(Object.entries(e).filter(([e, i]) => !(null == i || ("path" === e && t)))),
              ))
          }
        },
        ie = (e, t, i, s = {}) => {
          ;(e.file && (s.file = e.file),
            e.cwd && (s.cwd = e.cwd),
            (s.code = (i instanceof Error && i.code) || t),
            (s.tarCode = t),
            e.strict || !1 === s.recoverable
              ? i instanceof Error
                ? e.emit("error", Object.assign(i, s))
                : e.emit("error", Object.assign(Error(`${t}: ${i}`), s))
              : (i instanceof Error && ((s = Object.assign(i, s)), (i = i.message)), e.emit("warn", t, i, s)))
        },
        it = Buffer.from([31, 139]),
        ii = Buffer.from([40, 181, 47, 253]),
        is = Math.max(it.length, ii.length),
        ir = Symbol("state"),
        io = Symbol("writeEntry"),
        ia = Symbol("readEntry"),
        ih = Symbol("nextEntry"),
        il = Symbol("processEntry"),
        id = Symbol("extendedHeader"),
        ic = Symbol("globalExtendedHeader"),
        iu = Symbol("meta"),
        ip = Symbol("emitMeta"),
        im = Symbol("buffer"),
        iy = Symbol("queue"),
        ig = Symbol("ended"),
        ib = Symbol("emittedEnd"),
        iw = Symbol("emit"),
        iE = Symbol("unzip"),
        iv = Symbol("consumeChunk"),
        i_ = Symbol("consumeChunkSub"),
        iS = Symbol("consumeBody"),
        ik = Symbol("consumeMeta"),
        iR = Symbol("consumeHeader"),
        iO = Symbol("consuming"),
        iP = Symbol("bufferConcat"),
        ix = Symbol("maybeEnd"),
        iI = Symbol("writing"),
        iL = Symbol("aborted"),
        iT = Symbol("onDone"),
        iD = Symbol("sawValidEntry"),
        iA = Symbol("sawNullBlock"),
        iC = Symbol("sawEOF"),
        iN = Symbol("closeStream"),
        iB = () => !0,
        ij = class extends H.EventEmitter {
          file
          strict
          maxMetaEntrySize
          filter
          brotli
          zstd
          writable = !0
          readable = !1;
          [iy] = [];
          [im];
          [ia];
          [io];
          [ir] = "begin";
          [iu] = "";
          [id];
          [ic];
          [ig] = !1;
          [iE];
          [iL] = !1;
          [iD];
          [iA] = !1;
          [iC] = !1;
          [iI] = !1;
          [iO] = !1;
          [ib] = !1
          constructor(e = {}) {
            ;(super(),
              (this.file = e.file || ""),
              this.on(iT, () => {
                ;("begin" === this[ir] || !1 === this[iD]) &&
                  this.warn("TAR_BAD_ARCHIVE", "Unrecognized archive format")
              }),
              e.ondone
                ? this.on(iT, e.ondone)
                : this.on(iT, () => {
                    ;(this.emit("prefinish"), this.emit("finish"), this.emit("end"))
                  }),
              (this.strict = !!e.strict),
              (this.maxMetaEntrySize = e.maxMetaEntrySize || 1048576),
              (this.filter = "function" == typeof e.filter ? e.filter : iB))
            let t = e.file && (e.file.endsWith(".tar.br") || e.file.endsWith(".tbr"))
            this.brotli = e.gzip || e.zstd || void 0 === e.brotli ? !!t && void 0 : e.brotli
            let i = e.file && (e.file.endsWith(".tar.zst") || e.file.endsWith(".tzst"))
            ;((this.zstd = e.gzip || e.brotli || void 0 === e.zstd ? !!i || void 0 : e.zstd),
              this.on("end", () => this[iN]()),
              "function" == typeof e.onwarn && this.on("warn", e.onwarn),
              "function" == typeof e.onReadEntry && this.on("entry", e.onReadEntry))
          }
          warn(e, t, i = {}) {
            ie(this, e, t, i)
          }
          [iR](e, t) {
            let i
            void 0 === this[iD] && (this[iD] = !1)
            try {
              i = new t$(e, t, this[id], this[ic])
            } catch (e) {
              return this.warn("TAR_ENTRY_INVALID", e)
            }
            if (i.nullBlock)
              this[iA]
                ? ((this[iC] = !0), "begin" === this[ir] && (this[ir] = "header"), this[iw]("eof"))
                : ((this[iA] = !0), this[iw]("nullBlock"))
            else if (((this[iA] = !1), i.cksumValid))
              if (i.path) {
                let e = i.type
                if (/^(Symbolic)?Link$/.test(e) && !i.linkpath)
                  this.warn("TAR_ENTRY_INVALID", "linkpath required", { header: i })
                else if (/^(Symbolic)?Link$/.test(e) || /^(Global)?ExtendedHeader$/.test(e) || !i.linkpath) {
                  let e = (this[io] = new t7(i, this[id], this[ic]))
                  if (!this[iD])
                    if (e.remain) {
                      let t = () => {
                        e.invalid || (this[iD] = !0)
                      }
                      e.on("end", t)
                    } else this[iD] = !0
                  e.meta
                    ? e.size > this.maxMetaEntrySize
                      ? ((e.ignore = !0), this[iw]("ignoredEntry", e), (this[ir] = "ignore"), e.resume())
                      : e.size > 0 && ((this[iu] = ""), e.on("data", (e) => (this[iu] += e)), (this[ir] = "meta"))
                    : ((this[id] = void 0),
                      (e.ignore = e.ignore || !this.filter(e.path, e)),
                      e.ignore
                        ? (this[iw]("ignoredEntry", e), (this[ir] = e.remain ? "ignore" : "header"), e.resume())
                        : (e.remain ? (this[ir] = "body") : ((this[ir] = "header"), e.end()),
                          this[ia] ? this[iy].push(e) : (this[iy].push(e), this[ih]())))
                } else this.warn("TAR_ENTRY_INVALID", "linkpath forbidden", { header: i })
              } else this.warn("TAR_ENTRY_INVALID", "path is required", { header: i })
            else this.warn("TAR_ENTRY_INVALID", "checksum failure", { header: i })
          }
          [iN]() {
            queueMicrotask(() => this.emit("close"))
          }
          [il](e) {
            let t = !0
            if (e)
              if (Array.isArray(e)) {
                let [t, ...i] = e
                this.emit(t, ...i)
              } else ((this[ia] = e), this.emit("entry", e), e.emittedEnd || (e.on("end", () => this[ih]()), (t = !1)))
            else ((this[ia] = void 0), (t = !1))
            return t
          }
          [ih]() {
            do;
            while (this[il](this[iy].shift()))
            if (0 === this[iy].length) {
              let e = this[ia]
              !e || e.flowing || e.size === e.remain
                ? this[iI] || this.emit("drain")
                : e.once("drain", () => this.emit("drain"))
            }
          }
          [iS](e, t) {
            let i = this[io]
            if (!i) throw Error("attempt to consume body without entry??")
            let s = i.blockRemain ?? 0,
              r = s >= e.length && 0 === t ? e : e.subarray(t, t + s)
            return (i.write(r), i.blockRemain || ((this[ir] = "header"), (this[io] = void 0), i.end()), r.length)
          }
          [ik](e, t) {
            let i = this[io],
              s = this[iS](e, t)
            return (!this[io] && i && this[ip](i), s)
          }
          [iw](e, t, i) {
            0 !== this[iy].length || this[ia] ? this[iy].push([e, t, i]) : this.emit(e, t, i)
          }
          [ip](e) {
            switch ((this[iw]("meta", this[iu]), e.type)) {
              case "ExtendedHeader":
              case "OldExtendedHeader":
                this[id] = t3.parse(this[iu], this[id], !1)
                break
              case "GlobalExtendedHeader":
                this[ic] = t3.parse(this[iu], this[ic], !0)
                break
              case "NextFileHasLongPath":
              case "OldGnuLongPath": {
                let e = this[id] ?? Object.create(null)
                ;((this[id] = e), (e.path = this[iu].replace(/\0.*/, "")))
                break
              }
              case "NextFileHasLongLinkpath": {
                let e = this[id] || Object.create(null)
                ;((this[id] = e), (e.linkpath = this[iu].replace(/\0.*/, "")))
                break
              }
              default:
                throw Error("unknown meta: " + e.type)
            }
          }
          abort(e) {
            ;((this[iL] = !0), this.emit("abort", e), this.warn("TAR_ABORT", e, { recoverable: !1 }))
          }
          write(e, t, i) {
            if (
              ("function" == typeof t && ((i = t), (t = void 0)),
              "string" == typeof e && (e = Buffer.from(e, "string" == typeof t ? t : "utf8")),
              this[iL])
            )
              return (i?.(), !1)
            if ((void 0 === this[iE] || (void 0 === this.brotli && !1 === this[iE])) && e) {
              if ((this[im] && ((e = Buffer.concat([this[im], e])), (this[im] = void 0)), e.length < is))
                return ((this[im] = e), i?.(), !0)
              for (let t = 0; void 0 === this[iE] && t < it.length; t++) e[t] !== it[t] && (this[iE] = !1)
              let t = !1
              if (!1 === this[iE] && !1 !== this.zstd) {
                t = !0
                for (let i = 0; i < ii.length; i++)
                  if (e[i] !== ii[i]) {
                    t = !1
                    break
                  }
              }
              let s = void 0 === this.brotli && !t
              if (!1 === this[iE] && s)
                if (e.length < 512)
                  if (!this[ig]) return ((this[im] = e), i?.(), !0)
                  else this.brotli = !0
                else
                  try {
                    ;(new t$(e.subarray(0, 512)), (this.brotli = !1))
                  } catch {
                    this.brotli = !0
                  }
              if (void 0 === this[iE] || (!1 === this[iE] && (this.brotli || t))) {
                let s = this[ig]
                ;((this[ig] = !1),
                  (this[iE] = void 0 === this[iE] ? new tO({}) : t ? new tD({}) : new tI({})),
                  this[iE].on("data", (e) => this[iv](e)),
                  this[iE].on("error", (e) => this.abort(e)),
                  this[iE].on("end", () => {
                    ;((this[ig] = !0), this[iv]())
                  }),
                  (this[iI] = !0))
                let r = !!this[iE][s ? "end" : "write"](e)
                return ((this[iI] = !1), i?.(), r)
              }
            }
            ;((this[iI] = !0), this[iE] ? this[iE].write(e) : this[iv](e), (this[iI] = !1))
            let s = !(this[iy].length > 0) && (!this[ia] || this[ia].flowing)
            return (s || 0 !== this[iy].length || this[ia]?.once("drain", () => this.emit("drain")), i?.(), s)
          }
          [iP](e) {
            e && !this[iL] && (this[im] = this[im] ? Buffer.concat([this[im], e]) : e)
          }
          [ix]() {
            if (this[ig] && !this[ib] && !this[iL] && !this[iO]) {
              this[ib] = !0
              let e = this[io]
              if (e && e.blockRemain) {
                let t = this[im] ? this[im].length : 0
                ;(this.warn(
                  "TAR_BAD_ARCHIVE",
                  `Truncated input (needed ${e.blockRemain} more bytes, only ${t} available)`,
                  { entry: e },
                ),
                  this[im] && e.write(this[im]),
                  e.end())
              }
              this[iw](iT)
            }
          }
          [iv](e) {
            if (this[iO] && e) this[iP](e)
            else if (e || this[im]) {
              if (e) {
                if (((this[iO] = !0), this[im])) {
                  this[iP](e)
                  let t = this[im]
                  ;((this[im] = void 0), this[i_](t))
                } else this[i_](e)
                for (; this[im] && this[im]?.length >= 512 && !this[iL] && !this[iC];) {
                  let e = this[im]
                  ;((this[im] = void 0), this[i_](e))
                }
                this[iO] = !1
              }
            } else this[ix]()
            ;(!this[im] || this[ig]) && this[ix]()
          }
          [i_](e) {
            let t = 0,
              i = e.length
            for (; t + 512 <= i && !this[iL] && !this[iC];)
              switch (this[ir]) {
                case "begin":
                case "header":
                  ;(this[iR](e, t), (t += 512))
                  break
                case "ignore":
                case "body":
                  t += this[iS](e, t)
                  break
                case "meta":
                  t += this[ik](e, t)
                  break
                default:
                  throw Error("invalid state: " + this[ir])
              }
            t < i && (this[im] = this[im] ? Buffer.concat([e.subarray(t), this[im]]) : e.subarray(t))
          }
          end(e, t, i) {
            return (
              "function" == typeof e && ((i = e), (t = void 0), (e = void 0)),
              "function" == typeof t && ((i = t), (t = void 0)),
              "string" == typeof e && (e = Buffer.from(e, t)),
              i && this.once("finish", i),
              this[iL] ||
                (this[iE]
                  ? (e && this[iE].write(e), this[iE].end())
                  : ((this[ig] = !0),
                    (void 0 === this.brotli || void 0 === this.zstd) && (e = e || Buffer.alloc(0)),
                    e && this.write(e),
                    this[ix]())),
              this
            )
          }
        },
        iM = (e) => {
          let t = e.length - 1,
            i = -1
          for (; t > -1 && "/" === e.charAt(t);) ((i = t), t--)
          return -1 === i ? e : e.slice(0, i)
        },
        iz = (e, t) => {
          let i = new Map(t.map((e) => [iM(e), !0])),
            s = e.filter,
            r = (e, t = "") => {
              let s = t || (0, K.parse)(e).root || ".",
                n
              if (e === s) n = !1
              else {
                let t = i.get(e)
                n = void 0 !== t ? t : r((0, K.dirname)(e), s)
              }
              return (i.set(e, n), n)
            }
          e.filter = s ? (e, t) => s(e, t) && r(iM(e)) : (e) => r(iM(e))
        },
        iF = tp(
          (e) => {
            let t = new ij(e),
              i = e.file,
              s
            try {
              s = _.openSync(i, "r")
              let r = _.fstatSync(s),
                n = e.maxReadSize || 0x1000000
              if (r.size < n) {
                let e = Buffer.allocUnsafe(r.size),
                  i = _.readSync(s, e, 0, r.size, 0)
                t.end(i === e.byteLength ? e : e.subarray(0, i))
              } else {
                let e = 0,
                  i = Buffer.allocUnsafe(n)
                for (; e < r.size;) {
                  let r = _.readSync(s, i, 0, n, e)
                  if (0 === r) break
                  ;((e += r), t.write(i.subarray(0, r)))
                }
                t.end()
              }
            } finally {
              if ("number" == typeof s)
                try {
                  _.closeSync(s)
                } catch {}
            }
          },
          (e, t) => {
            let i = new ij(e),
              s = e.maxReadSize || 0x1000000,
              r = e.file
            return new Promise((e, t) => {
              ;(i.on("error", t),
                i.on("end", e),
                _.stat(r, (e, n) => {
                  if (e) t(e)
                  else {
                    let e = new to(r, { readSize: s, size: n.size })
                    ;(e.on("error", t), e.pipe(i))
                  }
                }))
            })
          },
          (e) => new ij(e),
          (e) => new ij(e),
          (e, t) => {
            let i
            ;(t?.length && iz(e, t),
              e.noResume ||
                ((i = e.onReadEntry),
                (e.onReadEntry = i
                  ? (e) => {
                      ;(i(e), e.resume())
                    }
                  : (e) => e.resume())))
          },
        ),
        iU = (e, t, i) => (
          (e &= 4095),
          i && (e = (384 | e) & -19),
          t && (256 & e && (e |= 64), 32 & e && (e |= 8), 4 & e && (e |= 1)),
          e
        ),
        { isAbsolute: iY, parse: i$ } = a.win32,
        iH = (e) => {
          let t = "",
            i = i$(e)
          for (; iY(e) || i.root;) {
            let s = "/" === e.charAt(0) && "//?/" !== e.slice(0, 4) ? "/" : i.root
            ;((e = e.slice(s.length)), (t += s), (i = i$(e)))
          }
          return [t, e]
        },
        iW = ["|", "<", ">", "?", ":"],
        iZ = iW.map((e) => String.fromCodePoint(61440 + Number(e.codePointAt(0)))),
        iG = new Map(iW.map((e, t) => [e, iZ[t]])),
        iK = new Map(iZ.map((e, t) => [e, iW[t]])),
        iq = (e) => iW.reduce((e, t) => e.split(t).join(iG.get(t)), e),
        iV = (e, t) => (t ? ((e = t6(e).replace(/^\.(\/|$)/, "")), iM(t) + "/" + e) : t6(e)),
        iX = Symbol("process"),
        iJ = Symbol("file"),
        iQ = Symbol("directory"),
        i0 = Symbol("symlink"),
        i1 = Symbol("hardlink"),
        i2 = Symbol("header"),
        i5 = Symbol("read"),
        i3 = Symbol("lstat"),
        i4 = Symbol("onlstat"),
        i8 = Symbol("onread"),
        i9 = Symbol("onreadlink"),
        i6 = Symbol("openfile"),
        i7 = Symbol("onopenfile"),
        se = Symbol("close"),
        st = Symbol("mode"),
        si = Symbol("awaitDrain"),
        ss = Symbol("ondrain"),
        sr = Symbol("prefix"),
        sn = class extends eF {
          path
          portable
          myuid = (process.getuid && process.getuid()) || 0
          myuser = process.env.USER || ""
          maxReadSize
          linkCache
          statCache
          preservePaths
          cwd
          strict
          mtime
          noPax
          noMtime
          prefix
          fd
          blockLen = 0
          blockRemain = 0
          buf
          pos = 0
          remain = 0
          length = 0
          offset = 0
          win32
          absolute
          header
          type
          linkpath
          stat
          onWriteEntry
          #e = !1
          constructor(e, t = {}) {
            let i,
              s = tu(t)
            ;(super(),
              (this.path = t6(e)),
              (this.portable = !!s.portable),
              (this.maxReadSize = s.maxReadSize || 0x1000000),
              (this.linkCache = s.linkCache || new Map()),
              (this.statCache = s.statCache || new Map()),
              (this.preservePaths = !!s.preservePaths),
              (this.cwd = t6(s.cwd || process.cwd())),
              (this.strict = !!s.strict),
              (this.noPax = !!s.noPax),
              (this.noMtime = !!s.noMtime),
              (this.mtime = s.mtime),
              (this.prefix = s.prefix ? t6(s.prefix) : void 0),
              (this.onWriteEntry = s.onWriteEntry),
              "function" == typeof s.onwarn && this.on("warn", s.onwarn))
            let r = !1
            if (!this.preservePaths) {
              let [e, t] = iH(this.path)
              e && "string" == typeof t && ((this.path = t), (r = e))
            }
            ;((this.win32 = !!s.win32 || "win32" === process.platform),
              this.win32 &&
                ((this.path =
                  ((i = this.path.replaceAll(/\\/g, "/")), iZ.reduce((e, t) => e.split(t).join(iK.get(t)), i))),
                (e = e.replaceAll(/\\/g, "/"))),
              (this.absolute = t6(s.absolute || K.resolve(this.cwd, e))),
              "" === this.path && (this.path = "./"),
              r &&
                this.warn("TAR_ENTRY_INFO", `stripping ${r} from absolute path`, { entry: this, path: r + this.path }))
            let n = this.statCache.get(this.absolute)
            n ? this[i4](n) : this[i3]()
          }
          warn(e, t, i = {}) {
            return ie(this, e, t, i)
          }
          emit(e, ...t) {
            return ("error" === e && (this.#e = !0), super.emit(e, ...t))
          }
          [i3]() {
            W.lstat(this.absolute, (e, t) => {
              if (e) return this.emit("error", e)
              this[i4](t)
            })
          }
          [i4](e) {
            ;(this.statCache.set(this.absolute, e),
              (this.stat = e),
              e.isFile() || (e.size = 0),
              (this.type = sh(e)),
              this.emit("stat", e),
              this[iX]())
          }
          [iX]() {
            switch (this.type) {
              case "File":
                return this[iJ]()
              case "Directory":
                return this[iQ]()
              case "SymbolicLink":
                return this[i0]()
              default:
                return this.end()
            }
          }
          [st](e) {
            return iU(e, "Directory" === this.type, this.portable)
          }
          [sr](e) {
            return iV(e, this.prefix)
          }
          [i2]() {
            if (!this.stat) throw Error("cannot write header before stat")
            ;("Directory" === this.type && this.portable && (this.noMtime = !0),
              this.onWriteEntry?.(this),
              (this.header = new t$({
                path: this[sr](this.path),
                linkpath: "Link" === this.type && void 0 !== this.linkpath ? this[sr](this.linkpath) : this.linkpath,
                mode: this[st](this.stat.mode),
                uid: this.portable ? void 0 : this.stat.uid,
                gid: this.portable ? void 0 : this.stat.gid,
                size: this.stat.size,
                mtime: this.noMtime ? void 0 : this.mtime || this.stat.mtime,
                type: "Unsupported" === this.type ? void 0 : this.type,
                uname: this.portable ? void 0 : this.stat.uid === this.myuid ? this.myuser : "",
                atime: this.portable ? void 0 : this.stat.atime,
                ctime: this.portable ? void 0 : this.stat.ctime,
              })),
              this.header.encode() &&
                !this.noPax &&
                super.write(
                  new t3({
                    atime: this.portable ? void 0 : this.header.atime,
                    ctime: this.portable ? void 0 : this.header.ctime,
                    gid: this.portable ? void 0 : this.header.gid,
                    mtime: this.noMtime ? void 0 : this.mtime || this.header.mtime,
                    path: this[sr](this.path),
                    linkpath:
                      "Link" === this.type && void 0 !== this.linkpath ? this[sr](this.linkpath) : this.linkpath,
                    size: this.header.size,
                    uid: this.portable ? void 0 : this.header.uid,
                    uname: this.portable ? void 0 : this.header.uname,
                    dev: this.portable ? void 0 : this.stat.dev,
                    ino: this.portable ? void 0 : this.stat.ino,
                    nlink: this.portable ? void 0 : this.stat.nlink,
                  }).encode(),
                ))
            let e = this.header?.block
            if (!e) throw Error("failed to encode header")
            super.write(e)
          }
          [iQ]() {
            if (!this.stat) throw Error("cannot create directory entry without stat")
            ;("/" !== this.path.slice(-1) && (this.path += "/"), (this.stat.size = 0), this[i2](), this.end())
          }
          [i0]() {
            W.readlink(this.absolute, (e, t) => {
              if (e) return this.emit("error", e)
              this[i9](t)
            })
          }
          [i9](e) {
            ;((this.linkpath = t6(e)), this[i2](), this.end())
          }
          [i1](e) {
            if (!this.stat) throw Error("cannot create link entry without stat")
            ;((this.type = "Link"),
              (this.linkpath = t6(K.relative(this.cwd, e))),
              (this.stat.size = 0),
              this[i2](),
              this.end())
          }
          [iJ]() {
            if (!this.stat) throw Error("cannot create file entry without stat")
            if (this.stat.nlink > 1) {
              let e = `${this.stat.dev}:${this.stat.ino}`,
                t = this.linkCache.get(e)
              if (t?.indexOf(this.cwd) === 0) return this[i1](t)
              this.linkCache.set(e, this.absolute)
            }
            if ((this[i2](), 0 === this.stat.size)) return this.end()
            this[i6]()
          }
          [i6]() {
            W.open(this.absolute, "r", (e, t) => {
              if (e) return this.emit("error", e)
              this[i7](t)
            })
          }
          [i7](e) {
            if (((this.fd = e), this.#e)) return this[se]()
            if (!this.stat) throw Error("should stat before calling onopenfile")
            ;((this.blockLen = 512 * Math.ceil(this.stat.size / 512)), (this.blockRemain = this.blockLen))
            let t = Math.min(this.blockLen, this.maxReadSize)
            ;((this.buf = Buffer.allocUnsafe(t)),
              (this.offset = 0),
              (this.pos = 0),
              (this.remain = this.stat.size),
              (this.length = this.buf.length),
              this[i5]())
          }
          [i5]() {
            let { fd: e, buf: t, offset: i, length: s, pos: r } = this
            if (void 0 === e || void 0 === t) throw Error("cannot read file without first opening")
            W.read(e, t, i, s, r, (e, t) => {
              if (e) return this[se](() => this.emit("error", e))
              this[i8](t)
            })
          }
          [se](e = () => {}) {
            void 0 !== this.fd && W.close(this.fd, e)
          }
          [i8](e) {
            if (e <= 0 && this.remain > 0) {
              let e = Object.assign(Error("encountered unexpected EOF"), {
                path: this.absolute,
                syscall: "read",
                code: "EOF",
              })
              return this[se](() => this.emit("error", e))
            }
            if (e > this.remain) {
              let e = Object.assign(Error("did not encounter expected EOF"), {
                path: this.absolute,
                syscall: "read",
                code: "EOF",
              })
              return this[se](() => this.emit("error", e))
            }
            if (!this.buf) throw Error("should have created buffer prior to reading")
            if (e === this.remain)
              for (let t = e; t < this.length && e < this.blockRemain; t++)
                ((this.buf[t + this.offset] = 0), e++, this.remain++)
            let t =
              0 === this.offset && e === this.buf.length ? this.buf : this.buf.subarray(this.offset, this.offset + e)
            this.write(t) ? this[ss]() : this[si](() => this[ss]())
          }
          [si](e) {
            this.once("drain", e)
          }
          write(e, t, i) {
            if (
              ("function" == typeof t && ((i = t), (t = void 0)),
              "string" == typeof e && (e = Buffer.from(e, "string" == typeof t ? t : "utf8")),
              this.blockRemain < e.length)
            ) {
              let e = Object.assign(Error("writing more data than expected"), { path: this.absolute })
              return this.emit("error", e)
            }
            return (
              (this.remain -= e.length),
              (this.blockRemain -= e.length),
              (this.pos += e.length),
              (this.offset += e.length),
              super.write(e, null, i)
            )
          }
          [ss]() {
            if (!this.remain)
              return (
                this.blockRemain && super.write(Buffer.alloc(this.blockRemain)),
                this[se]((e) => (e ? this.emit("error", e) : this.end()))
              )
            if (!this.buf) throw Error("buffer lost somehow in ONDRAIN")
            ;(this.offset >= this.length &&
              ((this.buf = Buffer.allocUnsafe(Math.min(this.blockRemain, this.buf.length))), (this.offset = 0)),
              (this.length = this.buf.length - this.offset),
              this[i5]())
          }
        },
        so = class extends sn {
          sync = !0;
          [i3]() {
            this[i4](W.lstatSync(this.absolute))
          }
          [i0]() {
            this[i9](W.readlinkSync(this.absolute))
          }
          [i6]() {
            this[i7](W.openSync(this.absolute, "r"))
          }
          [i5]() {
            let e = !0
            try {
              let { fd: t, buf: i, offset: s, length: r, pos: n } = this
              if (void 0 === t || void 0 === i) throw Error("fd and buf must be set in READ method")
              let o = W.readSync(t, i, s, r, n)
              ;(this[i8](o), (e = !1))
            } finally {
              if (e)
                try {
                  this[se](() => {})
                } catch {}
            }
          }
          [si](e) {
            e()
          }
          [se](e = () => {}) {
            ;(void 0 !== this.fd && W.closeSync(this.fd), e())
          }
        },
        sa = class extends eF {
          blockLen = 0
          blockRemain = 0
          buf = 0
          pos = 0
          remain = 0
          length = 0
          preservePaths
          portable
          strict
          noPax
          noMtime
          readEntry
          type
          prefix
          path
          mode
          uid
          gid
          uname
          gname
          header
          mtime
          atime
          ctime
          linkpath
          size
          onWriteEntry
          warn(e, t, i = {}) {
            return ie(this, e, t, i)
          }
          constructor(e, t = {}) {
            let i = tu(t)
            ;(super(),
              (this.preservePaths = !!i.preservePaths),
              (this.portable = !!i.portable),
              (this.strict = !!i.strict),
              (this.noPax = !!i.noPax),
              (this.noMtime = !!i.noMtime),
              (this.onWriteEntry = i.onWriteEntry),
              (this.readEntry = e))
            let { type: s } = e
            if ("Unsupported" === s) throw Error("writing entry that should be ignored")
            ;((this.type = s),
              "Directory" === this.type && this.portable && (this.noMtime = !0),
              (this.prefix = i.prefix),
              (this.path = t6(e.path)),
              (this.mode = void 0 !== e.mode ? this[st](e.mode) : void 0),
              (this.uid = this.portable ? void 0 : e.uid),
              (this.gid = this.portable ? void 0 : e.gid),
              (this.uname = this.portable ? void 0 : e.uname),
              (this.gname = this.portable ? void 0 : e.gname),
              (this.size = e.size),
              (this.mtime = this.noMtime ? void 0 : i.mtime || e.mtime),
              (this.atime = this.portable ? void 0 : e.atime),
              (this.ctime = this.portable ? void 0 : e.ctime),
              (this.linkpath = void 0 !== e.linkpath ? t6(e.linkpath) : void 0),
              "function" == typeof i.onwarn && this.on("warn", i.onwarn))
            let r = !1
            if (!this.preservePaths) {
              let [e, t] = iH(this.path)
              e && "string" == typeof t && ((this.path = t), (r = e))
            }
            ;((this.remain = e.size),
              (this.blockRemain = e.startBlockSize),
              this.onWriteEntry?.(this),
              (this.header = new t$({
                path: this[sr](this.path),
                linkpath: "Link" === this.type && void 0 !== this.linkpath ? this[sr](this.linkpath) : this.linkpath,
                mode: this.mode,
                uid: this.portable ? void 0 : this.uid,
                gid: this.portable ? void 0 : this.gid,
                size: this.size,
                mtime: this.noMtime ? void 0 : this.mtime,
                type: this.type,
                uname: this.portable ? void 0 : this.uname,
                atime: this.portable ? void 0 : this.atime,
                ctime: this.portable ? void 0 : this.ctime,
              })),
              r &&
                this.warn("TAR_ENTRY_INFO", `stripping ${r} from absolute path`, { entry: this, path: r + this.path }),
              this.header.encode() &&
                !this.noPax &&
                super.write(
                  new t3({
                    atime: this.portable ? void 0 : this.atime,
                    ctime: this.portable ? void 0 : this.ctime,
                    gid: this.portable ? void 0 : this.gid,
                    mtime: this.noMtime ? void 0 : this.mtime,
                    path: this[sr](this.path),
                    linkpath:
                      "Link" === this.type && void 0 !== this.linkpath ? this[sr](this.linkpath) : this.linkpath,
                    size: this.size,
                    uid: this.portable ? void 0 : this.uid,
                    uname: this.portable ? void 0 : this.uname,
                    dev: this.portable ? void 0 : this.readEntry.dev,
                    ino: this.portable ? void 0 : this.readEntry.ino,
                    nlink: this.portable ? void 0 : this.readEntry.nlink,
                  }).encode(),
                ))
            let n = this.header?.block
            if (!n) throw Error("failed to encode header")
            ;(super.write(n), e.pipe(this))
          }
          [sr](e) {
            return iV(e, this.prefix)
          }
          [st](e) {
            return iU(e, "Directory" === this.type, this.portable)
          }
          write(e, t, i) {
            ;("function" == typeof t && ((i = t), (t = void 0)),
              "string" == typeof e && (e = Buffer.from(e, "string" == typeof t ? t : "utf8")))
            let s = e.length
            if (s > this.blockRemain) throw Error("writing more to entry than is appropriate")
            return ((this.blockRemain -= s), super.write(e, i))
          }
          end(e, t, i) {
            return (
              this.blockRemain && super.write(Buffer.alloc(this.blockRemain)),
              "function" == typeof e && ((i = e), (t = void 0), (e = void 0)),
              "function" == typeof t && ((i = t), (t = void 0)),
              "string" == typeof e && (e = Buffer.from(e, t ?? "utf8")),
              i && this.once("finish", i),
              e ? super.end(e, i) : super.end(i),
              this
            )
          }
        },
        sh = (e) =>
          e.isFile() ? "File" : e.isDirectory() ? "Directory" : e.isSymbolicLink() ? "SymbolicLink" : "Unsupported",
        sl = class e {
          tail
          head
          length = 0
          static create(t = []) {
            return new e(t)
          }
          constructor(e = []) {
            for (let t of e) this.push(t)
          }
          *[Symbol.iterator]() {
            for (let e = this.head; e; e = e.next) yield e.value
          }
          removeNode(e) {
            if (e.list !== this) throw Error("removing node which does not belong to this list")
            let t = e.next,
              i = e.prev
            return (
              t && (t.prev = i),
              i && (i.next = t),
              e === this.head && (this.head = t),
              e === this.tail && (this.tail = i),
              this.length--,
              (e.next = void 0),
              (e.prev = void 0),
              (e.list = void 0),
              t
            )
          }
          unshiftNode(e) {
            if (e === this.head) return
            e.list && e.list.removeNode(e)
            let t = this.head
            ;((e.list = this),
              (e.next = t),
              t && (t.prev = e),
              (this.head = e),
              this.tail || (this.tail = e),
              this.length++)
          }
          pushNode(e) {
            if (e === this.tail) return
            e.list && e.list.removeNode(e)
            let t = this.tail
            ;((e.list = this),
              (e.prev = t),
              t && (t.next = e),
              (this.tail = e),
              this.head || (this.head = e),
              this.length++)
          }
          push(...e) {
            for (let i = 0, s = e.length; i < s; i++) {
              var t
              ;((t = this), (t.tail = new sd(e[i], t.tail, void 0, t)), t.head || (t.head = t.tail), t.length++)
            }
            return this.length
          }
          unshift(...e) {
            for (var t, i = 0, s = e.length; i < s; i++) {
              ;((t = this), (t.head = new sd(e[i], void 0, t.head, t)), t.tail || (t.tail = t.head), t.length++)
            }
            return this.length
          }
          pop() {
            if (!this.tail) return
            let e = this.tail.value,
              t = this.tail
            return (
              (this.tail = this.tail.prev),
              this.tail ? (this.tail.next = void 0) : (this.head = void 0),
              (t.list = void 0),
              this.length--,
              e
            )
          }
          shift() {
            if (!this.head) return
            let e = this.head.value,
              t = this.head
            return (
              (this.head = this.head.next),
              this.head ? (this.head.prev = void 0) : (this.tail = void 0),
              (t.list = void 0),
              this.length--,
              e
            )
          }
          forEach(e, t) {
            t = t || this
            for (let i = this.head, s = 0; i; s++) (e.call(t, i.value, s, this), (i = i.next))
          }
          forEachReverse(e, t) {
            t = t || this
            for (let i = this.tail, s = this.length - 1; i; s--) (e.call(t, i.value, s, this), (i = i.prev))
          }
          get(e) {
            let t = 0,
              i = this.head
            for (; i && t < e; t++) i = i.next
            if (t === e && i) return i.value
          }
          getReverse(e) {
            let t = 0,
              i = this.tail
            for (; i && t < e; t++) i = i.prev
            if (t === e && i) return i.value
          }
          map(t, i) {
            i = i || this
            let s = new e()
            for (let e = this.head; e;) (s.push(t.call(i, e.value, this)), (e = e.next))
            return s
          }
          mapReverse(t, i) {
            i = i || this
            var s = new e()
            for (let e = this.tail; e;) (s.push(t.call(i, e.value, this)), (e = e.prev))
            return s
          }
          reduce(e, t) {
            let i,
              s = this.head
            if (arguments.length > 1) i = t
            else if (this.head) ((s = this.head.next), (i = this.head.value))
            else throw TypeError("Reduce of empty list with no initial value")
            for (var r = 0; s; r++) ((i = e(i, s.value, r)), (s = s.next))
            return i
          }
          reduceReverse(e, t) {
            let i,
              s = this.tail
            if (arguments.length > 1) i = t
            else if (this.tail) ((s = this.tail.prev), (i = this.tail.value))
            else throw TypeError("Reduce of empty list with no initial value")
            for (let t = this.length - 1; s; t--) ((i = e(i, s.value, t)), (s = s.prev))
            return i
          }
          toArray() {
            let e = Array(this.length)
            for (let t = 0, i = this.head; i; t++) ((e[t] = i.value), (i = i.next))
            return e
          }
          toArrayReverse() {
            let e = Array(this.length)
            for (let t = 0, i = this.tail; i; t++) ((e[t] = i.value), (i = i.prev))
            return e
          }
          slice(t = 0, i = this.length) {
            ;(i < 0 && (i += this.length), t < 0 && (t += this.length))
            let s = new e()
            if (i < t || i < 0) return s
            ;(t < 0 && (t = 0), i > this.length && (i = this.length))
            let r = this.head,
              n = 0
            for (n = 0; r && n < t; n++) r = r.next
            for (; r && n < i; n++, r = r.next) s.push(r.value)
            return s
          }
          sliceReverse(t = 0, i = this.length) {
            ;(i < 0 && (i += this.length), t < 0 && (t += this.length))
            let s = new e()
            if (i < t || i < 0) return s
            ;(t < 0 && (t = 0), i > this.length && (i = this.length))
            let r = this.length,
              n = this.tail
            for (; n && r > i; r--) n = n.prev
            for (; n && r > t; r--, n = n.prev) s.push(n.value)
            return s
          }
          splice(e, t = 0, ...i) {
            ;(e > this.length && (e = this.length - 1), e < 0 && (e = this.length + e))
            let s = this.head
            for (let t = 0; s && t < e; t++) s = s.next
            let r = []
            for (let e = 0; s && e < t; e++) (r.push(s.value), (s = this.removeNode(s)))
            for (let e of (s ? s !== this.tail && (s = s.prev) : (s = this.tail), i))
              s = (function (e, t, i) {
                let s = t ? t.next : e.head,
                  r = new sd(i, t, s, e)
                return (void 0 === r.next && (e.tail = r), void 0 === r.prev && (e.head = r), e.length++, r)
              })(this, s, e)
            return r
          }
          reverse() {
            let e = this.head,
              t = this.tail
            for (let t = e; t; t = t.prev) {
              let e = t.prev
              ;((t.prev = t.next), (t.next = e))
            }
            return ((this.head = t), (this.tail = e), this)
          }
        },
        sd = class {
          list
          next
          prev
          value
          constructor(e, t, i, s) {
            ;((this.list = s),
              (this.value = e),
              t ? ((t.next = this), (this.prev = t)) : (this.prev = void 0),
              i ? ((i.prev = this), (this.next = i)) : (this.next = void 0))
          }
        },
        sc = class {
          path
          absolute
          entry
          stat
          readdir
          pending = !1
          pendingLink = !1
          ignore = !1
          piped = !1
          constructor(e, t) {
            ;((this.path = e || "./"), (this.absolute = t))
          }
        },
        su = Buffer.alloc(1024),
        sp = Symbol("onStat"),
        sm = Symbol("ended"),
        sf = Symbol("queue"),
        sy = Symbol("pendingLinks"),
        sg = Symbol("current"),
        sb = Symbol("process"),
        sw = Symbol("processing"),
        sE = Symbol("processJob"),
        sv = Symbol("jobs"),
        s_ = Symbol("jobDone"),
        sS = Symbol("addFSEntry"),
        sk = Symbol("addTarEntry"),
        sR = Symbol("stat"),
        sO = Symbol("readdir"),
        sP = Symbol("onreaddir"),
        sx = Symbol("pipe"),
        sI = Symbol("entry"),
        sL = Symbol("entryOpt"),
        sT = Symbol("writeEntryClass"),
        sD = Symbol("write"),
        sA = Symbol("ondrain"),
        sC = class extends eF {
          sync = !1
          opt
          cwd
          maxReadSize
          preservePaths
          strict
          noPax
          prefix
          linkCache
          statCache
          file
          portable
          zip
          readdirCache
          noDirRecurse
          follow
          noMtime
          mtime
          filter
          jobs;
          [sT]
          onWriteEntry;
          [sf];
          [sy] = new Map();
          [sv] = 0;
          [sw] = !1;
          [sm] = !1
          constructor(e = {}) {
            if (
              (super(),
              (this.opt = e),
              (this.file = e.file || ""),
              (this.cwd = e.cwd || process.cwd()),
              (this.maxReadSize = e.maxReadSize),
              (this.preservePaths = !!e.preservePaths),
              (this.strict = !!e.strict),
              (this.noPax = !!e.noPax),
              (this.prefix = t6(e.prefix || "")),
              (this.linkCache = e.linkCache || new Map()),
              (this.statCache = e.statCache || new Map()),
              (this.readdirCache = e.readdirCache || new Map()),
              (this.onWriteEntry = e.onWriteEntry),
              (this[sT] = sn),
              "function" == typeof e.onwarn && this.on("warn", e.onwarn),
              (this.portable = !!e.portable),
              e.gzip || e.brotli || e.zstd)
            ) {
              if (+!!e.gzip + +!!e.brotli + +!!e.zstd > 1) throw TypeError("gzip, brotli, zstd are mutually exclusive")
              if (
                (e.gzip &&
                  ("object" != typeof e.gzip && (e.gzip = {}),
                  this.portable && (e.gzip.portable = !0),
                  (this.zip = new tR(e.gzip))),
                e.brotli && ("object" != typeof e.brotli && (e.brotli = {}), (this.zip = new tx(e.brotli))),
                e.zstd && ("object" != typeof e.zstd && (e.zstd = {}), (this.zip = new tT(e.zstd))),
                !this.zip)
              )
                throw Error("impossible")
              let t = this.zip
              ;(t.on("data", (e) => super.write(e)),
                t.on("end", () => super.end()),
                t.on("drain", () => this[sA]()),
                this.on("resume", () => t.resume()))
            } else this.on("drain", this[sA])
            ;((this.noDirRecurse = !!e.noDirRecurse),
              (this.follow = !!e.follow),
              (this.noMtime = !!e.noMtime),
              e.mtime && (this.mtime = e.mtime),
              (this.filter = "function" == typeof e.filter ? e.filter : () => !0),
              (this[sf] = new sl()),
              (this[sv] = 0),
              (this.jobs = Number(e.jobs) || 4),
              (this[sw] = !1),
              (this[sm] = !1))
          }
          [sD](e) {
            return super.write(e)
          }
          add(e) {
            return (this.write(e), this)
          }
          end(e, t, i) {
            return (
              "function" == typeof e && ((i = e), (e = void 0)),
              "function" == typeof t && ((i = t), (t = void 0)),
              e && this.add(e),
              (this[sm] = !0),
              this[sb](),
              i && i(),
              this
            )
          }
          write(e) {
            if (this[sm]) throw Error("write after end")
            return ("string" == typeof e ? this[sS](e) : this[sk](e), this.flowing)
          }
          [sk](e) {
            let t = t6(K.resolve(this.cwd, e.path))
            if (this.filter(e.path, e)) {
              let i = new sc(e.path, t)
              ;((i.entry = new sa(e, this[sL](i))),
                i.entry.on("end", () => this[s_](i)),
                (this[sv] += 1),
                this[sf].push(i))
            } else e.resume()
            this[sb]()
          }
          [sS](e) {
            let t = t6(K.resolve(this.cwd, e))
            ;(this[sf].push(new sc(e, t)), this[sb]())
          }
          [sR](e) {
            ;((e.pending = !0),
              (this[sv] += 1),
              W[this.follow ? "stat" : "lstat"](e.absolute, (t, i) => {
                ;((e.pending = !1), (this[sv] -= 1), t ? this.emit("error", t) : this[sp](e, i))
              }))
          }
          [sp](e, t) {
            if ((this.statCache.set(e.absolute, t), (e.stat = t), this.filter(e.path, t))) {
              if (t.isFile() && t.nlink > 1 && !this.linkCache.get(`${t.dev}:${t.ino}`) && !this.sync)
                if (e === this[sg]) this[sE](e)
                else {
                  let i = `${t.dev}:${t.ino}`,
                    s = this[sy].get(i)
                  ;(s ? s.push(e) : this[sy].set(i, [e]), (e.pendingLink = !0), (e.pending = !0))
                }
            } else e.ignore = !0
            this[sb]()
          }
          [sO](e) {
            ;((e.pending = !0),
              (this[sv] += 1),
              W.readdir(e.absolute, (t, i) => {
                if (((e.pending = !1), (this[sv] -= 1), t)) return this.emit("error", t)
                this[sP](e, i)
              }))
          }
          [sP](e, t) {
            ;(this.readdirCache.set(e.absolute, t), (e.readdir = t), this[sb]())
          }
          [sb]() {
            if (!this[sw]) {
              this[sw] = !0
              for (let e = this[sf].head; e && this[sv] < this.jobs; e = e.next)
                if ((this[sE](e.value), e.value.ignore)) {
                  let t = e.next
                  ;(this[sf].removeNode(e), (e.next = t))
                }
              ;((this[sw] = !1),
                this[sm] &&
                  0 === this[sf].length &&
                  0 === this[sv] &&
                  (this.zip ? this.zip.end(su) : (super.write(su), super.end())))
            }
          }
          get [sg]() {
            return this[sf] && this[sf].head && this[sf].head.value
          }
          [s_](e) {
            ;(this[sf].shift(), (this[sv] -= 1))
            let { stat: t } = e
            if (t && t.isFile() && t.nlink > 1) {
              let e = `${t.dev}:${t.ino}`,
                i = this[sy].get(e)
              if (i) for (let t of (this[sy].delete(e), i)) ((t.pending = !1), this[sE](t))
            }
            this[sb]()
          }
          [sE](e) {
            if (
              (e.pending && e.pendingLink && e === this[sg] && ((e.pending = !1), (e.pendingLink = !1)), !e.pending)
            ) {
              if (e.entry) {
                e !== this[sg] || e.piped || this[sx](e)
                return
              }
              if (!e.stat) {
                let t = this.statCache.get(e.absolute)
                t ? this[sp](e, t) : this[sR](e)
              }
              if (e.stat && !e.ignore) {
                if (!this.noDirRecurse && e.stat.isDirectory() && !e.readdir) {
                  let t = this.readdirCache.get(e.absolute)
                  if ((t ? this[sP](e, t) : this[sO](e), !e.readdir)) return
                }
                if (((e.entry = this[sI](e)), !e.entry)) {
                  e.ignore = !0
                  return
                }
                e !== this[sg] || e.piped || this[sx](e)
              }
            }
          }
          [sL](e) {
            return {
              onwarn: (e, t, i) => this.warn(e, t, i),
              noPax: this.noPax,
              cwd: this.cwd,
              absolute: e.absolute,
              preservePaths: this.preservePaths,
              maxReadSize: this.maxReadSize,
              strict: this.strict,
              portable: this.portable,
              linkCache: this.linkCache,
              statCache: this.statCache,
              noMtime: this.noMtime,
              mtime: this.mtime,
              prefix: this.prefix,
              onWriteEntry: this.onWriteEntry,
            }
          }
          [sI](e) {
            this[sv] += 1
            try {
              return new this[sT](e.path, this[sL](e))
                .on("end", () => this[s_](e))
                .on("error", (e) => this.emit("error", e))
            } catch (e) {
              this.emit("error", e)
            }
          }
          [sA]() {
            this[sg] && this[sg].entry && this[sg].entry.resume()
          }
          [sx](e) {
            ;((e.piped = !0),
              e.readdir &&
                e.readdir.forEach((t) => {
                  let i = e.path,
                    s = "./" === i ? "" : i.replace(/\/*$/, "/")
                  this[sS](s + t)
                }))
            let t = e.entry,
              i = this.zip
            if (!t) throw Error("cannot pipe without source")
            i
              ? t.on("data", (e) => {
                  i.write(e) || t.pause()
                })
              : t.on("data", (e) => {
                  super.write(e) || t.pause()
                })
          }
          pause() {
            return (this.zip && this.zip.pause(), super.pause())
          }
          warn(e, t, i = {}) {
            ie(this, e, t, i)
          }
        },
        sN = class extends sC {
          sync = !0
          constructor(e) {
            ;(super(e), (this[sT] = so))
          }
          pause() {}
          resume() {}
          [sR](e) {
            let t = this.follow ? "statSync" : "lstatSync"
            this[sp](e, W[t](e.absolute))
          }
          [sO](e) {
            this[sP](e, W.readdirSync(e.absolute))
          }
          [sx](e) {
            let t = e.entry,
              i = this.zip
            if (
              (e.readdir &&
                e.readdir.forEach((t) => {
                  let i = e.path,
                    s = "./" === i ? "" : i.replace(/\/*$/, "/")
                  this[sS](s + t)
                }),
              !t)
            )
              throw Error("Cannot pipe without source")
            i
              ? t.on("data", (e) => {
                  i.write(e)
                })
              : t.on("data", (e) => {
                  super[sD](e)
                })
          }
        },
        sB = (e, t) => {
          ;(t.forEach((t) => {
            "@" === t.charAt(0)
              ? iF({ file: a.resolve(e.cwd, t.slice(1)), sync: !0, noResume: !0, onReadEntry: (t) => e.add(t) })
              : e.add(t)
          }),
            e.end())
        },
        sj = async (e, t) => {
          for (let i of t)
            "@" === i.charAt(0)
              ? await iF({
                  file: a.resolve(String(e.cwd), i.slice(1)),
                  noResume: !0,
                  onReadEntry: (t) => {
                    e.add(t)
                  },
                })
              : e.add(i)
          e.end()
        }
      tp(
        (e, t) => {
          let i = new sN(e),
            s = new tl(e.file, { mode: e.mode || 438 })
          ;(i.pipe(s), sB(i, t))
        },
        (e, t) => {
          let i = new sC(e),
            s = new th(e.file, { mode: e.mode || 438 })
          i.pipe(s)
          let r = new Promise((e, t) => {
            ;(s.on("error", t), s.on("close", e), i.on("error", t))
          })
          return (sj(i, t).catch((e) => i.emit("error", e)), r)
        },
        (e, t) => {
          let i = new sN(e)
          return (sB(i, t), i)
        },
        (e, t) => {
          let i = new sC(e)
          return (sj(i, t).catch((e) => i.emit("error", e)), i)
        },
        (e, t) => {
          if (!t?.length) throw TypeError("no paths specified to add to archive")
        },
      )
      var sM = "win32" === (process.env.__FAKE_PLATFORM__ || process.platform),
        { O_CREAT: sz, O_NOFOLLOW: sF, O_TRUNC: sU, O_WRONLY: sY } = W.constants,
        s$ = Number(process.env.__FAKE_FS_O_FILENAME__) || W.constants.UV_FS_O_FILEMAP || 0,
        sH = s$ | sU | sz | sY,
        sW = sM || "number" != typeof sF ? null : sF | sU | sz | sY,
        sZ = null !== sW ? () => sW : sM && s$ ? (e) => (e < 524288 ? sH : "w") : () => "w",
        sG = (e, t, i) => {
          try {
            return _.lchownSync(e, t, i)
          } catch (e) {
            if (e?.code !== "ENOENT") throw e
          }
        },
        sK = (e, t, i, s) => {
          _.lchown(e, t, i, (e) => {
            s(e && e?.code !== "ENOENT" ? e : null)
          })
        },
        sq = (e, t, i, s, r) => {
          t.isDirectory()
            ? sV(a.resolve(e, t.name), i, s, (n) => {
                if (n) return r(n)
                sK(a.resolve(e, t.name), i, s, r)
              })
            : sK(a.resolve(e, t.name), i, s, r)
        },
        sV = (e, t, i, s) => {
          _.readdir(e, { withFileTypes: !0 }, (r, n) => {
            if (r) {
              if ("ENOENT" === r.code) return s()
              if ("ENOTDIR" !== r.code && "ENOTSUP" !== r.code) return s(r)
            }
            if (r || !n.length) return sK(e, t, i, s)
            let o = n.length,
              a = null,
              h = (r) => {
                if (!a) {
                  if (r) return s((a = r))
                  if (0 == --o) return sK(e, t, i, s)
                }
              }
            for (let s of n) sq(e, s, t, i, h)
          })
        },
        sX = (e, t, i, s) => {
          ;(t.isDirectory() && sJ(a.resolve(e, t.name), i, s), sG(a.resolve(e, t.name), i, s))
        },
        sJ = (e, t, i) => {
          let s
          try {
            s = _.readdirSync(e, { withFileTypes: !0 })
          } catch (s) {
            if (s?.code === "ENOENT") return
            if (s?.code === "ENOTDIR" || s?.code === "ENOTSUP") return sG(e, t, i)
            throw s
          }
          for (let r of s) sX(e, r, t, i)
          return sG(e, t, i)
        },
        sQ = class extends Error {
          path
          code
          syscall = "chdir"
          constructor(e, t) {
            ;(super(`${t}: Cannot cd into '${e}'`), (this.path = e), (this.code = t))
          }
          get name() {
            return "CwdError"
          }
        },
        s0 = class extends Error {
          path
          symlink
          syscall = "symlink"
          code = "TAR_SYMLINK_ERROR"
          constructor(e, t) {
            ;(super("TAR_SYMLINK_ERROR: Cannot extract through symbolic link"), (this.symlink = e), (this.path = t))
          }
          get name() {
            return "SymlinkError"
          }
        },
        s1 = (e, t, i, s, r, n, o) => {
          if (0 === t.length) return o(null, n)
          let h = t.shift(),
            l = t6(a.resolve(e + "/" + h))
          _.mkdir(l, i, s2(l, t, i, s, r, n, o))
        },
        s2 = (e, t, i, s, r, n, o) => (a) => {
          a
            ? _.lstat(e, (h, l) => {
                if (h) ((h.path = h.path && t6(h.path)), o(h))
                else if (l.isDirectory()) s1(e, t, i, s, r, n, o)
                else if (s)
                  _.unlink(e, (a) => {
                    if (a) return o(a)
                    _.mkdir(e, i, s2(e, t, i, s, r, n, o))
                  })
                else {
                  if (l.isSymbolicLink()) return o(new s0(e, e + "/" + t.join("/")))
                  o(a)
                }
              })
            : ((n = n || e), s1(e, t, i, s, r, n, o))
        },
        s5 = Object.create(null),
        s3 = new Set(),
        s4 = "win32" === (process.env.TESTING_TAR_FAKE_PLATFORM || process.platform),
        s8 = class {
          #e = new Map()
          #t = new Map()
          #i = new Set()
          reserve(e, t) {
            let i = new Set(
              (e = s4
                ? ["win32 parallelization disabled"]
                : e.map((e) =>
                    iM(
                      (0, a.join)(
                        ((e) => {
                          ;(s3.has(e)
                            ? s3.delete(e)
                            : (s5[e] = e.normalize("NFD").toLocaleLowerCase("en").toLocaleUpperCase("en")),
                            s3.add(e))
                          let t = s5[e],
                            i = s3.size - 1e4
                          if (i > 1e3) {
                            for (let e of s3) if ((s3.delete(e), delete s5[e], --i <= 0)) break
                          }
                          return t
                        })(e),
                      ),
                    ),
                  ))
                .map((e) =>
                  e
                    .split("/")
                    .slice(0, -1)
                    .reduce((e, t) => {
                      let i = e.at(-1)
                      return (void 0 !== i && (t = (0, a.join)(i, t)), e.push(t || "/"), e)
                    }, []),
                )
                .reduce((e, t) => e.concat(t)),
            )
            for (let s of (this.#t.set(t, { dirs: i, paths: e }), e)) {
              let e = this.#e.get(s)
              e ? e.push(t) : this.#e.set(s, [t])
            }
            for (let e of i) {
              let i = this.#e.get(e)
              if (i) {
                let e = i.at(-1)
                e instanceof Set ? e.add(t) : i.push(new Set([t]))
              } else this.#e.set(e, [new Set([t])])
            }
            return this.#r(t)
          }
          #s(e) {
            let t = this.#t.get(e)
            if (!t) throw Error("function does not have any path reservations")
            return { paths: t.paths.map((e) => this.#e.get(e)), dirs: [...t.dirs].map((e) => this.#e.get(e)) }
          }
          check(e) {
            let { paths: t, dirs: i } = this.#s(e)
            return t.every((t) => t && t[0] === e) && i.every((t) => t && t[0] instanceof Set && t[0].has(e))
          }
          #r(e) {
            return !this.#i.has(e) && !!this.check(e) && (this.#i.add(e), e(() => this.#n(e)), !0)
          }
          #n(e) {
            if (!this.#i.has(e)) return !1
            let t = this.#t.get(e)
            if (!t) throw Error("invalid reservation")
            let { paths: i, dirs: s } = t,
              r = new Set()
            for (let t of i) {
              let i = this.#e.get(t)
              if (!i || i?.[0] !== e) continue
              let s = i[1]
              if (!s) {
                this.#e.delete(t)
                continue
              }
              if ((i.shift(), "function" == typeof s)) r.add(s)
              else for (let e of s) r.add(e)
            }
            for (let t of s) {
              let i = this.#e.get(t),
                s = i?.[0]
              if (!(!i || !(s instanceof Set)))
                if (1 === s.size && 1 === i.length) {
                  this.#e.delete(t)
                  continue
                } else if (1 === s.size) {
                  i.shift()
                  let e = i[0]
                  "function" == typeof e && r.add(e)
                } else s.delete(e)
            }
            return (this.#i.delete(e), r.forEach((e) => this.#r(e)), !0)
          }
        },
        s9 = Symbol("onEntry"),
        s6 = Symbol("checkFs"),
        s7 = Symbol("checkFs2"),
        re = Symbol("isReusable"),
        rt = Symbol("makeFs"),
        ri = Symbol("file"),
        rs = Symbol("directory"),
        rr = Symbol("link"),
        rn = Symbol("symlink"),
        ro = Symbol("hardlink"),
        ra = Symbol("ensureNoSymlink"),
        rh = Symbol("unsupported"),
        rl = Symbol("checkPath"),
        rd = Symbol("stripAbsolutePath"),
        rc = Symbol("mkdir"),
        ru = Symbol("onError"),
        rp = Symbol("pending"),
        rm = Symbol("pend"),
        rf = Symbol("unpend"),
        ry = Symbol("ended"),
        rg = Symbol("maybeClose"),
        rb = Symbol("skip"),
        rw = Symbol("doChown"),
        rE = Symbol("uid"),
        rv = Symbol("gid"),
        r_ = Symbol("checkedCwd"),
        rS = "win32" === (process.env.TESTING_TAR_FAKE_PLATFORM || process.platform),
        rk = (e, t, i) => (void 0 !== e && e === e >>> 0 ? e : void 0 !== t && t === t >>> 0 ? t : i),
        rR = class extends ij {
          [ry] = !1;
          [r_] = !1;
          [rp] = 0
          reservations = new s8()
          transform
          writable = !0
          readable = !1
          uid
          gid
          setOwner
          preserveOwner
          processGid
          processUid
          maxDepth
          forceChown
          win32
          newer
          keep
          noMtime
          preservePaths
          unlink
          cwd
          strip
          processUmask
          umask
          dmode
          fmode
          chmod
          constructor(e = {}) {
            if (
              ((e.ondone = () => {
                ;((this[ry] = !0), this[rg]())
              }),
              super(e),
              (this.transform = e.transform),
              (this.chmod = !!e.chmod),
              "number" == typeof e.uid || "number" == typeof e.gid)
            ) {
              if ("number" != typeof e.uid || "number" != typeof e.gid)
                throw TypeError("cannot set owner without number uid and gid")
              if (e.preserveOwner) throw TypeError("cannot preserve owner in archive and also set owner explicitly")
              ;((this.uid = e.uid), (this.gid = e.gid), (this.setOwner = !0))
            } else ((this.uid = void 0), (this.gid = void 0), (this.setOwner = !1))
            ;((this.preserveOwner =
              void 0 === e.preserveOwner && "number" != typeof e.uid
                ? !!(process.getuid && 0 === process.getuid())
                : !!e.preserveOwner),
              (this.processUid = (this.preserveOwner || this.setOwner) && process.getuid ? process.getuid() : void 0),
              (this.processGid = (this.preserveOwner || this.setOwner) && process.getgid ? process.getgid() : void 0),
              (this.maxDepth = "number" == typeof e.maxDepth ? e.maxDepth : 1024),
              (this.forceChown = !0 === e.forceChown),
              (this.win32 = !!e.win32 || rS),
              (this.newer = !!e.newer),
              (this.keep = !!e.keep),
              (this.noMtime = !!e.noMtime),
              (this.preservePaths = !!e.preservePaths),
              (this.unlink = !!e.unlink),
              (this.cwd = t6(a.resolve(e.cwd || process.cwd()))),
              (this.strip = Number(e.strip) || 0),
              (this.processUmask = this.chmod
                ? "number" == typeof e.processUmask
                  ? e.processUmask
                  : process.umask()
                : 0),
              (this.umask = "number" == typeof e.umask ? e.umask : this.processUmask),
              (this.dmode = e.dmode || 511 & ~this.umask),
              (this.fmode = e.fmode || 438 & ~this.umask),
              this.on("entry", (e) => this[s9](e)))
          }
          warn(e, t, i = {}) {
            return (("TAR_BAD_ARCHIVE" === e || "TAR_ABORT" === e) && (i.recoverable = !1), super.warn(e, t, i))
          }
          [rg]() {
            this[ry] && 0 === this[rp] && (this.emit("prefinish"), this.emit("finish"), this.emit("end"))
          }
          [rd](e, t) {
            let i = e[t],
              { type: s } = e
            if (!i || this.preservePaths) return !0
            let [r, n] = iH(i),
              o = n.replaceAll(/\\/g, "/").split("/")
            if (o.includes("..") || (rS && /^[a-z]:\.\.$/i.test(o[0] ?? ""))) {
              if ("path" === t || "Link" === s)
                return (this.warn("TAR_ENTRY_ERROR", `${t} contains '..'`, { entry: e, [t]: i }), !1)
              let r = a.posix.dirname(e.path),
                n = a.posix.normalize(a.posix.join(r, o.join("/")))
              if (n.startsWith("../") || ".." === n)
                return (this.warn("TAR_ENTRY_ERROR", `${t} escapes extraction directory`, { entry: e, [t]: i }), !1)
            }
            return (
              r &&
                ((e[t] = String(n)),
                this.warn("TAR_ENTRY_INFO", `stripping ${r} from absolute ${t}`, { entry: e, [t]: i })),
              !0
            )
          }
          [rl](e) {
            let t = t6(e.path),
              i = t.split("/")
            if (this.strip) {
              if (i.length < this.strip) return !1
              if ("Link" === e.type) {
                let t = t6(String(e.linkpath)).split("/")
                if (!(t.length >= this.strip)) return !1
                e.linkpath = t.slice(this.strip).join("/")
              }
              ;(i.splice(0, this.strip), (e.path = i.join("/")))
            }
            if (isFinite(this.maxDepth) && i.length > this.maxDepth)
              return (
                this.warn("TAR_ENTRY_ERROR", "path excessively deep", {
                  entry: e,
                  path: t,
                  depth: i.length,
                  maxDepth: this.maxDepth,
                }),
                !1
              )
            if (!this[rd](e, "path") || !this[rd](e, "linkpath")) return !1
            if (
              ((e.absolute = a.isAbsolute(e.path) ? t6(a.resolve(e.path)) : t6(a.resolve(this.cwd, e.path))),
              !this.preservePaths &&
                "string" == typeof e.absolute &&
                0 !== e.absolute.indexOf(this.cwd + "/") &&
                e.absolute !== this.cwd)
            )
              return (
                this.warn("TAR_ENTRY_ERROR", "path escaped extraction target", {
                  entry: e,
                  path: t6(e.path),
                  resolvedPath: e.absolute,
                  cwd: this.cwd,
                }),
                !1
              )
            if (e.absolute === this.cwd && "Directory" !== e.type && "GNUDumpDir" !== e.type) return !1
            if (this.win32) {
              let { root: t } = a.win32.parse(String(e.absolute))
              e.absolute = t + iq(String(e.absolute).slice(t.length))
              let { root: i } = a.win32.parse(e.path)
              e.path = i + iq(e.path.slice(i.length))
            }
            return !0
          }
          [s9](e) {
            if (!this[rl](e)) return e.resume()
            switch ((Q.equal(typeof e.absolute, "string"), e.type)) {
              case "Directory":
              case "GNUDumpDir":
                e.mode && (e.mode = 448 | e.mode)
              case "File":
              case "OldFile":
              case "ContiguousFile":
              case "Link":
              case "SymbolicLink":
                return this[s6](e)
              default:
                return this[rh](e)
            }
          }
          [ru](e, t) {
            "CwdError" === e.name
              ? this.emit("error", e)
              : (this.warn("TAR_ENTRY_ERROR", e, { entry: t }), this[rf](), t.resume())
          }
          [rc](e, t, i) {
            ;((e, t, i) => {
              e = t6(e)
              let s = t.umask ?? 18,
                r = 448 | t.mode,
                n = (r & s) != 0,
                o = t.uid,
                h = t.gid,
                l = "number" == typeof o && "number" == typeof h && (o !== t.processUid || h !== t.processGid),
                d = t.preserve,
                c = t.unlink,
                u = t6(t.cwd),
                m = (t, s) => {
                  t ? i(t) : s && l ? sV(s, o, h, (e) => m(e)) : n ? _.chmod(e, r, i) : i()
                }
              if (e === u) {
                var f
                return (
                  (f = e),
                  _.stat(f, (e, t) => {
                    ;((e || !t.isDirectory()) && (e = new sQ(f, e?.code || "ENOTDIR")), m(e))
                  })
                )
              }
              if (d) return p.mkdir(e, { mode: r, recursive: !0 }).then((e) => m(null, e ?? void 0), m)
              let y = t6(a.relative(u, e)).split("/")
              s1(u, y, r, c, u, void 0, m)
            })(
              t6(e),
              {
                uid: this.uid,
                gid: this.gid,
                processUid: this.processUid,
                processGid: this.processGid,
                umask: this.processUmask,
                preserve: this.preservePaths,
                unlink: this.unlink,
                cwd: this.cwd,
                mode: t,
              },
              i,
            )
          }
          [rw](e) {
            return (
              this.forceChown ||
              (this.preserveOwner &&
                (("number" == typeof e.uid && e.uid !== this.processUid) ||
                  ("number" == typeof e.gid && e.gid !== this.processGid))) ||
              ("number" == typeof this.uid && this.uid !== this.processUid) ||
              ("number" == typeof this.gid && this.gid !== this.processGid)
            )
          }
          [rE](e) {
            return rk(this.uid, e.uid, this.processUid)
          }
          [rv](e) {
            return rk(this.gid, e.gid, this.processGid)
          }
          [ri](e, t) {
            let i = "number" == typeof e.mode ? 4095 & e.mode : this.fmode,
              s = new th(String(e.absolute), { flags: sZ(e.size), mode: i, autoClose: !1 })
            s.on("error", (i) => {
              ;(s.fd && _.close(s.fd, () => {}), (s.write = () => !0), this[ru](i, e), t())
            })
            let r = 1,
              n = (i) => {
                if (i) {
                  ;(s.fd && _.close(s.fd, () => {}), this[ru](i, e), t())
                  return
                }
                0 == --r &&
                  void 0 !== s.fd &&
                  _.close(s.fd, (i) => {
                    ;(i ? this[ru](i, e) : this[rf](), t())
                  })
              }
            s.on("finish", () => {
              let t = String(e.absolute),
                i = s.fd
              if ("number" == typeof i && e.mtime && !this.noMtime) {
                r++
                let s = e.atime || new Date(),
                  o = e.mtime
                _.futimes(i, s, o, (e) => (e ? _.utimes(t, s, o, (t) => n(t && e)) : n()))
              }
              if ("number" == typeof i && this[rw](e)) {
                r++
                let s = this[rE](e),
                  o = this[rv](e)
                "number" == typeof s &&
                  "number" == typeof o &&
                  _.fchown(i, s, o, (e) => (e ? _.chown(t, s, o, (t) => n(t && e)) : n()))
              }
              n()
            })
            let o = (this.transform && this.transform(e)) || e
            ;(o !== e &&
              (o.on("error", (i) => {
                ;(this[ru](i, e), t())
              }),
              e.pipe(o)),
              o.pipe(s))
          }
          [rs](e, t) {
            let i = "number" == typeof e.mode ? 4095 & e.mode : this.dmode
            this[rc](String(e.absolute), i, (i) => {
              if (i) {
                ;(this[ru](i, e), t())
                return
              }
              let s = 1,
                r = () => {
                  0 == --s && (t(), this[rf](), e.resume())
                }
              ;(e.mtime && !this.noMtime && (s++, _.utimes(String(e.absolute), e.atime || new Date(), e.mtime, r)),
                this[rw](e) && (s++, _.chown(String(e.absolute), Number(this[rE](e)), Number(this[rv](e)), r)),
                r())
            })
          }
          [rh](e) {
            ;((e.unsupported = !0),
              this.warn("TAR_ENTRY_UNSUPPORTED", `unsupported entry type: ${e.type}`, { entry: e }),
              e.resume())
          }
          [rn](e, t) {
            let i = t6(a.relative(this.cwd, a.resolve(a.dirname(String(e.absolute)), String(e.linkpath)))).split("/")
            this[ra](
              e,
              this.cwd,
              i,
              () => this[rr](e, String(e.linkpath), "symlink", t),
              (i) => {
                ;(this[ru](i, e), t())
              },
            )
          }
          [ro](e, t) {
            let i = t6(a.resolve(this.cwd, String(e.linkpath))),
              s = t6(String(e.linkpath)).split("/")
            this[ra](
              e,
              this.cwd,
              s,
              () => this[rr](e, i, "link", t),
              (i) => {
                ;(this[ru](i, e), t())
              },
            )
          }
          [ra](e, t, i, s, r) {
            let n = i.shift()
            if (this.preservePaths || void 0 === n) return s()
            let o = a.resolve(t, n)
            _.lstat(o, (t, n) =>
              t ? s() : n?.isSymbolicLink() ? r(new s0(o, a.resolve(o, i.join("/")))) : void this[ra](e, o, i, s, r),
            )
          }
          [rm]() {
            this[rp]++
          }
          [rf]() {
            ;(this[rp]--, this[rg]())
          }
          [rb](e) {
            ;(this[rf](), e.resume())
          }
          [re](e, t) {
            return "File" === e.type && !this.unlink && t.isFile() && t.nlink <= 1 && !rS
          }
          [s6](e) {
            this[rm]()
            let t = [e.path]
            ;(e.linkpath && t.push(e.linkpath), this.reservations.reserve(t, (t) => this[s7](e, t)))
          }
          [s7](e, t) {
            let i = (e) => {
                t(e)
              },
              s = () => {
                this[rc](this.cwd, this.dmode, (t) => {
                  if (t) {
                    ;(this[ru](t, e), i())
                    return
                  }
                  ;((this[r_] = !0), r())
                })
              },
              r = () => {
                if (e.absolute !== this.cwd) {
                  let t = t6(a.dirname(String(e.absolute)))
                  if (t !== this.cwd)
                    return this[rc](t, this.dmode, (t) => {
                      if (t) {
                        ;(this[ru](t, e), i())
                        return
                      }
                      n()
                    })
                }
                n()
              },
              n = () => {
                _.lstat(String(e.absolute), (t, s) => {
                  if (s && (this.keep || (this.newer && s.mtime > (e.mtime ?? s.mtime)))) {
                    ;(this[rb](e), i())
                    return
                  }
                  if (t || this[re](e, s)) return this[rt](null, e, i)
                  if (s.isDirectory()) {
                    if ("Directory" === e.type) {
                      let t = this.chmod && e.mode && (4095 & s.mode) !== e.mode,
                        r = (t) => this[rt](t ?? null, e, i)
                      return t ? _.chmod(String(e.absolute), Number(e.mode), r) : r()
                    }
                    if (e.absolute !== this.cwd) return _.rmdir(String(e.absolute), (t) => this[rt](t ?? null, e, i))
                  }
                  if (e.absolute === this.cwd) return this[rt](null, e, i)
                  ;((e, t) => {
                    if (!rS) return _.unlink(e, t)
                    let i = e + ".DELETE." + (0, u.randomBytes)(16).toString("hex")
                    _.rename(e, i, (e) => {
                      if (e) return t(e)
                      _.unlink(i, t)
                    })
                  })(String(e.absolute), (t) => this[rt](t ?? null, e, i))
                })
              }
            this[r_] ? r() : s()
          }
          [rt](e, t, i) {
            if (e) {
              ;(this[ru](e, t), i())
              return
            }
            switch (t.type) {
              case "File":
              case "OldFile":
              case "ContiguousFile":
                return this[ri](t, i)
              case "Link":
                return this[ro](t, i)
              case "SymbolicLink":
                return this[rn](t, i)
              case "Directory":
              case "GNUDumpDir":
                return this[rs](t, i)
            }
          }
          [rr](e, t, i, s) {
            _[i](t, String(e.absolute), (t) => {
              ;(t ? this[ru](t, e) : (this[rf](), e.resume()), s())
            })
          }
        },
        rO = (e) => {
          try {
            return [null, e()]
          } catch (e) {
            return [e, null]
          }
        },
        rP = class extends rR {
          sync = !0;
          [rt](e, t) {
            return super[rt](e, t, () => {})
          }
          [s6](e) {
            if (!this[r_]) {
              let t = this[rc](this.cwd, this.dmode)
              if (t) return this[ru](t, e)
              this[r_] = !0
            }
            if (e.absolute !== this.cwd) {
              let t = t6(a.dirname(String(e.absolute)))
              if (t !== this.cwd) {
                let i = this[rc](t, this.dmode)
                if (i) return this[ru](i, e)
              }
            }
            let [t, i] = rO(() => _.lstatSync(String(e.absolute)))
            if (i && (this.keep || (this.newer && i.mtime > (e.mtime ?? i.mtime)))) return this[rb](e)
            if (t || this[re](e, i)) return this[rt](null, e)
            if (i.isDirectory()) {
              if ("Directory" === e.type) {
                let [t] =
                  this.chmod && e.mode && (4095 & i.mode) !== e.mode
                    ? rO(() => {
                        _.chmodSync(String(e.absolute), Number(e.mode))
                      })
                    : []
                return this[rt](t, e)
              }
              let [t] = rO(() => _.rmdirSync(String(e.absolute)))
              this[rt](t, e)
            }
            let [s] =
              e.absolute === this.cwd
                ? []
                : rO(() =>
                    ((e) => {
                      if (!rS) return _.unlinkSync(e)
                      let t = e + ".DELETE." + (0, u.randomBytes)(16).toString("hex")
                      ;(_.renameSync(e, t), _.unlinkSync(t))
                    })(String(e.absolute)),
                  )
            this[rt](s, e)
          }
          [ri](e, t) {
            let i = "number" == typeof e.mode ? 4095 & e.mode : this.fmode,
              s = (i) => {
                let s
                try {
                  _.closeSync(r)
                } catch (e) {
                  s = e
                }
                ;((i || s) && this[ru](i || s, e), t())
              },
              r
            try {
              r = _.openSync(String(e.absolute), sZ(e.size), i)
            } catch (e) {
              return s(e)
            }
            let n = (this.transform && this.transform(e)) || e
            ;(n !== e && (n.on("error", (t) => this[ru](t, e)), e.pipe(n)),
              n.on("data", (e) => {
                try {
                  _.writeSync(r, e, 0, e.length)
                } catch (e) {
                  s(e)
                }
              }),
              n.on("end", () => {
                let t = null
                if (e.mtime && !this.noMtime) {
                  let i = e.atime || new Date(),
                    s = e.mtime
                  try {
                    _.futimesSync(r, i, s)
                  } catch (r) {
                    try {
                      _.utimesSync(String(e.absolute), i, s)
                    } catch {
                      t = r
                    }
                  }
                }
                if (this[rw](e)) {
                  let i = this[rE](e),
                    s = this[rv](e)
                  try {
                    _.fchownSync(r, Number(i), Number(s))
                  } catch (r) {
                    try {
                      _.chownSync(String(e.absolute), Number(i), Number(s))
                    } catch {
                      t = t || r
                    }
                  }
                }
                s(t)
              }))
          }
          [rs](e, t) {
            let i = "number" == typeof e.mode ? 4095 & e.mode : this.dmode,
              s = this[rc](String(e.absolute), i)
            if (s) {
              ;(this[ru](s, e), t())
              return
            }
            if (e.mtime && !this.noMtime)
              try {
                _.utimesSync(String(e.absolute), e.atime || new Date(), e.mtime)
              } catch {}
            if (this[rw](e))
              try {
                _.chownSync(String(e.absolute), Number(this[rE](e)), Number(this[rv](e)))
              } catch {}
            ;(t(), e.resume())
          }
          [rc](e, t) {
            try {
              return ((e, t) => {
                e = t6(e)
                let i = t.umask ?? 18,
                  s = 448 | t.mode,
                  r = (s & i) != 0,
                  n = t.uid,
                  o = t.gid,
                  h = "number" == typeof n && "number" == typeof o && (n !== t.processUid || o !== t.processGid),
                  l = t.preserve,
                  d = t.unlink,
                  c = t6(t.cwd),
                  u = (t) => {
                    ;(t && h && sJ(t, n, o), r && _.chmodSync(e, s))
                  }
                if (e === c)
                  return (
                    ((e) => {
                      let t = !1,
                        i
                      try {
                        t = _.statSync(e).isDirectory()
                      } catch (e) {
                        i = e?.code
                      } finally {
                        if (!t) throw new sQ(e, i ?? "ENOTDIR")
                      }
                    })(c),
                    u()
                  )
                if (l) return u(_.mkdirSync(e, { mode: s, recursive: !0 }) ?? void 0)
                let p = t6(a.relative(c, e)).split("/"),
                  m
                for (let e = p.shift(), t = c; e && (t += "/" + e); e = p.shift()) {
                  t = t6(a.resolve(t))
                  try {
                    ;(_.mkdirSync(t, s), (m = m || t))
                  } catch {
                    let e = _.lstatSync(t)
                    if (e.isDirectory()) continue
                    if (d) {
                      ;(_.unlinkSync(t), _.mkdirSync(t, s), (m = m || t))
                      continue
                    }
                    if (e.isSymbolicLink()) return new s0(t, t + "/" + p.join("/"))
                  }
                }
                return u(m)
              })(t6(e), {
                uid: this.uid,
                gid: this.gid,
                processUid: this.processUid,
                processGid: this.processGid,
                umask: this.processUmask,
                preserve: this.preservePaths,
                unlink: this.unlink,
                cwd: this.cwd,
                mode: t,
              })
            } catch (e) {
              return e
            }
          }
          [ra](e, t, i, s, r) {
            if (this.preservePaths || 0 === i.length) return s()
            let n = t
            for (let e of i) {
              n = a.resolve(n, e)
              let [o, h] = rO(() => _.lstatSync(n))
              if (o) return s()
              if (h.isSymbolicLink()) return r(new s0(n, a.resolve(t, i.join("/"))))
            }
            s()
          }
          [rr](e, t, i, s) {
            let r = `${i}Sync`
            try {
              ;(_[r](t, String(e.absolute)), s(), e.resume())
            } catch (t) {
              return this[ru](t, e)
            }
          }
        }
      tp(
        (e) => {
          let t = new rP(e),
            i = e.file,
            s = _.statSync(i)
          new ta(i, { readSize: e.maxReadSize || 0x1000000, size: s.size }).pipe(t)
        },
        (e, t) => {
          let i = new rR(e),
            s = e.maxReadSize || 0x1000000,
            r = e.file
          return new Promise((e, t) => {
            ;(i.on("error", t),
              i.on("close", e),
              _.stat(r, (e, n) => {
                if (e) t(e)
                else {
                  let e = new to(r, { readSize: s, size: n.size })
                  ;(e.on("error", t), e.pipe(i))
                }
              }))
          })
        },
        (e) => new rP(e),
        (e) => new rR(e),
        (e, t) => {
          t?.length && iz(e, t)
        },
      )
      var rx = (e, t) => {
          ;(t.forEach((t) => {
            "@" === t.charAt(0)
              ? iF({ file: a.resolve(e.cwd, t.slice(1)), sync: !0, noResume: !0, onReadEntry: (t) => e.add(t) })
              : e.add(t)
          }),
            e.end())
        },
        rI = tp(
          (e, t) => {
            let i = new sN(e),
              s = !0,
              r,
              n
            try {
              var o, a, h, l, d
              let c
              try {
                r = _.openSync(e.file, "r+")
              } catch (t) {
                if (t?.code === "ENOENT") r = _.openSync(e.file, "w+")
                else throw t
              }
              let u = _.fstatSync(r),
                p = Buffer.alloc(512)
              e: for (n = 0; n < u.size; n += 512) {
                for (let e = 0, t = 0; e < 512; e += t) {
                  if (((t = _.readSync(r, p, e, p.length - e, n + e)), 0 === n && 31 === p[0] && 139 === p[1]))
                    throw Error("cannot append to compressed archives")
                  if (!t) break e
                }
                let t = new t$(p)
                if (!t.cksumValid) break
                let i = 512 * Math.ceil((t.size || 0) / 512)
                if (n + i + 512 > u.size) break
                ;((n += i), e.mtimeCache && t.mtime && e.mtimeCache.set(String(t.path), t.mtime))
              }
              ;((s = !1),
                (o = e),
                (a = i),
                (h = n),
                (l = r),
                (d = t),
                (c = new tl(o.file, { fd: l, start: h })),
                a.pipe(c),
                rx(a, d))
            } finally {
              if (s)
                try {
                  _.closeSync(r)
                } catch {}
            }
          },
          (e, t) => {
            t = Array.from(t)
            let i = new sC(e)
            return new Promise((s, r) => {
              i.on("error", r)
              let n = "r+",
                o = (h, l) =>
                  h && "ENOENT" === h.code && "r+" === n
                    ? ((n = "w+"), _.open(e.file, n, o))
                    : h || !l
                      ? r(h)
                      : void _.fstat(l, (n, o) => {
                          if (n) return _.close(l, () => r(n))
                          ;((t, i, s) => {
                            let r = (e, i) => {
                                e ? _.close(t, (t) => s(e)) : s(null, i)
                              },
                              n = 0
                            if (0 === i) return r(null, 0)
                            let o = 0,
                              a = Buffer.alloc(512),
                              h = (s, l) => {
                                if (s || void 0 === l) return r(s)
                                if ((o += l) < 512 && l) return _.read(t, a, o, a.length - o, n + o, h)
                                if (0 === n && 31 === a[0] && 139 === a[1])
                                  return r(Error("cannot append to compressed archives"))
                                if (o < 512) return r(null, n)
                                let d = new t$(a)
                                if (!d.cksumValid) return r(null, n)
                                let c = 512 * Math.ceil((d.size ?? 0) / 512)
                                if (n + c + 512 > i || (n += c + 512) >= i) return r(null, n)
                                ;(e.mtimeCache && d.mtime && e.mtimeCache.set(String(d.path), d.mtime),
                                  (o = 0),
                                  _.read(t, a, 0, 512, n, h))
                              }
                            _.read(t, a, 0, 512, n, h)
                          })(l, o.size, (n, o) => {
                            if (n) return r(n)
                            let h = new th(e.file, { fd: l, start: o })
                            ;(i.pipe(h),
                              h.on("error", r),
                              h.on("close", s),
                              (async (e, t) => {
                                for (let i of t)
                                  "@" === i.charAt(0)
                                    ? await iF({
                                        file: a.resolve(String(e.cwd), i.slice(1)),
                                        noResume: !0,
                                        onReadEntry: (t) => e.add(t),
                                      })
                                    : e.add(i)
                                e.end()
                              })(i, t))
                          })
                        })
              _.open(e.file, n, o)
            })
          },
          () => {
            throw TypeError("file is required")
          },
          () => {
            throw TypeError("file is required")
          },
          (e, t) => {
            if (!e.file) throw TypeError("file is required")
            if (e.gzip || e.brotli || e.zstd || e.file.endsWith(".br") || e.file.endsWith(".tbr"))
              throw TypeError("cannot append to compressed archives")
            if (!t?.length) throw TypeError("no paths specified to add/replace")
          },
        )
      tp(rI.syncFile, rI.asyncFile, rI.syncNoFile, rI.asyncNoFile, (e, t = []) => {
        ;(rI.validate?.(e, t), rL(e))
      })
      var rL = (e) => {
        let t = e.filter
        ;(e.mtimeCache || (e.mtimeCache = new Map()),
          (e.filter = t
            ? (i, s) => t(i, s) && !((e.mtimeCache?.get(i) ?? s.mtime ?? 0) > (s.mtime ?? 0))
            : (t, i) => !((e.mtimeCache?.get(t) ?? i.mtime ?? 0) > (i.mtime ?? 0))))
      }
      ;(g.Ikc({
        tag_name: g.YjP(),
        assets: g.YOg(g.Ikc({ name: g.YjP(), digest: g.YjP().nullish(), browser_download_url: g.YjP() })),
      }),
        g.Ikc({
          layoutVersion: g.euz(1),
          version: g.YjP(),
          target: g.YjP(),
          variant: g.euz("codex"),
          entrypoint: g.euz("bin/codex"),
          execServer: g.euz("bin/codex-exec-server"),
          resourcesDir: g.euz("codex-resources"),
          pathDir: g.euz("codex-path"),
        }))
      var rT = i(90034)
      let rD = "$HOME/.local/share/codex/desktop-cli/public",
        rA = `PATH="${rD}/current:$\{CODEX_INSTALL_DIR:-$HOME/.local/bin}:$PATH"; export PATH`
      class rC {
        options
        kind = "stdio"
        logger = (0, n.$C)("WslTransport")
        installedCodexVersion
        desktopSession = null
        disposed = !1
        attempt = 0
        constructor(e) {
          this.options = e
        }
        supportsReconnect() {
          return !0
        }
        get desktopMcpServerConfig() {
          return this.desktopSession?.mcpServerConfig ?? null
        }
        dispose() {
          ;((this.disposed = !0), this.revokeDesktopSession())
        }
        async connect() {
          if (this.disposed) throw Error("WSL transport is disposed")
          let e = ++this.attempt
          ;(this.revokeDesktopSession(), (this.installedCodexVersion = void 0))
          let { version: t, command: i } = await this.options.prepareLaunch()
          if (this.disposed || e !== this.attempt) throw Error("WSL connection was cancelled")
          if (((this.installedCodexVersion = t), null != t && !(0, s.dl)(t))) throw Error(s.qc + t)
          let n = new o.Lu({ ...this.options, hostConfig: { ...this.options.hostConfig, codex_cli_command: i } })
          if (!(0, r.JF)(t, "mcpToolExposure")) return n.connect()
          let a = await this.startDesktopSession()
          if (this.disposed || e !== this.attempt) throw (a?.dispose(), Error("WSL connection was cancelled"))
          this.desktopSession = a
          let h = () => {
            this.desktopSession === a && this.revokeDesktopSession()
          }
          try {
            return await n.connect(h)
          } catch (e) {
            throw (h(), e)
          }
        }
        async getInstalledCodexVersion() {
          return (
            void 0 !== this.installedCodexVersion ||
              (this.installedCodexVersion = await (async function (e) {
                let {
                  code: t,
                  stdout: i,
                  stderr: r,
                } = await (0, l.s)({
                  args: await (async function (e, t) {
                    var i, s
                    let r = (0, Y.hD)((0, rT.e2)()),
                      n = `if ! command -v ${r} >/dev/null 2>&1; then printf '%s\\n' ${(0, Y.hD)("Codex CLI was not found in this WSL distribution. Install Codex in WSL, add it to your shell PATH, or set CODEX_INSTALL_DIR.")} >&2; exit 127; fi; exec ${[r, ...t].join(" ")}`,
                      o = await (0, d.Mg)(e),
                      a =
                        null == o
                          ? rA
                          : `PATH="${rD}/current:$\{CODEX_INSTALL_DIR:-$HOME/.local/bin}":${(0, Y.hD)(o)}; export PATH`
                    return ((i = e), (s = `${a}; ${n}`), ["wsl.exe", ...(0, d.nS)({ distro: i, command: s })])
                  })(e, ["--version"]),
                  spawnInsideWsl: !1,
                  windowsHide: !0,
                  signal: AbortSignal.timeout(1e4),
                }).wait()
                return 0 === t ? (0, s.jZ)(i || r) : null
              })(this.options.hostConfig.distro)),
            this.installedCodexVersion
          )
        }
        async startDesktopSession() {
          let { hostConfig: e, handlers: t, isPackaged: i, resourcesPath: s } = this.options
          try {
            return await (async function ({ hostId: e, handlers: t, distro: i, resourcesPath: s, isPackaged: r }) {
              let n = await (async function (e, t) {
                var i, s
                let r,
                  n = await (async function (e) {
                    var t
                    let i,
                      s =
                        e.marketplaceRoot ??
                        (await (async function (e) {
                          let t = [e.marketplaceName, E]
                            .filter((e, t, i) => i.indexOf(e) === t)
                            .flatMap((t) => [
                              { marketplaceName: t, marketplaceRoot: (0, a.join)(e.resourcesPath, ...I, t) },
                              {
                                marketplaceName: t,
                                marketplaceRoot: (0, a.join)(e.resourcesPath, "app.asar.unpacked", ...I, t),
                              },
                            ])
                          return (
                            (
                              await Promise.all(
                                t.map(async ({ marketplaceName: e, marketplaceRoot: t }) =>
                                  (await j({ marketplaceName: e, marketplaceRoot: t })) ? t : null,
                                ),
                              )
                            ).find((e) => null != e) ?? null
                          )
                        })(e))
                    if (
                      null == s ||
                      (null != e.marketplaceRoot &&
                        !(await j({ marketplaceName: e.marketplaceName, marketplaceRoot: s })))
                    )
                      return null
                    let r = (
                      await (async function (e) {
                        return A.parseAsync(JSON.parse(await m().readFile((0, a.join)(e, ...L), "utf8")))
                      })(s)
                    ).plugins.find((t) => t.name === e.pluginName)
                    if (null == r) return null
                    let n =
                      ((t = { bundledPlugin: r, localMarketplaceRoot: s }),
                      (i = (0, a.resolve)(t.localMarketplaceRoot, t.bundledPlugin.source.path)),
                      (function (e) {
                        let t = (0, a.resolve)(e.root),
                          i = (0, a.resolve)(e.path)
                        if (i !== t && !i.startsWith(`${t}${a.sep}`))
                          throw Error(`${e.label} path escapes marketplace root: ${i}`)
                      })({ label: "bundled plugin source", path: i, root: t.localMarketplaceRoot }),
                      i)
                    return {
                      path: n,
                      version: (
                        await (async function (e) {
                          return C.parseAsync(
                            JSON.parse(await m().readFile((0, a.join)(e, ".codex-plugin", "plugin.json"), "utf8")),
                          )
                        })(n)
                      ).version,
                    }
                  })({
                    marketplaceName: f.MY,
                    pluginName: f.$M,
                    resourcesPath:
                      ((i = { resourcesPath: e }),
                      (r = i?.env ?? process.env),
                      r.CODEX_ELECTRON_BUNDLED_PLUGINS_RESOURCES_PATH?.trim() ||
                        i?.resourcesPath ||
                        process.resourcesPath),
                  })
                if (null == n) {
                  return (
                    (s = "missing-plugin"),
                    z.warning("Codex app tools unavailable for this Core launch", {
                      safe: { reason: s },
                      sensitive: {},
                    }),
                    null
                  )
                }
                let o = (0, y.zZ)((0, M.b)({ isPackaged: t, env: process.env, resourcesPath: e }))
                return { pluginPath: n.path, nodePath: o }
              })(s, r)
              if (n?.nodePath == null) return null
              let o = (0, a.join)(n.pluginPath, "server.mjs"),
                u = AbortSignal.timeout(5e3),
                p = (0, l.s)({
                  args: ["wsl.exe", "-d", i, "--exec", "/bin/sh", ...F(n.nodePath, "--check", o)],
                  spawnInsideWsl: !1,
                  windowsHide: !0,
                  signal: u,
                })
              if (0 !== (await (0, h._)(p.wait(), u)).code) return null
              let g = await (0, U.TP)({ hostId: e, handlers: t })
              return {
                mcpServerConfig: {
                  ...c.q$,
                  command: "/bin/sh",
                  args: F(n.nodePath, o),
                  cwd: "/",
                  env_vars: ["WSL_INTEROP"],
                  env: {
                    [c.dp]: g.pipePath,
                    [c.i]: g.token,
                    WSLENV: (0, d.VH)([
                      { name: c.dp, type: "windows-only" },
                      { name: c.i, type: "windows-only" },
                    ]),
                  },
                },
                dispose: g.dispose,
              }
            })({ hostId: e.id, distro: e.distro, handlers: t, isPackaged: i, resourcesPath: s })
          } catch (e) {
            return (this.logger.warning("wsl.desktop_mcp_setup_failed", { safe: {}, sensitive: { error: e } }), null)
          }
        }
        revokeDesktopSession() {
          let e = this.desktopSession
          ;((this.desktopSession = null), e?.dispose())
        }
      }
    },
    49899(e, t, i) {
      i.d(t, { dp: () => u, i: () => p, q$: () => f, Oi: () => m })
      var s = i(10931),
        r = i(39344),
        n = i(1585),
        o = i(40135),
        a = i(182)
      let h = s.rej({
          targets: s.KCZ([
            s
              .YOg(
                s.rej({
                  threadId: s.YjP().min(1),
                  hostId: s.YjP().min(1).optional(),
                  afterCursor: s.YjP().min(1).optional(),
                }),
              )
              .min(1)
              .max(8),
            s
              .YOg(s.rej({ clientThreadId: s.Uy$([o.r5, s.YjP().min(1)]) }))
              .length(1)
              .describe("One queued worktree from create_thread. Wait for its thread ID or a setup or launch failure."),
          ]),
          timeoutMs: s.aig().int().min(0).max(12e4).optional(),
        }),
        l = n.c,
        d = ["standard", "fast", "ultrafast"]
      ;([...d], [...l], [...l], [...d], a.Dv, s.Pq9().parse(r.bl(h, { io: "input" })))
      let c = s.rej({
        threadId: s.YjP().trim().min(1),
        source: s.k5n(["codex", "chatgpt"]).optional().describe("Defaults to codex."),
        hostId: s.YjP().min(1).optional(),
      })
      s.Pq9().parse(r.bl(c, { io: "input" }))
      let u = "CODEX_APP_TOOLS_PIPE_PATH",
        p = "CODEX_APP_TOOLS_TOKEN",
        m = ["create_thread", "send_message_to_thread"],
        f = {
          enabled: !0,
          enabled_tools: [],
          default_tools_approval_mode: "prompt",
          startup_timeout_sec: 10,
          tool_timeout_sec: 3600,
        }
    },
    34618(e, t, i) {
      i.d(t, { Nk: () => ee, TP: () => Q })
      var s = i(78335),
        r = i(89477),
        n = i(42524),
        o = i(7045),
        a = i.n(o),
        h = i(62228),
        l = i(86697),
        d = i.n(l)
      ;(i(6467), i(70808))
      var c = i(18075)
      i(46288)
      var u = i(25356)
      class p extends Error {
        messageBytes
        maxFrameBytes
        constructor(e, t) {
          ;(super("native pipe message exceeds frame limit"), (this.messageBytes = e), (this.maxFrameBytes = t))
        }
      }
      function m(e, t = 0xffffffff) {
        var i, s
        let r = u.Buffer.from(e, "utf8")
        if (r.length > t) throw new p(r.length, t)
        let n = u.Buffer.alloc(4 + r.length)
        return (
          (i = n),
          (s = r.length),
          "LE" === (0, h.endianness)() ? i.writeUInt32LE(s, 0) : i.writeUInt32BE(s, 0),
          r.copy(n, 4),
          n
        )
      }
      function f(e, t = 0) {
        return "LE" === (0, h.endianness)() ? e.readUInt32LE(t) : e.readUInt32BE(t)
      }
      c.j
      let y = "__native_pipe_request_"
      class g {
        pipePath
        maxIncomingFrameBytes
        maxOutgoingFrameBytes
        socketPeerAuthorizer
        events
        sockets = new Set()
        pendingDataBySocket = new Map()
        socketsByClientId = new Map()
        clientIdsBySocket = new Map()
        server = a().createServer((e) => {
          this.handleSocketConnection(e)
        })
        messageCallback = null
        nextClientId = 1
        started = !1
        ownsPipePath = !1
        constructor(e, t, i, s, r) {
          ;((this.pipePath = e),
            (this.maxIncomingFrameBytes = t),
            (this.maxOutgoingFrameBytes = i),
            (this.socketPeerAuthorizer = s),
            (this.events = r))
        }
        async start() {
          ;(await (async function (e) {
            if ("win32" !== (0, h.platform)() && (0, r.existsSync)(e)) {
              if (await E(e)) throw Error("Browser-use native pipe is already in use")
              ;(0, r.unlinkSync)(e)
            }
          })(this.pipePath),
            await new Promise((e, t) => {
              ;(this.server.once("error", t),
                this.server.listen(this.pipePath, () => {
                  ;(this.server.off("error", t), e())
                }))
            }),
            (this.started = !0),
            (this.ownsPipePath = !0),
            this.events.onListening?.(this.pipePath))
        }
        sendMessage(e) {
          if (b(e)) {
            let t = m(JSON.stringify(e), this.maxOutgoingFrameBytes)
            for (let e of this.sockets) e.destroyed || e.write(t)
            return
          }
          let t = (function (e) {
            let t
            if ("string" != typeof e.id) return
            let i = e.id
            if (!i.startsWith(y)) return
            let s = i.slice(y.length),
              r = s.indexOf(":")
            if (r < 1) return
            let n = s.slice(0, r)
            try {
              t = JSON.parse(s.slice(r + 1))
            } catch {
              return
            }
            if (w(t)) return { clientId: n, messageId: t }
          })(e)
          if (null == t) return
          let i = this.socketsByClientId.get(t.clientId)
          if (null == i) return
          e.id = t.messageId
          let s = m(JSON.stringify(e), this.maxOutgoingFrameBytes)
          i.destroyed || i.write(s)
        }
        setMessageCallback(e) {
          this.messageCallback = e
        }
        async close() {
          var e
          let t = this.ownsPipePath
          for (let e of this.sockets) e.destroy()
          ;(this.sockets.clear(),
            this.pendingDataBySocket.clear(),
            this.clientIdsBySocket.clear(),
            this.socketsByClientId.clear(),
            this.started &&
              (await new Promise((e) => {
                this.server.close(() => {
                  e()
                })
              }),
              (this.started = !1)),
            (this.ownsPipePath = !1),
            t && ((e = this.pipePath), "win32" !== (0, h.platform)() && (0, r.existsSync)(e) && (0, r.unlinkSync)(e)))
        }
        handleSocketConnection(e) {
          let t
          try {
            t = this.socketPeerAuthorizer(e)
          } catch (t) {
            ;(this.events.onAuthorizationError?.(t), e.destroy())
            return
          }
          if (!t.authorized) {
            ;(this.events.onRejectedSocket?.(t), e.destroy())
            return
          }
          ;(this.sockets.add(e), this.pendingDataBySocket.set(e, Buffer.alloc(0)))
          let i = String(this.nextClientId)
          ;((this.nextClientId += 1),
            this.clientIdsBySocket.set(e, i),
            this.socketsByClientId.set(i, e),
            e.on("data", (t) => {
              this.handleSocketData(e, t)
            }),
            e.on("error", (e) => {
              this.events.onSocketError?.(e)
            }),
            e.on("close", () => {
              ;(this.sockets.delete(e), this.pendingDataBySocket.delete(e))
              let t = this.clientIdsBySocket.get(e)
              null != t && (this.clientIdsBySocket.delete(e), this.socketsByClientId.delete(t))
            }))
        }
        handleSocketData(e, t) {
          let i = Buffer.isBuffer(t) ? t : Buffer.from(t),
            s = this.pendingDataBySocket.get(e) ?? Buffer.alloc(0),
            r = (function (e, t = 0xffffffff) {
              let i = [],
                s = 0
              for (; e.length - s >= 4;) {
                let r = f(e, s)
                if (r > t) return null
                let n = 4 + r
                if (e.length - s < n) break
                ;(i.push(e.subarray(s + 4, s + n).toString("utf8")), (s += n))
              }
              return { messages: i, remainingData: e.subarray(s) }
            })(Buffer.concat([s, i]), this.maxIncomingFrameBytes)
          if (null == r) {
            ;(this.events.onInvalidFrame?.(), this.pendingDataBySocket.delete(e), e.destroy())
            return
          }
          for (let t of (this.pendingDataBySocket.set(e, r.remainingData), r.messages)) this.handleIncomingMessage(e, t)
        }
        handleIncomingMessage(e, t) {
          var i, s, r
          let n
          try {
            n = (function (e) {
              var t
              let i = JSON.parse(e)
              if (((t = i), null == t || "object" != typeof t || Array.isArray(t)))
                throw Error("invalid transport message")
              return i
            })(t)
          } catch {
            return
          }
          if (b((i = n)) && w(i.id)) {
            let t = this.clientIdsBySocket.get(e)
            if (null == t) return
            n.id = ((s = t), (r = n.id), `${y}${s}:${JSON.stringify(r)}`)
          }
          this.messageCallback?.(n)
        }
      }
      function b(e) {
        return "method" in e && "string" == typeof e.method
      }
      function w(e) {
        return "string" == typeof e || "number" == typeof e
      }
      async function E(e) {
        return new Promise((t, i) => {
          let s = a().createConnection(e),
            r = !1,
            n = setTimeout(() => {
              o(!0)
            }, 200)
          n.unref()
          let o = (e) => {
            if (!r) {
              if (((r = !0), clearTimeout(n), s.destroy(), e instanceof Error)) return void i(e)
              t(e)
            }
          }
          ;(s.once("connect", () => {
            o(!0)
          }),
            s.once("error", (e) => {
              "ECONNREFUSED" === e.code || "ENOENT" === e.code ? o(!1) : o(e)
            }))
        })
      }
      var v = i(59325),
        _ = i(89356),
        S = i(78778),
        k = i(10931),
        R = i(39344),
        O = i(1585),
        P = i(40135),
        x = i(182)
      let I = k.rej({
          targets: k.KCZ([
            k
              .YOg(
                k.rej({
                  threadId: k.YjP().min(1),
                  hostId: k.YjP().min(1).optional(),
                  afterCursor: k.YjP().min(1).optional(),
                }),
              )
              .min(1)
              .max(8),
            k
              .YOg(k.rej({ clientThreadId: k.Uy$([P.r5, k.YjP().min(1)]) }))
              .length(1)
              .describe("One queued worktree from create_thread. Wait for its thread ID or a setup or launch failure."),
          ]),
          timeoutMs: k.aig().int().min(0).max(12e4).optional(),
        }),
        L = O.c,
        T = ["standard", "fast", "ultrafast"]
      ;([...T], [...L], [...L], [...T], x.Dv, k.Pq9().parse(R.bl(I, { io: "input" })))
      let D = k.rej({
        threadId: k.YjP().trim().min(1),
        source: k.k5n(["codex", "chatgpt"]).optional().describe("Defaults to codex."),
        hostId: k.YjP().min(1).optional(),
      })
      k.Pq9().parse(R.bl(D, { io: "input" }))
      let A = new Set(x.qD)
      function C(e) {
        let t = e.flatMap((e) =>
          "namespace" === e.type && A.has(e.name)
            ? e.tools.map((t) => ({
                annotations:
                  "codex_app" === e.name &&
                  ("send_message_to_thread" === t.name || "delete_thread" === t.name || "set_thread_speed" === t.name)
                    ? { destructiveHint: !0 }
                    : void 0,
                description: t.description,
                inputSchema: t.inputSchema,
                name: t.name,
                namespace: e.name,
              }))
            : [],
        )
        if (new Set(t.map(({ name: e }) => e)).size !== t.length) throw Error("Duplicate desktop MCP tool name")
        return t
      }
      var N = i(97065),
        B = i(69242),
        j = i(55822),
        M = i(4482),
        z = i(53258),
        F = i(19948)
      let U = "browser-use-peer-authorization.node",
        Y = (0, N.vB)("browser-use-native-pipe-peer-authorizer"),
        $ = (0, j.createRequire)(__filename),
        H = (0, N.vB)("local-plugin-mcp"),
        W = k.Ikc({
          environmentId: k.YjP().min(1),
          cwd: k.YjP().min(1).nullable(),
          includeModelDefaults: k.zMY().optional(),
          projectId: k.YjP().trim().min(1).optional(),
        }),
        Z = k.Ikc({ environmentId: k.YjP().min(1), projectId: k.YjP().trim().min(1), threadId: k.YjP().min(1) }),
        G = k.Ikc({ environmentId: k.YjP().min(1) })
      ;(i(20870),
        k.Ikc({
          threadId: k.YjP(),
          hostId: k.YjP(),
          turnId: k.YjP(),
          before: k.KCZ([k.YjP().min(1), k.Ikc({ index: k.aig().int().nonnegative(), id: k.YjP() })]),
        }),
        k.Ikc({ turnId: k.YjP().min(1), nextItemIndex: k.aig().int().nonnegative().optional() }))
      let K = k.Ikc({
        environmentId: k.YjP().min(1),
        threadId: k.YjP().min(1),
        cursor: k.YjP().nullable().optional(),
        limit: k.aig().int().min(1).max(50),
      })
      var q = i(49899)
      let V = (0, N.vB)("dynamic-app-tools-native-pipe"),
        X = k.Ikc({
          arguments: k.Pq9(),
          callerSource: k.k5n(["codex", "chatgpt"]),
          callId: k.YjP().trim().min(1),
          namespace: k.k5n(_.qD),
          threadId: k.YjP().trim().min(1),
          tool: k.YjP().trim().min(1),
          turnId: k.YjP().trim().min(1),
        }),
        J = k.gMt("method", [
          k.Ikc({
            id: k.KCZ([k.aig(), k.YjP()]),
            jsonrpc: k.euz("2.0"),
            method: k.euz("taskThread/read"),
            params: K.extend({ nonce: k.YjP().regex(/^[0-9a-f]{64}$/) }),
          }),
          k.Ikc({
            id: k.KCZ([k.aig(), k.YjP()]),
            jsonrpc: k.euz("2.0"),
            method: k.euz("taskProject/list"),
            params: G.extend({ nonce: k.YjP().regex(/^[0-9a-f]{64}$/) }),
          }),
          k.Ikc({
            id: k.KCZ([k.aig(), k.YjP()]),
            jsonrpc: k.euz("2.0"),
            method: k.euz("taskProject/assign"),
            params: Z.extend({ nonce: k.YjP().regex(/^[0-9a-f]{64}$/) }),
          }),
          k.Ikc({
            id: k.KCZ([k.aig(), k.YjP()]),
            jsonrpc: k.euz("2.0"),
            method: k.euz(v.i1G),
            params: k.Ikc({
              executorId: k.YjP().min(1),
              sessionId: k.YjP().min(1),
              turnId: k.YjP().min(1),
              nonce: k.YjP().regex(/^[0-9a-f]{64}$/),
              prepareIab: k.euz(!0).optional(),
              browserSessionId: k.YjP().min(1).optional(),
            }),
          }),
          k.Ikc({
            id: k.KCZ([k.aig(), k.YjP()]),
            jsonrpc: k.euz("2.0"),
            method: k.euz("taskWorkspace/prepare"),
            params: W.extend({ nonce: k.YjP().regex(/^[0-9a-f]{64}$/) }).catchall(k.Pq9()),
          }),
          k.Ikc({
            id: k.KCZ([k.aig(), k.YjP()]),
            jsonrpc: k.euz("2.0"),
            method: k.euz("tools/list"),
            params: k.Ikc({ threadStartKind: k.k5n(["default", "all"]) }).optional(),
          }),
          k.Ikc({
            id: k.KCZ([k.aig(), k.YjP()]),
            jsonrpc: k.euz("2.0"),
            method: k.euz("tools/call"),
            params: X.extend({ hostId: k.k5n(["local", S.iw]).default("local") }),
          }),
          k.Ikc({ id: k.KCZ([k.aig(), k.YjP()]), jsonrpc: k.euz("2.0"), method: k.euz("tools/cancel") }),
        ])
      async function Q({ hostId: e, handlers: t }) {
        let o = (0, s.randomBytes)(32).toString("base64url"),
          c = await (async function ({
            callTool: e,
            listTools: t,
            readBrowserAccess: o,
            getBrowserSessionPipeKey: c,
            prepareTaskWorkspace: u,
            assignTaskProject: p,
            listTaskProjects: m,
            readTaskThread: f,
            pipePath: y,
            token: b,
            mcpPeerAuthorizer: w,
            socketPeerAuthorizer: _ = ("darwin" === process.platform
              ? (function (e) {
                  let t,
                    i = z.x.readFromPackageMetadata(),
                    s = null != i && z.x.shouldIncludeBrowserUsePeerAuthorization(i, process.platform),
                    r = !s && "1" === process.env.CODEX_BROWSER_USE_PEER_AUTHORIZATION
                  if (M.app?.isPackaged === !0 && null == i)
                    return "app-server" === e
                      ? null
                      : (Y().warning("browser-use native pipe peer authorization disabled", {
                          safe: { reason: "missing-package-build-flavor" },
                          sensitive: {},
                        }),
                        () => ({ authorized: !1, reason: "missing-package-build-flavor" }))
                  if (!s && !r) return null
                  let n = r
                    ? (0, F.b)({ isPackaged: M.app.isPackaged, env: process.env, resourcesPath: process.resourcesPath })
                    : process.resourcesPath
                  if (null == n) throw Error("Browser-use peer authorization requires resourcesPath")
                  try {
                    t = $((0, l.join)(n, "native", U))
                  } catch (e) {
                    throw Error("Failed to load browser-use peer authorization addon", { cause: e })
                  }
                  return (
                    Y().info("browser-use native pipe peer authorization enabled", {
                      safe: { mode: r ? "dev" : "packaged" },
                      sensitive: {},
                    }),
                    (i) => {
                      let s,
                        n,
                        o =
                          ((s = i._handle), "number" == typeof (n = s?.fd) && Number.isInteger(n) && n >= 0 ? n : null)
                      return null == o
                        ? { authorized: !1, reason: "missing-socket-file-descriptor" }
                        : t.authorizeSocketPeer(o, r, "app-server" === e)
                    }
                  )
                })("browser-use")
              : null) ?? (() => ({ authorized: !0 })),
          }) {
            let { privateKey: S, publicKey: R } = (0, s.generateKeyPairSync)("ed25519"),
              O = new Map(),
              P = "win32" === process.platform ? "\\\\.\\pipe\\codex-app-tools" : "/tmp/codex-app-tools"
            "win32" !== process.platform && null == y && ((P += `-${process.getuid?.()}`), (0, B.VC)(P))
            let x = await (async function (e) {
              let t = new g(
                e.pipePath ??
                  (await (async function ({ nativePipeDirectory: e, sessionPipeKey: t }) {
                    var i
                    e ??= "win32" === (0, h.platform)() ? "\\\\.\\pipe\\codex-browser-use" : "/tmp/codex-browser-use"
                    let r = ((i = (0, s.randomUUID)()), null == t ? i : `${i}.session-${t}`)
                    return "win32" === (0, h.platform)()
                      ? `${e}-${r}`
                      : (await (async function (e) {
                          try {
                            await (0, n.mkdir)(e, { recursive: !0 })
                            return
                          } catch (e) {
                            if (!(e instanceof Error && "code" in e && "EEXIST" === e.code)) throw e
                          }
                          let t = await (0, n.lstat)(e)
                          if (!t.isDirectory()) {
                            if (!t.isSocket())
                              throw Error("Browser-use native pipe directory path exists and is not a directory")
                            if (await E(e)) throw Error("Browser-use native pipe directory path is already in use")
                            ;(await (0, n.unlink)(e), await (0, n.mkdir)(e, { recursive: !0 }))
                          }
                        })(e),
                        d().join(e, `${r}.sock`))
                  })(e)),
                e.maxIncomingFrameBytes,
                e.maxOutgoingFrameBytes,
                e.socketPeerAuthorizer ?? (() => ({ authorized: !0 })),
                e.events ?? {},
              )
              try {
                return (await t.start(), t)
              } catch (e) {
                throw (await t.close(), e)
              }
            })({
              maxIncomingFrameBytes: 8388608,
              maxOutgoingFrameBytes: 8388608,
              nativePipeDirectory: P,
              pipePath: y,
              socketPeerAuthorizer: _,
              events: {
                onListening: (e) => {
                  ;("win32" !== process.platform && (0, r.chmodSync)(e, 384),
                    V().info("dynamic_app_tools_listening", { safe: {}, sensitive: { pipePath: e } }))
                },
                onAuthorizationError: (e) => {
                  V().warning("dynamic_app_tools_peer_authorization_failed", { safe: {}, sensitive: { error: e } })
                },
                onRejectedSocket: (e) => {
                  V().warning("dynamic_app_tools_peer_rejected", {
                    safe: { reason: e.reason ?? "unauthorized" },
                    sensitive: {},
                  })
                },
                onSocketError: (e) => {
                  V().warning("dynamic_app_tools_socket_error", { safe: {}, sensitive: { error: e } })
                },
              },
            })
            x.setMessageCallback((i) => {
              var r, n
              if (
                ((r = i),
                (n = b),
                null != r && "object" == typeof r && "token" in r
                  ? !(
                      null != n &&
                      "string" == typeof r.token &&
                      Buffer.byteLength(r.token) === n.length &&
                      (0, s.timingSafeEqual)(Buffer.from(r.token), Buffer.from(n))
                    )
                  : null != n)
              ) {
                let e = es(i)
                null != e &&
                  x.sendMessage({
                    id: e,
                    jsonrpc: "2.0",
                    error: { code: -32600, message: "Unauthorized app tool request" },
                  })
                return
              }
              !(async function (e) {
                let { message: t, pendingToolCalls: i, sendResponse: r } = e,
                  n = J.safeParse(t)
                if (!n.success) {
                  let e = es(t)
                  null != e &&
                    r({ error: { code: -32602, message: "Invalid app tool request" }, id: e, jsonrpc: "2.0" })
                  return
                }
                if ("tools/cancel" === n.data.method) return void i.get(ei(n.data.id))?.abort()
                let o = new AbortController()
                "tools/call" === n.data.method && i.set(ei(n.data.id), o)
                try {
                  let t = await (async function (
                    e,
                    {
                      callTool: t,
                      listTools: i,
                      readBrowserAccess: r,
                      getBrowserSessionPipeKey: n,
                      prepareTaskWorkspace: o,
                      assignTaskProject: a,
                      listTaskProjects: h,
                      readTaskThread: l,
                      signingKey: d,
                    },
                    c,
                  ) {
                    if (e.method === v.i1G) {
                      let t = (await r?.(e.params)) ?? !1,
                        { sessionId: i, browserSessionId: o } = e.params,
                        a = t && null != o ? n?.(i, o) : void 0,
                        h = (0, v.OBC)(e.params, t, a)
                      return { payload: h, signature: (0, s.sign)(null, Buffer.from(h), d).toString("base64") }
                    }
                    if ("taskThread/read" === e.method) {
                      if (null == l) throw Error("Desktop thread reading is unavailable")
                      let t = await l(e.params),
                        i = JSON.stringify({ domain: "codex.taskThread.read.v1", request: e.params, thread: t })
                      return { payload: i, signature: (0, s.sign)(null, Buffer.from(i), d).toString("base64") }
                    }
                    if ("taskProject/list" === e.method) {
                      if (null == h) throw Error("Desktop project discovery is unavailable")
                      let t = await h(e.params),
                        i = JSON.stringify({ domain: "codex.taskProject.list.v1", request: e.params, catalog: t })
                      return { payload: i, signature: (0, s.sign)(null, Buffer.from(i), d).toString("base64") }
                    }
                    if ("taskProject/assign" === e.method) {
                      if (null == a) throw Error("Desktop task project assignment is unavailable")
                      let t = await a(e.params),
                        i = JSON.stringify({ domain: "codex.taskProject.assign.v1", request: e.params, project: t })
                      return { payload: i, signature: (0, s.sign)(null, Buffer.from(i), d).toString("base64") }
                    }
                    if ("taskWorkspace/prepare" === e.method) {
                      if (null == o) throw Error("Desktop task workspaces are unavailable")
                      let t = await o(e.params)
                          .then((e) => ({ workspace: e }))
                          .catch((t) => {
                            let i = k.Ikc({ code: k.k5n(["EACCES", "EPERM", "ENOENT"]) }).safeParse(t)
                            if (!i.success) throw t
                            return (
                              V().warning("dynamic_app_tools_request_failed", {
                                safe: { method: e.method, code: i.data.code },
                                sensitive: { error: t },
                              }),
                              { workspaceFailureCode: i.data.code }
                            )
                          }),
                        i = JSON.stringify({ domain: "codex.taskWorkspace.prepare.v1", request: e.params, ...t })
                      return { payload: i, signature: (0, s.sign)(null, Buffer.from(i), d).toString("base64") }
                    }
                    if ("tools/list" === e.method) return { tools: C(await i(e.params?.threadStartKind ?? "default")) }
                    let { callerSource: u, hostId: p, ...m } = e.params,
                      f = await t({ callerSource: u, hostId: p, params: m }, c)
                    if (null == f) throw Error("The app tool call ended before producing a result")
                    return f
                  })(n.data, e, o.signal)
                  if (o.signal.aborted) return
                  r({ id: n.data.id, jsonrpc: "2.0", result: t })
                } catch (e) {
                  if (o.signal.aborted) return
                  ;(et(n.data.method, e),
                    r({
                      error: { code: -32e3, message: "Codex app tool request failed" },
                      id: n.data.id,
                      jsonrpc: "2.0",
                    }))
                } finally {
                  "tools/call" === n.data.method && i.delete(ei(n.data.id))
                }
              })({
                callTool: e,
                listTools: t,
                readBrowserAccess: o,
                getBrowserSessionPipeKey: c,
                prepareTaskWorkspace: u,
                assignTaskProject: p,
                listTaskProjects: m,
                readTaskThread: f,
                signingKey: S,
                message: i,
                pendingToolCalls: O,
                sendResponse: (e) => {
                  x.sendMessage(e)
                },
              })
            })
            let I =
              null == w || null != b
                ? null
                : await (async function ({
                    path: e,
                    pluginId: t,
                    serverName: i,
                    bindingId: o,
                    authorize: h,
                    serve: d,
                  }) {
                    let c,
                      u = new Set()
                    function p(e, s) {
                      ;(e.on("error", () => e.destroy()),
                        u.add(e),
                        e.once("close", () => u.delete(e)),
                        (async function (e, s) {
                          let r = h(e, s)
                          if (!r.authorized) {
                            ;(e.destroy(),
                              H().warning("local_plugin_mcp_peer_rejected", {
                                safe: { reason: r.reason ?? "unauthorized" },
                                sensitive: { pluginId: t, serverName: i },
                              }))
                            return
                          }
                          await d(e)
                        })(e, s).catch((s) => {
                          ;(e.destroy(),
                            H().warning("local_plugin_mcp_session_failed", {
                              safe: {},
                              sensitive: { error: s, pluginId: t, serverName: i },
                            }))
                        }))
                    }
                    function m() {
                      for (let e of (c?.(), u)) e.destroy()
                    }
                    try {
                      let h = { plugin_id: t, server_name: i, id: o, path: e, pid: process.pid }
                      if ("win32" === process.platform) {
                        var f, y
                        let e
                        h.path = "\\\\.\\pipe\\codex-mcp-" + (0, s.randomUUID)()
                        let t =
                          ((f = h.path),
                          (y = (e, t) => {
                            let i = (function (e) {
                              try {
                                return new (a().Socket)({ fd: e, readable: !0, writable: !0 })
                              } catch (t) {
                                return (
                                  (0, r.closeSync)(e),
                                  H().warning("local_plugin_mcp_pipe_open_failed", {
                                    safe: {},
                                    sensitive: { error: t },
                                  }),
                                  null
                                )
                              }
                            })(e)
                            null != i && p(i, t)
                          }),
                          {
                            close: (e = k
                              .Ikc({
                                creationTime: k.YjP().regex(/^[1-9]\d*$/),
                                listen: k.fHH({
                                  input: [
                                    k.YjP(),
                                    k.fHH({
                                      input: [k.aig().int().nonnegative(), k.aig().int().positive()],
                                      output: k.rIH(),
                                    }),
                                  ],
                                  output: k.fHH({ input: [], output: k.rIH() }),
                                }),
                              })
                              .parse(
                                (function () {
                                  let e = (0, F.b)({
                                    isPackaged: M.app.isPackaged,
                                    env: process.env,
                                    resourcesPath: process.resourcesPath,
                                  })
                                  if (null == e) throw Error("App-server peer authorization requires resourcesPath")
                                  return $((0, l.join)(e, "native", U))
                                })(),
                              )).listen(f, y),
                            creationTime: e.creationTime,
                          })
                        ;((c = t.close), (h.creation_time = t.creationTime))
                      } else {
                        let t = a().createServer(p)
                        c = () => t.close()
                        let i = await (0, n.lstat)((0, l.dirname)(e))
                        if (!i.isDirectory() || i.uid !== process.geteuid?.() || i.mode % 512 != 448)
                          throw Error("Local MCP sockets require a user-owned directory with mode 0700")
                        ;(await new Promise((i, s) => {
                          ;(t.once("error", s), t.listen(e, i))
                        }),
                          await (0, n.chmod)(e, 384))
                      }
                      return { binding: h, close: m }
                    } catch (e) {
                      return (
                        m(),
                        H().warning("local_plugin_mcp_socket_unavailable", {
                          safe: {},
                          sensitive: { error: e, pluginId: t, serverName: i },
                        }),
                        null
                      )
                    }
                  })({
                    path: x.pipePath + ".mcp",
                    pluginId: "codex-app-tools@openai-bundled",
                    serverName: "codex_app",
                    bindingId: "app-tools-v1",
                    authorize: w,
                    serve: async (s) => {
                      let { serveCodexAppToolsSocket: r } = await i.e(72).then(() => i(71331))
                      s.destroyed || r(s, { ...ee("local", { callTool: e, listTools: t }), onRequestFailure: et })
                    },
                  })
            return {
              pipePath: x.pipePath,
              mcpBinding: I?.binding ?? null,
              verifyingIdentity: R.export({ type: "spki", format: "der" }).toString("base64"),
              dispose: async () => {
                for (let e of (I?.close(), O.values())) e.abort()
                ;(O.clear(), await x.close())
              },
            }
          })({
            token: o,
            listTools: async () =>
              (await t.listTools("all")).flatMap((e) => {
                if ("namespace" !== e.type || "codex_app" !== e.name) return []
                let t = e.tools.filter(({ name: e }) => q.Oi.includes(e))
                return [{ ...e, tools: t }]
              }),
            callTool({ callerSource: i, params: s }, r) {
              if ("codex" !== i || "codex_app" !== s.namespace || !q.Oi.includes(s.tool))
                throw Error("Unavailable WSL app tool")
              return t.callTool({ callerSource: i, hostId: e, params: s }, r)
            },
          })
        return { pipePath: c.pipePath, token: o, dispose: c.dispose }
      }
      function ee(e, { callTool: t, listTools: i }) {
        return {
          request: async (s, r, n) => {
            if ("tools/list" === s) return { tools: C(await i("all")) }
            if (null == n) throw Error("Desktop MCP call requires a cancellation signal")
            let { callerSource: o, ...a } = X.parse(r)
            return t({ callerSource: o, hostId: e, params: a }, n)
          },
        }
      }
      function et(e, t) {
        V().warning("dynamic_app_tools_request_failed", { safe: { method: e }, sensitive: { error: t } })
      }
      function ei(e) {
        return `${typeof e}:${String(e)}`
      }
      function es(e) {
        if ("object" != typeof e || null == e || !("id" in e)) return null
        let t = e.id
        return "string" == typeof t || "number" == typeof t ? t : null
      }
    },
    75617(e, t, i) {
      i.d(t, { configureNativeIntl: () => u, F$: () => p })
      var s = i(42524),
        r = i(86697),
        n = i(4482)
      let o = { es: "es-419", fr: "fr-FR", pt: "pt-BR", zh: "zh-CN" }
      var a = i(10931)
      let h = a.g1P(a.YjP(), a.YjP()),
        l = null,
        d = 0,
        c = new Set()
      async function u(e, t, i) {
        let s = ++d,
          r = t
        try {
          if (((r = r ?? n.app.getLocale()), l?.repoRoot === e && l.locale === r)) return
          let t = await m.load(e, r, i)
          if (s !== d) return
          let o = l?.nativeIntl
          ;(o?.replaceMessagesFrom(t), (l = { repoRoot: e, locale: r, nativeIntl: o ?? t }))
        } catch {
          if (s !== d) return
          let e = m.createDefault(),
            t = l?.nativeIntl
          ;(t?.replaceMessagesFrom(e), (l = { repoRoot: null, locale: r ?? "en", nativeIntl: t ?? e }))
        }
        for (let e of c) e()
      }
      function p() {
        if (null == l) throw Error("NativeIntl has not been configured.")
        return l.nativeIntl
      }
      class m {
        messages
        constructor(e) {
          this.messages = e
        }
        static async load(e, t = n.app.getLocale(), i) {
          let a = t.trim().replace(/_/g, "-"),
            [l, d] = a.toLowerCase().split("-"),
            c = null == d ? l : `${l}-${d.toUpperCase()}`,
            u = l ? new Intl.Locale(l).maximize().region : void 0,
            p =
              i ??
              (n.app.isPackaged
                ? (0, r.join)(n.app.getAppPath(), "native-menu-locales")
                : (0, r.join)(e, "webview", "src", "locales")),
            f = Array.from(
              new Set(
                !(function (e) {
                  if (!e || !/^hi[-_]latn(?:[-_]|$)/i.test(e.trim())) return !1
                  try {
                    let t = new Intl.Locale(e.trim().replaceAll("_", "-"))
                    return "hi" === t.language && "Latn" === t.script
                  } catch {
                    return !1
                  }
                })(a)
                  ? [
                      a,
                      c,
                      ...(function (e) {
                        let [t, i, s] = e.toLowerCase().split("-")
                        if ("zh" === t && "hant" === i) return "hk" === s ? ["zh-HK", "zh-TW"] : ["zh-TW", "zh-HK"]
                        let r = o[t]
                        return null == r ? [] : [r]
                      })(a),
                      null == u ? void 0 : `${l}-${u}`,
                      l,
                    ]
                  : ["hi-Latn"],
              ),
            )
              .filter((e) => null != e)
              .map((e) => (0, r.join)(p, `${e}.json`))
          return new m(
            (
              await Promise.all(
                f.map(async (e) => {
                  try {
                    return h.parse(JSON.parse(await (0, s.readFile)(e, "utf-8")))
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
          return new m(null)
        }
        replaceMessagesFrom(e) {
          this.messages = e.messages
        }
        formatMessage({ messageId: e, defaultMessage: t, values: i }) {
          return (this.messages?.[e] ?? t).replace(/\{(\w+)\}/g, (e, t) => i?.[t] ?? e)
        }
      }
    },
    90034(e, t, i) {
      function s(e) {
        return `'${e.replace(/'/g, "'\\''")}'`
      }
      i.d(
        t,
        {},
        {
          e2: function () {
            let e
            return (
              (null ==
                (e = (function () {
                  let e = process.env.CODEX_CLI_PATH
                  if (null == e) return null
                  let t = e.trim()
                  return 0 === t.length ? null : t
                })()) ||
              /[\\/]/.test(e) ||
              /^[a-zA-Z]:/.test(e)
                ? null
                : e) ?? "codex"
            )
          },
          x2: function (e, t) {
            let i = `PATH="$\{CODEX_INSTALL_DIR:-$HOME/.local/bin}:$PATH"; export PATH; ${e}`,
              r =
                null == t
                  ? i
                  : `printf '%b' ${s(Array.from(t, (e) => `\\${e.toString(8).padStart(3, "0")}`).join(""))}; ${i}`,
              n = 'exec /bin/sh -c "$CODEX_REMOTE_PAYLOAD"',
              o = [
                "set loginsh=1",
                "if ( -r /etc/csh.login ) source /etc/csh.login",
                "if ( -r ~/.login ) source ~/.login",
                n,
              ].join("; "),
              a = `CODEX_HOME="$\{CODEX_HOME:-$HOME/.codex}"; export CODEX_HOME; ${n}`,
              h = `if [ -z "$SHELL" ] || [ ! -x "$SHELL" ]; then echo "Codex remote SSH requires SHELL to point to an executable login shell" >&2; exit 127; fi; CODEX_REMOTE_PAYLOAD="$1"; export CODEX_REMOTE_PAYLOAD; case "$\{SHELL##*/}" in csh|tcsh) exec "$SHELL" -i -c ${s(o)} ;; nu) exec "$SHELL" -l -i -c ${s("exec /bin/sh -c $env.CODEX_REMOTE_PAYLOAD")} ;; fish|xonsh) exec "$SHELL" -l -i -c ${s(n)} ;; *) exec "$SHELL" -l -i -c ${s(a)} ;; esac`
            return `sh -c ${s(h)} sh ${s(r)}`
          },
        },
      )
    },
  }))
//# sourceMappingURL=app-server-host-845-63376e157b2ac75c.js.map
