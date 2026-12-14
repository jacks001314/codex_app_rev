"use strict"
;((exports.ids = [586]),
  (exports.modules = {
    23673(e, i, t) {
      t(86697)
      var r = t(35418),
        a = t(14361),
        o = t(40893),
        s = t(18176)
      t.d(
        i,
        {},
        {
          readWorkspaceExecutorFile: async function (e, i, t, n) {
            if (!(0, r.JFB)(e.appServerVersion, "liveVisualizationExecutorRead") || "ssh" !== e.hostConfig.kind)
              throw Error("No-follow workspace file reads are unavailable")
            let l = await e.platformPath()
            if (
              "/" !== l.sep ||
              !l.isAbsolute(i) ||
              l.normalize(i) !== i ||
              !l.isAbsolute(t) ||
              l.normalize(t) !== t ||
              null == (0, r.ShB)(l.dirname(t), i)
            )
              throw Error("No-follow workspace reads require a file within the trusted resource root")
            let u = e.captureRequestLifetime(),
              c = /^\/(?:tmp|var)(?:\/|$)/u.test(i) && (await e.platformOs()) === "macos" ? `/private${i}` : i,
              f = await (async function (e, i, t, n, l, u) {
                let c = AbortSignal.any([l, AbortSignal.timeout(15e3)]),
                  f = 65536 + 4 * Math.ceil(n / 3),
                  d = await e.spawn({
                    args: [(0, s.e2)(), "exec-server", "--listen", "stdio://"],
                    cwd: "/",
                    outputBytesCap: f + 1,
                    timeoutMs: 15e3,
                    signal: c,
                  }),
                  p = 0,
                  m = d.stdout.pipeThrough(
                    new TransformStream({
                      transform(e, i) {
                        if ((p += e.byteLength) > f) {
                          ;(d.kill(), i.error(Error("Live visualization file exceeds its byte limit")))
                          return
                        }
                        i.enqueue(e)
                      },
                    }),
                  ),
                  w = (0, r.zTb)(m, c),
                  h = d.stdin.getWriter()
                d.stderr.cancel().catch(() => void 0)
                let v = 0,
                  y = async (e) => {
                    ;(u(),
                      c.throwIfAborted(),
                      await h.write(
                        Buffer.from(`${JSON.stringify({ jsonrpc: "2.0", ...e })}
`),
                      ))
                  },
                  g = async (e, i) => {
                    ;((v += 1), await y({ id: v, method: e, params: i }))
                    let t = await w.next(),
                      r = o.Ikc({ id: o.aig(), result: o.L5J().optional(), error: o.L5J().optional() }).parse(t.value)
                    if (t.done || r.id !== v || null != r.error || null == r.result)
                      throw Error("Live visualization executor read failed")
                    return r.result
                  }
                try {
                  if (
                    o
                      .Ikc({ environmentInfo: o.Ikc({ executorVersion: o.YjP() }) })
                      .parse(await g("initialize", { clientName: "Codex Desktop Live Visualize" })).environmentInfo
                      .executorVersion !== e.appServerVersion
                  )
                    throw Error("Live visualization executor differs from the connected SSH CLI")
                  await y({ method: "initialized", params: null })
                  let r = a.r.from({ scheme: "file", path: i }).toString(),
                    s = a.r.from({ scheme: "file", path: t }).toString(),
                    l = {
                      permissions: {
                        type: "managed",
                        file_system: {
                          type: "restricted",
                          entries: [{ path: { type: "path", path: r }, access: "read" }],
                        },
                        network: "restricted",
                      },
                      cwd: r,
                      workspaceRoots: [r],
                      windowsSandboxLevel: "disabled",
                    },
                    u = { path: s, followSymlinks: !1, sandbox: l },
                    c = o
                      .Ikc({ isFile: o.zMY(), isSymlink: o.zMY(), size: o.aig().int().nonnegative() })
                      .parse(await g("fs/getMetadata", u))
                  if (!c.isFile || c.isSymlink || c.size > n) throw Error("Live visualization file is unavailable")
                  let { dataBase64: f } = o
                      .Ikc({
                        dataBase64: o
                          .YjP()
                          .max(4 * Math.ceil(n / 3))
                          .pipe(o.K39()),
                      })
                      .parse(await g("fs/readFile", u)),
                    d = Buffer.from(f, "base64")
                  if (d.byteLength > n || d.byteLength !== c.size)
                    throw Error("Live visualization file exceeds its byte limit")
                  return d
                } finally {
                  ;(d.kill(), h.releaseLock(), await w.return(void 0).catch(() => void 0))
                }
              })(e, c, l.join(c, l.relative(i, t)), n, AbortSignal.timeout(15e3), u)
            return (u(), f)
          },
        },
      )
    },
  }))
//# sourceMappingURL=early-bootstrap-586-be6490975fa9f9d8.js.map
