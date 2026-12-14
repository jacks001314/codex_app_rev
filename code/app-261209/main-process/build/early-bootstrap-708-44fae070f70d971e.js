"use strict"
;((exports.ids = [708]),
  (exports.modules = {
    57087(e, t, r) {
      let a, o, s, i, n, l, c, u, d
      r.d(t, { serveCodexAppToolsSocket: () => iN })
      var p,
        m,
        h,
        f,
        g = Object.create,
        y = Object.defineProperty,
        v = Object.getOwnPropertyDescriptor,
        _ = Object.getOwnPropertyNames,
        S = Object.getPrototypeOf,
        b = Object.prototype.hasOwnProperty,
        P = (e, t) => () => (t || e((t = { exports: {} }).exports, t), t.exports)
      let $ = new Set(["https://json-schema.org/draft/2020-12/schema", "http://json-schema.org/draft/2020-12/schema"]),
        j = new Set(["https://json-schema.org/draft/2019-09/schema", "http://json-schema.org/draft/2019-09/schema"]),
        R = new Set(["https://json-schema.org/draft-07/schema", "http://json-schema.org/draft-07/schema"]),
        w = new Set(["https://json-schema.org/draft-06/schema", "http://json-schema.org/draft-06/schema"])
      var k = r(40893),
        I = r(95908)
      f || (f = {})
      var C = r(23065),
        q = r(94240)
      let E = "2025-11-25",
        Y = [E, "2025-06-18", "2025-03-26", "2024-11-05", "2024-10-07"],
        T = "io.modelcontextprotocol/protocolVersion",
        O = "io.modelcontextprotocol/clientInfo",
        x = "io.modelcontextprotocol/serverInfo",
        M = "io.modelcontextprotocol/clientCapabilities",
        N = "io.modelcontextprotocol/subscriptionId",
        z = "io.modelcontextprotocol/logLevel",
        L = k.RZV(() => k.KCZ([k.YjP(), k.aig(), k.zMY(), k.chJ(), k.g1P(k.YjP(), L), k.YOg(L)])),
        A = k.g1P(k.YjP(), L),
        H = k.YOg(L),
        V = k.KCZ([k.YjP(), k.aig().int()]),
        D = k.YjP(),
        U = k.Ikc({ ttl: k.aig().optional() }),
        K = k.Ikc({ taskId: k.YjP() }),
        J = k._H3({ progressToken: V.optional(), "io.modelcontextprotocol/related-task": K.optional() }),
        F = k.Ikc({ _meta: J.optional() }),
        Z = F.extend({ task: U.optional() }),
        B = k.Ikc({ method: k.YjP(), params: F.loose().optional() }),
        G = k.Ikc({ _meta: J.optional() }),
        W = k.Ikc({ method: k.YjP(), params: G.loose().optional() }),
        Q = k._H3({
          get [x]() {
            return em.optional().catch(void 0)
          },
        }),
        X = k._H3({ _meta: Q.optional() }),
        ee = k.KCZ([k.YjP(), k.aig().int()]),
        et = k.Ikc({ jsonrpc: k.euz("2.0"), id: ee, ...B.shape }).strict(),
        er = k.Ikc({ jsonrpc: k.euz("2.0"), ...W.shape }).strict(),
        ea = k.Ikc({ jsonrpc: k.euz("2.0"), id: ee, result: X }).strict(),
        eo = k
          .Ikc({
            jsonrpc: k.euz("2.0"),
            id: ee.optional(),
            error: k.Ikc({ code: k.aig().int(), message: k.YjP(), data: k.L5J().optional() }),
          })
          .strict(),
        es = k.KCZ([et, er, ea, eo]),
        ei = k.KCZ([ea, eo]),
        en = X.strict(),
        el = G.extend({ requestId: ee.optional(), reason: k.YjP().optional() }),
        ec = W.extend({ method: k.euz("notifications/cancelled"), params: el }),
        eu = k.Ikc({
          src: k.YjP(),
          mimeType: k.YjP().optional(),
          sizes: k.YOg(k.YjP()).optional(),
          theme: k.k5n(["light", "dark"]).optional(),
        }),
        ed = k.Ikc({ icons: k.YOg(eu).optional() }),
        ep = k.Ikc({ name: k.YjP(), title: k.YjP().optional() }),
        em = ep.extend({
          ...ep.shape,
          ...ed.shape,
          version: k.YjP(),
          websiteUrl: k.YjP().optional(),
          description: k.YjP().optional(),
        }),
        eh = k.E$q(k.Ikc({ applyDefaults: k.zMY().optional() }), A),
        ef = k.vkY(
          (e) => (e && "object" == typeof e && !Array.isArray(e) && 0 === Object.keys(e).length ? { form: {} } : e),
          k.E$q(k.Ikc({ form: eh.optional(), url: A.optional() }), A.optional()),
        ),
        eg = k._H3({
          list: A.optional(),
          cancel: A.optional(),
          requests: k
            ._H3({
              sampling: k._H3({ createMessage: A.optional() }).optional(),
              elicitation: k._H3({ create: A.optional() }).optional(),
            })
            .optional(),
        }),
        ey = k._H3({
          list: A.optional(),
          cancel: A.optional(),
          requests: k._H3({ tools: k._H3({ call: A.optional() }).optional() }).optional(),
        }),
        ev = k.Ikc({
          experimental: k.g1P(k.YjP(), A).optional(),
          sampling: k.Ikc({ context: A.optional(), tools: A.optional() }).optional(),
          elicitation: ef.optional(),
          roots: k.Ikc({ listChanged: k.zMY().optional() }).optional(),
          tasks: eg.optional(),
          extensions: k.g1P(k.YjP(), A).optional(),
        }),
        e_ = F.extend({ protocolVersion: k.YjP(), capabilities: ev, clientInfo: em }),
        eS = B.extend({ method: k.euz("initialize"), params: e_ }),
        eb = k.Ikc({
          experimental: k.g1P(k.YjP(), A).optional(),
          logging: A.optional(),
          completions: A.optional(),
          prompts: k.Ikc({ listChanged: k.zMY().optional() }).optional(),
          resources: k.Ikc({ subscribe: k.zMY().optional(), listChanged: k.zMY().optional() }).optional(),
          tools: k.Ikc({ listChanged: k.zMY().optional() }).optional(),
          tasks: ey.optional(),
          extensions: k.g1P(k.YjP(), A).optional(),
        }),
        eP = X.extend({ protocolVersion: k.YjP(), capabilities: eb, serverInfo: em, instructions: k.YjP().optional() }),
        e$ = W.extend({ method: k.euz("notifications/initialized"), params: G.optional() }),
        ej = B.extend({ method: k.euz("server/discover"), params: F.optional() }),
        eR = X.extend({ supportedVersions: k.YOg(k.YjP()), capabilities: eb, instructions: k.YjP().optional() }),
        ew = B.extend({ method: k.euz("ping"), params: F.optional() }),
        ek = k.Ikc({ progress: k.aig(), total: k.lqM(k.aig()), message: k.lqM(k.YjP()) }),
        eI = k.Ikc({ ...G.shape, ...ek.shape, progressToken: V }),
        eC = W.extend({ method: k.euz("notifications/progress"), params: eI }),
        eq = F.extend({ cursor: D.optional() }),
        eE = B.extend({ params: eq.optional() }),
        eY = X.extend({ nextCursor: D.optional() }),
        eT = k.Ikc({ uri: k.YjP(), mimeType: k.lqM(k.YjP()), _meta: k.g1P(k.YjP(), k.L5J()).optional() }),
        eO = eT.extend({ text: k.YjP() }),
        ex = k.YjP().refine(
          (e) => {
            try {
              return (atob(e), !0)
            } catch {
              return !1
            }
          },
          { message: "Invalid Base64 string" },
        ),
        eM = eT.extend({ blob: ex }),
        eN = k.k5n(["user", "assistant"]),
        ez = k.Ikc({
          audience: k.YOg(eN).optional(),
          priority: k.aig().min(0).max(1).optional(),
          lastModified: I.w$({ offset: !0 }).optional(),
        }),
        eL = k.Ikc({
          ...ep.shape,
          ...ed.shape,
          uri: k.YjP(),
          description: k.lqM(k.YjP()),
          mimeType: k.lqM(k.YjP()),
          size: k.lqM(k.aig()),
          annotations: ez.optional(),
          _meta: k.lqM(k._H3({})),
        }),
        eA = k.Ikc({
          ...ep.shape,
          ...ed.shape,
          uriTemplate: k.YjP(),
          description: k.lqM(k.YjP()),
          mimeType: k.lqM(k.YjP()),
          annotations: ez.optional(),
          _meta: k.lqM(k._H3({})),
        }),
        eH = eE.extend({ method: k.euz("resources/list") }),
        eV = eY.extend({ resources: k.YOg(eL) }),
        eD = eE.extend({ method: k.euz("resources/templates/list") }),
        eU = eY.extend({ resourceTemplates: k.YOg(eA) }),
        eK = F.extend({ uri: k.YjP() }),
        eJ = B.extend({ method: k.euz("resources/read"), params: eK }),
        eF = X.extend({ contents: k.YOg(k.KCZ([eO, eM])) }),
        eZ = W.extend({ method: k.euz("notifications/resources/list_changed"), params: G.optional() }),
        eB = B.extend({ method: k.euz("resources/subscribe"), params: eK }),
        eG = B.extend({ method: k.euz("resources/unsubscribe"), params: eK }),
        eW = k.Ikc({
          toolsListChanged: k.zMY().optional(),
          promptsListChanged: k.zMY().optional(),
          resourcesListChanged: k.zMY().optional(),
          resourceSubscriptions: k.YOg(k.YjP()).optional(),
        }),
        eQ = F.extend({ notifications: eW }),
        eX = B.extend({ method: k.euz("subscriptions/listen"), params: eQ }),
        e0 = G.extend({ notifications: eW }),
        e1 = W.extend({ method: k.euz("notifications/subscriptions/acknowledged"), params: e0 }),
        e2 = Q.extend({ [N]: ee }),
        e9 = X.extend({ _meta: e2 }),
        e5 = G.extend({ uri: k.YjP() }),
        e3 = W.extend({ method: k.euz("notifications/resources/updated"), params: e5 }),
        e4 = k.Ikc({ name: k.YjP(), description: k.lqM(k.YjP()), required: k.lqM(k.zMY()) }),
        e6 = k.Ikc({
          ...ep.shape,
          ...ed.shape,
          description: k.lqM(k.YjP()),
          arguments: k.lqM(k.YOg(e4)),
          _meta: k.lqM(k._H3({})),
        }),
        e8 = eE.extend({ method: k.euz("prompts/list") }),
        e7 = eY.extend({ prompts: k.YOg(e6) }),
        te = F.extend({ name: k.YjP(), arguments: k.g1P(k.YjP(), k.YjP()).optional() }),
        tt = B.extend({ method: k.euz("prompts/get"), params: te }),
        tr = k.Ikc({
          type: k.euz("text"),
          text: k.YjP(),
          annotations: ez.optional(),
          _meta: k.g1P(k.YjP(), k.L5J()).optional(),
        }),
        ta = k.Ikc({
          type: k.euz("image"),
          data: ex,
          mimeType: k.YjP(),
          annotations: ez.optional(),
          _meta: k.g1P(k.YjP(), k.L5J()).optional(),
        }),
        to = k.Ikc({
          type: k.euz("audio"),
          data: ex,
          mimeType: k.YjP(),
          annotations: ez.optional(),
          _meta: k.g1P(k.YjP(), k.L5J()).optional(),
        }),
        ts = k.Ikc({
          type: k.euz("tool_use"),
          name: k.YjP(),
          id: k.YjP(),
          input: k.g1P(k.YjP(), k.L5J()),
          _meta: k.g1P(k.YjP(), k.L5J()).optional(),
        }),
        ti = k.Ikc({
          type: k.euz("resource"),
          resource: k.KCZ([eO, eM]),
          annotations: ez.optional(),
          _meta: k.g1P(k.YjP(), k.L5J()).optional(),
        }),
        tn = eL.extend({ type: k.euz("resource_link") }),
        tl = k.KCZ([tr, ta, to, tn, ti]),
        tc = k.Ikc({ role: eN, content: tl }),
        tu = X.extend({ description: k.YjP().optional(), messages: k.YOg(tc) }),
        td = W.extend({ method: k.euz("notifications/prompts/list_changed"), params: G.optional() }),
        tp = k.Ikc({
          title: k.YjP().optional(),
          readOnlyHint: k.zMY().optional(),
          destructiveHint: k.zMY().optional(),
          idempotentHint: k.zMY().optional(),
          openWorldHint: k.zMY().optional(),
        }),
        tm = k.Ikc({ taskSupport: k.k5n(["required", "optional", "forbidden"]).optional() }),
        th = k.Ikc({
          ...ep.shape,
          ...ed.shape,
          description: k.YjP().optional(),
          inputSchema: k
            .Ikc({
              type: k.euz("object"),
              properties: k.g1P(k.YjP(), L).optional(),
              required: k.YOg(k.YjP()).optional(),
            })
            .catchall(k.L5J()),
          outputSchema: k._H3({ $schema: k.YjP().optional() }).optional(),
          annotations: tp.optional(),
          execution: tm.optional(),
          _meta: k.g1P(k.YjP(), k.L5J()).optional(),
        }),
        tf = eE.extend({ method: k.euz("tools/list") }),
        tg = eY.extend({ tools: k.YOg(th) }),
        ty = X.extend({
          content: k.YOg(tl).default([]),
          structuredContent: k.L5J().optional(),
          isError: k.zMY().optional(),
        }),
        tv = ty.or(X.extend({ toolResult: k.L5J() })),
        t_ = Z.extend({ name: k.YjP(), arguments: k.g1P(k.YjP(), k.L5J()).optional() }),
        tS = B.extend({ method: k.euz("tools/call"), params: t_ }),
        tb = W.extend({ method: k.euz("notifications/tools/list_changed"), params: G.optional() }),
        tP = k.Ikc({ autoRefresh: k.zMY().default(!0), debounceMs: k.aig().int().nonnegative().default(300) }),
        t$ = k.k5n(["debug", "info", "notice", "warning", "error", "critical", "alert", "emergency"]),
        tj = F.extend({ level: t$ }),
        tR = B.extend({ method: k.euz("logging/setLevel"), params: tj }),
        tw = G.extend({ level: t$, logger: k.YjP().optional(), data: k.L5J() }),
        tk = W.extend({ method: k.euz("notifications/message"), params: tw }),
        tI = k.Ikc({ name: k.YjP().optional() }),
        tC = k.Ikc({
          hints: k.YOg(tI).optional(),
          costPriority: k.aig().min(0).max(1).optional(),
          speedPriority: k.aig().min(0).max(1).optional(),
          intelligencePriority: k.aig().min(0).max(1).optional(),
        }),
        tq = k.Ikc({ mode: k.k5n(["auto", "required", "none"]).optional() }),
        tE = k.Ikc({
          type: k.euz("tool_result"),
          toolUseId: k.YjP().describe("The unique identifier for the corresponding tool call."),
          content: k.YOg(tl),
          structuredContent: k.L5J().optional(),
          isError: k.zMY().optional(),
          _meta: k.g1P(k.YjP(), k.L5J()).optional(),
        }),
        tY = k.gMt("type", [tr, ta, to]),
        tT = k.gMt("type", [tr, ta, to, ts, tE]),
        tO = k.Ikc({ role: eN, content: k.KCZ([tT, k.YOg(tT)]), _meta: k.g1P(k.YjP(), k.L5J()).optional() }),
        tx = Z.extend({
          messages: k.YOg(tO),
          modelPreferences: tC.optional(),
          systemPrompt: k.YjP().optional(),
          includeContext: k.k5n(["none", "thisServer", "allServers"]).optional(),
          temperature: k.aig().optional(),
          maxTokens: k.aig().int(),
          stopSequences: k.YOg(k.YjP()).optional(),
          metadata: A.optional(),
          tools: k.YOg(th).optional(),
          toolChoice: tq.optional(),
        }),
        tM = B.extend({ method: k.euz("sampling/createMessage"), params: tx }),
        tN = X.extend({
          model: k.YjP(),
          stopReason: k.lqM(k.k5n(["endTurn", "stopSequence", "maxTokens"]).or(k.YjP())),
          role: eN,
          content: tY,
        }),
        tz = X.extend({
          model: k.YjP(),
          stopReason: k.lqM(k.k5n(["endTurn", "stopSequence", "maxTokens", "toolUse"]).or(k.YjP())),
          role: eN,
          content: k.KCZ([tT, k.YOg(tT)]),
        }),
        tL = k.Ikc({
          type: k.euz("boolean"),
          title: k.YjP().optional(),
          description: k.YjP().optional(),
          default: k.zMY().optional(),
        }),
        tA = k.Ikc({
          type: k.euz("string"),
          title: k.YjP().optional(),
          description: k.YjP().optional(),
          minLength: k.aig().optional(),
          maxLength: k.aig().optional(),
          format: k.k5n(["email", "uri", "date", "date-time"]).optional(),
          default: k.YjP().optional(),
        }),
        tH = k.Ikc({
          type: k.k5n(["number", "integer"]),
          title: k.YjP().optional(),
          description: k.YjP().optional(),
          minimum: k.aig().optional(),
          maximum: k.aig().optional(),
          default: k.aig().optional(),
        }),
        tV = k.Ikc({
          type: k.euz("string"),
          title: k.YjP().optional(),
          description: k.YjP().optional(),
          enum: k.YOg(k.YjP()),
          default: k.YjP().optional(),
        }),
        tD = k.Ikc({
          type: k.euz("string"),
          title: k.YjP().optional(),
          description: k.YjP().optional(),
          oneOf: k.YOg(k.Ikc({ const: k.YjP(), title: k.YjP() })),
          default: k.YjP().optional(),
        }),
        tU = k.Ikc({
          type: k.euz("string"),
          title: k.YjP().optional(),
          description: k.YjP().optional(),
          enum: k.YOg(k.YjP()),
          enumNames: k.YOg(k.YjP()).optional(),
          default: k.YjP().optional(),
        }),
        tK = k.KCZ([tV, tD]),
        tJ = k.Ikc({
          type: k.euz("array"),
          title: k.YjP().optional(),
          description: k.YjP().optional(),
          minItems: k.aig().optional(),
          maxItems: k.aig().optional(),
          items: k.Ikc({ type: k.euz("string"), enum: k.YOg(k.YjP()) }),
          default: k.YOg(k.YjP()).optional(),
        }),
        tF = k.Ikc({
          type: k.euz("array"),
          title: k.YjP().optional(),
          description: k.YjP().optional(),
          minItems: k.aig().optional(),
          maxItems: k.aig().optional(),
          items: k.Ikc({ anyOf: k.YOg(k.Ikc({ const: k.YjP(), title: k.YjP() })) }),
          default: k.YOg(k.YjP()).optional(),
        }),
        tZ = k.KCZ([tJ, tF]),
        tB = k.KCZ([tU, tK, tZ]),
        tG = k.KCZ([tB, tL, tA, tH]),
        tW = Z.extend({
          mode: k.euz("form").optional(),
          message: k.YjP(),
          requestedSchema: k
            .Ikc({ type: k.euz("object"), properties: k.g1P(k.YjP(), tG), required: k.YOg(k.YjP()).optional() })
            .catchall(k.L5J()),
        }),
        tQ = Z.extend({ mode: k.euz("url"), message: k.YjP(), elicitationId: k.YjP(), url: k.YjP().url() }),
        tX = k.KCZ([tW, tQ]),
        t0 = B.extend({ method: k.euz("elicitation/create"), params: tX }),
        t1 = G.extend({ elicitationId: k.YjP() }),
        t2 = W.extend({ method: k.euz("notifications/elicitation/complete"), params: t1 }),
        t9 = X.extend({
          action: k.k5n(["accept", "decline", "cancel"]),
          content: k.vkY(
            (e) => (null === e ? void 0 : e),
            k.g1P(k.YjP(), k.KCZ([k.YjP(), k.aig(), k.zMY(), k.YOg(k.YjP())])).optional(),
          ),
        }),
        t5 = k.Ikc({ type: k.euz("ref/resource"), uri: k.YjP() }),
        t3 = k.Ikc({ type: k.euz("ref/prompt"), name: k.YjP() }),
        t4 = F.extend({
          ref: k.KCZ([t3, t5]),
          argument: k.Ikc({ name: k.YjP(), value: k.YjP() }),
          context: k.Ikc({ arguments: k.g1P(k.YjP(), k.YjP()).optional() }).optional(),
        }),
        t6 = B.extend({ method: k.euz("completion/complete"), params: t4 }),
        t8 = X.extend({
          completion: k._H3({ values: k.YOg(k.YjP()).max(100), total: k.lqM(k.aig().int()), hasMore: k.lqM(k.zMY()) }),
        }),
        t7 = k.Ikc({
          uri: k.YjP().startsWith("file://"),
          name: k.YjP().optional(),
          _meta: k.g1P(k.YjP(), k.L5J()).optional(),
        }),
        re = B.extend({ method: k.euz("roots/list"), params: F.optional() }),
        rt = X.extend({ roots: k.YOg(t7) }),
        rr = W.extend({ method: k.euz("notifications/roots/list_changed"), params: G.optional() }),
        ra = k._H3({ ttl: k.aig().optional(), pollInterval: k.aig().optional() }),
        ro = k.k5n(["working", "input_required", "completed", "failed", "cancelled"]),
        rs = k.Ikc({
          taskId: k.YjP(),
          status: ro,
          ttl: k.KCZ([k.aig(), k.chJ()]),
          createdAt: k.YjP(),
          lastUpdatedAt: k.YjP(),
          pollInterval: k.lqM(k.aig()),
          statusMessage: k.lqM(k.YjP()),
        }),
        ri = X.extend({ task: rs }),
        rn = G.merge(rs),
        rl = W.extend({ method: k.euz("notifications/tasks/status"), params: rn }),
        rc = B.extend({ method: k.euz("tasks/get"), params: F.extend({ taskId: k.YjP() }) }),
        ru = X.merge(rs),
        rd = B.extend({ method: k.euz("tasks/result"), params: F.extend({ taskId: k.YjP() }) }),
        rp = X.loose(),
        rm = eE.extend({ method: k.euz("tasks/list") }),
        rh = eY.extend({ tasks: k.YOg(rs) }),
        rf = B.extend({ method: k.euz("tasks/cancel"), params: F.extend({ taskId: k.YjP() }) }),
        rg = X.merge(rs),
        ry = k.KCZ([ew, eS, ej, t6, tR, tt, e8, eH, eD, eJ, eB, eG, eX, tS, tf]),
        rv = k.KCZ([ec, eC, e$, rr]),
        r_ = k.KCZ([en, tN, tz, t9, rt]),
        rS = k.KCZ([ew, tM, t0, re]),
        rb = k.KCZ([ec, eC, tk, e3, eZ, tb, td, e1, t2]),
        rP = k.KCZ([en, eP, eR, t8, tu, e7, eV, eU, eF, ty, tg, e9]),
        r$ = k
          .OZ5()
          .superRefine((e, t) => {
            if (!URL.canParse(e))
              return (t.addIssue({ code: "custom", message: "URL must be parseable", fatal: !0 }), C.tm)
          })
          .refine(
            (e) => {
              let t = new URL(e)
              return "javascript:" !== t.protocol && "data:" !== t.protocol && "vbscript:" !== t.protocol
            },
            { message: "URL cannot use javascript:, data:, or vbscript: scheme" },
          ),
        rj = k._H3({
          resource: k.YjP().url(),
          authorization_servers: k.YOg(r$).optional(),
          jwks_uri: k.YjP().url().optional(),
          scopes_supported: k.YOg(k.YjP()).optional(),
          bearer_methods_supported: k.YOg(k.YjP()).optional(),
          resource_signing_alg_values_supported: k.YOg(k.YjP()).optional(),
          resource_name: k.YjP().optional(),
          resource_documentation: k.YjP().optional(),
          resource_policy_uri: k.YjP().url().optional(),
          resource_tos_uri: k.YjP().url().optional(),
          tls_client_certificate_bound_access_tokens: k.zMY().optional(),
          authorization_details_types_supported: k.YOg(k.YjP()).optional(),
          dpop_signing_alg_values_supported: k.YOg(k.YjP()).optional(),
          dpop_bound_access_tokens_required: k.zMY().optional(),
        }),
        rR = k._H3({
          issuer: k.YjP(),
          authorization_endpoint: r$,
          token_endpoint: r$,
          registration_endpoint: r$.optional(),
          scopes_supported: k.YOg(k.YjP()).optional(),
          response_types_supported: k.YOg(k.YjP()),
          response_modes_supported: k.YOg(k.YjP()).optional(),
          grant_types_supported: k.YOg(k.YjP()).optional(),
          token_endpoint_auth_methods_supported: k.YOg(k.YjP()).optional(),
          token_endpoint_auth_signing_alg_values_supported: k.YOg(k.YjP()).optional(),
          service_documentation: r$.optional(),
          revocation_endpoint: r$.optional(),
          revocation_endpoint_auth_methods_supported: k.YOg(k.YjP()).optional(),
          revocation_endpoint_auth_signing_alg_values_supported: k.YOg(k.YjP()).optional(),
          introspection_endpoint: k.YjP().optional(),
          introspection_endpoint_auth_methods_supported: k.YOg(k.YjP()).optional(),
          introspection_endpoint_auth_signing_alg_values_supported: k.YOg(k.YjP()).optional(),
          code_challenge_methods_supported: k.YOg(k.YjP()).optional(),
          client_id_metadata_document_supported: k.zMY().optional(),
          authorization_response_iss_parameter_supported: k
            .zMY()
            .optional()
            .catch(void 0),
          dpop_signing_alg_values_supported: k.YOg(k.YjP()).optional(),
        }),
        rw = k._H3({
          issuer: k.YjP(),
          authorization_endpoint: r$,
          token_endpoint: r$,
          userinfo_endpoint: r$.optional(),
          jwks_uri: r$,
          registration_endpoint: r$.optional(),
          scopes_supported: k.YOg(k.YjP()).optional(),
          response_types_supported: k.YOg(k.YjP()),
          response_modes_supported: k.YOg(k.YjP()).optional(),
          grant_types_supported: k.YOg(k.YjP()).optional(),
          acr_values_supported: k.YOg(k.YjP()).optional(),
          subject_types_supported: k.YOg(k.YjP()),
          id_token_signing_alg_values_supported: k.YOg(k.YjP()),
          id_token_encryption_alg_values_supported: k.YOg(k.YjP()).optional(),
          id_token_encryption_enc_values_supported: k.YOg(k.YjP()).optional(),
          userinfo_signing_alg_values_supported: k.YOg(k.YjP()).optional(),
          userinfo_encryption_alg_values_supported: k.YOg(k.YjP()).optional(),
          userinfo_encryption_enc_values_supported: k.YOg(k.YjP()).optional(),
          request_object_signing_alg_values_supported: k.YOg(k.YjP()).optional(),
          request_object_encryption_alg_values_supported: k.YOg(k.YjP()).optional(),
          request_object_encryption_enc_values_supported: k.YOg(k.YjP()).optional(),
          token_endpoint_auth_methods_supported: k.YOg(k.YjP()).optional(),
          token_endpoint_auth_signing_alg_values_supported: k.YOg(k.YjP()).optional(),
          display_values_supported: k.YOg(k.YjP()).optional(),
          claim_types_supported: k.YOg(k.YjP()).optional(),
          claims_supported: k.YOg(k.YjP()).optional(),
          service_documentation: k.YjP().optional(),
          claims_locales_supported: k.YOg(k.YjP()).optional(),
          ui_locales_supported: k.YOg(k.YjP()).optional(),
          claims_parameter_supported: k.zMY().optional(),
          request_parameter_supported: k.zMY().optional(),
          request_uri_parameter_supported: k.zMY().optional(),
          require_request_uri_registration: k.zMY().optional(),
          op_policy_uri: r$.optional(),
          op_tos_uri: r$.optional(),
          client_id_metadata_document_supported: k.zMY().optional(),
          authorization_response_iss_parameter_supported: k
            .zMY()
            .optional()
            .catch(void 0),
        }),
        rk = k.Ikc({ ...rw.shape, ...rR.pick({ code_challenge_methods_supported: !0 }).shape }),
        rI = k
          .Ikc({
            access_token: k.YjP(),
            id_token: k.YjP().optional(),
            token_type: k.YjP(),
            expires_in: q.ai().optional(),
            scope: k.YjP().optional(),
            refresh_token: k.YjP().optional(),
            issuer: k
              .YjP()
              .optional()
              .catch(void 0),
          })
          .strip(),
        rC = k
          .Ikc({
            issued_token_type: k.euz("urn:ietf:params:oauth:token-type:id-jag"),
            access_token: k.YjP(),
            token_type: k.YjP().optional(),
            expires_in: k.aig().optional(),
            scope: k.YjP().optional(),
          })
          .strip(),
        rq = k.Ikc({ error: k.YjP(), error_description: k.YjP().optional(), error_uri: k.YjP().optional() }),
        rE = r$.optional().or(k.euz("").transform(() => void 0)),
        rY = k
          .Ikc({
            redirect_uris: k.YOg(r$),
            token_endpoint_auth_method: k.YjP().optional(),
            grant_types: k.YOg(k.YjP()).optional(),
            response_types: k.YOg(k.YjP()).optional(),
            application_type: k.YjP().optional(),
            client_name: k.YjP().optional(),
            client_uri: r$.optional(),
            logo_uri: rE,
            scope: k.YjP().optional(),
            contacts: k.YOg(k.YjP()).optional(),
            tos_uri: rE,
            policy_uri: k.YjP().optional(),
            jwks_uri: r$.optional(),
            jwks: k.bzn().optional(),
            software_id: k.YjP().optional(),
            software_version: k.YjP().optional(),
            software_statement: k.YjP().optional(),
          })
          .strip(),
        rT = k
          .Ikc({
            client_id: k.YjP(),
            client_secret: k.YjP().optional(),
            client_id_issued_at: k.aig().optional(),
            client_secret_expires_at: k.aig().optional(),
            issuer: k
              .YjP()
              .optional()
              .catch(void 0),
          })
          .strip(),
        rO = rY.merge(rT),
        rx = k.Ikc({ error: k.YjP(), error_description: k.YjP().optional() }).strip(),
        rM = k.Ikc({ token: k.YjP(), token_type_hint: k.YjP().optional() }).strip()
      var rN = r(80554),
        rz = r(69150)
      let rL = Symbol.for("mcp.sdk.errorBrands")
      function rA(e, t) {
        let r = new Set(),
          a = t
        for (; "function" == typeof a;) {
          let e = a.mcpBrand
          ;(Object.prototype.hasOwnProperty.call(a, "mcpBrand") && "string" == typeof e && r.add(e),
            (a = Object.getPrototypeOf(a)))
        }
        0 !== r.size && Object.defineProperty(e, rL, { value: r, enumerable: !1, configurable: !0 })
      }
      function rH(e, t) {
        try {
          if (
            "object" == typeof t &&
            null !== t &&
            Object.prototype.hasOwnProperty.call(e, "mcpBrand") &&
            "string" == typeof e.mcpBrand &&
            Object.prototype.hasOwnProperty.call(t, rL)
          ) {
            let r = t[rL]
            if (r && "function" == typeof r.has && r.has(e.mcpBrand)) return !0
          }
        } catch {}
        return Function.prototype[Symbol.hasInstance].call(e, t)
      }
      ;(class e extends Error {
        static {
          Object.defineProperty(this, "mcpBrand", { value: "mcp.OAuthError" })
        }
        static [Symbol.hasInstance](e) {
          return rH(this, e)
        }
        static isInstance(e) {
          if ("function" != typeof this)
            throw TypeError(
              "isInstance must be called on the class (e.g. `SdkError.isInstance(value)`); for callbacks use `v => SdkError.isInstance(v)`",
            )
          return rH(this, e)
        }
        constructor(e, t, r) {
          ;(super(t), (this.code = e), (this.errorUri = r), (this.name = "OAuthError"), rA(this, new.target))
        }
        toResponseObject() {
          let e = { error: this.code, error_description: this.message }
          return (this.errorUri && (e.error_uri = this.errorUri), e)
        }
        static fromResponse(t) {
          return new e(t.error, t.error_description ?? t.error, t.error_uri)
        }
      })
      let rV =
        (((p = {}).NotConnected = "NOT_CONNECTED"),
        (p.AlreadyConnected = "ALREADY_CONNECTED"),
        (p.NotInitialized = "NOT_INITIALIZED"),
        (p.CapabilityNotSupported = "CAPABILITY_NOT_SUPPORTED"),
        (p.RequestTimeout = "REQUEST_TIMEOUT"),
        (p.ConnectionClosed = "CONNECTION_CLOSED"),
        (p.SendFailed = "SEND_FAILED"),
        (p.InvalidResult = "INVALID_RESULT"),
        (p.UnsupportedResultType = "UNSUPPORTED_RESULT_TYPE"),
        (p.InputRequiredRoundsExceeded = "INPUT_REQUIRED_ROUNDS_EXCEEDED"),
        (p.ListPaginationExceeded = "LIST_PAGINATION_EXCEEDED"),
        (p.MethodNotSupportedByProtocolVersion = "METHOD_NOT_SUPPORTED_BY_PROTOCOL_VERSION"),
        (p.EraNegotiationFailed = "ERA_NEGOTIATION_FAILED"),
        (p.ClientHttpNotImplemented = "CLIENT_HTTP_NOT_IMPLEMENTED"),
        (p.ClientHttpAuthentication = "CLIENT_HTTP_AUTHENTICATION"),
        (p.ClientHttpForbidden = "CLIENT_HTTP_FORBIDDEN"),
        (p.ClientHttpUnexpectedContent = "CLIENT_HTTP_UNEXPECTED_CONTENT"),
        (p.ClientHttpFailedToOpenStream = "CLIENT_HTTP_FAILED_TO_OPEN_STREAM"),
        (p.ClientHttpFailedToTerminateSession = "CLIENT_HTTP_FAILED_TO_TERMINATE_SESSION"),
        p)
      var rD = class extends Error {
        static {
          Object.defineProperty(this, "mcpBrand", { value: "mcp.SdkError" })
        }
        static [Symbol.hasInstance](e) {
          return rH(this, e)
        }
        static isInstance(e) {
          if ("function" != typeof this)
            throw TypeError(
              "isInstance must be called on the class (e.g. `SdkError.isInstance(value)`); for callbacks use `v => SdkError.isInstance(v)`",
            )
          return rH(this, e)
        }
        constructor(e, t, r, a) {
          ;(super(t, a), (this.code = e), (this.data = r), (this.name = "SdkError"), rA(this, new.target))
        }
      }
      function rU(e) {
        return null !== e && "object" == typeof e && !Array.isArray(e)
      }
      function rK(e, t) {
        let r = {}
        for (let [a, o] of Object.entries(e)) {
          if (void 0 === o) continue
          let e = void 0 === t ? void 0 : t[a]
          if (void 0 === e) {
            r[a] = o
            continue
          }
          if (rU(o) && rU(e)) {
            let t = {}
            for (let [r, s] of Object.entries(o))
              void 0 !== s &&
                void 0 === e[r] &&
                ("elicitation" !== a || "form" !== r || void 0 !== e.form || void 0 !== e.url) &&
                (t[r] = s)
            Object.keys(t).length > 0 && (r[a] = t)
          }
        }
        return Object.keys(r).length > 0 ? r : void 0
      }
      ;(class extends rD {
        static {
          Object.defineProperty(this, "mcpBrand", { value: "mcp.SdkHttpError" })
        }
        constructor(e, t, r, a) {
          ;(super(e, t, r, a), (this.name = "SdkHttpError"))
        }
        get status() {
          return this.data.status
        }
        get statusText() {
          return this.data.statusText
        }
      })
      let rJ = "2026-07-28",
        rF = [rJ]
      function rZ(e) {
        return e.filter((e) => e >= rJ)
      }
      function rB(e) {
        let t = e.structuredContent
        return void 0 === t ||
          !("object" != typeof t || null === t || Array.isArray(t)) ||
          e.content?.some((e) => "text" === e.type)
          ? e
          : { ...e, content: [...(e.content ?? []), { type: "text", text: JSON.stringify(t) }] }
      }
      let rG = ["task", "inputRequests", "requestState"]
      function rW(e) {
        return null === e || "object" != typeof e || Array.isArray(e) || void 0 !== e.content || rG.some((t) => t in e)
          ? e
          : { ...e, content: [] }
      }
      function rQ() {
        let e,
          t,
          r,
          o,
          s,
          i,
          n,
          l,
          c,
          u,
          d,
          p,
          m,
          h,
          f,
          g,
          y,
          v,
          _,
          S,
          b,
          P,
          $,
          j,
          R,
          w,
          C,
          q,
          E,
          Y,
          T,
          O,
          x,
          M,
          N,
          z,
          L,
          A,
          H,
          V,
          D,
          U,
          K,
          J,
          F,
          Z,
          B,
          G,
          W,
          Q,
          X,
          ee,
          et,
          er,
          ea,
          eo,
          es,
          ei,
          en,
          el,
          ec,
          eu,
          ed,
          ep,
          em,
          eh,
          ef,
          eg,
          ey,
          ev,
          e_,
          eS,
          eb,
          eP,
          e$,
          ej,
          eR,
          ew,
          ek,
          eI,
          eC,
          eq,
          eE,
          eY,
          eT,
          eO,
          ex,
          eM,
          eN,
          ez,
          eL,
          eA,
          eH,
          eV,
          eD,
          eU,
          eK,
          eJ,
          eF,
          eZ,
          eB,
          eG,
          eW,
          eQ,
          eX,
          e0,
          e1,
          e2,
          e9,
          e5,
          e3,
          e4,
          e6,
          e8,
          e7,
          te,
          tt,
          tr,
          ta,
          to,
          ts,
          ti,
          tn,
          tl,
          tc,
          tu,
          td,
          tp,
          tm,
          th,
          tf,
          tg,
          ty,
          tv,
          t_,
          tS,
          tb,
          tP,
          t$,
          tj
        return (a ??=
          ((e = k.RZV(() => k.KCZ([k.YjP(), k.aig(), k.zMY(), k.chJ(), k.g1P(k.YjP(), e), k.YOg(e)]))),
          (t = k.g1P(k.YjP(), e)),
          (r = k.KCZ([k.YjP(), k.aig().int()])),
          (o = k.YjP()),
          (s = k.Ikc({ ttl: k.aig().optional() })),
          (i = k.Ikc({ taskId: k.YjP() })),
          (n = k._H3({ progressToken: r.optional(), "io.modelcontextprotocol/related-task": i.optional() })),
          (c = (l = k.Ikc({ _meta: n.optional() })).extend({ task: s.optional() })),
          (u = k.Ikc({ method: k.YjP(), params: l.loose().optional() })),
          (d = k.Ikc({ _meta: n.optional() })),
          (p = k.Ikc({ method: k.YjP(), params: d.loose().optional() })),
          (m = k._H3({ _meta: n.optional() })),
          (h = k.KCZ([k.YjP(), k.aig().int()])),
          (f = m.strict()),
          (g = d.extend({ requestId: h.optional(), reason: k.YjP().optional() })),
          (y = p.extend({ method: k.euz("notifications/cancelled"), params: g })),
          (v = k.Ikc({
            src: k.YjP(),
            mimeType: k.YjP().optional(),
            sizes: k.YOg(k.YjP()).optional(),
            theme: k.k5n(["light", "dark"]).optional(),
          })),
          (_ = k.Ikc({ icons: k.YOg(v).optional() })),
          (b = (S = k.Ikc({ name: k.YjP(), title: k.YjP().optional() })).extend({
            ...S.shape,
            ..._.shape,
            version: k.YjP(),
            websiteUrl: k.YjP().optional(),
            description: k.YjP().optional(),
          })),
          (P = k.E$q(k.Ikc({ applyDefaults: k.zMY().optional() }), t)),
          ($ = k.vkY(
            (e) => (e && "object" == typeof e && !Array.isArray(e) && 0 === Object.keys(e).length ? { form: {} } : e),
            k.E$q(k.Ikc({ form: P.optional(), url: t.optional() }), t.optional()),
          )),
          (j = k._H3({
            list: t.optional(),
            cancel: t.optional(),
            requests: k
              ._H3({
                sampling: k._H3({ createMessage: t.optional() }).optional(),
                elicitation: k._H3({ create: t.optional() }).optional(),
              })
              .optional(),
          })),
          (R = k._H3({
            list: t.optional(),
            cancel: t.optional(),
            requests: k._H3({ tools: k._H3({ call: t.optional() }).optional() }).optional(),
          })),
          (w = k.Ikc({
            experimental: k.g1P(k.YjP(), t).optional(),
            sampling: k.Ikc({ context: t.optional(), tools: t.optional() }).optional(),
            elicitation: $.optional(),
            roots: k.Ikc({ listChanged: k.zMY().optional() }).optional(),
            tasks: j.optional(),
            extensions: k.g1P(k.YjP(), t).optional(),
          })),
          (C = l.extend({ protocolVersion: k.YjP(), capabilities: w, clientInfo: b })),
          (q = u.extend({ method: k.euz("initialize"), params: C })),
          (E = k.Ikc({
            experimental: k.g1P(k.YjP(), t).optional(),
            logging: t.optional(),
            completions: t.optional(),
            prompts: k.Ikc({ listChanged: k.zMY().optional() }).optional(),
            resources: k.Ikc({ subscribe: k.zMY().optional(), listChanged: k.zMY().optional() }).optional(),
            tools: k.Ikc({ listChanged: k.zMY().optional() }).optional(),
            tasks: R.optional(),
            extensions: k.g1P(k.YjP(), t).optional(),
          })),
          (Y = m.extend({
            protocolVersion: k.YjP(),
            capabilities: E,
            serverInfo: b,
            instructions: k.YjP().optional(),
          })),
          (T = p.extend({ method: k.euz("notifications/initialized"), params: d.optional() })),
          (O = u.extend({ method: k.euz("ping"), params: l.optional() })),
          (x = k.Ikc({ progress: k.aig(), total: k.lqM(k.aig()), message: k.lqM(k.YjP()) })),
          (M = k.Ikc({ ...d.shape, ...x.shape, progressToken: r })),
          (N = p.extend({ method: k.euz("notifications/progress"), params: M })),
          (z = l.extend({ cursor: o.optional() })),
          (L = u.extend({ params: z.optional() })),
          (A = m.extend({ nextCursor: o.optional() })),
          (V = (H = k.Ikc({
            uri: k.YjP(),
            mimeType: k.lqM(k.YjP()),
            _meta: k.g1P(k.YjP(), k.L5J()).optional(),
          })).extend({ text: k.YjP() })),
          (D = k.YjP().refine(
            (e) => {
              try {
                return (atob(e), !0)
              } catch {
                return !1
              }
            },
            { message: "Invalid Base64 string" },
          )),
          (U = H.extend({ blob: D })),
          (K = k.k5n(["user", "assistant"])),
          (J = k.Ikc({
            audience: k.YOg(K).optional(),
            priority: k.aig().min(0).max(1).optional(),
            lastModified: I.w$({ offset: !0 }).optional(),
          })),
          (F = k.Ikc({
            ...S.shape,
            ..._.shape,
            uri: k.YjP(),
            description: k.lqM(k.YjP()),
            mimeType: k.lqM(k.YjP()),
            size: k.lqM(k.aig()),
            annotations: J.optional(),
            _meta: k.lqM(k._H3({})),
          })),
          (Z = k.Ikc({
            ...S.shape,
            ..._.shape,
            uriTemplate: k.YjP(),
            description: k.lqM(k.YjP()),
            mimeType: k.lqM(k.YjP()),
            annotations: J.optional(),
            _meta: k.lqM(k._H3({})),
          })),
          (B = L.extend({ method: k.euz("resources/list") })),
          (G = A.extend({ resources: k.YOg(F) })),
          (W = L.extend({ method: k.euz("resources/templates/list") })),
          (Q = A.extend({ resourceTemplates: k.YOg(Z) })),
          (X = l.extend({ uri: k.YjP() })),
          (ee = u.extend({ method: k.euz("resources/read"), params: X })),
          (et = m.extend({ contents: k.YOg(k.KCZ([V, U])) })),
          (er = p.extend({ method: k.euz("notifications/resources/list_changed"), params: d.optional() })),
          (ea = u.extend({ method: k.euz("resources/subscribe"), params: X })),
          (eo = u.extend({ method: k.euz("resources/unsubscribe"), params: X })),
          (es = d.extend({ uri: k.YjP() })),
          (ei = p.extend({ method: k.euz("notifications/resources/updated"), params: es })),
          (en = k.Ikc({ name: k.YjP(), description: k.lqM(k.YjP()), required: k.lqM(k.zMY()) })),
          (el = k.Ikc({
            ...S.shape,
            ..._.shape,
            description: k.lqM(k.YjP()),
            arguments: k.lqM(k.YOg(en)),
            _meta: k.lqM(k._H3({})),
          })),
          (ec = L.extend({ method: k.euz("prompts/list") })),
          (eu = A.extend({ prompts: k.YOg(el) })),
          (ed = l.extend({ name: k.YjP(), arguments: k.g1P(k.YjP(), k.YjP()).optional() })),
          (ep = u.extend({ method: k.euz("prompts/get"), params: ed })),
          (em = k.Ikc({
            type: k.euz("text"),
            text: k.YjP(),
            annotations: J.optional(),
            _meta: k.g1P(k.YjP(), k.L5J()).optional(),
          })),
          (eh = k.Ikc({
            type: k.euz("image"),
            data: D,
            mimeType: k.YjP(),
            annotations: J.optional(),
            _meta: k.g1P(k.YjP(), k.L5J()).optional(),
          })),
          (ef = k.Ikc({
            type: k.euz("audio"),
            data: D,
            mimeType: k.YjP(),
            annotations: J.optional(),
            _meta: k.g1P(k.YjP(), k.L5J()).optional(),
          })),
          (eg = k.Ikc({
            type: k.euz("tool_use"),
            name: k.YjP(),
            id: k.YjP(),
            input: k.g1P(k.YjP(), k.L5J()),
            _meta: k.g1P(k.YjP(), k.L5J()).optional(),
          })),
          (ey = k.Ikc({
            type: k.euz("resource"),
            resource: k.KCZ([V, U]),
            annotations: J.optional(),
            _meta: k.g1P(k.YjP(), k.L5J()).optional(),
          })),
          (ev = F.extend({ type: k.euz("resource_link") })),
          (e_ = k.KCZ([em, eh, ef, ev, ey])),
          (eS = k.Ikc({ role: K, content: e_ })),
          (eb = m.extend({ description: k.YjP().optional(), messages: k.YOg(eS) })),
          (eP = p.extend({ method: k.euz("notifications/prompts/list_changed"), params: d.optional() })),
          (e$ = k.Ikc({
            title: k.YjP().optional(),
            readOnlyHint: k.zMY().optional(),
            destructiveHint: k.zMY().optional(),
            idempotentHint: k.zMY().optional(),
            openWorldHint: k.zMY().optional(),
          })),
          (ej = k.Ikc({ taskSupport: k.k5n(["required", "optional", "forbidden"]).optional() })),
          (eR = k.Ikc({
            ...S.shape,
            ..._.shape,
            description: k.YjP().optional(),
            inputSchema: k
              .Ikc({
                type: k.euz("object"),
                properties: k.g1P(k.YjP(), e).optional(),
                required: k.YOg(k.YjP()).optional(),
              })
              .catchall(k.L5J()),
            outputSchema: k
              .Ikc({
                type: k.euz("object"),
                properties: k.g1P(k.YjP(), e).optional(),
                required: k.YOg(k.YjP()).optional(),
              })
              .catchall(k.L5J())
              .optional(),
            annotations: e$.optional(),
            execution: ej.optional(),
            _meta: k.g1P(k.YjP(), k.L5J()).optional(),
          })),
          (ew = L.extend({ method: k.euz("tools/list") })),
          (ek = A.extend({ tools: k.YOg(eR) })),
          (eI = m.extend({
            content: k.YOg(e_),
            structuredContent: k.g1P(k.YjP(), k.L5J()).optional(),
            isError: k.zMY().optional(),
          })),
          (eC = c.extend({ name: k.YjP(), arguments: k.g1P(k.YjP(), k.L5J()).optional() })),
          (eq = u.extend({ method: k.euz("tools/call"), params: eC })),
          (eE = p.extend({ method: k.euz("notifications/tools/list_changed"), params: d.optional() })),
          (eY = k.k5n(["debug", "info", "notice", "warning", "error", "critical", "alert", "emergency"])),
          (eT = l.extend({ level: eY })),
          (eO = u.extend({ method: k.euz("logging/setLevel"), params: eT })),
          (ex = d.extend({ level: eY, logger: k.YjP().optional(), data: k.L5J() })),
          (eM = p.extend({ method: k.euz("notifications/message"), params: ex })),
          (eN = k.Ikc({ name: k.YjP().optional() })),
          (ez = k.Ikc({
            hints: k.YOg(eN).optional(),
            costPriority: k.aig().min(0).max(1).optional(),
            speedPriority: k.aig().min(0).max(1).optional(),
            intelligencePriority: k.aig().min(0).max(1).optional(),
          })),
          (eL = k.Ikc({ mode: k.k5n(["auto", "required", "none"]).optional() })),
          (eA = k.Ikc({
            type: k.euz("tool_result"),
            toolUseId: k.YjP().describe("The unique identifier for the corresponding tool call."),
            content: k.YOg(e_),
            structuredContent: k.Ikc({}).loose().optional(),
            isError: k.zMY().optional(),
            _meta: k.g1P(k.YjP(), k.L5J()).optional(),
          })),
          (eH = k.gMt("type", [em, eh, ef])),
          (eV = k.gMt("type", [em, eh, ef, eg, eA])),
          (eD = k.Ikc({ role: K, content: k.KCZ([eV, k.YOg(eV)]), _meta: k.g1P(k.YjP(), k.L5J()).optional() })),
          (eU = c.extend({
            messages: k.YOg(eD),
            modelPreferences: ez.optional(),
            systemPrompt: k.YjP().optional(),
            includeContext: k.k5n(["none", "thisServer", "allServers"]).optional(),
            temperature: k.aig().optional(),
            maxTokens: k.aig().int(),
            stopSequences: k.YOg(k.YjP()).optional(),
            metadata: t.optional(),
            tools: k.YOg(eR).optional(),
            toolChoice: eL.optional(),
          })),
          (eK = u.extend({ method: k.euz("sampling/createMessage"), params: eU })),
          (eJ = m.extend({
            model: k.YjP(),
            stopReason: k.lqM(k.k5n(["endTurn", "stopSequence", "maxTokens"]).or(k.YjP())),
            role: K,
            content: eH,
          })),
          (eF = m.extend({
            model: k.YjP(),
            stopReason: k.lqM(k.k5n(["endTurn", "stopSequence", "maxTokens", "toolUse"]).or(k.YjP())),
            role: K,
            content: k.KCZ([eV, k.YOg(eV)]),
          })),
          (eZ = k.Ikc({
            type: k.euz("boolean"),
            title: k.YjP().optional(),
            description: k.YjP().optional(),
            default: k.zMY().optional(),
          })),
          (eB = k.Ikc({
            type: k.euz("string"),
            title: k.YjP().optional(),
            description: k.YjP().optional(),
            minLength: k.aig().optional(),
            maxLength: k.aig().optional(),
            format: k.k5n(["email", "uri", "date", "date-time"]).optional(),
            default: k.YjP().optional(),
          })),
          (eG = k.Ikc({
            type: k.k5n(["number", "integer"]),
            title: k.YjP().optional(),
            description: k.YjP().optional(),
            minimum: k.aig().optional(),
            maximum: k.aig().optional(),
            default: k.aig().optional(),
          })),
          (eW = k.Ikc({
            type: k.euz("string"),
            title: k.YjP().optional(),
            description: k.YjP().optional(),
            enum: k.YOg(k.YjP()),
            default: k.YjP().optional(),
          })),
          (eQ = k.Ikc({
            type: k.euz("string"),
            title: k.YjP().optional(),
            description: k.YjP().optional(),
            oneOf: k.YOg(k.Ikc({ const: k.YjP(), title: k.YjP() })),
            default: k.YjP().optional(),
          })),
          (eX = k.Ikc({
            type: k.euz("string"),
            title: k.YjP().optional(),
            description: k.YjP().optional(),
            enum: k.YOg(k.YjP()),
            enumNames: k.YOg(k.YjP()).optional(),
            default: k.YjP().optional(),
          })),
          (e0 = k.KCZ([eW, eQ])),
          (e1 = k.Ikc({
            type: k.euz("array"),
            title: k.YjP().optional(),
            description: k.YjP().optional(),
            minItems: k.aig().optional(),
            maxItems: k.aig().optional(),
            items: k.Ikc({ type: k.euz("string"), enum: k.YOg(k.YjP()) }),
            default: k.YOg(k.YjP()).optional(),
          })),
          (e2 = k.Ikc({
            type: k.euz("array"),
            title: k.YjP().optional(),
            description: k.YjP().optional(),
            minItems: k.aig().optional(),
            maxItems: k.aig().optional(),
            items: k.Ikc({ anyOf: k.YOg(k.Ikc({ const: k.YjP(), title: k.YjP() })) }),
            default: k.YOg(k.YjP()).optional(),
          })),
          (e9 = k.KCZ([e1, e2])),
          (e5 = k.KCZ([eX, e0, e9])),
          (e3 = k.KCZ([e5, eZ, eB, eG])),
          (e4 = c.extend({
            mode: k.euz("form").optional(),
            message: k.YjP(),
            requestedSchema: k
              .Ikc({ type: k.euz("object"), properties: k.g1P(k.YjP(), e3), required: k.YOg(k.YjP()).optional() })
              .catchall(k.L5J()),
          })),
          (e6 = c.extend({ mode: k.euz("url"), message: k.YjP(), elicitationId: k.YjP(), url: k.YjP().url() })),
          (e8 = k.KCZ([e4, e6])),
          (e7 = u.extend({ method: k.euz("elicitation/create"), params: e8 })),
          (te = d.extend({ elicitationId: k.YjP() })),
          (tt = p.extend({ method: k.euz("notifications/elicitation/complete"), params: te })),
          (tr = m.extend({
            action: k.k5n(["accept", "decline", "cancel"]),
            content: k.vkY(
              (e) => (null === e ? void 0 : e),
              k.g1P(k.YjP(), k.KCZ([k.YjP(), k.aig(), k.zMY(), k.YOg(k.YjP())])).optional(),
            ),
          })),
          (ta = k.Ikc({ type: k.euz("ref/resource"), uri: k.YjP() })),
          (to = k.Ikc({ type: k.euz("ref/prompt"), name: k.YjP() })),
          (ts = l.extend({
            ref: k.KCZ([to, ta]),
            argument: k.Ikc({ name: k.YjP(), value: k.YjP() }),
            context: k.Ikc({ arguments: k.g1P(k.YjP(), k.YjP()).optional() }).optional(),
          })),
          (ti = u.extend({ method: k.euz("completion/complete"), params: ts })),
          (tn = m.extend({
            completion: k._H3({
              values: k.YOg(k.YjP()).max(100),
              total: k.lqM(k.aig().int()),
              hasMore: k.lqM(k.zMY()),
            }),
          })),
          (tl = k.Ikc({
            uri: k.YjP().startsWith("file://"),
            name: k.YjP().optional(),
            _meta: k.g1P(k.YjP(), k.L5J()).optional(),
          })),
          (tc = u.extend({ method: k.euz("roots/list"), params: l.optional() })),
          (tu = m.extend({ roots: k.YOg(tl) })),
          (td = p.extend({ method: k.euz("notifications/roots/list_changed"), params: d.optional() })),
          (tp = k._H3({ ttl: k.aig().optional(), pollInterval: k.aig().optional() })),
          (tm = k.k5n(["working", "input_required", "completed", "failed", "cancelled"])),
          (th = k.Ikc({
            taskId: k.YjP(),
            status: tm,
            ttl: k.KCZ([k.aig(), k.chJ()]),
            createdAt: k.YjP(),
            lastUpdatedAt: k.YjP(),
            pollInterval: k.lqM(k.aig()),
            statusMessage: k.lqM(k.YjP()),
          })),
          (tf = m.extend({ task: th })),
          (tg = d.merge(th)),
          (ty = p.extend({ method: k.euz("notifications/tasks/status"), params: tg })),
          (tv = u.extend({ method: k.euz("tasks/get"), params: l.extend({ taskId: k.YjP() }) })),
          (t_ = m.merge(th)),
          (tS = u.extend({ method: k.euz("tasks/result"), params: l.extend({ taskId: k.YjP() }) })),
          (tb = m.loose()),
          (tP = L.extend({ method: k.euz("tasks/list") })),
          (t$ = A.extend({ tasks: k.YOg(th) })),
          (tj = u.extend({ method: k.euz("tasks/cancel"), params: l.extend({ taskId: k.YjP() }) })),
          {
            JSONValueSchema: e,
            JSONObjectSchema: t,
            ProgressTokenSchema: r,
            CursorSchema: o,
            TaskMetadataSchema: s,
            RelatedTaskMetadataSchema: i,
            RequestMetaSchema: n,
            BaseRequestParamsSchema: l,
            TaskAugmentedRequestParamsSchema: c,
            RequestSchema: u,
            NotificationsParamsSchema: d,
            NotificationSchema: p,
            ResultSchema: m,
            RequestIdSchema: h,
            EmptyResultSchema: f,
            CancelledNotificationParamsSchema: g,
            CancelledNotificationSchema: y,
            IconSchema: v,
            IconsSchema: _,
            BaseMetadataSchema: S,
            ImplementationSchema: b,
            ClientTasksCapabilitySchema: j,
            ServerTasksCapabilitySchema: R,
            ClientCapabilitiesSchema: w,
            InitializeRequestParamsSchema: C,
            InitializeRequestSchema: q,
            ServerCapabilitiesSchema: E,
            InitializeResultSchema: Y,
            InitializedNotificationSchema: T,
            PingRequestSchema: O,
            ProgressSchema: x,
            ProgressNotificationParamsSchema: M,
            ProgressNotificationSchema: N,
            PaginatedRequestParamsSchema: z,
            PaginatedRequestSchema: L,
            PaginatedResultSchema: A,
            ResourceContentsSchema: H,
            TextResourceContentsSchema: V,
            BlobResourceContentsSchema: U,
            RoleSchema: K,
            AnnotationsSchema: J,
            ResourceSchema: F,
            ResourceTemplateSchema: Z,
            ListResourcesRequestSchema: B,
            ListResourcesResultSchema: G,
            ListResourceTemplatesRequestSchema: W,
            ListResourceTemplatesResultSchema: Q,
            ResourceRequestParamsSchema: X,
            ReadResourceRequestParamsSchema: X,
            ReadResourceRequestSchema: ee,
            ReadResourceResultSchema: et,
            ResourceListChangedNotificationSchema: er,
            SubscribeRequestParamsSchema: X,
            SubscribeRequestSchema: ea,
            UnsubscribeRequestParamsSchema: X,
            UnsubscribeRequestSchema: eo,
            ResourceUpdatedNotificationParamsSchema: es,
            ResourceUpdatedNotificationSchema: ei,
            PromptArgumentSchema: en,
            PromptSchema: el,
            ListPromptsRequestSchema: ec,
            ListPromptsResultSchema: eu,
            GetPromptRequestParamsSchema: ed,
            GetPromptRequestSchema: ep,
            TextContentSchema: em,
            ImageContentSchema: eh,
            AudioContentSchema: ef,
            ToolUseContentSchema: eg,
            EmbeddedResourceSchema: ey,
            ResourceLinkSchema: ev,
            ContentBlockSchema: e_,
            PromptMessageSchema: eS,
            GetPromptResultSchema: eb,
            PromptListChangedNotificationSchema: eP,
            ToolAnnotationsSchema: e$,
            ToolExecutionSchema: ej,
            ToolSchema: eR,
            ListToolsRequestSchema: ew,
            ListToolsResultSchema: ek,
            CallToolResultSchema: eI,
            CallToolRequestParamsSchema: eC,
            CallToolRequestSchema: eq,
            ToolListChangedNotificationSchema: eE,
            LoggingLevelSchema: eY,
            SetLevelRequestParamsSchema: eT,
            SetLevelRequestSchema: eO,
            LoggingMessageNotificationParamsSchema: ex,
            LoggingMessageNotificationSchema: eM,
            ModelHintSchema: eN,
            ModelPreferencesSchema: ez,
            ToolChoiceSchema: eL,
            ToolResultContentSchema: eA,
            SamplingContentSchema: eH,
            SamplingMessageContentBlockSchema: eV,
            SamplingMessageSchema: eD,
            CreateMessageRequestParamsSchema: eU,
            CreateMessageRequestSchema: eK,
            CreateMessageResultSchema: eJ,
            CreateMessageResultWithToolsSchema: eF,
            BooleanSchemaSchema: eZ,
            StringSchemaSchema: eB,
            NumberSchemaSchema: eG,
            UntitledSingleSelectEnumSchemaSchema: eW,
            TitledSingleSelectEnumSchemaSchema: eQ,
            LegacyTitledEnumSchemaSchema: eX,
            SingleSelectEnumSchemaSchema: e0,
            UntitledMultiSelectEnumSchemaSchema: e1,
            TitledMultiSelectEnumSchemaSchema: e2,
            MultiSelectEnumSchemaSchema: e9,
            EnumSchemaSchema: e5,
            PrimitiveSchemaDefinitionSchema: e3,
            ElicitRequestFormParamsSchema: e4,
            ElicitRequestURLParamsSchema: e6,
            ElicitRequestParamsSchema: e8,
            ElicitRequestSchema: e7,
            ElicitationCompleteNotificationParamsSchema: te,
            ElicitationCompleteNotificationSchema: tt,
            ElicitResultSchema: tr,
            ResourceTemplateReferenceSchema: ta,
            PromptReferenceSchema: to,
            CompleteRequestParamsSchema: ts,
            CompleteRequestSchema: ti,
            CompleteResultSchema: tn,
            RootSchema: tl,
            ListRootsRequestSchema: tc,
            ListRootsResultSchema: tu,
            RootsListChangedNotificationSchema: td,
            TaskCreationParamsSchema: tp,
            TaskStatusSchema: tm,
            TaskSchema: th,
            CreateTaskResultSchema: tf,
            TaskStatusNotificationParamsSchema: tg,
            TaskStatusNotificationSchema: ty,
            GetTaskRequestSchema: tv,
            GetTaskResultSchema: t_,
            GetTaskPayloadRequestSchema: tS,
            GetTaskPayloadResultSchema: tb,
            ListTasksRequestSchema: tP,
            ListTasksResultSchema: t$,
            CancelTaskRequestSchema: tj,
            CancelTaskResultSchema: m.merge(th),
            ClientRequestSchema: k.KCZ([O, q, ti, eO, ep, ec, B, W, ee, ea, eo, eq, ew, tv, tS, tP, tj]),
            ClientNotificationSchema: k.KCZ([y, N, T, td, ty]),
            ClientResultSchema: k.KCZ([f, eJ, eF, tr, tu, t_, t$, tf]),
            ServerRequestSchema: k.KCZ([O, eK, e7, tc, tv, tS, tP, tj]),
            ServerNotificationSchema: k.KCZ([y, N, eM, ei, er, eE, eP, ty, tt]),
            ServerResultSchema: k.KCZ([f, Y, tn, eb, eu, G, Q, et, eI, ek, t_, t$, tf]),
            CallToolResultWireSchema: k
              .L5J()
              .superRefine((e, t) => {
                if (!("object" != typeof e || null === e || Array.isArray(e)) && void 0 === e.content) {
                  for (let r of rG)
                    if (r in e)
                      return void t.addIssue({
                        code: "custom",
                        message: `content is required when the body carries '${r}' \u{2014} another result family cannot default into an empty tools/call success`,
                      })
                }
              })
              .transform(rW)
              .pipe(eI),
          }))
      }
      function rX(e) {
        return "object" !== e.type
      }
      let r0 = new Set(["const", "enum", "default", "examples"]),
        r1 = new Set(["properties", "patternProperties", "$defs", "definitions", "dependentSchemas", "dependencies"])
      function r2(e) {
        return void 0 !== e && !("string" == typeof e && e.startsWith("#"))
      }
      let r9 = {
          ping: null,
          initialize: null,
          "completion/complete": null,
          "logging/setLevel": null,
          "prompts/get": null,
          "prompts/list": null,
          "resources/list": null,
          "resources/templates/list": null,
          "resources/read": null,
          "resources/subscribe": null,
          "resources/unsubscribe": null,
          "tools/call": null,
          "tools/list": null,
          "tasks/get": null,
          "tasks/result": null,
          "tasks/list": null,
          "tasks/cancel": null,
          "sampling/createMessage": null,
          "elicitation/create": null,
          "roots/list": null,
        },
        r5 = {
          "notifications/cancelled": null,
          "notifications/progress": null,
          "notifications/initialized": null,
          "notifications/roots/list_changed": null,
          "notifications/tasks/status": null,
          "notifications/message": null,
          "notifications/resources/updated": null,
          "notifications/resources/list_changed": null,
          "notifications/tools/list_changed": null,
          "notifications/prompts/list_changed": null,
          "notifications/elicitation/complete": null,
        },
        r3 = {
          ping: null,
          initialize: null,
          "completion/complete": null,
          "logging/setLevel": null,
          "prompts/get": null,
          "prompts/list": null,
          "resources/list": null,
          "resources/templates/list": null,
          "resources/read": null,
          "resources/subscribe": null,
          "resources/unsubscribe": null,
          "tools/call": null,
          "tools/list": null,
          "sampling/createMessage": null,
          "elicitation/create": null,
          "roots/list": null,
        }
      function r4() {
        if (o) return o
        let e = rQ()
        return (o = {
          requestSchemas: {
            ping: e.PingRequestSchema,
            initialize: e.InitializeRequestSchema,
            "completion/complete": e.CompleteRequestSchema,
            "logging/setLevel": e.SetLevelRequestSchema,
            "prompts/get": e.GetPromptRequestSchema,
            "prompts/list": e.ListPromptsRequestSchema,
            "resources/list": e.ListResourcesRequestSchema,
            "resources/templates/list": e.ListResourceTemplatesRequestSchema,
            "resources/read": e.ReadResourceRequestSchema,
            "resources/subscribe": e.SubscribeRequestSchema,
            "resources/unsubscribe": e.UnsubscribeRequestSchema,
            "tools/call": e.CallToolRequestSchema,
            "tools/list": e.ListToolsRequestSchema,
            "tasks/get": e.GetTaskRequestSchema,
            "tasks/result": e.GetTaskPayloadRequestSchema,
            "tasks/list": e.ListTasksRequestSchema,
            "tasks/cancel": e.CancelTaskRequestSchema,
            "sampling/createMessage": e.CreateMessageRequestSchema,
            "elicitation/create": e.ElicitRequestSchema,
            "roots/list": e.ListRootsRequestSchema,
          },
          notificationSchemas: {
            "notifications/cancelled": e.CancelledNotificationSchema,
            "notifications/progress": e.ProgressNotificationSchema,
            "notifications/initialized": e.InitializedNotificationSchema,
            "notifications/roots/list_changed": e.RootsListChangedNotificationSchema,
            "notifications/tasks/status": e.TaskStatusNotificationSchema,
            "notifications/message": e.LoggingMessageNotificationSchema,
            "notifications/resources/updated": e.ResourceUpdatedNotificationSchema,
            "notifications/resources/list_changed": e.ResourceListChangedNotificationSchema,
            "notifications/tools/list_changed": e.ToolListChangedNotificationSchema,
            "notifications/prompts/list_changed": e.PromptListChangedNotificationSchema,
            "notifications/elicitation/complete": e.ElicitationCompleteNotificationSchema,
          },
          resultSchemas: {
            ping: e.EmptyResultSchema,
            initialize: e.InitializeResultSchema,
            "completion/complete": e.CompleteResultSchema,
            "logging/setLevel": e.EmptyResultSchema,
            "prompts/get": e.GetPromptResultSchema,
            "prompts/list": e.ListPromptsResultSchema,
            "resources/list": e.ListResourcesResultSchema,
            "resources/templates/list": e.ListResourceTemplatesResultSchema,
            "resources/read": e.ReadResourceResultSchema,
            "resources/subscribe": e.EmptyResultSchema,
            "resources/unsubscribe": e.EmptyResultSchema,
            "tools/call": e.CallToolResultWireSchema,
            "tools/list": e.ListToolsResultSchema,
            "sampling/createMessage": e.CreateMessageResultWithToolsSchema,
            "elicitation/create": e.ElicitResultSchema,
            "roots/list": e.ListRootsResultSchema,
          },
        })
      }
      function r6(e) {
        return Object.prototype.hasOwnProperty.call(r9, e)
      }
      function r8(e) {
        return Object.prototype.hasOwnProperty.call(r5, e)
      }
      function r7(e) {
        return null !== e && "object" == typeof e && !Array.isArray(e)
      }
      function ae(e, t) {
        if (void 0 === e) return { ok: !1, reason: "not-in-era" }
        let r = e.safeParse(t)
        return r.success ? { ok: !0, value: r.data } : { ok: !1, reason: "invalid", message: String(r.error) }
      }
      ;(Object.keys(r9), Object.keys(r5))
      let at = { ok: !1, reason: "not-in-era" }
      function ar(e) {
        return r7(e) && r7(e.outputSchema) && rX(e.outputSchema)
      }
      let aa = {
        era: "2025-11-25",
        hasRequestMethod: r6,
        hasNotificationMethod: r8,
        validateRequest: (e, t) => ae(r6(e) ? r4().requestSchemas[e] : void 0, t),
        validateResult: (e, t) => ae(Object.prototype.hasOwnProperty.call(r3, e) ? r4().resultSchemas[e] : void 0, t),
        validateNotification: (e, t) => ae(r8(e) ? r4().notificationSchemas[e] : void 0, t),
        hasInputRequestMethod: () => !1,
        validateInputRequest: () => at,
        validateInputResponse: () => at,
        samplingResultVariant: (e, t) => {
          let r = rQ()
          return ae(e ? r.CreateMessageResultWithToolsSchema : r.CreateMessageResultSchema, t)
        },
        outboundEnvelope: (e) => void 0,
        validateEnvelopeMeta: (e) => [],
        projectCallToolResult(e, t) {
          let r = rB(e),
            a = r.structuredContent
          if (void 0 === a) return r
          let o = "object" != typeof a || null === a || Array.isArray(a),
            s = void 0 !== t && rX(t)
          return o || s ? { ...r, structuredContent: { result: a } } : r
        },
        decodeResult(e, t) {
          if (r7(t) && "resultType" in t) {
            let e = { ...t }
            return (delete e.resultType, { kind: "complete", result: e })
          }
          return { kind: "complete", result: t }
        },
        encodeResult(e, t) {
          if ("tools/list" !== e) return t
          let r = t.tools
          return Array.isArray(r) && r.some((e) => ar(e))
            ? {
                ...t,
                tools: r.map((e) =>
                  ar(e)
                    ? {
                        ...e,
                        outputSchema: (function (e) {
                          var t
                          let r = "string" == typeof e.$schema ? e.$schema : void 0
                          if (r2(e.$id))
                            return {
                              ...(void 0 !== r && { $schema: r }),
                              type: "object",
                              properties: { result: e },
                              required: ["result"],
                            }
                          let a =
                              "string" == typeof (t = e.$schema) &&
                              j.has(t.replace(/#$/, "")) &&
                              !0 !== e.$recursiveAnchor,
                            o = (e, t) => {
                              if (Array.isArray(e)) return e.map((e) => o(e, !1))
                              if (null === e || "object" != typeof e || (!t && r2(e.$id))) return e
                              let r = {},
                                s = !1
                              for (let [i, n] of Object.entries(e))
                                t
                                  ? (r[i] = o(n, !1))
                                  : ("$ref" === i || "$dynamicRef" === i) && "string" == typeof n
                                    ? (r[i] =
                                        "#" === n
                                          ? "#/properties/result"
                                          : n.startsWith("#/")
                                            ? `#/properties/result${n.slice(1)}`
                                            : n)
                                    : "$recursiveRef" === i && "#" === n && a
                                      ? (s = !0)
                                      : r0.has(i)
                                        ? (r[i] = n)
                                        : r1.has(i)
                                          ? (r[i] = o(n, !0))
                                          : (r[i] = o(n, !1))
                              return (
                                s &&
                                  ("$ref" in r
                                    ? (r.allOf = [
                                        ...(Array.isArray(r.allOf) ? r.allOf : []),
                                        { $ref: "#/properties/result" },
                                      ])
                                    : (r.$ref = "#/properties/result")),
                                r
                              )
                            }
                          return {
                            ...(void 0 !== r && { $schema: r }),
                            type: "object",
                            properties: { result: o(e, !1) },
                            required: ["result"],
                          }
                        })(e.outputSchema),
                      }
                    : e,
                ),
              }
            : t
        },
        encodeErrorCode: (e) => (-32002 === e ? -32602 : e),
        checkInboundEnvelope: (e) => void 0,
      }
      function ao() {
        return (s ??= (function () {
          let e = k.RZV(() => k.KCZ([k.YjP(), k.aig(), k.zMY(), k.chJ(), k.g1P(k.YjP(), e), k.YOg(e)])),
            t = k.g1P(k.YjP(), e),
            r = k.KCZ([k.YjP(), k.aig().int()]),
            a = k.YjP(),
            o = k.KCZ([k.YjP(), k.aig().int()]),
            s = k.k5n(["user", "assistant"]),
            i = k.k5n(["debug", "info", "notice", "warning", "error", "critical", "alert", "emergency"]),
            n = k.YjP().refine(
              (e) => {
                try {
                  return (atob(e), !0)
                } catch {
                  return !1
                }
              },
              { message: "Invalid Base64 string" },
            ),
            l = k.Ikc({ ttl: k.aig().optional() }),
            c = k.Ikc({ taskId: k.YjP() }),
            u = k._H3({ progressToken: r.optional(), "io.modelcontextprotocol/related-task": c.optional() }),
            d = k.Ikc({ _meta: u.optional() }),
            p = d.extend({ task: l.optional() }),
            m = k.Ikc({ _meta: u.optional() }),
            h = k.Ikc({ method: k.YjP(), params: m.loose().optional() }),
            f = k.Ikc({
              src: k.YjP(),
              mimeType: k.YjP().optional(),
              sizes: k.YOg(k.YjP()).optional(),
              theme: k.k5n(["light", "dark"]).optional(),
            }),
            g = k.Ikc({ icons: k.YOg(f).optional() }),
            y = k.Ikc({ name: k.YjP(), title: k.YjP().optional() }),
            v = y.extend({
              ...y.shape,
              ...g.shape,
              version: k.YjP(),
              websiteUrl: k.YjP().optional(),
              description: k.YjP().optional(),
            }),
            _ = k.E$q(k.Ikc({ applyDefaults: k.zMY().optional() }), t),
            S = k.vkY(
              (e) => (e && "object" == typeof e && !Array.isArray(e) && 0 === Object.keys(e).length ? { form: {} } : e),
              k.E$q(k.Ikc({ form: _.optional(), url: t.optional() }), t.optional()),
            ),
            b = k._H3({
              list: t.optional(),
              cancel: t.optional(),
              requests: k
                ._H3({
                  sampling: k._H3({ createMessage: t.optional() }).optional(),
                  elicitation: k._H3({ create: t.optional() }).optional(),
                })
                .optional(),
            }),
            P = k._H3({
              list: t.optional(),
              cancel: t.optional(),
              requests: k._H3({ tools: k._H3({ call: t.optional() }).optional() }).optional(),
            }),
            $ = k.Ikc({
              experimental: k.g1P(k.YjP(), t).optional(),
              sampling: k.Ikc({ context: t.optional(), tools: t.optional() }).optional(),
              elicitation: S.optional(),
              roots: k.Ikc({ listChanged: k.zMY().optional() }).optional(),
              tasks: b.optional(),
              extensions: k.g1P(k.YjP(), t).optional(),
            }),
            j = k.Ikc({
              experimental: k.g1P(k.YjP(), t).optional(),
              logging: t.optional(),
              completions: t.optional(),
              prompts: k.Ikc({ listChanged: k.zMY().optional() }).optional(),
              resources: k.Ikc({ subscribe: k.zMY().optional(), listChanged: k.zMY().optional() }).optional(),
              tools: k.Ikc({ listChanged: k.zMY().optional() }).optional(),
              tasks: P.optional(),
              extensions: k.g1P(k.YjP(), t).optional(),
            }),
            R = k.Ikc({ progress: k.aig(), total: k.lqM(k.aig()), message: k.lqM(k.YjP()) }),
            w = k.Ikc({ ...m.shape, ...R.shape, progressToken: r }),
            C = h.extend({ method: k.euz("notifications/progress"), params: w }),
            q = m.extend({ level: i, logger: k.YjP().optional(), data: k.L5J() }),
            E = h.extend({ method: k.euz("notifications/message"), params: q }),
            Y = k.Ikc({ uri: k.YjP(), mimeType: k.lqM(k.YjP()), _meta: k.g1P(k.YjP(), k.L5J()).optional() }),
            N = Y.extend({ text: k.YjP() }),
            L = Y.extend({ blob: n }),
            A = k.Ikc({
              audience: k.YOg(s).optional(),
              priority: k.aig().min(0).max(1).optional(),
              lastModified: I.w$({ offset: !0 }).optional(),
            }),
            H = k.Ikc({
              ...y.shape,
              ...g.shape,
              uri: k.YjP(),
              description: k.lqM(k.YjP()),
              mimeType: k.lqM(k.YjP()),
              size: k.lqM(k.aig()),
              annotations: A.optional(),
              _meta: k.lqM(k._H3({})),
            }),
            V = k.Ikc({
              ...y.shape,
              ...g.shape,
              uriTemplate: k.YjP(),
              description: k.lqM(k.YjP()),
              mimeType: k.lqM(k.YjP()),
              annotations: A.optional(),
              _meta: k.lqM(k._H3({})),
            }),
            D = h.extend({ method: k.euz("notifications/resources/list_changed"), params: m.optional() }),
            U = m.extend({ uri: k.YjP() }),
            K = h.extend({ method: k.euz("notifications/resources/updated"), params: U }),
            J = k.Ikc({ name: k.YjP(), description: k.lqM(k.YjP()), required: k.lqM(k.zMY()) }),
            F = k.Ikc({
              ...y.shape,
              ...g.shape,
              description: k.lqM(k.YjP()),
              arguments: k.lqM(k.YOg(J)),
              _meta: k.lqM(k._H3({})),
            }),
            Z = h.extend({ method: k.euz("notifications/prompts/list_changed"), params: m.optional() }),
            B = k.Ikc({
              type: k.euz("text"),
              text: k.YjP(),
              annotations: A.optional(),
              _meta: k.g1P(k.YjP(), k.L5J()).optional(),
            }),
            G = k.Ikc({
              type: k.euz("image"),
              data: n,
              mimeType: k.YjP(),
              annotations: A.optional(),
              _meta: k.g1P(k.YjP(), k.L5J()).optional(),
            }),
            W = k.Ikc({
              type: k.euz("audio"),
              data: n,
              mimeType: k.YjP(),
              annotations: A.optional(),
              _meta: k.g1P(k.YjP(), k.L5J()).optional(),
            }),
            Q = k.Ikc({
              type: k.euz("tool_use"),
              name: k.YjP(),
              id: k.YjP(),
              input: k.g1P(k.YjP(), k.L5J()),
              _meta: k.g1P(k.YjP(), k.L5J()).optional(),
            }),
            X = k.Ikc({
              type: k.euz("resource"),
              resource: k.KCZ([N, L]),
              annotations: A.optional(),
              _meta: k.g1P(k.YjP(), k.L5J()).optional(),
            }),
            ee = H.extend({ type: k.euz("resource_link") }),
            et = k.KCZ([B, G, W, ee, X]),
            er = k.Ikc({ role: s, content: et }),
            ea = k.Ikc({
              title: k.YjP().optional(),
              readOnlyHint: k.zMY().optional(),
              destructiveHint: k.zMY().optional(),
              idempotentHint: k.zMY().optional(),
              openWorldHint: k.zMY().optional(),
            }),
            eo = h.extend({ method: k.euz("notifications/tools/list_changed"), params: m.optional() }),
            es = k.Ikc({ name: k.YjP().optional() }),
            ei = k.Ikc({
              hints: k.YOg(es).optional(),
              costPriority: k.aig().min(0).max(1).optional(),
              speedPriority: k.aig().min(0).max(1).optional(),
              intelligencePriority: k.aig().min(0).max(1).optional(),
            }),
            en = k.Ikc({ mode: k.k5n(["auto", "required", "none"]).optional() }),
            el = k.Ikc({
              type: k.euz("boolean"),
              title: k.YjP().optional(),
              description: k.YjP().optional(),
              default: k.zMY().optional(),
            }),
            ec = k.Ikc({
              type: k.euz("string"),
              title: k.YjP().optional(),
              description: k.YjP().optional(),
              minLength: k.aig().optional(),
              maxLength: k.aig().optional(),
              format: k.k5n(["email", "uri", "date", "date-time"]).optional(),
              default: k.YjP().optional(),
            }),
            eu = k.Ikc({
              type: k.k5n(["number", "integer"]),
              title: k.YjP().optional(),
              description: k.YjP().optional(),
              minimum: k.aig().optional(),
              maximum: k.aig().optional(),
              default: k.aig().optional(),
            }),
            ed = k.Ikc({
              type: k.euz("string"),
              title: k.YjP().optional(),
              description: k.YjP().optional(),
              enum: k.YOg(k.YjP()),
              default: k.YjP().optional(),
            }),
            ep = k.Ikc({
              type: k.euz("string"),
              title: k.YjP().optional(),
              description: k.YjP().optional(),
              oneOf: k.YOg(k.Ikc({ const: k.YjP(), title: k.YjP() })),
              default: k.YjP().optional(),
            }),
            em = k.Ikc({
              type: k.euz("string"),
              title: k.YjP().optional(),
              description: k.YjP().optional(),
              enum: k.YOg(k.YjP()),
              enumNames: k.YOg(k.YjP()).optional(),
              default: k.YjP().optional(),
            }),
            eh = k.KCZ([ed, ep]),
            ef = k.Ikc({
              type: k.euz("array"),
              title: k.YjP().optional(),
              description: k.YjP().optional(),
              minItems: k.aig().optional(),
              maxItems: k.aig().optional(),
              items: k.Ikc({ type: k.euz("string"), enum: k.YOg(k.YjP()) }),
              default: k.YOg(k.YjP()).optional(),
            }),
            eg = k.Ikc({
              type: k.euz("array"),
              title: k.YjP().optional(),
              description: k.YjP().optional(),
              minItems: k.aig().optional(),
              maxItems: k.aig().optional(),
              items: k.Ikc({ anyOf: k.YOg(k.Ikc({ const: k.YjP(), title: k.YjP() })) }),
              default: k.YOg(k.YjP()).optional(),
            }),
            ey = k.KCZ([ef, eg]),
            ev = k.KCZ([em, eh, ey]),
            e_ = k.KCZ([ev, el, ec, eu]),
            eS = p.extend({
              mode: k.euz("form").optional(),
              message: k.YjP(),
              requestedSchema: k
                .Ikc({ type: k.euz("object"), properties: k.g1P(k.YjP(), e_), required: k.YOg(k.YjP()).optional() })
                .catchall(k.L5J()),
            }),
            eb = k.Ikc({ type: k.euz("ref/resource"), uri: k.YjP() }),
            eP = k.Ikc({ type: k.euz("ref/prompt"), name: k.YjP() }),
            e$ = k.Ikc({
              uri: k.YjP().startsWith("file://"),
              name: k.YjP().optional(),
              _meta: k.g1P(k.YjP(), k.L5J()).optional(),
            }),
            ej = $.shape,
            eR = k.Ikc({
              experimental: ej.experimental,
              sampling: ej.sampling,
              elicitation: ej.elicitation,
              roots: ej.roots,
              extensions: ej.extensions,
            }),
            ew = j.shape,
            ek = k.Ikc({
              experimental: ew.experimental,
              logging: ew.logging,
              completions: ew.completions,
              prompts: ew.prompts,
              resources: ew.resources,
              tools: ew.tools,
              extensions: ew.extensions,
            }),
            eI = k._H3({ progressToken: r.optional(), [T]: k.YjP(), [O]: v.optional(), [M]: eR, [z]: i.optional() }),
            eC = k.Ikc({
              ...y.shape,
              ...g.shape,
              description: k.YjP().optional(),
              inputSchema: k._H3({ $schema: k.YjP().optional(), type: k.euz("object") }),
              outputSchema: k._H3({ $schema: k.YjP().optional() }).optional(),
              annotations: ea.optional(),
              _meta: k.g1P(k.YjP(), k.L5J()).optional(),
            }),
            eq = k.Ikc({
              type: k.euz("tool_result"),
              toolUseId: k.YjP(),
              content: k.YOg(et),
              structuredContent: k.L5J().optional(),
              isError: k.zMY().optional(),
              _meta: k.g1P(k.YjP(), k.L5J()).optional(),
            }),
            eE = k.KCZ([B, G, W, Q, eq]),
            eY = k.Ikc({ role: s, content: k.KCZ([eE, k.YOg(eE)]), _meta: k.g1P(k.YjP(), k.L5J()).optional() }),
            eT = k.YjP(),
            eO = k._H3({ [x]: v.optional().catch(void 0) }),
            ex = eO.optional()
          function eM(e) {
            return k._H3({ _meta: ex, resultType: eT.default("complete"), ...e })
          }
          let eN = eM({}),
            ez = eM({ nextCursor: a.optional() }),
            eL = eM({ content: k.YOg(et), structuredContent: k.L5J().optional(), isError: k.zMY().optional() }),
            eA = eM({
              ttlMs: k.aig().int().min(0),
              cacheScope: k.k5n(["public", "private"]),
              tools: k.YOg(eC),
              nextCursor: a.optional(),
            }),
            eH = eM({
              ttlMs: k.aig().int().min(0),
              cacheScope: k.k5n(["public", "private"]),
              prompts: k.YOg(F),
              nextCursor: a.optional(),
            }),
            eV = eM({ description: k.YjP().optional(), messages: k.YOg(er) }),
            eD = eM({
              ttlMs: k.aig().int().min(0),
              cacheScope: k.k5n(["public", "private"]),
              resources: k.YOg(H),
              nextCursor: a.optional(),
            }),
            eU = eM({
              ttlMs: k.aig().int().min(0),
              cacheScope: k.k5n(["public", "private"]),
              resourceTemplates: k.YOg(V),
              nextCursor: a.optional(),
            }),
            eK = eM({
              ttlMs: k.aig().int().min(0),
              cacheScope: k.k5n(["public", "private"]),
              contents: k.YOg(k.KCZ([N, L])),
            }),
            eJ = eM({
              completion: k
                .Ikc({ values: k.YOg(k.YjP()).max(100), total: k.aig().int().optional(), hasMore: k.zMY().optional() })
                .loose(),
            }),
            eF = eM({ ttlMs: k.aig().int().min(0), cacheScope: k.k5n(["public", "private"]) }),
            eZ = eM({
              ttlMs: k.aig().int().min(0).catch(0),
              cacheScope: k.k5n(["public", "private"]).catch("private"),
              supportedVersions: k.YOg(k.YjP()),
              capabilities: ek,
              instructions: k.YjP().optional(),
            }),
            eB = k.Ikc({
              messages: k.YOg(eY),
              modelPreferences: ei.optional(),
              systemPrompt: k.YjP().optional(),
              includeContext: k.k5n(["none", "thisServer", "allServers"]).optional(),
              temperature: k.aig().optional(),
              maxTokens: k.aig().int(),
              stopSequences: k.YOg(k.YjP()).optional(),
              metadata: t.optional(),
              tools: k.YOg(eC).optional(),
              toolChoice: en.optional(),
            }),
            eG = k.Ikc({ method: k.euz("sampling/createMessage"), params: eB }),
            eW = k.Ikc({
              method: k.euz("roots/list"),
              params: k.Ikc({ _meta: k.g1P(k.YjP(), k.L5J()).optional() }).optional(),
            }),
            eQ = k.Ikc({ ...eY.shape, model: k.YjP(), stopReason: k.YjP().optional() }),
            eX = k.Ikc({ roots: k.YOg(e$) }),
            e0 = k.Ikc({
              action: k.k5n(["accept", "decline", "cancel"]),
              content: k.g1P(k.YjP(), k.KCZ([k.YjP(), k.aig(), k.zMY(), k.YOg(k.YjP())])).optional(),
            }),
            e1 = k.Ikc({ mode: k.euz("url"), message: k.YjP(), url: k.YjP().url() }),
            e2 = k.KCZ([eS, e1]),
            e9 = k.Ikc({ method: k.euz("elicitation/create"), params: e2 }),
            e5 = k.KCZ([eG, eW, e9]),
            e3 = k.KCZ([eQ, eX, e0]),
            e4 = k.g1P(k.YjP(), e5),
            e6 = k.g1P(k.YjP(), e3),
            e8 = eM({ inputRequests: e4.optional(), requestState: k.YjP().optional() }),
            e7 = { inputResponses: e6.optional(), requestState: k.YjP().optional() },
            te = k.Ikc({ _meta: eI, ...e7 }),
            tt = k._H3({ progressToken: r.optional() })
          function tr(e, t) {
            return k.Ikc({ method: k.euz(e), params: k.Ikc({ _meta: eI, ...t }) })
          }
          function ta(e, t) {
            return k.Ikc({ method: k.euz(e), params: k.Ikc({ _meta: tt.optional(), ...t }).optional() })
          }
          let to = { name: k.YjP(), arguments: k.g1P(k.YjP(), k.L5J()).optional(), ...e7 },
            ts = { cursor: a.optional() },
            ti = tr("tools/call", to),
            tn = tr("tools/list", ts),
            tl = tr("prompts/list", ts),
            tc = tr("prompts/get", { name: k.YjP(), arguments: k.g1P(k.YjP(), k.YjP()).optional(), ...e7 }),
            tu = tr("resources/list", ts),
            td = tr("resources/templates/list", ts),
            tp = tr("resources/read", { uri: k.YjP(), ...e7 }),
            tm = {
              ref: k.KCZ([eP, eb]),
              argument: k.Ikc({ name: k.YjP(), value: k.YjP() }),
              context: k.Ikc({ arguments: k.g1P(k.YjP(), k.YjP()).optional() }).optional(),
            },
            th = tr("completion/complete", tm),
            tf = tr("server/discover", {}),
            tg = k.Ikc({
              toolsListChanged: k.zMY().optional(),
              promptsListChanged: k.zMY().optional(),
              resourcesListChanged: k.zMY().optional(),
              resourceSubscriptions: k.YOg(k.YjP()).optional(),
            }),
            ty = { notifications: tg },
            tv = tr("subscriptions/listen", ty),
            t_ = eO.extend({ "io.modelcontextprotocol/subscriptionId": o }),
            tS = k._H3({ _meta: t_, resultType: eT.default("complete") }),
            tb = {
              "tools/call": ta("tools/call", to),
              "tools/list": ta("tools/list", ts),
              "prompts/get": ta("prompts/get", { name: k.YjP(), arguments: k.g1P(k.YjP(), k.YjP()).optional() }),
              "prompts/list": ta("prompts/list", ts),
              "resources/list": ta("resources/list", ts),
              "resources/templates/list": ta("resources/templates/list", ts),
              "resources/read": ta("resources/read", { uri: k.YjP() }),
              "completion/complete": ta("completion/complete", tm),
              "server/discover": ta("server/discover", {}),
              "subscriptions/listen": ta("subscriptions/listen", ty),
            }
          function tP(e) {
            return k._H3({ _meta: ex, ...e })
          }
          let t$ = {
              "tools/call": tP({
                content: k.YOg(et),
                structuredContent: k.L5J().optional(),
                isError: k.zMY().optional(),
              }),
              "tools/list": tP({
                ttlMs: k.aig().int().min(0),
                cacheScope: k.k5n(["public", "private"]),
                tools: k.YOg(eC),
                nextCursor: a.optional(),
              }),
              "prompts/get": tP({ description: k.YjP().optional(), messages: k.YOg(er) }),
              "prompts/list": tP({
                ttlMs: k.aig().int().min(0),
                cacheScope: k.k5n(["public", "private"]),
                prompts: k.YOg(F),
                nextCursor: a.optional(),
              }),
              "resources/list": tP({
                ttlMs: k.aig().int().min(0),
                cacheScope: k.k5n(["public", "private"]),
                resources: k.YOg(H),
                nextCursor: a.optional(),
              }),
              "resources/templates/list": tP({
                ttlMs: k.aig().int().min(0),
                cacheScope: k.k5n(["public", "private"]),
                resourceTemplates: k.YOg(V),
                nextCursor: a.optional(),
              }),
              "resources/read": tP({
                ttlMs: k.aig().int().min(0),
                cacheScope: k.k5n(["public", "private"]),
                contents: k.YOg(k.KCZ([N, L])),
              }),
              "completion/complete": tP({
                completion: k
                  .Ikc({
                    values: k.YOg(k.YjP()).max(100),
                    total: k.aig().int().optional(),
                    hasMore: k.zMY().optional(),
                  })
                  .loose(),
              }),
              "server/discover": tP({
                ttlMs: k.aig().int().min(0).catch(0),
                cacheScope: k.k5n(["public", "private"]).catch("private"),
                supportedVersions: k.YOg(k.YjP()),
                capabilities: ek,
                instructions: k.YjP().optional(),
              }),
              "subscriptions/listen": tP({}),
            },
            tj = k._H3({ "io.modelcontextprotocol/subscriptionId": o.optional() }),
            tR = k.Ikc({
              method: k.euz("notifications/subscriptions/acknowledged"),
              params: k.Ikc({ _meta: tj.optional(), notifications: tg }),
            }),
            tw = k.Ikc({ _meta: tj.optional(), requestId: o, reason: k.YjP().optional() }),
            tk = k.Ikc({ method: k.euz("notifications/cancelled"), params: tw }),
            tI = (e) => k.Ikc({ jsonrpc: k.euz("2.0"), id: k.KCZ([k.YjP(), k.aig().int()]), result: e }).strict()
          return {
            JSONValueSchema: e,
            JSONObjectSchema: t,
            ProgressTokenSchema: r,
            CursorSchema: a,
            RequestIdSchema: o,
            RoleSchema: s,
            LoggingLevelSchema: i,
            TaskMetadataSchema: l,
            RelatedTaskMetadataSchema: c,
            RequestMetaSchema: u,
            BaseRequestParamsSchema: d,
            TaskAugmentedRequestParamsSchema: p,
            NotificationsParamsSchema: m,
            NotificationSchema: h,
            IconSchema: f,
            IconsSchema: g,
            BaseMetadataSchema: y,
            ImplementationSchema: v,
            ClientTasksCapabilitySchema: b,
            ServerTasksCapabilitySchema: P,
            ClientCapabilitiesSchema: $,
            ServerCapabilitiesSchema: j,
            ProgressSchema: R,
            ProgressNotificationParamsSchema: w,
            ProgressNotificationSchema: C,
            LoggingMessageNotificationParamsSchema: q,
            LoggingMessageNotificationSchema: E,
            ResourceContentsSchema: Y,
            TextResourceContentsSchema: N,
            BlobResourceContentsSchema: L,
            AnnotationsSchema: A,
            ResourceSchema: H,
            ResourceTemplateSchema: V,
            ResourceListChangedNotificationSchema: D,
            ResourceUpdatedNotificationParamsSchema: U,
            ResourceUpdatedNotificationSchema: K,
            PromptArgumentSchema: J,
            PromptSchema: F,
            PromptListChangedNotificationSchema: Z,
            TextContentSchema: B,
            ImageContentSchema: G,
            AudioContentSchema: W,
            ToolUseContentSchema: Q,
            EmbeddedResourceSchema: X,
            ResourceLinkSchema: ee,
            ContentBlockSchema: et,
            PromptMessageSchema: er,
            ToolAnnotationsSchema: ea,
            ToolListChangedNotificationSchema: eo,
            ModelHintSchema: es,
            ModelPreferencesSchema: ei,
            ToolChoiceSchema: en,
            BooleanSchemaSchema: el,
            StringSchemaSchema: ec,
            NumberSchemaSchema: eu,
            UntitledSingleSelectEnumSchemaSchema: ed,
            TitledSingleSelectEnumSchemaSchema: ep,
            LegacyTitledEnumSchemaSchema: em,
            SingleSelectEnumSchemaSchema: eh,
            UntitledMultiSelectEnumSchemaSchema: ef,
            TitledMultiSelectEnumSchemaSchema: eg,
            MultiSelectEnumSchemaSchema: ey,
            EnumSchemaSchema: ev,
            PrimitiveSchemaDefinitionSchema: e_,
            ElicitRequestFormParamsSchema: eS,
            ResourceTemplateReferenceSchema: eb,
            PromptReferenceSchema: eP,
            RootSchema: e$,
            ClientCapabilities2026Schema: eR,
            ServerCapabilities2026Schema: ek,
            RequestMetaEnvelopeSchema: eI,
            ToolSchema: eC,
            ToolResultContentSchema: eq,
            SamplingMessageContentBlockSchema: eE,
            SamplingMessageSchema: eY,
            ResultTypeSchema: eT,
            ResultMetaSchema: eO,
            ResultSchema: eN,
            PaginatedResultSchema: ez,
            CallToolResultSchema: eL,
            ListToolsResultSchema: eA,
            ListPromptsResultSchema: eH,
            GetPromptResultSchema: eV,
            ListResourcesResultSchema: eD,
            ListResourceTemplatesResultSchema: eU,
            ReadResourceResultSchema: eK,
            CompleteResultSchema: eJ,
            CacheableResultSchema: eF,
            DiscoverResultSchema: eZ,
            CreateMessageRequestParamsSchema: eB,
            CreateMessageRequestSchema: eG,
            ListRootsRequestSchema: eW,
            CreateMessageResultSchema: eQ,
            ListRootsResultSchema: eX,
            ElicitResultSchema: e0,
            ElicitRequestURLParamsSchema: e1,
            ElicitRequestParamsSchema: e2,
            ElicitRequestSchema: e9,
            InputRequestSchema: e5,
            InputResponseSchema: e3,
            InputRequestsSchema: e4,
            InputResponsesSchema: e6,
            InputRequiredResultSchema: e8,
            InputResponseRequestParamsSchema: te,
            CallToolRequestSchema: ti,
            ListToolsRequestSchema: tn,
            ListPromptsRequestSchema: tl,
            GetPromptRequestSchema: tc,
            ListResourcesRequestSchema: tu,
            ListResourceTemplatesRequestSchema: td,
            ReadResourceRequestSchema: tp,
            CompleteRequestSchema: th,
            DiscoverRequestSchema: tf,
            SubscriptionFilterSchema: tg,
            SubscriptionsListenRequestSchema: tv,
            SubscriptionsListenResultMetaSchema: t_,
            SubscriptionsListenResultSchema: tS,
            dispatchRequestSchemas: tb,
            dispatchResultSchemas: t$,
            NotificationMetaSchema: tj,
            SubscriptionsAcknowledgedNotificationSchema: tR,
            CancelledNotificationParamsSchema: tw,
            CancelledNotificationSchema: tk,
            notificationSchemas2026: {
              "notifications/cancelled": tk,
              "notifications/progress": C,
              "notifications/message": E,
              "notifications/resources/updated": K,
              "notifications/resources/list_changed": D,
              "notifications/tools/list_changed": eo,
              "notifications/prompts/list_changed": Z,
              "notifications/subscriptions/acknowledged": tR,
            },
            JSONRPCResultResponseSchema: tI(eN),
            CallToolResultResponseSchema: tI(k.KCZ([eL, e8])),
            ListToolsResultResponseSchema: tI(eA),
            ListPromptsResultResponseSchema: tI(eH),
            GetPromptResultResponseSchema: tI(k.KCZ([eV, e8])),
            ListResourcesResultResponseSchema: tI(eD),
            ListResourceTemplatesResultResponseSchema: tI(eU),
            ReadResourceResultResponseSchema: tI(k.KCZ([eK, e8])),
            CompleteResultResponseSchema: tI(eJ),
            DiscoverResultResponseSchema: tI(eZ),
            SubscriptionsListenResultResponseSchema: tI(tS),
          }
        })())
      }
      let as = [
          "tools/list",
          "prompts/list",
          "resources/list",
          "resources/templates/list",
          "resources/read",
          "server/discover",
        ],
        ai = Symbol("modelcontextprotocol.resultCacheHintFallback")
      function an(e, t) {
        if (void 0 === t) return e
        let r = e[ai]
        if (void 0 === r) return { ...e, [ai]: t }
        let a = {},
          o = r.ttlMs ?? t.ttlMs
        void 0 !== o && (a.ttlMs = o)
        let s = r.cacheScope ?? t.cacheScope
        return (void 0 !== s && (a.cacheScope = s), { ...e, [ai]: a })
      }
      function al(e) {
        return "number" == typeof e && Number.isSafeInteger(e) && e >= 0
      }
      function ac(e) {
        return "public" === e || "private" === e
      }
      function au(e, t) {
        if (void 0 !== e.ttlMs && !al(e.ttlMs))
          throw RangeError(
            `Invalid cache hint for ${t}: ttlMs must be a non-negative safe integer (got ${String(e.ttlMs)})`,
          )
        if (void 0 !== e.cacheScope && !ac(e.cacheScope))
          throw RangeError(
            `Invalid cache hint for ${t}: cacheScope must be 'public' or 'private' (got ${String(e.cacheScope)})`,
          )
      }
      let ad =
        (((m = {})[(m.ParseError = -32700)] = "ParseError"),
        (m[(m.InvalidRequest = -32600)] = "InvalidRequest"),
        (m[(m.MethodNotFound = -32601)] = "MethodNotFound"),
        (m[(m.InvalidParams = -32602)] = "InvalidParams"),
        (m[(m.InternalError = -32603)] = "InternalError"),
        (m[(m.ResourceNotFound = -32002)] = "ResourceNotFound"),
        (m[(m.MissingRequiredClientCapability = -32021)] = "MissingRequiredClientCapability"),
        (m[(m.UnsupportedProtocolVersion = -32022)] = "UnsupportedProtocolVersion"),
        (m[(m.UrlElicitationRequired = -32042)] = "UrlElicitationRequired"),
        m)
      var ap = class e extends Error {
          static {
            Object.defineProperty(this, "mcpBrand", { value: "mcp.ProtocolError" })
          }
          static [Symbol.hasInstance](e) {
            return rH(this, e)
          }
          static isInstance(e) {
            if ("function" != typeof this)
              throw TypeError(
                "isInstance must be called on the class (e.g. `SdkError.isInstance(value)`); for callbacks use `v => SdkError.isInstance(v)`",
              )
            return rH(this, e)
          }
          constructor(e, t, r) {
            ;(super(t), (this.code = e), (this.data = r), (this.name = "ProtocolError"), rA(this, new.target))
          }
          static fromError(t, r, a) {
            return t === ad.UrlElicitationRequired && a && a.elicitations
              ? new ah(a.elicitations, r)
              : t === ad.UnsupportedProtocolVersion && a && Array.isArray(a.supported) && "string" == typeof a.requested
                ? new af({ supported: a.supported, requested: a.requested }, r)
                : (t === ad.InvalidParams || t === ad.ResourceNotFound) &&
                    "string" == typeof a?.uri &&
                    (t === ad.ResourceNotFound || 1 === Object.keys(a).length)
                  ? new am(a.uri, r)
                  : t === ad.MissingRequiredClientCapability &&
                      a &&
                      null !== a.requiredCapabilities &&
                      "object" == typeof a.requiredCapabilities &&
                      !Array.isArray(a.requiredCapabilities)
                    ? new ag({ requiredCapabilities: a.requiredCapabilities }, r)
                    : new e(t, r, a)
          }
        },
        am = class extends ap {
          static {
            Object.defineProperty(this, "mcpBrand", { value: "mcp.ResourceNotFoundError" })
          }
          constructor(e, t = `Resource not found: ${e}`) {
            super(ad.InvalidParams, t, { uri: e })
          }
          get uri() {
            return this.data.uri
          }
        },
        ah = class extends ap {
          static {
            Object.defineProperty(this, "mcpBrand", { value: "mcp.UrlElicitationRequiredError" })
          }
          constructor(e, t = `URL elicitation${e.length > 1 ? "s" : ""} required`) {
            super(ad.UrlElicitationRequired, t, { elicitations: e })
          }
          get elicitations() {
            return this.data?.elicitations ?? []
          }
        },
        af = class extends ap {
          static {
            Object.defineProperty(this, "mcpBrand", { value: "mcp.UnsupportedProtocolVersionError" })
          }
          constructor(e, t = `Unsupported protocol version: ${e.requested}`) {
            super(ad.UnsupportedProtocolVersion, t, e)
          }
          get supported() {
            return this.data.supported
          }
          get requested() {
            return this.data.requested
          }
        },
        ag = class extends ap {
          static {
            Object.defineProperty(this, "mcpBrand", { value: "mcp.MissingRequiredClientCapabilityError" })
          }
          constructor(
            e,
            t = `Missing required client capabilities: ${Object.keys(e.requiredCapabilities).join(", ")}`,
          ) {
            super(ad.MissingRequiredClientCapability, t, e)
          }
          get requiredCapabilities() {
            return this.data.requiredCapabilities
          }
        }
      let ay = ["tools/call", "prompts/get", "resources/read"],
        av = ["elicitation/create", "sampling/createMessage", "roots/list"]
      function a_() {
        if (i) return i
        let e = ao()
        return (i = {
          request: {
            "elicitation/create": k.Ikc({ method: k.euz("elicitation/create"), params: e.ElicitRequestParamsSchema }),
            "sampling/createMessage": k.Ikc({
              method: k.euz("sampling/createMessage"),
              params: e.CreateMessageRequestParamsSchema,
            }),
            "roots/list": k.Ikc({ method: k.euz("roots/list"), params: k._H3({}).optional() }),
          },
          response: {
            "elicitation/create": e.ElicitResultSchema,
            "sampling/createMessage": e.CreateMessageResultSchema,
            "roots/list": e.ListRootsResultSchema,
          },
        })
      }
      function aS(e) {
        return av.includes(e)
      }
      function ab(e) {
        return aS(e) ? a_().request[e] : void 0
      }
      let aP = {
          "tools/call": null,
          "tools/list": null,
          "prompts/get": null,
          "prompts/list": null,
          "resources/list": null,
          "resources/templates/list": null,
          "resources/read": null,
          "completion/complete": null,
          "server/discover": null,
          "subscriptions/listen": null,
        },
        a$ = {
          "notifications/cancelled": null,
          "notifications/progress": null,
          "notifications/message": null,
          "notifications/resources/updated": null,
          "notifications/resources/list_changed": null,
          "notifications/tools/list_changed": null,
          "notifications/prompts/list_changed": null,
          "notifications/subscriptions/acknowledged": null,
        }
      function aj(e) {
        return Object.prototype.hasOwnProperty.call(aP, e)
      }
      function aR(e) {
        return Object.prototype.hasOwnProperty.call(a$, e)
      }
      function aw(e) {
        return null !== e && "object" == typeof e && !Array.isArray(e)
      }
      function ak(e, t) {
        if (void 0 === e) return { ok: !1, reason: "not-in-era" }
        let r = e.safeParse(t)
        return r.success ? { ok: !0, value: r.data } : { ok: !1, reason: "invalid", message: String(r.error) }
      }
      ;(Object.keys(aP), Object.keys(a$))
      let aI = { ok: !1, reason: "not-in-era" },
        aC = [T, M],
        aq = {
          era: "2026-07-28",
          hasRequestMethod: aj,
          hasNotificationMethod: aR,
          hasInputRequestMethod: (e) => void 0 !== ab(e),
          validateRequest: (e, t) => ak(aj(e) ? ao().dispatchRequestSchemas[e] : void 0, t),
          validateResult: (e, t) =>
            ak(Object.prototype.hasOwnProperty.call(aP, e) ? ao().dispatchResultSchemas[e] : void 0, t),
          validateNotification: (e, t) => ak(aR(e) ? ao().notificationSchemas2026[e] : void 0, t),
          validateInputRequest: (e, t) => ak(ab(e), t),
          validateInputResponse: (e, t) => ak(aS(e) ? a_().response[e] : void 0, t),
          samplingResultVariant: () => aI,
          outboundEnvelope: (e) => ({
            [T]: e.protocolVersion,
            [O]: e.clientInfo,
            [M]: e.clientCapabilities,
            ...(void 0 !== e.logLevel && { [z]: e.logLevel }),
          }),
          validateEnvelopeMeta(e) {
            let t = []
            for (let r of aC) r in e || t.push({ key: r, problem: "missing" })
            let r = ao().RequestMetaEnvelopeSchema.safeParse(e)
            if (!r.success)
              for (let e of r.error.issues) {
                let r = e.path.map(String),
                  a = r.length > 0 ? r.join(".") : "_meta"
                ;(1 === r.length && t.some((e) => e.key === a && "missing" === e.problem)) ||
                  t.push({ key: a, problem: e.message })
              }
            return t
          },
          projectCallToolResult: (e) => rB(e),
          inputRequestSchema: ab,
          decodeResult(e, t) {
            if (!aw(t))
              return {
                kind: "invalid",
                error: new rD(rV.InvalidResult, `Invalid result for ${e}: not an object`, { method: e }),
              }
            let r = t.resultType
            if (void 0 === r)
              return {
                kind: "invalid",
                error: new rD(
                  rV.InvalidResult,
                  `Invalid result for ${e}: missing required resultType \u{2014} servers implementing protocol revision 2026-07-28 MUST include it (the absent-means-complete bridge applies only to earlier-revision servers)`,
                  { method: e, violation: "missing-resultType" },
                ),
              }
            if ("string" != typeof r)
              return {
                kind: "invalid",
                error: new rD(rV.InvalidResult, `Invalid result for ${e}: non-string resultType`, {
                  method: e,
                  resultType: r,
                }),
              }
            if ("input_required" === r) {
              let r = t.inputRequests,
                a = aw(r) ? r : {},
                o = t.requestState,
                s = void 0 === t._meta ? void 0 : ao().ResultMetaSchema.safeParse(t._meta),
                i = s?.success ? s.data : void 0
              return 0 === Object.keys(a).length && "string" != typeof o
                ? {
                    kind: "invalid",
                    error: new rD(
                      rV.InvalidResult,
                      `Invalid result for ${e}: input_required carries neither inputRequests nor requestState (every input_required result must include at least one of the two)`,
                      { method: e, violation: "input-required-missing-both" },
                    ),
                  }
                : {
                    kind: "input_required",
                    inputRequests: a,
                    ...("string" == typeof o && { requestState: o }),
                    ...(void 0 !== i && { _meta: i }),
                  }
            }
            if ("complete" !== r)
              return {
                kind: "invalid",
                error: new rD(rV.UnsupportedResultType, `Unsupported result type '${r}' for ${e}`, {
                  resultType: r,
                  method: e,
                }),
              }
            let a = (function () {
                if (n) return n
                let e = ao()
                return (n = {
                  "tools/call": e.CallToolResultSchema,
                  "tools/list": e.ListToolsResultSchema,
                  "prompts/get": e.GetPromptResultSchema,
                  "prompts/list": e.ListPromptsResultSchema,
                  "resources/list": e.ListResourcesResultSchema,
                  "resources/templates/list": e.ListResourceTemplatesResultSchema,
                  "resources/read": e.ReadResourceResultSchema,
                  "completion/complete": e.CompleteResultSchema,
                  "server/discover": e.DiscoverResultSchema,
                })
              })(),
              o = Object.hasOwn(a, e) ? a[e] : void 0
            if (void 0 !== o) {
              let r = o.safeParse(t)
              if (!r.success)
                return {
                  kind: "invalid",
                  error: new rD(rV.InvalidResult, `Invalid result for ${e}: ${r.error}`, { method: e }),
                }
            }
            let s = { ...t }
            return (delete s.resultType, { kind: "complete", result: s })
          },
          encodeResult: (e, t, r) =>
            (function (e, t) {
              if (void 0 === t) return e
              let r = e._meta
              return void 0 === r
                ? { ...e, _meta: { [x]: t } }
                : null === r || "object" != typeof r || Array.isArray(r) || void 0 !== r[x]
                  ? e
                  : { ...e, _meta: { ...r, [x]: t } }
            })(
              (function (e, t) {
                var r, a
                let o = t[ai]
                if ("complete" !== t.resultType || !as.includes(e)) {
                  let e
                  return void 0 === o ? t : ((e = { ...t }), delete e[ai], e)
                }
                let s = al(t.ttlMs) ? t.ttlMs : void 0 !== (r = o) && al(r.ttlMs) ? r.ttlMs : 0,
                  i = ac(t.cacheScope)
                    ? t.cacheScope
                    : void 0 !== (a = o) && ac(a.cacheScope)
                      ? a.cacheScope
                      : "private",
                  n = { ...t, ttlMs: s, cacheScope: i }
                return (delete n[ai], n)
              })(
                e,
                (function (e, t) {
                  let r = t.resultType
                  if (void 0 === r) return { ...t, resultType: "complete" }
                  if ("complete" === r || ay.includes(e)) return t
                  throw new ap(
                    ad.InternalError,
                    `Handler for ${e} returned resultType '${String(r)}', but results of ${e} only support 'complete' on protocol revision 2026-07-28`,
                  )
                })(
                  e,
                  (function (e, t) {
                    let r = t,
                      a = !1,
                      o = () => (a || ((r = { ...r }), (a = !0)), r),
                      s = t.tools
                    "tools/list" === e &&
                      Array.isArray(s) &&
                      s.some((e) => aw(e) && "execution" in e) &&
                      (o().tools = s.map((e) => {
                        if (!aw(e) || !("execution" in e)) return e
                        let t = { ...e }
                        return (delete t.execution, t)
                      }))
                    let i = t.capabilities
                    if (aw(i) && "tasks" in i) {
                      let e = { ...i }
                      ;(delete e.tasks, (o().capabilities = e))
                    }
                    return r
                  })(e, t),
                ),
              ),
              r,
            ),
          encodeErrorCode: (e) => (-32002 === e ? -32602 : e),
          checkInboundEnvelope(e) {
            if (void 0 === e.envelope)
              return "Request is missing the required _meta envelope for protocol revision 2026-07-28 (io.modelcontextprotocol/protocolVersion, io.modelcontextprotocol/clientCapabilities)"
            let t = ao().RequestMetaEnvelopeSchema.safeParse(e.envelope)
            if (!t.success)
              return `Invalid _meta envelope for protocol revision 2026-07-28: ${t.error.issues.map((e) => e.message).join("; ")}`
          },
        },
        aE = "2026-07-28"
      function aY(e) {
        return void 0 !== e && e >= rJ ? aq : aa
      }
      function aT(e) {
        return void 0 !== e.revision ? aY(e.revision).era : "modern" === e.era ? aq.era : aa.era
      }
      function aO(e) {
        return aN.some((t) => t.hasRequestMethod(e))
      }
      function ax(e) {
        return aN.some((t) => t.hasNotificationMethod(e))
      }
      function aM(e) {
        return "tasks/get" === e || "tasks/cancel" === e
      }
      let aN = [aa, aq]
      function az(e) {
        return null !== e && "object" == typeof e && !Array.isArray(e)
      }
      function aL(e) {
        if (!az(e)) return
        let t = e._meta
        return az(t) ? t : void 0
      }
      function aA(e) {
        let t = aL(e)
        return void 0 !== t && T in t
      }
      function aH(e) {
        let t = aL(e)?.[T]
        return "string" == typeof t ? t : void 0
      }
      function aV(e) {
        return aY(aE).validateEnvelopeMeta(e)
      }
      var aD = ((e) => {
        let t = {}
        for (var r in e) y(t, r, { get: e[r], enumerable: !0 })
        return t
      })({
        AnnotationsSchema: () => ez,
        AudioContentSchema: () => to,
        BaseMetadataSchema: () => ep,
        BaseRequestParamsSchema: () => F,
        BlobResourceContentsSchema: () => eM,
        BooleanSchemaSchema: () => tL,
        CallToolRequestParamsSchema: () => t_,
        CallToolRequestSchema: () => tS,
        CallToolResultSchema: () => ty,
        CancelTaskRequestSchema: () => rf,
        CancelTaskResultSchema: () => rg,
        CancelledNotificationParamsSchema: () => el,
        CancelledNotificationSchema: () => ec,
        ClientCapabilitiesSchema: () => ev,
        ClientNotificationSchema: () => rv,
        ClientRequestSchema: () => ry,
        ClientResultSchema: () => r_,
        ClientTasksCapabilitySchema: () => eg,
        CompatibilityCallToolResultSchema: () => tv,
        CompleteRequestParamsSchema: () => t4,
        CompleteRequestSchema: () => t6,
        CompleteResultSchema: () => t8,
        ContentBlockSchema: () => tl,
        CreateMessageRequestParamsSchema: () => tx,
        CreateMessageRequestSchema: () => tM,
        CreateMessageResultSchema: () => tN,
        CreateMessageResultWithToolsSchema: () => tz,
        CreateTaskResultSchema: () => ri,
        CursorSchema: () => D,
        DiscoverRequestSchema: () => ej,
        DiscoverResultSchema: () => eR,
        ElicitRequestFormParamsSchema: () => tW,
        ElicitRequestParamsSchema: () => tX,
        ElicitRequestSchema: () => t0,
        ElicitRequestURLParamsSchema: () => tQ,
        ElicitResultSchema: () => t9,
        ElicitationCompleteNotificationParamsSchema: () => t1,
        ElicitationCompleteNotificationSchema: () => t2,
        EmbeddedResourceSchema: () => ti,
        EmptyResultSchema: () => en,
        EnumSchemaSchema: () => tB,
        GetPromptRequestParamsSchema: () => te,
        GetPromptRequestSchema: () => tt,
        GetPromptResultSchema: () => tu,
        GetTaskPayloadRequestSchema: () => rd,
        GetTaskPayloadResultSchema: () => rp,
        GetTaskRequestSchema: () => rc,
        GetTaskResultSchema: () => ru,
        IconSchema: () => eu,
        IconsSchema: () => ed,
        ImageContentSchema: () => ta,
        ImplementationSchema: () => em,
        InitializeRequestParamsSchema: () => e_,
        InitializeRequestSchema: () => eS,
        InitializeResultSchema: () => eP,
        InitializedNotificationSchema: () => e$,
        JSONArraySchema: () => H,
        JSONObjectSchema: () => A,
        JSONRPCErrorResponseSchema: () => eo,
        JSONRPCMessageSchema: () => es,
        JSONRPCNotificationSchema: () => er,
        JSONRPCRequestSchema: () => et,
        JSONRPCResponseSchema: () => ei,
        JSONRPCResultResponseSchema: () => ea,
        JSONValueSchema: () => L,
        LegacyTitledEnumSchemaSchema: () => tU,
        ListChangedOptionsBaseSchema: () => tP,
        ListPromptsRequestSchema: () => e8,
        ListPromptsResultSchema: () => e7,
        ListResourceTemplatesRequestSchema: () => eD,
        ListResourceTemplatesResultSchema: () => eU,
        ListResourcesRequestSchema: () => eH,
        ListResourcesResultSchema: () => eV,
        ListRootsRequestSchema: () => re,
        ListRootsResultSchema: () => rt,
        ListTasksRequestSchema: () => rm,
        ListTasksResultSchema: () => rh,
        ListToolsRequestSchema: () => tf,
        ListToolsResultSchema: () => tg,
        LoggingLevelSchema: () => t$,
        LoggingMessageNotificationParamsSchema: () => tw,
        LoggingMessageNotificationSchema: () => tk,
        ModelHintSchema: () => tI,
        ModelPreferencesSchema: () => tC,
        MultiSelectEnumSchemaSchema: () => tZ,
        NotificationSchema: () => W,
        NotificationsParamsSchema: () => G,
        NumberSchemaSchema: () => tH,
        PaginatedRequestParamsSchema: () => eq,
        PaginatedRequestSchema: () => eE,
        PaginatedResultSchema: () => eY,
        PingRequestSchema: () => ew,
        PrimitiveSchemaDefinitionSchema: () => tG,
        ProgressNotificationParamsSchema: () => eI,
        ProgressNotificationSchema: () => eC,
        ProgressSchema: () => ek,
        ProgressTokenSchema: () => V,
        PromptArgumentSchema: () => e4,
        PromptListChangedNotificationSchema: () => td,
        PromptMessageSchema: () => tc,
        PromptReferenceSchema: () => t3,
        PromptSchema: () => e6,
        ReadResourceRequestParamsSchema: () => eK,
        ReadResourceRequestSchema: () => eJ,
        ReadResourceResultSchema: () => eF,
        RelatedTaskMetadataSchema: () => K,
        RequestIdSchema: () => ee,
        RequestMetaSchema: () => J,
        RequestSchema: () => B,
        ResourceContentsSchema: () => eT,
        ResourceLinkSchema: () => tn,
        ResourceListChangedNotificationSchema: () => eZ,
        ResourceRequestParamsSchema: () => eK,
        ResourceSchema: () => eL,
        ResourceTemplateReferenceSchema: () => t5,
        ResourceTemplateSchema: () => eA,
        ResourceUpdatedNotificationParamsSchema: () => e5,
        ResourceUpdatedNotificationSchema: () => e3,
        ResultMetaObjectSchema: () => Q,
        ResultSchema: () => X,
        RoleSchema: () => eN,
        RootSchema: () => t7,
        RootsListChangedNotificationSchema: () => rr,
        SamplingContentSchema: () => tY,
        SamplingMessageContentBlockSchema: () => tT,
        SamplingMessageSchema: () => tO,
        ServerCapabilitiesSchema: () => eb,
        ServerNotificationSchema: () => rb,
        ServerRequestSchema: () => rS,
        ServerResultSchema: () => rP,
        ServerTasksCapabilitySchema: () => ey,
        SetLevelRequestParamsSchema: () => tj,
        SetLevelRequestSchema: () => tR,
        SingleSelectEnumSchemaSchema: () => tK,
        StringSchemaSchema: () => tA,
        SubscribeRequestParamsSchema: () => eK,
        SubscribeRequestSchema: () => eB,
        SubscriptionFilterSchema: () => eW,
        SubscriptionsAcknowledgedNotificationParamsSchema: () => e0,
        SubscriptionsAcknowledgedNotificationSchema: () => e1,
        SubscriptionsListenRequestParamsSchema: () => eQ,
        SubscriptionsListenRequestSchema: () => eX,
        SubscriptionsListenResultMetaSchema: () => e2,
        SubscriptionsListenResultSchema: () => e9,
        TaskAugmentedRequestParamsSchema: () => Z,
        TaskCreationParamsSchema: () => ra,
        TaskMetadataSchema: () => U,
        TaskSchema: () => rs,
        TaskStatusNotificationParamsSchema: () => rn,
        TaskStatusNotificationSchema: () => rl,
        TaskStatusSchema: () => ro,
        TextContentSchema: () => tr,
        TextResourceContentsSchema: () => eO,
        TitledMultiSelectEnumSchemaSchema: () => tF,
        TitledSingleSelectEnumSchemaSchema: () => tD,
        ToolAnnotationsSchema: () => tp,
        ToolChoiceSchema: () => tq,
        ToolExecutionSchema: () => tm,
        ToolListChangedNotificationSchema: () => tb,
        ToolResultContentSchema: () => tE,
        ToolSchema: () => th,
        ToolUseContentSchema: () => ts,
        UnsubscribeRequestParamsSchema: () => eK,
        UnsubscribeRequestSchema: () => eG,
        UntitledMultiSelectEnumSchemaSchema: () => tJ,
        UntitledSingleSelectEnumSchemaSchema: () => tV,
      })
      let aU = (e) => et.safeParse(e).success,
        aK = (e) => "object" == typeof e && null !== e && !Array.isArray(e) && "input_required" === e.resultType,
        aJ = "x-mcp-header",
        aF = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/,
        aZ = new Set(["string", "integer", "boolean", "number"]),
        aB = [
          "items",
          "prefixItems",
          "contains",
          "additionalProperties",
          "unevaluatedProperties",
          "unevaluatedItems",
          "propertyNames",
          "patternProperties",
          "dependentSchemas",
          "oneOf",
          "anyOf",
          "allOf",
          "not",
          "if",
          "then",
          "else",
          "$defs",
          "definitions",
        ],
        aG = new Set(["patternProperties", "dependentSchemas", "$defs", "definitions"])
      function aW(e) {
        return 0 === e.length ? "<root>" : e.join(".")
      }
      function aQ(e, t, r, a, o) {
        return {
          kind: "reject",
          rung: e,
          cell: t,
          httpStatus: r,
          code: a.code,
          message: a.message,
          ...(void 0 !== a.data && { data: a.data }),
          settled: o,
        }
      }
      function aX(e) {
        if (!aA(e)) return !1
        let t = aH(e)
        if (void 0 === t || !(t >= rJ)) return !1
        let r = aL(e)
        return void 0 !== r && 0 === aV(r).length
      }
      ;(ad.InvalidRequest,
        ad.UnsupportedProtocolVersion,
        ad.InvalidParams,
        ad.MethodNotFound,
        ad.InvalidParams,
        ad.MissingRequiredClientCapability,
        ad.ParseError,
        ad.InvalidRequest,
        ad.MethodNotFound,
        ad.UnsupportedProtocolVersion,
        ad.MissingRequiredClientCapability)
      function a0(e) {
        return new Set(e.flatMap((e) => Object.keys(e.shape)))
      }
      function a1(e) {
        if (null == e) return !1
        let t = typeof e
        return ("object" === t || "function" === t) && "~standard" in e && "function" == typeof e["~standard"]?.validate
      }
      let a2 = !1,
        a9 = "draft-2020-12"
      function a5(e, t = "input") {
        let r,
          a = e["~standard"]
        if (a.jsonSchema) r = a.jsonSchema[t]({ target: a9 })
        else if ("zod" === a.vendor) {
          if (!("_zod" in e))
            throw Error(
              "Schema appears to be from zod 3, which the SDK cannot convert to JSON Schema. Upgrade to zod >=4.2.0, or wrap your JSON Schema with fromJsonSchema().",
            )
          ;(a2 ||
            ((a2 = !0),
            console.warn(
              "[mcp-sdk] Your zod version does not implement `~standard.jsonSchema` (added in zod 4.2.0). Falling back to z.toJSONSchema(). Upgrade to zod >=4.2.0 to silence this warning.",
            )),
            (r = rz.bl(e, { target: a9, io: t })))
        } else
          throw Error(
            `Schema library "${a.vendor}" does not implement StandardJSONSchemaV1 (\`~standard.jsonSchema\`). Upgrade to a version that does, or wrap your JSON Schema with fromJsonSchema().`,
          )
        if ("output" === t)
          return void 0 !== r.type ||
            !(function e(t) {
              if ("properties" in t || "patternProperties" in t || "additionalProperties" in t || "required" in t)
                return !0
              for (let r of ["oneOf", "anyOf", "allOf"]) {
                let a = t[r]
                if (Array.isArray(a) && a.length > 0)
                  return a.every((t) => null !== t && "object" == typeof t && ("object" === t.type || e(t)))
              }
              return !1
            })(r)
            ? r
            : { type: "object", ...r }
        if (void 0 !== r.type && "object" !== r.type)
          throw Error(
            `MCP tool and prompt schemas must describe objects (got type: ${JSON.stringify(r.type)}). Wrap your schema in z.object({...}) or equivalent.`,
          )
        return { type: "object", ...r }
      }
      async function a3(e, t) {
        let r = await e["~standard"].validate(t)
        return r.issues && r.issues.length > 0
          ? {
              success: !1,
              error: r.issues
                .map((e) =>
                  e.path?.length
                    ? `${e.path.map((e) => String("object" == typeof e ? e.key : e)).join(".")}: ${e.message}`
                    : e.message,
                )
                .join(", "),
            }
          : { success: !0, data: r.value }
      }
      let a4 = /\\\.\\d\{(\d+)\}/
      function a6(e) {
        return "object" == typeof e && null !== e && !Array.isArray(e)
      }
      let a8 = new Set(["$comment", "deprecated", "description", "examples", "readOnly", "title", "writeOnly"])
      function a7(e) {
        return a8.has(e) || e.startsWith("x-")
      }
      let oe = new Set(["$schema", ...Object.keys(tW.shape.requestedSchema.shape)]),
        ot = {
          string: a0([tA, tV, tD, tU]),
          number: a0([tH]),
          integer: a0([tH]),
          boolean: a0([tL]),
          array: a0([tJ, tF]),
        },
        or = new Set(tA.shape.format.unwrap().options)
      Object.assign(
        function (e) {
          let t = void 0 !== e.inputRequests && Object.keys(e.inputRequests).length > 0,
            r = "string" == typeof e.requestState
          if (!t && !r)
            throw TypeError(
              "inputRequired() requires at least one of inputRequests (with at least one entry) or requestState (spec: every InputRequiredResult MUST include at least one of the two)",
            )
          return {
            resultType: "input_required",
            ...(void 0 !== e.inputRequests && { inputRequests: e.inputRequests }),
            ...(void 0 !== e.requestState && { requestState: e.requestState }),
          }
        },
        {
          elicit(e) {
            try {
              return {
                method: "elicitation/create",
                params: (function (e) {
                  var t
                  if (!a1(e.requestedSchema)) return { ...e, mode: "form", requestedSchema: e.requestedSchema }
                  let r = e.requestedSchema["~standard"].vendor,
                    a = (function (e, t) {
                      let r = {},
                        a = []
                      for (let [o, s] of Object.entries(e))
                        "properties" === o && a6(s)
                          ? (r[o] = Object.fromEntries(
                              Object.entries(s).map(([e, r]) => [
                                e,
                                (function (e, t, r, a) {
                                  if (!a6(e)) return e
                                  let o = "string" == typeof e.type && Object.hasOwn(ot, e.type) ? ot[e.type] : void 0
                                  if (void 0 === o) return e
                                  let s = {}
                                  for (let [n, l] of Object.entries(e))
                                    if (o.has(n) || a7(n)) s[n] = l
                                    else if ("pattern" === n && "string" === e.type && "string" == typeof e.format)
                                      if (or.has(e.format)) {
                                        var i
                                        ;("string" == typeof l &&
                                          ((i = e.format),
                                          "zod" !== r ||
                                            (function (e, t) {
                                              let r
                                              switch (e) {
                                                case "email":
                                                  r = [k.Rpp()]
                                                  break
                                                case "uri":
                                                  r = [k.OZ5()]
                                                  break
                                                case "date":
                                                  r = [I.p6()]
                                                  break
                                                case "date-time":
                                                  let a, o
                                                  ;((a = a4.exec(t)),
                                                    (o = [void 0, -1, 0]),
                                                    a && o.push(Number(a[1])),
                                                    (r = [!1, !0].flatMap((e) =>
                                                      [!1, !0].flatMap((t) =>
                                                        o.map((r) => I.w$({ local: e, offset: t, precision: r })),
                                                      ),
                                                    )))
                                              }
                                              return new Set(
                                                r
                                                  .map((e) => {
                                                    let t
                                                    return (
                                                      (t = rz.bl(e, { target: a9, io: "input" })),
                                                      "string" == typeof t.pattern ? t.pattern : void 0
                                                    )
                                                  })
                                                  .filter((e) => void 0 !== e),
                                              )
                                            })(i, l).has(l))) ||
                                          a.push(`${t}.${n}`)
                                      } else s[n] = l
                                    else a.push(`${t}.${n}`)
                                  return s
                                })(r, `properties.${e}`, t, a),
                              ]),
                            ))
                          : oe.has(o)
                            ? (r[o] = s)
                            : a7(o) || a.push(o)
                      if (a.length > 0)
                        throw new ap(
                          ad.InvalidParams,
                          `Elicitation requestedSchema contains unsupported JSON Schema constraint(s) after Standard Schema conversion: ${a.join(", ")}`,
                        )
                      return r
                    })(
                      (function (e) {
                        try {
                          return a5(e, "input")
                        } catch (t) {
                          let e = t instanceof Error ? t.message : String(t)
                          throw new ap(
                            ad.InvalidParams,
                            `Elicitation requestedSchema must describe an object with flat primitive properties: ${e}`,
                          )
                        }
                      })(e.requestedSchema),
                      r,
                    ),
                    o = ((t = tW.shape.requestedSchema), rN.xL(t, a))
                  if (!o.success)
                    throw new ap(
                      ad.InvalidParams,
                      `Elicitation requestedSchema only supports flat primitive properties (string, number, integer, boolean, and string enums): ${(function (
                        e,
                        t,
                      ) {
                        if (!a6(e.properties)) return t
                        let r = Object.entries(e.properties)
                          .filter(([, e]) => !rN.xL(tG, e).success)
                          .map(([e]) => `properties.${e}`)
                        return r.length > 0 ? r.join(", ") : t
                      })(a, o.error.message)}`,
                    )
                  let s = (function e(t, r, a = "") {
                    return Array.isArray(t) && Array.isArray(r)
                      ? t.flatMap((t, o) => e(t, r[o], `${a}[${o}]`))
                      : a6(t) && a6(r)
                        ? Object.entries(t).flatMap(([t, o]) => {
                            let s = a ? `${a}.${t}` : t
                            return Object.prototype.hasOwnProperty.call(r, t) ? e(o, r[t], s) : a7(t) ? [] : [s]
                          })
                        : []
                  })(a, o.data)
                  if (s.length > 0)
                    throw new ap(
                      ad.InvalidParams,
                      `Elicitation requestedSchema contains unsupported JSON Schema constraint(s) after Standard Schema conversion: ${s.join(", ")}`,
                    )
                  let i = (o.data.required ?? []).filter(
                    (e) => !Object.prototype.hasOwnProperty.call(o.data.properties, e),
                  )
                  if (i.length > 0)
                    throw new ap(
                      ad.InvalidParams,
                      `Elicitation requestedSchema lists required properties that are not defined in properties: ${i.join(", ")}`,
                    )
                  return { ...e, mode: "form", requestedSchema: o.data }
                })(e),
              }
            } catch (e) {
              throw e instanceof ap ? TypeError(e.message, { cause: e }) : e
            }
          },
          elicitUrl: (e) => ({ method: "elicitation/create", params: { ...e, mode: "url" } }),
          createMessage: (e) => ({ method: "sampling/createMessage", params: e }),
          listRoots: () => ({ method: "roots/list" }),
        },
      )
      let oa = {},
        oo = {}
      function os(e, t) {
        let r = e.slice(0, -6)
        ;((oa[r] = t), (oo[r] = (e) => t.safeParse(e).success))
      }
      for (let e of [
        "AnnotationsSchema",
        "AudioContentSchema",
        "BaseMetadataSchema",
        "BlobResourceContentsSchema",
        "BooleanSchemaSchema",
        "CallToolRequestSchema",
        "CallToolRequestParamsSchema",
        "CallToolResultSchema",
        "CancelledNotificationSchema",
        "CancelledNotificationParamsSchema",
        "CancelTaskRequestSchema",
        "CancelTaskResultSchema",
        "ClientCapabilitiesSchema",
        "ClientNotificationSchema",
        "ClientRequestSchema",
        "ClientResultSchema",
        "CompatibilityCallToolResultSchema",
        "CompleteRequestSchema",
        "CompleteRequestParamsSchema",
        "CompleteResultSchema",
        "ContentBlockSchema",
        "CreateMessageRequestSchema",
        "CreateMessageRequestParamsSchema",
        "CreateMessageResultSchema",
        "CreateMessageResultWithToolsSchema",
        "CreateTaskResultSchema",
        "CursorSchema",
        "DiscoverRequestSchema",
        "DiscoverResultSchema",
        "ElicitationCompleteNotificationSchema",
        "ElicitationCompleteNotificationParamsSchema",
        "ElicitRequestSchema",
        "ElicitRequestFormParamsSchema",
        "ElicitRequestParamsSchema",
        "ElicitRequestURLParamsSchema",
        "ElicitResultSchema",
        "EmbeddedResourceSchema",
        "EmptyResultSchema",
        "EnumSchemaSchema",
        "GetPromptRequestSchema",
        "GetPromptRequestParamsSchema",
        "GetPromptResultSchema",
        "GetTaskPayloadRequestSchema",
        "GetTaskPayloadResultSchema",
        "GetTaskRequestSchema",
        "GetTaskResultSchema",
        "IconSchema",
        "IconsSchema",
        "ImageContentSchema",
        "ImplementationSchema",
        "InitializedNotificationSchema",
        "InitializeRequestSchema",
        "InitializeRequestParamsSchema",
        "InitializeResultSchema",
        "JSONArraySchema",
        "JSONObjectSchema",
        "JSONRPCErrorResponseSchema",
        "JSONRPCMessageSchema",
        "JSONRPCNotificationSchema",
        "JSONRPCRequestSchema",
        "JSONRPCResponseSchema",
        "JSONRPCResultResponseSchema",
        "JSONValueSchema",
        "LegacyTitledEnumSchemaSchema",
        "ListPromptsRequestSchema",
        "ListPromptsResultSchema",
        "ListResourcesRequestSchema",
        "ListResourcesResultSchema",
        "ListResourceTemplatesRequestSchema",
        "ListResourceTemplatesResultSchema",
        "ListRootsRequestSchema",
        "ListRootsResultSchema",
        "ListTasksRequestSchema",
        "ListTasksResultSchema",
        "ListToolsRequestSchema",
        "ListToolsResultSchema",
        "LoggingLevelSchema",
        "LoggingMessageNotificationSchema",
        "LoggingMessageNotificationParamsSchema",
        "ModelHintSchema",
        "ModelPreferencesSchema",
        "MultiSelectEnumSchemaSchema",
        "NotificationSchema",
        "NumberSchemaSchema",
        "PaginatedRequestSchema",
        "PaginatedRequestParamsSchema",
        "PaginatedResultSchema",
        "PingRequestSchema",
        "PrimitiveSchemaDefinitionSchema",
        "ProgressSchema",
        "ProgressNotificationSchema",
        "ProgressNotificationParamsSchema",
        "ProgressTokenSchema",
        "PromptSchema",
        "PromptArgumentSchema",
        "PromptListChangedNotificationSchema",
        "PromptMessageSchema",
        "PromptReferenceSchema",
        "ReadResourceRequestSchema",
        "ReadResourceRequestParamsSchema",
        "ReadResourceResultSchema",
        "RelatedTaskMetadataSchema",
        "RequestSchema",
        "RequestIdSchema",
        "RequestMetaSchema",
        "ResourceSchema",
        "ResourceContentsSchema",
        "ResourceLinkSchema",
        "ResourceListChangedNotificationSchema",
        "ResourceRequestParamsSchema",
        "ResourceTemplateSchema",
        "ResourceTemplateReferenceSchema",
        "ResourceUpdatedNotificationSchema",
        "ResourceUpdatedNotificationParamsSchema",
        "ResultMetaObjectSchema",
        "ResultSchema",
        "RoleSchema",
        "RootSchema",
        "RootsListChangedNotificationSchema",
        "SamplingContentSchema",
        "SamplingMessageSchema",
        "SamplingMessageContentBlockSchema",
        "ServerCapabilitiesSchema",
        "ServerNotificationSchema",
        "ServerRequestSchema",
        "ServerResultSchema",
        "SetLevelRequestSchema",
        "SetLevelRequestParamsSchema",
        "SingleSelectEnumSchemaSchema",
        "StringSchemaSchema",
        "SubscribeRequestSchema",
        "SubscribeRequestParamsSchema",
        "SubscriptionFilterSchema",
        "SubscriptionsAcknowledgedNotificationSchema",
        "SubscriptionsAcknowledgedNotificationParamsSchema",
        "SubscriptionsListenRequestSchema",
        "SubscriptionsListenRequestParamsSchema",
        "SubscriptionsListenResultSchema",
        "SubscriptionsListenResultMetaSchema",
        "TaskAugmentedRequestParamsSchema",
        "TaskCreationParamsSchema",
        "TaskMetadataSchema",
        "TaskSchema",
        "TaskStatusSchema",
        "TaskStatusNotificationSchema",
        "TaskStatusNotificationParamsSchema",
        "TextContentSchema",
        "TextResourceContentsSchema",
        "TitledMultiSelectEnumSchemaSchema",
        "TitledSingleSelectEnumSchemaSchema",
        "ToolSchema",
        "ToolAnnotationsSchema",
        "ToolChoiceSchema",
        "ToolExecutionSchema",
        "ToolListChangedNotificationSchema",
        "ToolResultContentSchema",
        "ToolUseContentSchema",
        "UnsubscribeRequestSchema",
        "UnsubscribeRequestParamsSchema",
        "UntitledMultiSelectEnumSchemaSchema",
        "UntitledSingleSelectEnumSchemaSchema",
      ])
        os(e, aD[e])
      for (let [e, t] of Object.entries({
        IdJagTokenExchangeResponseSchema: rC,
        OAuthClientInformationFullSchema: rO,
        OAuthClientInformationSchema: rT,
        OAuthClientMetadataSchema: rY,
        OAuthClientRegistrationErrorSchema: rx,
        OAuthErrorResponseSchema: rq,
        OAuthMetadataSchema: rR,
        OAuthProtectedResourceMetadataSchema: rj,
        OAuthTokenRevocationRequestSchema: rM,
        OAuthTokensSchema: rI,
        OpenIdProviderDiscoveryMetadataSchema: rk,
        OpenIdProviderMetadataSchema: rw,
      }))
        os(e, t)
      ;(Object.freeze(oa), Object.freeze(oo))
      let oi = [T, O, M, z],
        on = ["inputResponses", "requestState"]
      function ol(e, t) {
        let r = e.params
        if (!om(r)) return { message: e, lifted: {} }
        let a = r._meta,
          o = om(a) ? oi.filter((e) => e in a) : [],
          s = "request" === t ? on.filter((e) => e in r) : []
        if (0 === o.length && 0 === s.length) return { message: e, lifted: {} }
        let i = {},
          n = { ...r }
        if (o.length > 0 && om(a)) {
          let e = {},
            t = { ...a }
          for (let r of o) ((e[r] = a[r]), delete t[r])
          ;((i.envelope = e), Object.keys(t).length > 0 ? (n._meta = t) : delete n._meta)
        }
        for (let e of s)
          ("inputResponses" === e && (i.inputResponses = n[e]),
            "requestState" === e && (i.requestState = n[e]),
            delete n[e])
        return { message: { ...e, params: n }, lifted: i }
      }
      function oc(e, t) {
        let r = e.validateResult(t, void 0)
        if (r.ok || "not-in-era" !== r.reason)
          return {
            "~standard": {
              version: 1,
              vendor: "mcp-wire-codec",
              validate(r) {
                let a = e.validateResult(t, r)
                return a.ok
                  ? { value: a.value }
                  : { issues: [{ message: "invalid" === a.reason ? a.message : `not-in-era: ${t}` }] }
              },
            },
          }
      }
      let ou = ((h = void 0), () => h)
      function od(e, t) {
        return { ...e, mcpReq: { ...e.mcpReq, requestState: () => t } }
      }
      var op = class {
        _transport
        _requestMessageId = 0
        _requestHandlers = new Map()
        _customSchemaRequestMethods = new Set()
        _requestHandlerAbortControllers = new Map()
        _notificationHandlers = new Map()
        _responseHandlers = new Map()
        _progressHandlers = new Map()
        _timeoutInfo = new Map()
        _pendingDebouncedNotifications = new Set()
        _negotiatedProtocolVersion
        static {
          l = (e, t) => {
            e._negotiatedProtocolVersion = t
          }
        }
        _supportedProtocolVersions
        onclose
        onerror
        fallbackRequestHandler
        fallbackNotificationHandler
        constructor(e) {
          ;((this._options = e),
            (this._supportedProtocolVersions = e?.supportedProtocolVersions ?? Y),
            this.setNotificationHandler("notifications/cancelled", (e) => {
              this._oncancel(e)
            }),
            this.setNotificationHandler("notifications/progress", (e) => {
              this._onprogress(e)
            }),
            this.setRequestHandler("ping", (e) => ({})))
        }
        _shouldDropInbound(e) {}
        _outboundMetaEnvelope() {}
        _envelopeOutbound(e) {
          let t = this._outboundMetaEnvelope()
          if (void 0 === t) return e
          let r = e.params ?? {}
          return { ...e, params: { ...r, _meta: { ...t, ...r._meta } } }
        }
        _resolveNonCompleteResult(e, t) {
          return Promise.reject(
            new rD(rV.UnsupportedResultType, `Unsupported result type '${e.kind}' for ${t.request.method}`, {
              resultType: e.kind,
              method: t.request.method,
            }),
          )
        }
        _getRequestHandler(e) {
          return this._requestHandlers.get(e)
        }
        async _oncancel(e) {
          void 0 !== e.params.requestId &&
            this._requestHandlerAbortControllers.get(e.params.requestId)?.abort(e.params.reason)
        }
        _setupTimeout(e, t, r, a, o = !1) {
          this._timeoutInfo.set(e, {
            timeoutId: setTimeout(a, t),
            startTime: Date.now(),
            timeout: t,
            maxTotalTimeout: r,
            resetTimeoutOnProgress: o,
            onTimeout: a,
          })
        }
        _resetTimeout(e) {
          let t = this._timeoutInfo.get(e)
          if (!t) return !1
          let r = Date.now() - t.startTime
          if (t.maxTotalTimeout && r >= t.maxTotalTimeout)
            throw (
              this._timeoutInfo.delete(e),
              new rD(rV.RequestTimeout, "Maximum total timeout exceeded", {
                maxTotalTimeout: t.maxTotalTimeout,
                totalElapsed: r,
              })
            )
          return (clearTimeout(t.timeoutId), (t.timeoutId = setTimeout(t.onTimeout, t.timeout)), !0)
        }
        _cleanupTimeout(e) {
          let t = this._timeoutInfo.get(e)
          t && (clearTimeout(t.timeoutId), this._timeoutInfo.delete(e))
        }
        async connect(e) {
          this._transport = e
          let t = this.transport?.onclose
          this._transport.onclose = () => {
            try {
              t?.()
            } finally {
              this._onclose()
            }
          }
          let r = this.transport?.onerror
          this._transport.onerror = (e) => {
            ;(r?.(e), this._onerror(e))
          }
          let a = this._transport?.onmessage
          ;((this._transport.onmessage = (e, t) => {
            if ((a?.(e, t), ea.safeParse(e).success || eo.safeParse(e).success)) this._onresponse(e)
            else if (aU(e)) this._onrequest(e, t)
            else
              er.safeParse(e).success
                ? this._onnotification(e, t)
                : this._onerror(Error(`Unknown message type: ${JSON.stringify(e)}`))
          }),
            e.setSupportedProtocolVersions?.(this._supportedProtocolVersions),
            await this._transport.start())
        }
        _onclose() {
          let e = this._responseHandlers
          for (let e of ((this._responseHandlers = new Map()),
          this._progressHandlers.clear(),
          this._pendingDebouncedNotifications.clear(),
          this._timeoutInfo.values()))
            clearTimeout(e.timeoutId)
          this._timeoutInfo.clear()
          let t = this._requestHandlerAbortControllers
          this._requestHandlerAbortControllers = new Map()
          let r = new rD(rV.ConnectionClosed, "Connection closed")
          this._transport = void 0
          try {
            this.onclose?.()
          } finally {
            for (let t of e.values()) t(r)
            for (let e of t.values()) e.abort(r)
          }
        }
        _onerror(e) {
          this.onerror?.(e)
        }
        _onnotification(e, t) {
          let { message: r } = ol(e, "notification"),
            a = this._negotiatedWireCodec()
          if (t?.classification === void 0 && "drop" === this._shouldDropInbound(e)) return
          if (t?.classification !== void 0) {
            let e = aT(t.classification)
            if (e !== a.era)
              return void this._onerror(
                Error(
                  `Era mismatch on inbound notification '${r.method}': classified as ${e} but this instance serves ${a.era}`,
                ),
              )
          }
          if (ax(r.method) && !a.hasNotificationMethod(r.method)) return
          let o = this._notificationHandlers.get(r.method),
            s = this.fallbackNotificationHandler
          ;(void 0 !== o || void 0 !== s) &&
            Promise.resolve()
              .then(() => (void 0 === o ? s(r) : o(r, a)))
              .catch((e) => this._onerror(Error(`Uncaught error in notification handler: ${e}`)))
        }
        _onrequest(e, t) {
          var r
          let { message: a, lifted: o } = ol(e, "request"),
            s = this._negotiatedWireCodec()
          if (t?.classification === void 0 && "drop" === this._shouldDropInbound(e))
            return void this._onerror(
              Error(`Dropped inbound request '${e.method}': not servable on this connection's protocol era`),
            )
          let i = this._transport,
            n = (e, t, r) => {
              let o = { jsonrpc: "2.0", id: a.id, error: { code: e, message: t, ...(void 0 !== r && { data: r }) } }
              i?.send(o).catch((e) => this._onerror(Error(`Failed to send an error response: ${e}`)))
            }
          if (t?.classification !== void 0) {
            let e = aT(t.classification)
            if (e !== s.era) {
              this._onerror(
                Error(
                  `Era mismatch on inbound request '${a.method}': classified as ${e} but this instance serves ${s.era}`,
                ),
              )
              let r = t.classification.revision ?? e
              n(ad.UnsupportedProtocolVersion, `Unsupported protocol version: ${r}`, {
                supported: this._supportedProtocolVersions,
                requested: r,
              })
              return
            }
          }
          if (
            aO(a.method) &&
            !s.hasRequestMethod(a.method) &&
            !(aM(a.method) && this._customSchemaRequestMethods.has(a.method))
          )
            return void n(ad.MethodNotFound, "Method not found")
          let l = this._requestHandlers.get(a.method) ?? this.fallbackRequestHandler
          if (void 0 === l) return void n(ad.MethodNotFound, "Method not found")
          let c = s.checkInboundEnvelope(o)
          if (void 0 !== c) return void n(ad.InvalidParams, c)
          let u = (e, t) =>
              this._notificationViaCodec(this._resolveOutboundCodec(e.method), e, { ...t, relatedRequestId: a.id }),
            d = (e, t, r) =>
              this._requestWithSchemaViaCodec(this._resolveOutboundCodec(e.method), e, t, {
                ...r,
                relatedRequestId: a.id,
              }),
            p = new AbortController()
          this._requestHandlerAbortControllers.set(a.id, p)
          let m =
              void 0 === o.inputResponses
                ? void 0
                : (function (e) {
                    let t = {},
                      r = []
                    if (!oh(e)) return { accepted: t, droppedKeys: r }
                    for (let [a, o] of Object.entries(e)) {
                      if (!oh(o) || "method" in o || "result" in o) {
                        r.push(a)
                        continue
                      }
                      t[a] = o
                    }
                    return { accepted: t, droppedKeys: r }
                  })(o.inputResponses),
            h = {
              sessionId: i?.sessionId,
              mcpReq: {
                id: a.id,
                method: a.method,
                _meta: a.params?._meta,
                ...(void 0 !== o.envelope && { envelope: o.envelope }),
                ...(void 0 !== m && { inputResponses: m.accepted }),
                ...(void 0 !== m && m.droppedKeys.length > 0 && { droppedInputResponseKeys: m.droppedKeys }),
                requestState: void 0 === o.requestState ? ou : ((r = o.requestState), () => r),
                signal: p.signal,
                send: (e, t, r) => {
                  let a = this._resolveOutboundCodec(e.method)
                  if ((this._assertOutboundRequestInEra(a, e.method), a1(t))) return d(e, t, r)
                  let o = oc(a, e.method)
                  if (void 0 === o)
                    throw TypeError(
                      `'${e.method}' is not a spec method; pass a result schema as the second argument to ctx.mcpReq.send().`,
                    )
                  return d(e, o, t)
                },
                notify: u,
              },
              http: t?.authInfo ? { authInfo: t.authInfo } : void 0,
            },
            f = this.buildContext(h, t)
          Promise.resolve()
            .then(() => l(a, f))
            .then(
              async (e) => {
                let t
                if (p.signal.aborted) return
                try {
                  t = s.encodeResult(a.method, e, this._outboundServerInfo())
                } catch (e) {
                  ;(this._onerror(Error(`Failed to encode result for ${a.method}: ${e}`)),
                    n(ad.InternalError, "Internal error"))
                  return
                }
                let r = { result: t, jsonrpc: "2.0", id: a.id }
                await i?.send(r)
              },
              async (e) => {
                if (p.signal.aborted) return
                let t = Number.isSafeInteger(e.code) ? e.code : ad.InternalError,
                  r = {
                    jsonrpc: "2.0",
                    id: a.id,
                    error: {
                      code: s.encodeErrorCode(t),
                      message: e.message ?? "Internal error",
                      ...(void 0 !== e.data && { data: e.data }),
                    },
                  }
                await i?.send(r)
              },
            )
            .catch((e) => this._onerror(Error(`Failed to send response: ${e}`)))
            .finally(() => {
              this._requestHandlerAbortControllers.get(a.id) === p && this._requestHandlerAbortControllers.delete(a.id)
            })
        }
        _onprogress(e) {
          let { progressToken: t, ...r } = e.params,
            a = Number(t),
            o = this._progressHandlers.get(a)
          if (!o)
            return void this._onerror(
              Error(`Received a progress notification for an unknown token: ${JSON.stringify(e)}`),
            )
          let s = this._responseHandlers.get(a),
            i = this._timeoutInfo.get(a)
          if (i && s && i.resetTimeoutOnProgress)
            try {
              this._resetTimeout(a)
            } catch (e) {
              ;(this._responseHandlers.delete(a), this._progressHandlers.delete(a), this._cleanupTimeout(a), s(e))
              return
            }
          o(r)
        }
        _onresponse(e) {
          let t = Number(e.id),
            r = this._responseHandlers.get(t)
          void 0 === r
            ? this._onerror(Error(`Received a response for an unknown message ID: ${JSON.stringify(e)}`))
            : (this._responseHandlers.delete(t),
              this._cleanupTimeout(t),
              this._progressHandlers.delete(t),
              r(ea.safeParse(e).success ? e : ap.fromError(e.error.code, e.error.message, e.error.data)))
        }
        get transport() {
          return this._transport
        }
        async close() {
          await this._transport?.close()
        }
        request(e, t, r) {
          let a = this._resolveOutboundCodec(e.method)
          if (a1(t))
            return (
              aM(e.method) || this._assertOutboundRequestInEra(a, e.method),
              this._requestWithSchemaViaCodec(a, e, t, r)
            )
          this._assertOutboundRequestInEra(a, e.method)
          let o = oc(a, e.method)
          if (void 0 === o)
            throw TypeError(
              `'${e.method}' is not a spec method; pass a result schema as the second argument to request().`,
            )
          return this._requestWithSchemaViaCodec(a, e, o, t)
        }
        _negotiatedWireCodec() {
          return aY(this._negotiatedProtocolVersion)
        }
        _wireCodec() {
          return this._negotiatedWireCodec()
        }
        _resolveOutboundCodec(e) {
          if (void 0 === this._negotiatedProtocolVersion) {
            let t = (function (e) {
              switch (e) {
                case "initialize":
                case "notifications/initialized":
                  return aY(void 0)
                case "server/discover":
                  return aY(aE)
                default:
                  return
              }
            })(e)
            if (t) return t
          }
          return this._negotiatedWireCodec()
        }
        _assertOutboundRequestInEra(e, t) {
          if (aO(t) && !e.hasRequestMethod(t))
            throw new rD(
              rV.MethodNotSupportedByProtocolVersion,
              `Method '${t}' is not supported by the negotiated protocol version (wire era ${e.era})`,
              { method: t, era: e.era },
            )
        }
        _requestWithSchema(e, t, r) {
          let a = this._resolveOutboundCodec(e.method)
          return (this._assertOutboundRequestInEra(a, e.method), this._requestWithSchemaViaCodec(a, e, t, r))
        }
        _requestWithSchemaViaCodec(e, t, r, a) {
          let o,
            s,
            { relatedRequestId: i, resumptionToken: n, onresumptiontoken: l, headers: c } = a ?? {},
            u = Date.now()
          return new Promise((d, p) => {
            let m = (e) => {
              p(e)
            }
            if (!this._transport) return void m(Error("Not connected"))
            if (this._options?.enforceStrictCapabilities === !0)
              try {
                this.assertCapabilityForMethod(t.method)
              } catch (e) {
                m(e)
                return
              }
            if (a?.signal?.aborted) {
              let e = a.signal.reason
              throw e instanceof rD ? e : new rD(rV.RequestTimeout, String(e))
            }
            let h = e.era === aE && !0 === this._transport.hasPerRequestStream ? new AbortController() : void 0,
              f = this._requestMessageId++
            s = f
            let g = { ...t, jsonrpc: "2.0", id: f }
            a?.onprogress &&
              (this._progressHandlers.set(f, a.onprogress),
              (g.params = { ...t.params, _meta: { ...t.params?._meta, progressToken: f } }))
            let y = this._envelopeOutbound(g),
              v = !1,
              _ = (e) => {
                v ||
                  (this._progressHandlers.delete(f),
                  void 0 === h
                    ? "initialize" !== t.method &&
                      this._transport
                        ?.send(
                          this._envelopeOutbound({
                            jsonrpc: "2.0",
                            method: "notifications/cancelled",
                            params: { requestId: f, reason: String(e) },
                          }),
                          { relatedRequestId: i, resumptionToken: n, onresumptiontoken: l },
                        )
                        .catch((e) => this._onerror(Error(`Failed to send cancellation: ${e}`)))
                    : h.abort(),
                  p(e instanceof rD ? e : new rD(rV.RequestTimeout, String(e))))
              }
            ;(this._responseHandlers.set(f, (o) => {
              let s
              if (!a?.signal?.aborted) {
                if (((v = !0), o instanceof Error)) return p(o)
                try {
                  s = e.decodeResult(t.method, o.result)
                } catch (e) {
                  return p(e instanceof Error ? e : Error(String(e)))
                }
                if ("invalid" === s.kind) return p(s.error)
                if ("input_required" === s.kind) {
                  var i
                  return a?.allowInputRequired === !0
                    ? d({
                        resultType: "input_required",
                        inputRequests: (i = s).inputRequests,
                        ...(void 0 !== i.requestState && { requestState: i.requestState }),
                        ...(void 0 !== i._meta && { _meta: i._meta }),
                      })
                    : d(
                        this._resolveNonCompleteResult(s, {
                          codec: e,
                          request: t,
                          resultSchema: r,
                          options: a,
                          flowStartedAt: u,
                          retry: (a, o) =>
                            this._requestWithSchemaViaCodec(
                              e,
                              void 0 === a ? { method: t.method } : { method: t.method, params: a },
                              r,
                              o,
                            ),
                        }),
                      )
                }
                a3(r, s.result).then((e) => {
                  e.success ? d(e.data) : p(new rD(rV.InvalidResult, `Invalid result for ${t.method}: ${e.error}`))
                }, p)
              }
            }),
              (o = () => _(a?.signal?.reason)),
              a?.signal?.addEventListener("abort", o, { once: !0 }))
            let S = a?.timeout ?? 6e4
            ;(this._setupTimeout(
              f,
              S,
              a?.maxTotalTimeout,
              () => _(new rD(rV.RequestTimeout, "Request timed out", { timeout: S })),
              a?.resetTimeoutOnProgress ?? !1,
            ),
              this._transport
                .send(y, {
                  relatedRequestId: i,
                  resumptionToken: n,
                  onresumptiontoken: l,
                  headers: c,
                  requestSignal: h?.signal,
                })
                .catch((e) => {
                  ;(this._progressHandlers.delete(f), p(e))
                }))
          }).finally(() => {
            ;(o && a?.signal?.removeEventListener("abort", o),
              void 0 !== s && (this._responseHandlers.delete(s), this._cleanupTimeout(s)))
          })
        }
        async notification(e, t) {
          return await this._notificationViaCodec(this._resolveOutboundCodec(e.method), e, t)
        }
        async _notificationViaCodec(e, t, r) {
          if (!this._transport) throw new rD(rV.NotConnected, "Not connected")
          if (ax(t.method) && !e.hasNotificationMethod(t.method))
            throw new rD(
              rV.MethodNotSupportedByProtocolVersion,
              `Notification '${t.method}' is not supported by the negotiated protocol version (wire era ${e.era})`,
              { method: t.method, era: e.era },
            )
          this.assertNotificationCapability(t.method)
          let a = this._envelopeOutbound({ jsonrpc: "2.0", ...t })
          if (
            (this._options?.debouncedNotificationMethods ?? []).includes(t.method) &&
            !t.params &&
            r?.relatedRequestId === void 0
          ) {
            if (this._pendingDebouncedNotifications.has(t.method)) return
            ;(this._pendingDebouncedNotifications.add(t.method),
              Promise.resolve().then(() => {
                ;(this._pendingDebouncedNotifications.delete(t.method),
                  this._transport && this._transport?.send(a, r).catch((e) => this._onerror(e)))
              }))
            return
          }
          await this._transport.send(a, r)
        }
        setRequestHandler(e, t, r) {
          let a
          if ((this.assertRequestHandlerCapability(e), "function" == typeof t)) {
            if (!aO(e))
              throw TypeError(
                `'${e}' is not a spec request method; pass schemas as the second argument to setRequestHandler().`,
              )
            a = (r, a) => {
              let o = this._negotiatedWireCodec(),
                s = o.validateRequest(e, r)
              if ((s.ok || "not-in-era" !== s.reason || (s = o.validateInputRequest(e, r)), !s.ok)) {
                if ("not-in-era" === s.reason)
                  throw new ap(ad.InternalError, `No wire schema for ${e} in the resolved era`)
                throw Error(s.message)
              }
              return Promise.resolve(t(s.value, a))
            }
          } else if (r)
            a = async (a, o) => {
              let s = await a3(t.params, { ...a.params })
              if (!s.success) throw new ap(ad.InvalidParams, `Invalid params for ${e}: ${s.error}`)
              return r(s.data, o)
            }
          else throw TypeError("setRequestHandler: handler is required")
          ;("function" == typeof t
            ? this._customSchemaRequestMethods.delete(e)
            : this._customSchemaRequestMethods.add(e),
            this._requestHandlers.set(e, this._wrapHandler(e, a)))
        }
        _wrapHandler(e, t) {
          return t
        }
        _outboundServerInfo() {}
        removeRequestHandler(e) {
          ;(this._requestHandlers.delete(e), this._customSchemaRequestMethods.delete(e))
        }
        assertCanSetRequestHandler(e) {
          if (this._requestHandlers.has(e))
            throw Error(`A request handler for ${e} already exists, which would be overridden`)
        }
        setNotificationHandler(e, t, r) {
          if ("function" == typeof t) {
            if (!ax(e))
              throw TypeError(
                `'${e}' is not a spec notification method; pass schemas as the second argument to setNotificationHandler().`,
              )
            this._notificationHandlers.set(e, (r, a) => {
              let o = a.validateNotification(e, r)
              if (!o.ok) {
                if ("not-in-era" === o.reason)
                  throw new ap(ad.InternalError, `No wire schema for ${e} in the resolved era`)
                throw Error(o.message)
              }
              return Promise.resolve(t(o.value))
            })
            return
          }
          if (!r) throw TypeError("setNotificationHandler: handler is required")
          this._notificationHandlers.set(e, async (a) => {
            let o = await a3(t.params, { ...a.params })
            if (!o.success) throw new ap(ad.InvalidParams, `Invalid params for notification ${e}: ${o.error}`)
            await r(o.data, a)
          })
        }
        removeNotificationHandler(e) {
          this._notificationHandlers.delete(e)
        }
      }
      function om(e) {
        return null !== e && "object" == typeof e && !Array.isArray(e)
      }
      function oh(e) {
        return "object" == typeof e && null !== e && !Array.isArray(e)
      }
      P((e) => {
        var t =
            /; *([!#$%&'*+.^_`|~0-9A-Za-z-]+) *= *("(?:[\u000b\u0020\u0021\u0023-\u005b\u005d-\u007e\u0080-\u00ff]|\\[\u000b\u0020-\u00ff])*"|[!#$%&'*+.^_`|~0-9A-Za-z-]+) */g,
          r = /\\([\u000b\u0020-\u00ff])/g,
          a = /^[!#$%&'*+.^_`|~0-9A-Za-z-]+\/[!#$%&'*+.^_`|~0-9A-Za-z-]+$/
        function o(e) {
          ;((this.parameters = Object.create(null)), (this.type = e))
        }
        e.parse = function (e) {
          if (!e) throw TypeError("argument string is required")
          var s,
            i,
            n,
            l =
              "object" == typeof e
                ? (function (e) {
                    var t
                    if (
                      ("function" == typeof e.getHeader
                        ? (t = e.getHeader("content-type"))
                        : "object" == typeof e.headers && (t = e.headers && e.headers["content-type"]),
                      "string" != typeof t)
                    )
                      throw TypeError("content-type header is missing from object")
                    return t
                  })(e)
                : e
          if ("string" != typeof l) throw TypeError("argument string is required to be a string")
          var c = l.indexOf(";"),
            u = -1 !== c ? l.slice(0, c).trim() : l.trim()
          if (!a.test(u)) throw TypeError("invalid media type")
          var d = new o(u.toLowerCase())
          if (-1 !== c) {
            for (t.lastIndex = c; (i = t.exec(l));) {
              if (i.index !== c) throw TypeError("invalid parameter format")
              ;((c += i[0].length),
                (s = i[1].toLowerCase()),
                34 === (n = i[2]).charCodeAt(0) &&
                  -1 !== (n = n.slice(1, -1)).indexOf("\\") &&
                  (n = n.replace(r, "$1")),
                (d.parameters[s] = n))
            }
            if (c !== l.length) throw TypeError("invalid parameter format")
          }
          return d
        }
      })()
      var of = class {
        _buffer
        _maxBufferSize
        constructor(e) {
          this._maxBufferSize = e?.maxBufferSize ?? 0xa00000
        }
        append(e) {
          if ((this._buffer?.length ?? 0) + e.length > this._maxBufferSize)
            throw (this.clear(), Error(`ReadBuffer exceeded maximum size of ${this._maxBufferSize} bytes`))
          this._buffer = this._buffer ? Buffer.concat([this._buffer, e]) : e
        }
        readMessage() {
          for (; this._buffer;) {
            let t = this._buffer.indexOf("\n")
            if (-1 === t) break
            let r = this._buffer.toString("utf8", 0, t).replace(/\r$/, "")
            this._buffer = this._buffer.subarray(t + 1)
            try {
              var e
              return ((e = r), es.parse(JSON.parse(e)))
            } catch (e) {
              if (e instanceof SyntaxError) continue
              throw e
            }
          }
          return null
        }
        clear() {
          this._buffer = void 0
        }
      }
      function og(e) {
        return JSON.stringify(e) + "\n"
      }
      let oy = /^[A-Za-z0-9._-]{1,128}$/
      function ov(e) {
        let t = (function (e) {
          let t = []
          if (0 === e.length) return { isValid: !1, warnings: ["Tool name cannot be empty"] }
          if (e.length > 128)
            return {
              isValid: !1,
              warnings: [`Tool name exceeds maximum length of 128 characters (current: ${e.length})`],
            }
          if (
            (e.includes(" ") && t.push("Tool name contains spaces, which may cause parsing issues"),
            e.includes(",") && t.push("Tool name contains commas, which may cause parsing issues"),
            (e.startsWith("-") || e.endsWith("-")) &&
              t.push("Tool name starts or ends with a dash, which may cause parsing issues in some contexts"),
            (e.startsWith(".") || e.endsWith(".")) &&
              t.push("Tool name starts or ends with a dot, which may cause parsing issues in some contexts"),
            !oy.test(e))
          ) {
            let r = [...e].filter((e) => !/[A-Za-z0-9._-]/.test(e)).filter((e, t, r) => r.indexOf(e) === t)
            return (
              t.push(
                `Tool name contains invalid characters: ${r.map((e) => `"${e}"`).join(", ")}`,
                "Allowed characters are: A-Z, a-z, 0-9, underscore (_), dash (-), and dot (.)",
              ),
              { isValid: !1, warnings: t }
            )
          }
          return { isValid: !0, warnings: t }
        })(e)
        var r = t.warnings
        if (r.length > 0) {
          for (let t of (console.warn(`Tool name validation warning for "${e}":`), r)) console.warn(`  - ${t}`)
          ;(console.warn("Tool registration will proceed, but this may cause compatibility issues."),
            console.warn("Consider updating the tool name to conform to the MCP tool naming standard."),
            console.warn(
              "See SEP: Specify Format for Tool Names (https://github.com/modelcontextprotocol/modelcontextprotocol/issues/986) for more details.",
            ))
        }
        return t.isValid
      }
      function o_(e) {
        if (void 0 !== e) {
          if (
            (function (e) {
              if ("object" != typeof e || null === e || a1(e)) return !1
              let t = Object.getPrototypeOf(e)
              return (
                (t === Object.prototype || null === t) &&
                Object.values(e).every((e) => "object" == typeof e && null !== e && "_zod" in e)
              )
            })(e)
          )
            return k.Ikc(e)
          if (
            "object" == typeof e &&
            null !== e &&
            !a1(e) &&
            Object.values(e).some(
              (e) =>
                "object" == typeof e &&
                null !== e &&
                !("_zod" in e) &&
                "_def" in e &&
                "string" == typeof e._def?.typeName,
            )
          )
            throw TypeError(
              "Raw-shape inputSchema/outputSchema/argsSchema fields must be Zod v4 schemas. Got a Zod v3 field schema. Import from `zod/v4` (or upgrade your zod import), or wrap with `z.object({...})` yourself.",
            )
          if (!a1(e))
            throw TypeError(
              "inputSchema/outputSchema/argsSchema must be a Standard Schema (e.g. z.object({...})) or a raw Zod shape ({ field: z.string() }).",
            )
          return e
        }
      }
      var oS = P((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.regexpCode =
              e.getEsmExportName =
              e.getProperty =
              e.safeStringify =
              e.stringify =
              e.strConcat =
              e.addCodeArg =
              e.str =
              e._ =
              e.nil =
              e._Code =
              e.Name =
              e.IDENTIFIER =
              e._CodeOrName =
                void 0))
          var t = class {}
          ;((e._CodeOrName = t), (e.IDENTIFIER = /^[a-z$_][a-z$_0-9]*$/i))
          var r = class extends t {
            constructor(t) {
              if ((super(), !e.IDENTIFIER.test(t))) throw Error("CodeGen: name must be a valid identifier")
              this.str = t
            }
            toString() {
              return this.str
            }
            emptyStr() {
              return !1
            }
            get names() {
              return { [this.str]: 1 }
            }
          }
          e.Name = r
          var a = class extends t {
            constructor(e) {
              ;(super(), (this._items = "string" == typeof e ? [e] : e))
            }
            toString() {
              return this.str
            }
            emptyStr() {
              if (this._items.length > 1) return !1
              let e = this._items[0]
              return "" === e || '""' === e
            }
            get str() {
              var e
              return null != (e = this._str) ? e : (this._str = this._items.reduce((e, t) => `${e}${t}`, ""))
            }
            get names() {
              var e
              return null != (e = this._names)
                ? e
                : (this._names = this._items.reduce(
                    (e, t) => (t instanceof r && (e[t.str] = (e[t.str] || 0) + 1), e),
                    {},
                  ))
            }
          }
          function o(e, ...t) {
            let r = [e[0]],
              s = 0
            for (; s < t.length;) (n(r, t[s]), r.push(e[++s]))
            return new a(r)
          }
          ;((e._Code = a), (e.nil = new a("")), (e._ = o))
          let s = new a("+")
          function i(e, ...t) {
            let o = [l(e[0])],
              c = 0
            for (; c < t.length;) (o.push(s), n(o, t[c]), o.push(s, l(e[++c])))
            return (
              (function (e) {
                let t = 1
                for (; t < e.length - 1;) {
                  if (e[t] === s) {
                    var a, o
                    let s =
                      ((a = e[t - 1]),
                      '""' === (o = e[t + 1])
                        ? a
                        : '""' === a
                          ? o
                          : "string" == typeof a
                            ? o instanceof r || '"' !== a[a.length - 1]
                              ? void 0
                              : "string" != typeof o
                                ? `${a.slice(0, -1)}${o}"`
                                : '"' === o[0]
                                  ? a.slice(0, -1) + o.slice(1)
                                  : void 0
                            : "string" != typeof o || '"' !== o[0] || a instanceof r
                              ? void 0
                              : `"${a}${o.slice(1)}`)
                    if (void 0 !== s) {
                      e.splice(t - 1, 3, s)
                      continue
                    }
                    e[t++] = "+"
                  }
                  t++
                }
              })(o),
              new a(o)
            )
          }
          function n(e, t) {
            var o
            t instanceof a
              ? e.push(...t._items)
              : t instanceof r
                ? e.push(t)
                : e.push(
                    "number" == typeof (o = t) || "boolean" == typeof o || null === o
                      ? o
                      : l(Array.isArray(o) ? o.join(",") : o),
                  )
          }
          function l(e) {
            return JSON.stringify(e)
              .replace(/\u2028/g, "\\u2028")
              .replace(/\u2029/g, "\\u2029")
          }
          ;((e.str = i),
            (e.addCodeArg = n),
            (e.strConcat = function (e, t) {
              return t.emptyStr() ? e : e.emptyStr() ? t : i`${e}${t}`
            }),
            (e.stringify = function (e) {
              return new a(l(e))
            }),
            (e.safeStringify = l),
            (e.getProperty = function (t) {
              return "string" == typeof t && e.IDENTIFIER.test(t) ? new a(`.${t}`) : o`[${t}]`
            }),
            (e.getEsmExportName = function (t) {
              if ("string" == typeof t && e.IDENTIFIER.test(t)) return new a(`${t}`)
              throw Error(`CodeGen: invalid export name: ${t}, use explicit $id name mapping`)
            }),
            (e.regexpCode = function (e) {
              return new a(e.toString())
            }))
        }),
        ob = P((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.ValueScope = e.ValueScopeName = e.Scope = e.varKinds = e.UsedValueState = void 0))
          let t = oS()
          var r,
            a,
            o = class extends Error {
              constructor(e) {
                ;(super(`CodeGen: "code" for ${e} not defined`), (this.value = e.value))
              }
            }
          ;(((r = a || (e.UsedValueState = a = {}))[(r.Started = 0)] = "Started"),
            (r[(r.Completed = 1)] = "Completed"),
            (e.varKinds = { const: new t.Name("const"), let: new t.Name("let"), var: new t.Name("var") }))
          var s = class {
            constructor({ prefixes: e, parent: t } = {}) {
              ;((this._names = {}), (this._prefixes = e), (this._parent = t))
            }
            toName(e) {
              return e instanceof t.Name ? e : this.name(e)
            }
            name(e) {
              return new t.Name(this._newName(e))
            }
            _newName(e) {
              let t = this._names[e] || this._nameGroup(e)
              return `${e}${t.index++}`
            }
            _nameGroup(e) {
              var t, r
              if (
                (null == (r = null == (t = this._parent) ? void 0 : t._prefixes) ? void 0 : r.has(e)) ||
                (this._prefixes && !this._prefixes.has(e))
              )
                throw Error(`CodeGen: prefix "${e}" is not allowed in this scope`)
              return (this._names[e] = { prefix: e, index: 0 })
            }
          }
          e.Scope = s
          var i = class extends t.Name {
            constructor(e, t) {
              ;(super(t), (this.prefix = e))
            }
            setValue(e, { property: r, itemIndex: a }) {
              ;((this.value = e), (this.scopePath = (0, t._)`.${new t.Name(r)}[${a}]`))
            }
          }
          e.ValueScopeName = i
          let n = (0, t._)`\n`
          var l = class extends s {
            constructor(e) {
              ;(super(e), (this._values = {}), (this._scope = e.scope), (this.opts = { ...e, _n: e.lines ? n : t.nil }))
            }
            get() {
              return this._scope
            }
            name(e) {
              return new i(e, this._newName(e))
            }
            value(e, t) {
              var r
              if (void 0 === t.ref) throw Error("CodeGen: ref must be passed in value")
              let a = this.toName(e),
                { prefix: o } = a,
                s = null != (r = t.key) ? r : t.ref,
                i = this._values[o]
              if (i) {
                let e = i.get(s)
                if (e) return e
              } else i = this._values[o] = new Map()
              i.set(s, a)
              let n = this._scope[o] || (this._scope[o] = []),
                l = n.length
              return ((n[l] = t.ref), a.setValue(t, { property: o, itemIndex: l }), a)
            }
            getValue(e, t) {
              let r = this._values[e]
              if (r) return r.get(t)
            }
            scopeRefs(e, r = this._values) {
              return this._reduceValues(r, (r) => {
                if (void 0 === r.scopePath) throw Error(`CodeGen: name "${r}" has no value`)
                return (0, t._)`${e}${r.scopePath}`
              })
            }
            scopeCode(e = this._values, t, r) {
              return this._reduceValues(
                e,
                (e) => {
                  if (void 0 === e.value) throw Error(`CodeGen: name "${e}" has no value`)
                  return e.value.code
                },
                t,
                r,
              )
            }
            _reduceValues(r, s, i = {}, n) {
              let l = t.nil
              for (let c in r) {
                let u = r[c]
                if (!u) continue
                let d = (i[c] = i[c] || new Map())
                u.forEach((r) => {
                  if (d.has(r)) return
                  d.set(r, a.Started)
                  let i = s(r)
                  if (i) {
                    let a = this.opts.es5 ? e.varKinds.var : e.varKinds.const
                    l = (0, t._)`${l}${a} ${r} = ${i};${this.opts._n}`
                  } else if ((i = null == n ? void 0 : n(r))) l = (0, t._)`${l}${i}${this.opts._n}`
                  else throw new o(r)
                  d.set(r, a.Completed)
                })
              }
              return l
            }
          }
          e.ValueScope = l
        }),
        oP = P((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.or =
              e.and =
              e.not =
              e.CodeGen =
              e.operators =
              e.varKinds =
              e.ValueScopeName =
              e.ValueScope =
              e.Scope =
              e.Name =
              e.regexpCode =
              e.stringify =
              e.getProperty =
              e.nil =
              e.strConcat =
              e.str =
              e._ =
                void 0))
          let t = oS(),
            r = ob()
          var a = oS()
          ;(Object.defineProperty(e, "_", {
            enumerable: !0,
            get: function () {
              return a._
            },
          }),
            Object.defineProperty(e, "str", {
              enumerable: !0,
              get: function () {
                return a.str
              },
            }),
            Object.defineProperty(e, "strConcat", {
              enumerable: !0,
              get: function () {
                return a.strConcat
              },
            }),
            Object.defineProperty(e, "nil", {
              enumerable: !0,
              get: function () {
                return a.nil
              },
            }),
            Object.defineProperty(e, "getProperty", {
              enumerable: !0,
              get: function () {
                return a.getProperty
              },
            }),
            Object.defineProperty(e, "stringify", {
              enumerable: !0,
              get: function () {
                return a.stringify
              },
            }),
            Object.defineProperty(e, "regexpCode", {
              enumerable: !0,
              get: function () {
                return a.regexpCode
              },
            }),
            Object.defineProperty(e, "Name", {
              enumerable: !0,
              get: function () {
                return a.Name
              },
            }))
          var o = ob()
          ;(Object.defineProperty(e, "Scope", {
            enumerable: !0,
            get: function () {
              return o.Scope
            },
          }),
            Object.defineProperty(e, "ValueScope", {
              enumerable: !0,
              get: function () {
                return o.ValueScope
              },
            }),
            Object.defineProperty(e, "ValueScopeName", {
              enumerable: !0,
              get: function () {
                return o.ValueScopeName
              },
            }),
            Object.defineProperty(e, "varKinds", {
              enumerable: !0,
              get: function () {
                return o.varKinds
              },
            }),
            (e.operators = {
              GT: new t._Code(">"),
              GTE: new t._Code(">="),
              LT: new t._Code("<"),
              LTE: new t._Code("<="),
              EQ: new t._Code("==="),
              NEQ: new t._Code("!=="),
              NOT: new t._Code("!"),
              OR: new t._Code("||"),
              AND: new t._Code("&&"),
              ADD: new t._Code("+"),
            }))
          var s = class {
              optimizeNodes() {
                return this
              }
              optimizeNames(e, t) {
                return this
              }
            },
            i = class extends s {
              constructor(e, t, r) {
                ;(super(), (this.varKind = e), (this.name = t), (this.rhs = r))
              }
              render({ es5: e, _n: t }) {
                let a = e ? r.varKinds.var : this.varKind,
                  o = void 0 === this.rhs ? "" : ` = ${this.rhs}`
                return `${a} ${this.name}${o};` + t
              }
              optimizeNames(e, t) {
                if (e[this.name.str]) return (this.rhs && (this.rhs = q(this.rhs, e, t)), this)
              }
              get names() {
                return this.rhs instanceof t._CodeOrName ? this.rhs.names : {}
              }
            },
            n = class extends s {
              constructor(e, t, r) {
                ;(super(), (this.lhs = e), (this.rhs = t), (this.sideEffects = r))
              }
              render({ _n: e }) {
                return `${this.lhs} = ${this.rhs};` + e
              }
              optimizeNames(e, r) {
                if (!(this.lhs instanceof t.Name) || e[this.lhs.str] || this.sideEffects)
                  return ((this.rhs = q(this.rhs, e, r)), this)
              }
              get names() {
                return C(this.lhs instanceof t.Name ? {} : { ...this.lhs.names }, this.rhs)
              }
            },
            l = class extends n {
              constructor(e, t, r, a) {
                ;(super(e, r, a), (this.op = t))
              }
              render({ _n: e }) {
                return `${this.lhs} ${this.op}= ${this.rhs};` + e
              }
            },
            c = class extends s {
              constructor(e) {
                ;(super(), (this.label = e), (this.names = {}))
              }
              render({ _n: e }) {
                return `${this.label}:` + e
              }
            },
            u = class extends s {
              constructor(e) {
                ;(super(), (this.label = e), (this.names = {}))
              }
              render({ _n: e }) {
                return `break${this.label ? ` ${this.label}` : ""};` + e
              }
            },
            d = class extends s {
              constructor(e) {
                ;(super(), (this.error = e))
              }
              render({ _n: e }) {
                return `throw ${this.error};` + e
              }
              get names() {
                return this.error.names
              }
            },
            p = class extends s {
              constructor(e) {
                ;(super(), (this.code = e))
              }
              render({ _n: e }) {
                return `${this.code};` + e
              }
              optimizeNodes() {
                return `${this.code}` ? this : void 0
              }
              optimizeNames(e, t) {
                return ((this.code = q(this.code, e, t)), this)
              }
              get names() {
                return this.code instanceof t._CodeOrName ? this.code.names : {}
              }
            },
            m = class extends s {
              constructor(e = []) {
                ;(super(), (this.nodes = e))
              }
              render(e) {
                return this.nodes.reduce((t, r) => t + r.render(e), "")
              }
              optimizeNodes() {
                let { nodes: e } = this,
                  t = e.length
                for (; t--;) {
                  let r = e[t].optimizeNodes()
                  Array.isArray(r) ? e.splice(t, 1, ...r) : r ? (e[t] = r) : e.splice(t, 1)
                }
                return e.length > 0 ? this : void 0
              }
              optimizeNames(e, t) {
                let { nodes: r } = this,
                  a = r.length
                for (; a--;) {
                  let o = r[a]
                  o.optimizeNames(e, t) ||
                    ((function (e, t) {
                      for (let r in t) e[r] = (e[r] || 0) - (t[r] || 0)
                    })(e, o.names),
                    r.splice(a, 1))
                }
                return r.length > 0 ? this : void 0
              }
              get names() {
                return this.nodes.reduce((e, t) => I(e, t.names), {})
              }
            },
            h = class extends m {
              render(e) {
                return "{" + e._n + super.render(e) + "}" + e._n
              }
            },
            f = class extends m {},
            g = class extends h {}
          g.kind = "else"
          var y = class e extends h {
            constructor(e, t) {
              ;(super(t), (this.condition = e))
            }
            render(e) {
              let t = `if(${this.condition})` + super.render(e)
              return (this.else && (t += "else " + this.else.render(e)), t)
            }
            optimizeNodes() {
              super.optimizeNodes()
              let t = this.condition
              if (!0 === t) return this.nodes
              let r = this.else
              if (r) {
                let e = r.optimizeNodes()
                r = this.else = Array.isArray(e) ? new g(e) : e
              }
              return r
                ? !1 === t
                  ? r instanceof e
                    ? r
                    : r.nodes
                  : this.nodes.length
                    ? this
                    : new e(E(t), r instanceof e ? [r] : r.nodes)
                : !1 !== t && this.nodes.length
                  ? this
                  : void 0
            }
            optimizeNames(e, t) {
              var r
              if (
                ((this.else = null == (r = this.else) ? void 0 : r.optimizeNames(e, t)),
                super.optimizeNames(e, t) || this.else)
              )
                return ((this.condition = q(this.condition, e, t)), this)
            }
            get names() {
              let e = super.names
              return (C(e, this.condition), this.else && I(e, this.else.names), e)
            }
          }
          y.kind = "if"
          var v = class extends h {}
          v.kind = "for"
          var _ = class extends v {
              constructor(e) {
                ;(super(), (this.iteration = e))
              }
              render(e) {
                return `for(${this.iteration})` + super.render(e)
              }
              optimizeNames(e, t) {
                if (super.optimizeNames(e, t)) return ((this.iteration = q(this.iteration, e, t)), this)
              }
              get names() {
                return I(super.names, this.iteration.names)
              }
            },
            S = class extends v {
              constructor(e, t, r, a) {
                ;(super(), (this.varKind = e), (this.name = t), (this.from = r), (this.to = a))
              }
              render(e) {
                let t = e.es5 ? r.varKinds.var : this.varKind,
                  { name: a, from: o, to: s } = this
                return `for(${t} ${a}=${o}; ${a}<${s}; ${a}++)` + super.render(e)
              }
              get names() {
                return C(C(super.names, this.from), this.to)
              }
            },
            b = class extends v {
              constructor(e, t, r, a) {
                ;(super(), (this.loop = e), (this.varKind = t), (this.name = r), (this.iterable = a))
              }
              render(e) {
                return `for(${this.varKind} ${this.name} ${this.loop} ${this.iterable})` + super.render(e)
              }
              optimizeNames(e, t) {
                if (super.optimizeNames(e, t)) return ((this.iterable = q(this.iterable, e, t)), this)
              }
              get names() {
                return I(super.names, this.iterable.names)
              }
            },
            P = class extends h {
              constructor(e, t, r) {
                ;(super(), (this.name = e), (this.args = t), (this.async = r))
              }
              render(e) {
                return `${this.async ? "async " : ""}function ${this.name}(${this.args})` + super.render(e)
              }
            }
          P.kind = "func"
          var $ = class extends m {
            render(e) {
              return "return " + super.render(e)
            }
          }
          $.kind = "return"
          var j = class extends h {
              render(e) {
                let t = "try" + super.render(e)
                return (this.catch && (t += this.catch.render(e)), this.finally && (t += this.finally.render(e)), t)
              }
              optimizeNodes() {
                var e, t
                return (
                  super.optimizeNodes(),
                  null == (e = this.catch) || e.optimizeNodes(),
                  null == (t = this.finally) || t.optimizeNodes(),
                  this
                )
              }
              optimizeNames(e, t) {
                var r, a
                return (
                  super.optimizeNames(e, t),
                  null == (r = this.catch) || r.optimizeNames(e, t),
                  null == (a = this.finally) || a.optimizeNames(e, t),
                  this
                )
              }
              get names() {
                let e = super.names
                return (this.catch && I(e, this.catch.names), this.finally && I(e, this.finally.names), e)
              }
            },
            R = class extends h {
              constructor(e) {
                ;(super(), (this.error = e))
              }
              render(e) {
                return `catch(${this.error})` + super.render(e)
              }
            }
          R.kind = "catch"
          var w = class extends h {
            render(e) {
              return "finally" + super.render(e)
            }
          }
          w.kind = "finally"
          var k = class {
            constructor(e, t = {}) {
              ;((this._values = {}),
                (this._blockStarts = []),
                (this._constants = {}),
                (this.opts = { ...t, _n: t.lines ? "\n" : "" }),
                (this._extScope = e),
                (this._scope = new r.Scope({ parent: e })),
                (this._nodes = [new f()]))
            }
            toString() {
              return this._root.render(this.opts)
            }
            name(e) {
              return this._scope.name(e)
            }
            scopeName(e) {
              return this._extScope.name(e)
            }
            scopeValue(e, t) {
              let r = this._extScope.value(e, t)
              return ((this._values[r.prefix] || (this._values[r.prefix] = new Set())).add(r), r)
            }
            getScopeValue(e, t) {
              return this._extScope.getValue(e, t)
            }
            scopeRefs(e) {
              return this._extScope.scopeRefs(e, this._values)
            }
            scopeCode() {
              return this._extScope.scopeCode(this._values)
            }
            _def(e, t, r, a) {
              let o = this._scope.toName(t)
              return (void 0 !== r && a && (this._constants[o.str] = r), this._leafNode(new i(e, o, r)), o)
            }
            const(e, t, a) {
              return this._def(r.varKinds.const, e, t, a)
            }
            let(e, t, a) {
              return this._def(r.varKinds.let, e, t, a)
            }
            var(e, t, a) {
              return this._def(r.varKinds.var, e, t, a)
            }
            assign(e, t, r) {
              return this._leafNode(new n(e, t, r))
            }
            add(t, r) {
              return this._leafNode(new l(t, e.operators.ADD, r))
            }
            code(e) {
              return ("function" == typeof e ? e() : e !== t.nil && this._leafNode(new p(e)), this)
            }
            object(...e) {
              let r = ["{"]
              for (let [a, o] of e)
                (r.length > 1 && r.push(","),
                  r.push(a),
                  (a !== o || this.opts.es5) && (r.push(":"), (0, t.addCodeArg)(r, o)))
              return (r.push("}"), new t._Code(r))
            }
            if(e, t, r) {
              if ((this._blockNode(new y(e)), t && r)) this.code(t).else().code(r).endIf()
              else if (t) this.code(t).endIf()
              else if (r) throw Error('CodeGen: "else" body without "then" body')
              return this
            }
            elseIf(e) {
              return this._elseNode(new y(e))
            }
            else() {
              return this._elseNode(new g())
            }
            endIf() {
              return this._endBlockNode(y, g)
            }
            _for(e, t) {
              return (this._blockNode(e), t && this.code(t).endFor(), this)
            }
            for(e, t) {
              return this._for(new _(e), t)
            }
            forRange(e, t, a, o, s = this.opts.es5 ? r.varKinds.var : r.varKinds.let) {
              let i = this._scope.toName(e)
              return this._for(new S(s, i, t, a), () => o(i))
            }
            forOf(e, a, o, s = r.varKinds.const) {
              let i = this._scope.toName(e)
              if (this.opts.es5) {
                let e = a instanceof t.Name ? a : this.var("_arr", a)
                return this.forRange("_i", 0, (0, t._)`${e}.length`, (r) => {
                  ;(this.var(i, (0, t._)`${e}[${r}]`), o(i))
                })
              }
              return this._for(new b("of", s, i, a), () => o(i))
            }
            forIn(e, a, o, s = this.opts.es5 ? r.varKinds.var : r.varKinds.const) {
              if (this.opts.ownProperties) return this.forOf(e, (0, t._)`Object.keys(${a})`, o)
              let i = this._scope.toName(e)
              return this._for(new b("in", s, i, a), () => o(i))
            }
            endFor() {
              return this._endBlockNode(v)
            }
            label(e) {
              return this._leafNode(new c(e))
            }
            break(e) {
              return this._leafNode(new u(e))
            }
            return(e) {
              let t = new $()
              if ((this._blockNode(t), this.code(e), 1 !== t.nodes.length))
                throw Error('CodeGen: "return" should have one node')
              return this._endBlockNode($)
            }
            try(e, t, r) {
              if (!t && !r) throw Error('CodeGen: "try" without "catch" and "finally"')
              let a = new j()
              if ((this._blockNode(a), this.code(e), t)) {
                let e = this.name("e")
                ;((this._currNode = a.catch = new R(e)), t(e))
              }
              return (r && ((this._currNode = a.finally = new w()), this.code(r)), this._endBlockNode(R, w))
            }
            throw(e) {
              return this._leafNode(new d(e))
            }
            block(e, t) {
              return (this._blockStarts.push(this._nodes.length), e && this.code(e).endBlock(t), this)
            }
            endBlock(e) {
              let t = this._blockStarts.pop()
              if (void 0 === t) throw Error("CodeGen: not in self-balancing block")
              let r = this._nodes.length - t
              if (r < 0 || (void 0 !== e && r !== e))
                throw Error(`CodeGen: wrong number of nodes: ${r} vs ${e} expected`)
              return ((this._nodes.length = t), this)
            }
            func(e, r = t.nil, a, o) {
              return (this._blockNode(new P(e, r, a)), o && this.code(o).endFunc(), this)
            }
            endFunc() {
              return this._endBlockNode(P)
            }
            optimize(e = 1) {
              for (; e-- > 0;) (this._root.optimizeNodes(), this._root.optimizeNames(this._root.names, this._constants))
            }
            _leafNode(e) {
              return (this._currNode.nodes.push(e), this)
            }
            _blockNode(e) {
              ;(this._currNode.nodes.push(e), this._nodes.push(e))
            }
            _endBlockNode(e, t) {
              let r = this._currNode
              if (r instanceof e || (t && r instanceof t)) return (this._nodes.pop(), this)
              throw Error(`CodeGen: not in block "${t ? `${e.kind}/${t.kind}` : e.kind}"`)
            }
            _elseNode(e) {
              let t = this._currNode
              if (!(t instanceof y)) throw Error('CodeGen: "else" without "if"')
              return ((this._currNode = t.else = e), this)
            }
            get _root() {
              return this._nodes[0]
            }
            get _currNode() {
              let e = this._nodes
              return e[e.length - 1]
            }
            set _currNode(e) {
              let t = this._nodes
              t[t.length - 1] = e
            }
          }
          function I(e, t) {
            for (let r in t) e[r] = (e[r] || 0) + (t[r] || 0)
            return e
          }
          function C(e, r) {
            return r instanceof t._CodeOrName ? I(e, r.names) : e
          }
          function q(e, r, a) {
            var o
            if (e instanceof t.Name) return s(e)
            if (!(
              (o = e) instanceof t._Code &&
              o._items.some((e) => e instanceof t.Name && 1 === r[e.str] && void 0 !== a[e.str])
            ))
              return e
            return new t._Code(
              e._items.reduce(
                (e, r) => (
                  r instanceof t.Name && (r = s(r)),
                  r instanceof t._Code ? e.push(...r._items) : e.push(r),
                  e
                ),
                [],
              ),
            )
            function s(e) {
              let t = a[e.str]
              return void 0 === t || 1 !== r[e.str] ? e : (delete r[e.str], t)
            }
          }
          function E(e) {
            return "boolean" == typeof e || "number" == typeof e || null === e ? !e : (0, t._)`!${x(e)}`
          }
          ;((e.CodeGen = k), (e.not = E))
          let Y = O(e.operators.AND)
          e.and = function (...e) {
            return e.reduce(Y)
          }
          let T = O(e.operators.OR)
          function O(e) {
            return (r, a) => (r === t.nil ? a : a === t.nil ? r : (0, t._)`${x(r)} ${e} ${x(a)}`)
          }
          function x(e) {
            return e instanceof t.Name ? e : (0, t._)`(${e})`
          }
          e.or = function (...e) {
            return e.reduce(T)
          }
        }),
        o$ = P((e) => {
          var t, r
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.checkStrictMode =
              e.getErrorPath =
              e.Type =
              e.useFunc =
              e.setEvaluated =
              e.evaluatedPropsToName =
              e.mergeEvaluated =
              e.eachItem =
              e.unescapeJsonPointer =
              e.escapeJsonPointer =
              e.escapeFragment =
              e.unescapeFragment =
              e.schemaRefOrVal =
              e.schemaHasRulesButRef =
              e.schemaHasRules =
              e.checkUnknownRules =
              e.alwaysValidSchema =
              e.toHash =
                void 0))
          let a = oP(),
            o = oS()
          function s(e, t = e.schema) {
            let { opts: r, self: a } = e
            if (!r.strictSchema || "boolean" == typeof t) return
            let o = a.RULES.keywords
            for (let r in t) o[r] || m(e, `unknown keyword: "${r}"`)
          }
          function i(e, t) {
            if ("boolean" == typeof e) return !e
            for (let r in e) if (t[r]) return !0
            return !1
          }
          function n(e) {
            return "number" == typeof e ? `${e}` : e.replace(/~/g, "~0").replace(/\//g, "~1")
          }
          function l(e) {
            return e.replace(/~1/g, "/").replace(/~0/g, "~")
          }
          function c({ mergeNames: e, mergeToName: t, mergeValues: r, resultToName: o }) {
            return (s, i, n, l) => {
              let c =
                void 0 === n
                  ? i
                  : n instanceof a.Name
                    ? (i instanceof a.Name ? e(s, i, n) : t(s, i, n), n)
                    : i instanceof a.Name
                      ? (t(s, n, i), i)
                      : r(i, n)
              return l !== a.Name || c instanceof a.Name ? c : o(s, c)
            }
          }
          function u(e, t) {
            if (!0 === t) return e.var("props", !0)
            let r = e.var("props", (0, a._)`{}`)
            return (void 0 !== t && d(e, r, t), r)
          }
          function d(e, t, r) {
            Object.keys(r).forEach((r) => e.assign((0, a._)`${t}${(0, a.getProperty)(r)}`, !0))
          }
          ;((e.toHash = function (e) {
            let t = {}
            for (let r of e) t[r] = !0
            return t
          }),
            (e.alwaysValidSchema = function (e, t) {
              return "boolean" == typeof t ? t : 0 === Object.keys(t).length || (s(e, t), !i(t, e.self.RULES.all))
            }),
            (e.checkUnknownRules = s),
            (e.schemaHasRules = i),
            (e.schemaHasRulesButRef = function (e, t) {
              if ("boolean" == typeof e) return !e
              for (let r in e) if ("$ref" !== r && t.all[r]) return !0
              return !1
            }),
            (e.schemaRefOrVal = function ({ topSchemaRef: e, schemaPath: t }, r, o, s) {
              if (!s) {
                if ("number" == typeof r || "boolean" == typeof r) return r
                if ("string" == typeof r) return (0, a._)`${r}`
              }
              return (0, a._)`${e}${t}${(0, a.getProperty)(o)}`
            }),
            (e.unescapeFragment = function (e) {
              return l(decodeURIComponent(e))
            }),
            (e.escapeFragment = function (e) {
              return encodeURIComponent(n(e))
            }),
            (e.escapeJsonPointer = n),
            (e.unescapeJsonPointer = l),
            (e.eachItem = function (e, t) {
              if (Array.isArray(e)) for (let r of e) t(r)
              else t(e)
            }),
            (e.mergeEvaluated = {
              props: c({
                mergeNames: (e, t, r) =>
                  e.if((0, a._)`${r} !== true && ${t} !== undefined`, () => {
                    e.if(
                      (0, a._)`${t} === true`,
                      () => e.assign(r, !0),
                      () => e.assign(r, (0, a._)`${r} || {}`).code((0, a._)`Object.assign(${r}, ${t})`),
                    )
                  }),
                mergeToName: (e, t, r) =>
                  e.if((0, a._)`${r} !== true`, () => {
                    !0 === t ? e.assign(r, !0) : (e.assign(r, (0, a._)`${r} || {}`), d(e, r, t))
                  }),
                mergeValues: (e, t) => !0 === e || { ...e, ...t },
                resultToName: u,
              }),
              items: c({
                mergeNames: (e, t, r) =>
                  e.if((0, a._)`${r} !== true && ${t} !== undefined`, () =>
                    e.assign(r, (0, a._)`${t} === true ? true : ${r} > ${t} ? ${r} : ${t}`),
                  ),
                mergeToName: (e, t, r) =>
                  e.if((0, a._)`${r} !== true`, () => e.assign(r, !0 === t || (0, a._)`${r} > ${t} ? ${r} : ${t}`)),
                mergeValues: (e, t) => !0 === e || Math.max(e, t),
                resultToName: (e, t) => e.var("items", t),
              }),
            }),
            (e.evaluatedPropsToName = u),
            (e.setEvaluated = d))
          let p = {}
          function m(e, t, r = e.opts.strictSchema) {
            if (r) {
              if (((t = `strict mode: ${t}`), !0 === r)) throw Error(t)
              e.self.logger.warn(t)
            }
          }
          ;((e.useFunc = function (e, t) {
            return e.scopeValue("func", { ref: t, code: p[t.code] || (p[t.code] = new o._Code(t.code)) })
          }),
            ((r = t || (e.Type = t = {}))[(r.Num = 0)] = "Num"),
            (r[(r.Str = 1)] = "Str"),
            (e.getErrorPath = function (e, r, o) {
              if (e instanceof a.Name) {
                let s = r === t.Num
                return o
                  ? s
                    ? (0, a._)`"[" + ${e} + "]"`
                    : (0, a._)`"['" + ${e} + "']"`
                  : s
                    ? (0, a._)`"/" + ${e}`
                    : (0, a._)`"/" + ${e}.replace(/~/g, "~0").replace(/\\//g, "~1")`
              }
              return o ? (0, a.getProperty)(e).toString() : "/" + n(e)
            }),
            (e.checkStrictMode = m))
        }),
        oj = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = oP()
          e.default = {
            data: new t.Name("data"),
            valCxt: new t.Name("valCxt"),
            instancePath: new t.Name("instancePath"),
            parentData: new t.Name("parentData"),
            parentDataProperty: new t.Name("parentDataProperty"),
            rootData: new t.Name("rootData"),
            dynamicAnchors: new t.Name("dynamicAnchors"),
            vErrors: new t.Name("vErrors"),
            errors: new t.Name("errors"),
            this: new t.Name("this"),
            self: new t.Name("self"),
            scope: new t.Name("scope"),
            json: new t.Name("json"),
            jsonPos: new t.Name("jsonPos"),
            jsonLen: new t.Name("jsonLen"),
            jsonPart: new t.Name("jsonPart"),
          }
        }),
        oR = P((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.extendErrors =
              e.resetErrorsCount =
              e.reportExtraError =
              e.reportError =
              e.keyword$DataError =
              e.keywordError =
                void 0))
          let t = oP(),
            r = o$(),
            a = oj()
          function o(e, r) {
            let o = e.const("err", r)
            ;(e.if(
              (0, t._)`${a.default.vErrors} === null`,
              () => e.assign(a.default.vErrors, (0, t._)`[${o}]`),
              (0, t._)`${a.default.vErrors}.push(${o})`,
            ),
              e.code((0, t._)`${a.default.errors}++`))
          }
          function s(e, r) {
            let { gen: a, validateName: o, schemaEnv: s } = e
            s.$async
              ? a.throw((0, t._)`new ${e.ValidationError}(${r})`)
              : (a.assign((0, t._)`${o}.errors`, r), a.return(!1))
          }
          ;((e.keywordError = { message: ({ keyword: e }) => (0, t.str)`must pass "${e}" keyword validation` }),
            (e.keyword$DataError = {
              message: ({ keyword: e, schemaType: r }) =>
                r ? (0, t.str)`"${e}" keyword must be ${r} ($data)` : (0, t.str)`"${e}" keyword is invalid ($data)`,
            }),
            (e.reportError = function (r, a = e.keywordError, i, l) {
              let { it: c } = r,
                { gen: u, compositeRule: d, allErrors: p } = c,
                m = n(r, a, i)
              ;(null != l ? l : d || p) ? o(u, m) : s(c, (0, t._)`[${m}]`)
            }),
            (e.reportExtraError = function (t, r = e.keywordError, i) {
              let { it: l } = t,
                { gen: c, compositeRule: u, allErrors: d } = l
              ;(o(c, n(t, r, i)), u || d || s(l, a.default.vErrors))
            }),
            (e.resetErrorsCount = function (e, r) {
              ;(e.assign(a.default.errors, r),
                e.if((0, t._)`${a.default.vErrors} !== null`, () =>
                  e.if(
                    r,
                    () => e.assign((0, t._)`${a.default.vErrors}.length`, r),
                    () => e.assign(a.default.vErrors, null),
                  ),
                ))
            }),
            (e.extendErrors = function ({ gen: e, keyword: r, schemaValue: o, data: s, errsCount: i, it: n }) {
              if (void 0 === i) throw Error("ajv implementation error")
              let l = e.name("err")
              e.forRange("i", i, a.default.errors, (i) => {
                ;(e.const(l, (0, t._)`${a.default.vErrors}[${i}]`),
                  e.if((0, t._)`${l}.instancePath === undefined`, () =>
                    e.assign((0, t._)`${l}.instancePath`, (0, t.strConcat)(a.default.instancePath, n.errorPath)),
                  ),
                  e.assign((0, t._)`${l}.schemaPath`, (0, t.str)`${n.errSchemaPath}/${r}`),
                  n.opts.verbose && (e.assign((0, t._)`${l}.schema`, o), e.assign((0, t._)`${l}.data`, s)))
              })
            }))
          let i = {
            keyword: new t.Name("keyword"),
            schemaPath: new t.Name("schemaPath"),
            params: new t.Name("params"),
            propertyName: new t.Name("propertyName"),
            message: new t.Name("message"),
            schema: new t.Name("schema"),
            parentSchema: new t.Name("parentSchema"),
          }
          function n(e, o, s) {
            let { createErrors: n } = e.it
            return !1 === n
              ? (0, t._)`{}`
              : (function (e, o, s = {}) {
                  let { gen: n, it: l } = e,
                    c = [
                      (function ({ errorPath: e }, { instancePath: o }) {
                        let s = o ? (0, t.str)`${e}${(0, r.getErrorPath)(o, r.Type.Str)}` : e
                        return [a.default.instancePath, (0, t.strConcat)(a.default.instancePath, s)]
                      })(l, s),
                      (function ({ keyword: e, it: { errSchemaPath: a } }, { schemaPath: o, parentSchema: s }) {
                        let n = s ? a : (0, t.str)`${a}/${e}`
                        return (o && (n = (0, t.str)`${n}${(0, r.getErrorPath)(o, r.Type.Str)}`), [i.schemaPath, n])
                      })(e, s),
                    ]
                  return (
                    (function (e, { params: r, message: o }, s) {
                      let { keyword: n, data: l, schemaValue: c, it: u } = e,
                        { opts: d, propertyName: p, topSchemaRef: m, schemaPath: h } = u
                      ;(s.push([i.keyword, n], [i.params, "function" == typeof r ? r(e) : r || (0, t._)`{}`]),
                        d.messages && s.push([i.message, "function" == typeof o ? o(e) : o]),
                        d.verbose && s.push([i.schema, c], [i.parentSchema, (0, t._)`${m}${h}`], [a.default.data, l]),
                        p && s.push([i.propertyName, p]))
                    })(e, o, c),
                    n.object(...c)
                  )
                })(e, o, s)
          }
        }),
        ow = P((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.boolOrEmptySchema = e.topBoolOrEmptySchema = void 0))
          let t = oR(),
            r = oP(),
            a = oj(),
            o = { message: "boolean schema is false" }
          function s(e, r) {
            let { gen: a, data: s } = e
            ;(0, t.reportError)(
              {
                gen: a,
                keyword: "false schema",
                data: s,
                schema: !1,
                schemaCode: !1,
                schemaValue: !1,
                params: {},
                it: e,
              },
              o,
              void 0,
              r,
            )
          }
          ;((e.topBoolOrEmptySchema = function (e) {
            let { gen: t, schema: o, validateName: i } = e
            !1 === o
              ? s(e, !1)
              : "object" == typeof o && !0 === o.$async
                ? t.return(a.default.data)
                : (t.assign((0, r._)`${i}.errors`, null), t.return(!0))
          }),
            (e.boolOrEmptySchema = function (e, t) {
              let { gen: r, schema: a } = e
              !1 === a ? (r.var(t, !1), s(e)) : r.var(t, !0)
            }))
        }),
        ok = P((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }), (e.getRules = e.isJSONType = void 0))
          let t = new Set(["string", "number", "integer", "boolean", "null", "object", "array"])
          ;((e.isJSONType = function (e) {
            return "string" == typeof e && t.has(e)
          }),
            (e.getRules = function () {
              let e = {
                number: { type: "number", rules: [] },
                string: { type: "string", rules: [] },
                array: { type: "array", rules: [] },
                object: { type: "object", rules: [] },
              }
              return {
                types: { ...e, integer: !0, boolean: !0, null: !0 },
                rules: [{ rules: [] }, e.number, e.string, e.array, e.object],
                post: { rules: [] },
                all: {},
                keywords: {},
              }
            }))
        }),
        oI = P((e) => {
          function t(e, t) {
            return t.rules.some((t) => r(e, t))
          }
          function r(e, t) {
            var r
            return (
              void 0 !== e[t.keyword] ||
              (null == (r = t.definition.implements) ? void 0 : r.some((t) => void 0 !== e[t]))
            )
          }
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.shouldUseRule = e.shouldUseGroup = e.schemaHasRulesForType = void 0),
            (e.schemaHasRulesForType = function ({ schema: e, self: r }, a) {
              let o = r.RULES.types[a]
              return o && !0 !== o && t(e, o)
            }),
            (e.shouldUseGroup = t),
            (e.shouldUseRule = r))
        }),
        oC = P((e) => {
          var t, r
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.reportTypeError =
              e.checkDataTypes =
              e.checkDataType =
              e.coerceAndCheckDataType =
              e.getJSONTypes =
              e.getSchemaTypes =
              e.DataType =
                void 0))
          let a = ok(),
            o = oI(),
            s = oR(),
            i = oP(),
            n = o$()
          function l(e) {
            let t = Array.isArray(e) ? e : e ? [e] : []
            if (t.every(a.isJSONType)) return t
            throw Error("type must be JSONType or JSONType[]: " + t.join(","))
          }
          ;(((r = t || (e.DataType = t = {}))[(r.Correct = 0)] = "Correct"),
            (r[(r.Wrong = 1)] = "Wrong"),
            (e.getSchemaTypes = function (e) {
              let t = l(e.type)
              if (t.includes("null")) {
                if (!1 === e.nullable) throw Error("type: null contradicts nullable: false")
              } else {
                if (!t.length && void 0 !== e.nullable) throw Error('"nullable" cannot be used without "type"')
                !0 === e.nullable && t.push("null")
              }
              return t
            }),
            (e.getJSONTypes = l),
            (e.coerceAndCheckDataType = function (e, r) {
              var a, s
              let { gen: n, data: l, opts: u } = e,
                p = ((a = r), (s = u.coerceTypes) ? a.filter((e) => c.has(e) || ("array" === s && "array" === e)) : []),
                h = r.length > 0 && !(0 === p.length && 1 === r.length && (0, o.schemaHasRulesForType)(e, r[0]))
              if (h) {
                let a = d(r, l, u.strictNumbers, t.Wrong)
                n.if(a, () => {
                  p.length
                    ? (function (e, t, r) {
                        let { gen: a, data: o, opts: s } = e,
                          n = a.let("dataType", (0, i._)`typeof ${o}`),
                          l = a.let("coerced", (0, i._)`undefined`)
                        for (let e of ("array" === s.coerceTypes &&
                          a.if((0, i._)`${n} == 'object' && Array.isArray(${o}) && ${o}.length == 1`, () =>
                            a
                              .assign(o, (0, i._)`${o}[0]`)
                              .assign(n, (0, i._)`typeof ${o}`)
                              .if(d(t, o, s.strictNumbers), () => a.assign(l, o)),
                          ),
                        a.if((0, i._)`${l} !== undefined`),
                        r))
                          (c.has(e) || ("array" === e && "array" === s.coerceTypes)) &&
                            (function (e) {
                              switch (e) {
                                case "string":
                                  a.elseIf((0, i._)`${n} == "number" || ${n} == "boolean"`)
                                    .assign(l, (0, i._)`"" + ${o}`)
                                    .elseIf((0, i._)`${o} === null`)
                                    .assign(l, (0, i._)`""`)
                                  return
                                case "number":
                                  a.elseIf(
                                    (0, i._)`${n} == "boolean" || ${o} === null
              || (${n} == "string" && ${o} && ${o} == +${o})`,
                                  ).assign(l, (0, i._)`+${o}`)
                                  return
                                case "integer":
                                  a.elseIf(
                                    (0, i._)`${n} === "boolean" || ${o} === null
              || (${n} === "string" && ${o} && ${o} == +${o} && !(${o} % 1))`,
                                  ).assign(l, (0, i._)`+${o}`)
                                  return
                                case "boolean":
                                  a.elseIf((0, i._)`${o} === "false" || ${o} === 0 || ${o} === null`)
                                    .assign(l, !1)
                                    .elseIf((0, i._)`${o} === "true" || ${o} === 1`)
                                    .assign(l, !0)
                                  return
                                case "null":
                                  ;(a.elseIf((0, i._)`${o} === "" || ${o} === 0 || ${o} === false`), a.assign(l, null))
                                  return
                                case "array":
                                  a.elseIf(
                                    (0, i._)`${n} === "string" || ${n} === "number"
              || ${n} === "boolean" || ${o} === null`,
                                  ).assign(l, (0, i._)`[${o}]`)
                              }
                            })(e)
                        ;(a.else(),
                          m(e),
                          a.endIf(),
                          a.if((0, i._)`${l} !== undefined`, () => {
                            ;(a.assign(o, l),
                              (function ({ gen: e, parentData: t, parentDataProperty: r }, a) {
                                e.if((0, i._)`${t} !== undefined`, () => e.assign((0, i._)`${t}[${r}]`, a))
                              })(e, l))
                          }))
                      })(e, r, p)
                    : m(e)
                })
              }
              return h
            }))
          let c = new Set(["string", "number", "integer", "boolean", "null"])
          function u(e, r, a, o = t.Correct) {
            let s,
              n = o === t.Correct ? i.operators.EQ : i.operators.NEQ
            switch (e) {
              case "null":
                return (0, i._)`${r} ${n} null`
              case "array":
                s = (0, i._)`Array.isArray(${r})`
                break
              case "object":
                s = (0, i._)`${r} && typeof ${r} == "object" && !Array.isArray(${r})`
                break
              case "integer":
                s = l((0, i._)`!(${r} % 1) && !isNaN(${r})`)
                break
              case "number":
                s = l()
                break
              default:
                return (0, i._)`typeof ${r} ${n} ${e}`
            }
            return o === t.Correct ? s : (0, i.not)(s)
            function l(e = i.nil) {
              return (0, i.and)((0, i._)`typeof ${r} == "number"`, e, a ? (0, i._)`isFinite(${r})` : i.nil)
            }
          }
          function d(e, t, r, a) {
            let o
            if (1 === e.length) return u(e[0], t, r, a)
            let s = (0, n.toHash)(e)
            if (s.array && s.object) {
              let e = (0, i._)`typeof ${t} != "object"`
              ;((o = s.null ? e : (0, i._)`!${t} || ${e}`), delete s.null, delete s.array, delete s.object)
            } else o = i.nil
            for (let e in (s.number && delete s.integer, s)) o = (0, i.and)(o, u(e, t, r, a))
            return o
          }
          ;((e.checkDataType = u), (e.checkDataTypes = d))
          let p = {
            message: ({ schema: e }) => `must be ${e}`,
            params: ({ schema: e, schemaValue: t }) =>
              "string" == typeof e ? (0, i._)`{type: ${e}}` : (0, i._)`{type: ${t}}`,
          }
          function m(e) {
            let t = (function (e) {
              let { gen: t, data: r, schema: a } = e,
                o = (0, n.schemaRefOrVal)(e, a, "type")
              return {
                gen: t,
                keyword: "type",
                data: r,
                schema: a.type,
                schemaCode: o,
                schemaValue: o,
                parentSchema: a,
                params: {},
                it: e,
              }
            })(e)
            ;(0, s.reportError)(t, p)
          }
          e.reportTypeError = m
        }),
        oq = P((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }), (e.assignDefaults = void 0))
          let t = oP(),
            r = o$()
          function a(e, a, o) {
            let { gen: s, compositeRule: i, data: n, opts: l } = e
            if (void 0 === o) return
            let c = (0, t._)`${n}${(0, t.getProperty)(a)}`
            if (i) return void (0, r.checkStrictMode)(e, `default is ignored for: ${c}`)
            let u = (0, t._)`${c} === undefined`
            ;("empty" === l.useDefaults && (u = (0, t._)`${u} || ${c} === null || ${c} === ""`),
              s.if(u, (0, t._)`${c} = ${(0, t.stringify)(o)}`))
          }
          e.assignDefaults = function (e, t) {
            let { properties: r, items: o } = e.schema
            if ("object" === t && r) for (let t in r) a(e, t, r[t].default)
            else "array" === t && Array.isArray(o) && o.forEach((t, r) => a(e, r, t.default))
          }
        }),
        oE = P((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.validateUnion =
              e.validateArray =
              e.usePattern =
              e.callValidateCode =
              e.schemaProperties =
              e.allSchemaProperties =
              e.noPropertyInData =
              e.propertyInData =
              e.isOwnProperty =
              e.hasPropFunc =
              e.reportMissingProp =
              e.checkMissingProp =
              e.checkReportMissingProp =
                void 0))
          let t = oP(),
            r = o$(),
            a = oj(),
            o = o$()
          function s(e) {
            return e.scopeValue("func", {
              ref: Object.prototype.hasOwnProperty,
              code: (0, t._)`Object.prototype.hasOwnProperty`,
            })
          }
          function i(e, r, a) {
            return (0, t._)`${s(e)}.call(${r}, ${a})`
          }
          function n(e, r, a, o) {
            let s = (0, t._)`${r}${(0, t.getProperty)(a)} === undefined`
            return o ? (0, t.or)(s, (0, t.not)(i(e, r, a))) : s
          }
          function l(e) {
            return e ? Object.keys(e).filter((e) => "__proto__" !== e) : []
          }
          ;((e.checkReportMissingProp = function (e, r) {
            let { gen: a, data: o, it: s } = e
            a.if(n(a, o, r, s.opts.ownProperties), () => {
              ;(e.setParams({ missingProperty: (0, t._)`${r}` }, !0), e.error())
            })
          }),
            (e.checkMissingProp = function ({ gen: e, data: r, it: { opts: a } }, o, s) {
              return (0, t.or)(...o.map((o) => (0, t.and)(n(e, r, o, a.ownProperties), (0, t._)`${s} = ${o}`)))
            }),
            (e.reportMissingProp = function (e, t) {
              ;(e.setParams({ missingProperty: t }, !0), e.error())
            }),
            (e.hasPropFunc = s),
            (e.isOwnProperty = i),
            (e.propertyInData = function (e, r, a, o) {
              let s = (0, t._)`${r}${(0, t.getProperty)(a)} !== undefined`
              return o ? (0, t._)`${s} && ${i(e, r, a)}` : s
            }),
            (e.noPropertyInData = n),
            (e.allSchemaProperties = l),
            (e.schemaProperties = function (e, t) {
              return l(t).filter((a) => !(0, r.alwaysValidSchema)(e, t[a]))
            }),
            (e.callValidateCode = function (
              { schemaCode: e, data: r, it: { gen: o, topSchemaRef: s, schemaPath: i, errorPath: n }, it: l },
              c,
              u,
              d,
            ) {
              let p = d ? (0, t._)`${e}, ${r}, ${s}${i}` : r,
                m = [
                  [a.default.instancePath, (0, t.strConcat)(a.default.instancePath, n)],
                  [a.default.parentData, l.parentData],
                  [a.default.parentDataProperty, l.parentDataProperty],
                  [a.default.rootData, a.default.rootData],
                ]
              l.opts.dynamicRef && m.push([a.default.dynamicAnchors, a.default.dynamicAnchors])
              let h = (0, t._)`${p}, ${o.object(...m)}`
              return u !== t.nil ? (0, t._)`${c}.call(${u}, ${h})` : (0, t._)`${c}(${h})`
            }))
          let c = (0, t._)`new RegExp`
          ;((e.usePattern = function ({ gen: e, it: { opts: r } }, a) {
            let s = r.unicodeRegExp ? "u" : "",
              { regExp: i } = r.code,
              n = i(a, s)
            return e.scopeValue("pattern", {
              key: n.toString(),
              ref: n,
              code: (0, t._)`${"new RegExp" === i.code ? c : (0, o.useFunc)(e, i)}(${a}, ${s})`,
            })
          }),
            (e.validateArray = function (e) {
              let { gen: a, data: o, keyword: s, it: i } = e,
                n = a.name("valid")
              if (i.allErrors) {
                let e = a.let("valid", !0)
                return (l(() => a.assign(e, !1)), e)
              }
              return (a.var(n, !0), l(() => a.break()), n)
              function l(i) {
                let l = a.const("len", (0, t._)`${o}.length`)
                a.forRange("i", 0, l, (o) => {
                  ;(e.subschema({ keyword: s, dataProp: o, dataPropType: r.Type.Num }, n), a.if((0, t.not)(n), i))
                })
              }
            }),
            (e.validateUnion = function (e) {
              let { gen: a, schema: o, keyword: s, it: i } = e
              if (!Array.isArray(o)) throw Error("ajv implementation error")
              if (o.some((e) => (0, r.alwaysValidSchema)(i, e)) && !i.opts.unevaluated) return
              let n = a.let("valid", !1),
                l = a.name("_valid")
              ;(a.block(() =>
                o.forEach((r, o) => {
                  let i = e.subschema({ keyword: s, schemaProp: o, compositeRule: !0 }, l)
                  ;(a.assign(n, (0, t._)`${n} || ${l}`), e.mergeValidEvaluated(i, l) || a.if((0, t.not)(n)))
                }),
              ),
                e.result(
                  n,
                  () => e.reset(),
                  () => e.error(!0),
                ))
            }))
        }),
        oY = P((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.validateKeywordUsage = e.validSchemaType = e.funcKeywordCode = e.macroKeywordCode = void 0))
          let t = oP(),
            r = oj(),
            a = oE(),
            o = oR()
          function s(e) {
            let { gen: r, data: a, it: o } = e
            r.if(o.parentData, () => r.assign(a, (0, t._)`${o.parentData}[${o.parentDataProperty}]`))
          }
          function i(e, r, a) {
            if (void 0 === a) throw Error(`keyword "${r}" failed to compile`)
            return e.scopeValue("keyword", "function" == typeof a ? { ref: a } : { ref: a, code: (0, t.stringify)(a) })
          }
          ;((e.macroKeywordCode = function (e, r) {
            let { gen: a, keyword: o, schema: s, parentSchema: n, it: l } = e,
              c = r.macro.call(l.self, s, n, l),
              u = i(a, o, c)
            !1 !== l.opts.validateSchema && l.self.validateSchema(c, !0)
            let d = a.name("valid")
            ;(e.subschema(
              {
                schema: c,
                schemaPath: t.nil,
                errSchemaPath: `${l.errSchemaPath}/${o}`,
                topSchemaRef: u,
                compositeRule: !0,
              },
              d,
            ),
              e.pass(d, () => e.error(!0)))
          }),
            (e.funcKeywordCode = function (e, n) {
              var l
              let { gen: c, keyword: u, schema: d, parentSchema: p, $data: m, it: h } = e
              !(function ({ schemaEnv: e }, t) {
                if (t.async && !e.$async) throw Error("async keyword in sync schema")
              })(h, n)
              let f = i(c, u, !m && n.compile ? n.compile.call(h.self, d, p, h) : n.validate),
                g = c.let("valid")
              function y(o = n.async ? (0, t._)`await ` : t.nil) {
                let s = h.opts.passContext ? r.default.this : r.default.self,
                  i = !(("compile" in n && !m) || !1 === n.schema)
                c.assign(g, (0, t._)`${o}${(0, a.callValidateCode)(e, f, s, i)}`, n.modifying)
              }
              function v(e) {
                var r
                c.if((0, t.not)(null != (r = n.valid) ? r : g), e)
              }
              ;(e.block$data(g, function () {
                if (!1 === n.errors) (y(), n.modifying && s(e), v(() => e.error()))
                else {
                  let a,
                    i,
                    l = n.async
                      ? ((a = c.let("ruleErrs", null)),
                        c.try(
                          () => y((0, t._)`await `),
                          (e) =>
                            c.assign(g, !1).if(
                              (0, t._)`${e} instanceof ${h.ValidationError}`,
                              () => c.assign(a, (0, t._)`${e}.errors`),
                              () => c.throw(e),
                            ),
                        ),
                        a)
                      : ((i = (0, t._)`${f}.errors`), c.assign(i, null), y(t.nil), i)
                  ;(n.modifying && s(e),
                    v(() =>
                      (function (e, a) {
                        let { gen: s } = e
                        s.if(
                          (0, t._)`Array.isArray(${a})`,
                          () => {
                            ;(s
                              .assign(
                                r.default.vErrors,
                                (0, t._)`${r.default.vErrors} === null ? ${a} : ${r.default.vErrors}.concat(${a})`,
                              )
                              .assign(r.default.errors, (0, t._)`${r.default.vErrors}.length`),
                              (0, o.extendErrors)(e))
                          },
                          () => e.error(),
                        )
                      })(e, l),
                    ))
                }
              }),
                e.ok(null != (l = n.valid) ? l : g))
            }),
            (e.validSchemaType = function (e, t, r = !1) {
              return (
                !t.length ||
                t.some((t) =>
                  "array" === t
                    ? Array.isArray(e)
                    : "object" === t
                      ? e && "object" == typeof e && !Array.isArray(e)
                      : typeof e == t || (r && void 0 === e),
                )
              )
            }),
            (e.validateKeywordUsage = function ({ schema: e, opts: t, self: r, errSchemaPath: a }, o, s) {
              if (Array.isArray(o.keyword) ? !o.keyword.includes(s) : o.keyword !== s)
                throw Error("ajv implementation error")
              let i = o.dependencies
              if (null == i ? void 0 : i.some((t) => !Object.prototype.hasOwnProperty.call(e, t)))
                throw Error(`parent schema must have dependencies of ${s}: ${i.join(",")}`)
              if (o.validateSchema && !o.validateSchema(e[s])) {
                let e = `keyword "${s}" value is invalid at path "${a}": ` + r.errorsText(o.validateSchema.errors)
                if ("log" === t.validateSchema) r.logger.error(e)
                else throw Error(e)
              }
            }))
        }),
        oT = P((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.extendSubschemaMode = e.extendSubschemaData = e.getSubschema = void 0))
          let t = oP(),
            r = o$()
          ;((e.getSubschema = function (
            e,
            { keyword: a, schemaProp: o, schema: s, schemaPath: i, errSchemaPath: n, topSchemaRef: l },
          ) {
            if (void 0 !== a && void 0 !== s) throw Error('both "keyword" and "schema" passed, only one allowed')
            if (void 0 !== a) {
              let s = e.schema[a]
              return void 0 === o
                ? {
                    schema: s,
                    schemaPath: (0, t._)`${e.schemaPath}${(0, t.getProperty)(a)}`,
                    errSchemaPath: `${e.errSchemaPath}/${a}`,
                  }
                : {
                    schema: s[o],
                    schemaPath: (0, t._)`${e.schemaPath}${(0, t.getProperty)(a)}${(0, t.getProperty)(o)}`,
                    errSchemaPath: `${e.errSchemaPath}/${a}/${(0, r.escapeFragment)(o)}`,
                  }
            }
            if (void 0 !== s) {
              if (void 0 === i || void 0 === n || void 0 === l)
                throw Error('"schemaPath", "errSchemaPath" and "topSchemaRef" are required with "schema"')
              return { schema: s, schemaPath: i, topSchemaRef: l, errSchemaPath: n }
            }
            throw Error('either "keyword" or "schema" must be passed')
          }),
            (e.extendSubschemaData = function (
              e,
              a,
              { dataProp: o, dataPropType: s, data: i, dataTypes: n, propertyName: l },
            ) {
              if (void 0 !== i && void 0 !== o) throw Error('both "data" and "dataProp" passed, only one allowed')
              let { gen: c } = a
              if (void 0 !== o) {
                let { errorPath: i, dataPathArr: n, opts: l } = a
                ;(u(c.let("data", (0, t._)`${a.data}${(0, t.getProperty)(o)}`, !0)),
                  (e.errorPath = (0, t.str)`${i}${(0, r.getErrorPath)(o, s, l.jsPropertySyntax)}`),
                  (e.parentDataProperty = (0, t._)`${o}`),
                  (e.dataPathArr = [...n, e.parentDataProperty]))
              }
              function u(t) {
                ;((e.data = t),
                  (e.dataLevel = a.dataLevel + 1),
                  (e.dataTypes = []),
                  (a.definedProperties = new Set()),
                  (e.parentData = a.data),
                  (e.dataNames = [...a.dataNames, t]))
              }
              ;(void 0 !== i &&
                (u(i instanceof t.Name ? i : c.let("data", i, !0)), void 0 !== l && (e.propertyName = l)),
                n && (e.dataTypes = n))
            }),
            (e.extendSubschemaMode = function (
              e,
              { jtdDiscriminator: t, jtdMetadata: r, compositeRule: a, createErrors: o, allErrors: s },
            ) {
              ;(void 0 !== a && (e.compositeRule = a),
                void 0 !== o && (e.createErrors = o),
                void 0 !== s && (e.allErrors = s),
                (e.jtdDiscriminator = t),
                (e.jtdMetadata = r))
            }))
        }),
        oO = P((e, t) => {
          t.exports = function e(t, r) {
            if (t === r) return !0
            if (t && r && "object" == typeof t && "object" == typeof r) {
              if (t.constructor !== r.constructor) return !1
              if (Array.isArray(t)) {
                if ((a = t.length) != r.length) return !1
                for (o = a; 0 != o--;) if (!e(t[o], r[o])) return !1
                return !0
              }
              if (t.constructor === RegExp) return t.source === r.source && t.flags === r.flags
              if (t.valueOf !== Object.prototype.valueOf) return t.valueOf() === r.valueOf()
              if (t.toString !== Object.prototype.toString) return t.toString() === r.toString()
              if ((a = (s = Object.keys(t)).length) !== Object.keys(r).length) return !1
              for (o = a; 0 != o--;) if (!Object.prototype.hasOwnProperty.call(r, s[o])) return !1
              for (o = a; 0 != o--;) {
                var a,
                  o,
                  s,
                  i = s[o]
                if (!e(t[i], r[i])) return !1
              }
              return !0
            }
            return t != t && r != r
          }
        }),
        ox = P((e, t) => {
          var r = (t.exports = function (e, t, a) {
            "function" == typeof t && ((a = t), (t = {}))
            var o = "function" == typeof (a = t.cb || a) ? a : a.pre || function () {}
            !(function e(t, a, o, s, i, n, l, c, u, d) {
              if (s && "object" == typeof s && !Array.isArray(s)) {
                for (var p in (a(s, i, n, l, c, u, d), s)) {
                  var m = s[p]
                  if (Array.isArray(m)) {
                    if (p in r.arrayKeywords)
                      for (var h = 0; h < m.length; h++) e(t, a, o, m[h], i + "/" + p + "/" + h, n, i, p, s, h)
                  } else if (p in r.propsKeywords) {
                    if (m && "object" == typeof m)
                      for (var f in m)
                        e(t, a, o, m[f], i + "/" + p + "/" + f.replace(/~/g, "~0").replace(/\//g, "~1"), n, i, p, s, f)
                  } else
                    (p in r.keywords || (t.allKeys && !(p in r.skipKeywords))) && e(t, a, o, m, i + "/" + p, n, i, p, s)
                }
                o(s, i, n, l, c, u, d)
              }
            })(t, o, a.post || function () {}, e, "", e)
          })
          ;((r.keywords = {
            additionalItems: !0,
            items: !0,
            contains: !0,
            additionalProperties: !0,
            propertyNames: !0,
            not: !0,
            if: !0,
            then: !0,
            else: !0,
          }),
            (r.arrayKeywords = { items: !0, allOf: !0, anyOf: !0, oneOf: !0 }),
            (r.propsKeywords = { $defs: !0, definitions: !0, properties: !0, patternProperties: !0, dependencies: !0 }),
            (r.skipKeywords = {
              default: !0,
              enum: !0,
              const: !0,
              required: !0,
              maximum: !0,
              minimum: !0,
              exclusiveMaximum: !0,
              exclusiveMinimum: !0,
              multipleOf: !0,
              maxLength: !0,
              minLength: !0,
              pattern: !0,
              format: !0,
              maxItems: !0,
              minItems: !0,
              uniqueItems: !0,
              maxProperties: !0,
              minProperties: !0,
            }))
        }),
        oM = P((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.getSchemaRefs = e.resolveUrl = e.normalizeId = e._getFullPath = e.getFullPath = e.inlineRef = void 0))
          let t = o$(),
            r = oO(),
            a = ox(),
            o = new Set([
              "type",
              "format",
              "pattern",
              "maxLength",
              "minLength",
              "maxProperties",
              "minProperties",
              "maxItems",
              "minItems",
              "maximum",
              "minimum",
              "uniqueItems",
              "multipleOf",
              "required",
              "enum",
              "const",
            ])
          e.inlineRef = function (e, r = !0) {
            return (
              "boolean" == typeof e ||
              (!0 === r
                ? !(function e(t) {
                    for (let r in t) {
                      if (s.has(r)) return !0
                      let a = t[r]
                      if ((Array.isArray(a) && a.some(e)) || ("object" == typeof a && e(a))) return !0
                    }
                    return !1
                  })(e)
                : !!r &&
                  (function e(r) {
                    let a = 0
                    for (let s in r)
                      if (
                        "$ref" === s ||
                        (a++,
                        !o.has(s) &&
                          ("object" == typeof r[s] && (0, t.eachItem)(r[s], (t) => (a += e(t))), 1 / 0 === a))
                      )
                        return 1 / 0
                    return a
                  })(e) <= r)
            )
          }
          let s = new Set(["$ref", "$recursiveRef", "$recursiveAnchor", "$dynamicRef", "$dynamicAnchor"])
          function i(e, t = "", r) {
            return (!1 !== r && (t = c(t)), n(e, e.parse(t)))
          }
          function n(e, t) {
            return e.serialize(t).split("#")[0] + "#"
          }
          ;((e.getFullPath = i), (e._getFullPath = n))
          let l = /#\/?$/
          function c(e) {
            return e ? e.replace(l, "") : ""
          }
          ;((e.normalizeId = c),
            (e.resolveUrl = function (e, t, r) {
              return ((r = c(r)), e.resolve(t, r))
            }))
          let u = /^[a-z_][-a-z0-9._]*$/i
          e.getSchemaRefs = function (e, t) {
            if ("boolean" == typeof e) return {}
            let { schemaId: o, uriResolver: s } = this.opts,
              n = c(e[o] || t),
              l = { "": n },
              d = i(s, n, !1),
              p = {},
              m = new Set()
            return (
              a(e, { allKeys: !0 }, (e, t, r, a) => {
                if (void 0 === a) return
                let s = d + t,
                  i = l[a]
                function n(t) {
                  let r = this.opts.uriResolver.resolve
                  if (((t = c(i ? r(i, t) : t)), m.has(t))) throw f(t)
                  m.add(t)
                  let a = this.refs[t]
                  return (
                    "string" == typeof a && (a = this.refs[a]),
                    "object" == typeof a
                      ? h(e, a.schema, t)
                      : t !== c(s) && ("#" === t[0] ? (h(e, p[t], t), (p[t] = e)) : (this.refs[t] = s)),
                    t
                  )
                }
                function g(e) {
                  if ("string" == typeof e) {
                    if (!u.test(e)) throw Error(`invalid anchor "${e}"`)
                    n.call(this, `#${e}`)
                  }
                }
                ;("string" == typeof e[o] && (i = n.call(this, e[o])),
                  g.call(this, e.$anchor),
                  g.call(this, e.$dynamicAnchor),
                  (l[t] = i))
              }),
              p
            )
            function h(e, t, a) {
              if (void 0 !== t && !r(e, t)) throw f(a)
            }
            function f(e) {
              return Error(`reference "${e}" resolves to more than one schema`)
            }
          }
        }),
        oN = P((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.getData = e.KeywordCxt = e.validateFunctionCode = void 0))
          let t = ow(),
            r = oC(),
            a = oI(),
            o = oC(),
            s = oq(),
            i = oY(),
            n = oT(),
            l = oP(),
            c = oj(),
            u = oM(),
            d = o$(),
            p = oR()
          function m({ gen: e, validateName: t, schema: r, schemaEnv: a, opts: o }, s) {
            var i
            o.code.es5
              ? e.func(t, (0, l._)`${c.default.data}, ${c.default.valCxt}`, a.$async, () => {
                  var t, a
                  ;(e.code((0, l._)`"use strict"; ${h(r, o)}`),
                    (t = e),
                    (a = o),
                    t.if(
                      c.default.valCxt,
                      () => {
                        ;(t.var(c.default.instancePath, (0, l._)`${c.default.valCxt}.${c.default.instancePath}`),
                          t.var(c.default.parentData, (0, l._)`${c.default.valCxt}.${c.default.parentData}`),
                          t.var(
                            c.default.parentDataProperty,
                            (0, l._)`${c.default.valCxt}.${c.default.parentDataProperty}`,
                          ),
                          t.var(c.default.rootData, (0, l._)`${c.default.valCxt}.${c.default.rootData}`),
                          a.dynamicRef &&
                            t.var(c.default.dynamicAnchors, (0, l._)`${c.default.valCxt}.${c.default.dynamicAnchors}`))
                      },
                      () => {
                        ;(t.var(c.default.instancePath, (0, l._)`""`),
                          t.var(c.default.parentData, (0, l._)`undefined`),
                          t.var(c.default.parentDataProperty, (0, l._)`undefined`),
                          t.var(c.default.rootData, c.default.data),
                          a.dynamicRef && t.var(c.default.dynamicAnchors, (0, l._)`{}`))
                      },
                    ),
                    e.code(s))
                })
              : e.func(
                  t,
                  (0,
                  l._)`${c.default.data}, ${((i = o), (0, l._)`{${c.default.instancePath}="", ${c.default.parentData}, ${c.default.parentDataProperty}, ${c.default.rootData}=${c.default.data}${i.dynamicRef ? (0, l._)`, ${c.default.dynamicAnchors}={}` : l.nil}}={}`)}`,
                  a.$async,
                  () => e.code(h(r, o)).code(s),
                )
          }
          function h(e, t) {
            let r = "object" == typeof e && e[t.schemaId]
            return r && (t.code.source || t.code.process) ? (0, l._)`/*# sourceURL=${r} */` : l.nil
          }
          function f({ schema: e, self: t }) {
            if ("boolean" == typeof e) return !e
            for (let r in e) if (t.RULES.all[r]) return !0
            return !1
          }
          function g(e) {
            return "boolean" != typeof e.schema
          }
          function y(e) {
            ;((0, d.checkUnknownRules)(e),
              (function (e) {
                let { schema: t, errSchemaPath: r, opts: a, self: o } = e
                t.$ref &&
                  a.ignoreKeywordsWithRef &&
                  (0, d.schemaHasRulesButRef)(t, o.RULES) &&
                  o.logger.warn(`$ref: keywords ignored in schema at path "${r}"`)
              })(e))
          }
          function v(e, t) {
            if (e.opts.jtd) return S(e, [], !1, t)
            let a = (0, r.getSchemaTypes)(e.schema)
            S(e, a, !(0, r.coerceAndCheckDataType)(e, a), t)
          }
          function _({ gen: e, schemaEnv: t, schema: r, errSchemaPath: a, opts: o }) {
            let s = r.$comment
            if (!0 === o.$comment) e.code((0, l._)`${c.default.self}.logger.log(${s})`)
            else if ("function" == typeof o.$comment) {
              let r = (0, l.str)`${a}/$comment`,
                o = e.scopeValue("root", { ref: t.root })
              e.code((0, l._)`${c.default.self}.opts.$comment(${s}, ${r}, ${o}.schema)`)
            }
          }
          function S(e, t, r, s) {
            var i, n, u, p
            let { gen: m, schema: h, data: f, allErrors: g, opts: y, self: v } = e,
              { RULES: _ } = v
            if (h.$ref && (y.ignoreKeywordsWithRef || !(0, d.schemaHasRulesButRef)(h, _)))
              return void m.block(() => R(e, "$ref", _.all.$ref.definition))
            function S(i) {
              ;(0, a.shouldUseGroup)(h, i) &&
                (i.type
                  ? (m.if((0, o.checkDataType)(i.type, f, y.strictNumbers)),
                    b(e, i),
                    1 === t.length && t[0] === i.type && r && (m.else(), (0, o.reportTypeError)(e)),
                    m.endIf())
                  : b(e, i),
                g || m.if((0, l._)`${c.default.errors} === ${s || 0}`))
            }
            ;(y.jtd ||
              ((i = e),
              (n = t),
              !i.schemaEnv.meta &&
                i.opts.strictTypes &&
                ((function (e, t) {
                  if (t.length) {
                    if (!e.dataTypes.length) {
                      e.dataTypes = t
                      return
                    }
                    ;(t.forEach((t) => {
                      P(e.dataTypes, t) || $(e, `type "${t}" not allowed by context "${e.dataTypes.join(",")}"`)
                    }),
                      (function (e, t) {
                        let r = []
                        for (let a of e.dataTypes)
                          P(t, a) ? r.push(a) : t.includes("integer") && "number" === a && r.push("integer")
                        e.dataTypes = r
                      })(e, t))
                  }
                })(i, n),
                i.opts.allowUnionTypes ||
                  ((u = i),
                  (p = n).length > 1 &&
                    !(2 === p.length && p.includes("null")) &&
                    $(u, "use allowUnionTypes to allow union type keyword")),
                (function (e, t) {
                  let r = e.self.RULES.all
                  for (let o in r) {
                    let s = r[o]
                    if ("object" == typeof s && (0, a.shouldUseRule)(e.schema, s)) {
                      let { type: r } = s.definition
                      r.length &&
                        !r.some((e) => {
                          var r, a
                          return ((r = t), (a = e), r.includes(a) || ("number" === a && r.includes("integer")))
                        }) &&
                        $(e, `missing type "${r.join(",")}" for keyword "${o}"`)
                    }
                  }
                })(i, i.dataTypes))),
              m.block(() => {
                for (let e of _.rules) S(e)
                S(_.post)
              }))
          }
          function b(e, t) {
            let {
              gen: r,
              schema: o,
              opts: { useDefaults: i },
            } = e
            ;(i && (0, s.assignDefaults)(e, t.type),
              r.block(() => {
                for (let r of t.rules) (0, a.shouldUseRule)(o, r) && R(e, r.keyword, r.definition, t.type)
              }))
          }
          function P(e, t) {
            return e.includes(t) || ("integer" === t && e.includes("number"))
          }
          function $(e, t) {
            let r = e.schemaEnv.baseId + e.errSchemaPath
            ;((t += ` at "${r}" (strictTypes)`), (0, d.checkStrictMode)(e, t, e.opts.strictTypes))
          }
          e.validateFunctionCode = function (e) {
            g(e) && (y(e), f(e))
              ? (function (e) {
                  let { schema: t, opts: r, gen: a } = e
                  m(e, () => {
                    ;(r.$comment && t.$comment && _(e),
                      (function (e) {
                        let { schema: t, opts: r } = e
                        void 0 !== t.default &&
                          r.useDefaults &&
                          r.strictSchema &&
                          (0, d.checkStrictMode)(e, "default is ignored in the schema root")
                      })(e),
                      a.let(c.default.vErrors, null),
                      a.let(c.default.errors, 0),
                      r.unevaluated &&
                        (function (e) {
                          let { gen: t, validateName: r } = e
                          ;((e.evaluated = t.const("evaluated", (0, l._)`${r}.evaluated`)),
                            t.if((0, l._)`${e.evaluated}.dynamicProps`, () =>
                              t.assign((0, l._)`${e.evaluated}.props`, (0, l._)`undefined`),
                            ),
                            t.if((0, l._)`${e.evaluated}.dynamicItems`, () =>
                              t.assign((0, l._)`${e.evaluated}.items`, (0, l._)`undefined`),
                            ))
                        })(e),
                      v(e),
                      (function (e) {
                        let { gen: t, schemaEnv: r, validateName: a, ValidationError: o, opts: s } = e
                        r.$async
                          ? t.if(
                              (0, l._)`${c.default.errors} === 0`,
                              () => t.return(c.default.data),
                              () => t.throw((0, l._)`new ${o}(${c.default.vErrors})`),
                            )
                          : (t.assign((0, l._)`${a}.errors`, c.default.vErrors),
                            s.unevaluated &&
                              (function ({ gen: e, evaluated: t, props: r, items: a }) {
                                ;(r instanceof l.Name && e.assign((0, l._)`${t}.props`, r),
                                  a instanceof l.Name && e.assign((0, l._)`${t}.items`, a))
                              })(e),
                            t.return((0, l._)`${c.default.errors} === 0`))
                      })(e))
                  })
                })(e)
              : m(e, () => (0, t.topBoolOrEmptySchema)(e))
          }
          var j = class {
            constructor(e, t, r) {
              if (
                ((0, i.validateKeywordUsage)(e, t, r),
                (this.gen = e.gen),
                (this.allErrors = e.allErrors),
                (this.keyword = r),
                (this.data = e.data),
                (this.schema = e.schema[r]),
                (this.$data = t.$data && e.opts.$data && this.schema && this.schema.$data),
                (this.schemaValue = (0, d.schemaRefOrVal)(e, this.schema, r, this.$data)),
                (this.schemaType = t.schemaType),
                (this.parentSchema = e.schema),
                (this.params = {}),
                (this.it = e),
                (this.def = t),
                this.$data)
              )
                this.schemaCode = e.gen.const("vSchema", I(this.$data, e))
              else if (
                ((this.schemaCode = this.schemaValue),
                !(0, i.validSchemaType)(this.schema, t.schemaType, t.allowUndefined))
              )
                throw Error(`${r} value must be ${JSON.stringify(t.schemaType)}`)
              ;("code" in t ? t.trackErrors : !1 !== t.errors) &&
                (this.errsCount = e.gen.const("_errs", c.default.errors))
            }
            result(e, t, r) {
              this.failResult((0, l.not)(e), t, r)
            }
            failResult(e, t, r) {
              ;(this.gen.if(e),
                r ? r() : this.error(),
                t
                  ? (this.gen.else(), t(), this.allErrors && this.gen.endIf())
                  : this.allErrors
                    ? this.gen.endIf()
                    : this.gen.else())
            }
            pass(e, t) {
              this.failResult((0, l.not)(e), void 0, t)
            }
            fail(e) {
              if (void 0 === e) {
                ;(this.error(), this.allErrors || this.gen.if(!1))
                return
              }
              ;(this.gen.if(e), this.error(), this.allErrors ? this.gen.endIf() : this.gen.else())
            }
            fail$data(e) {
              if (!this.$data) return this.fail(e)
              let { schemaCode: t } = this
              this.fail((0, l._)`${t} !== undefined && (${(0, l.or)(this.invalid$data(), e)})`)
            }
            error(e, t, r) {
              if (t) {
                ;(this.setParams(t), this._error(e, r), this.setParams({}))
                return
              }
              this._error(e, r)
            }
            _error(e, t) {
              ;(e ? p.reportExtraError : p.reportError)(this, this.def.error, t)
            }
            $dataError() {
              ;(0, p.reportError)(this, this.def.$dataError || p.keyword$DataError)
            }
            reset() {
              if (void 0 === this.errsCount) throw Error('add "trackErrors" to keyword definition')
              ;(0, p.resetErrorsCount)(this.gen, this.errsCount)
            }
            ok(e) {
              this.allErrors || this.gen.if(e)
            }
            setParams(e, t) {
              t ? Object.assign(this.params, e) : (this.params = e)
            }
            block$data(e, t, r = l.nil) {
              this.gen.block(() => {
                ;(this.check$data(e, r), t())
              })
            }
            check$data(e = l.nil, t = l.nil) {
              if (!this.$data) return
              let { gen: r, schemaCode: a, schemaType: o, def: s } = this
              ;(r.if((0, l.or)((0, l._)`${a} === undefined`, t)),
                e !== l.nil && r.assign(e, !0),
                (o.length || s.validateSchema) &&
                  (r.elseIf(this.invalid$data()), this.$dataError(), e !== l.nil && r.assign(e, !1)),
                r.else())
            }
            invalid$data() {
              let { gen: e, schemaCode: t, schemaType: r, def: a, it: s } = this
              return (0, l.or)(
                (function () {
                  if (r.length) {
                    if (!(t instanceof l.Name)) throw Error("ajv implementation error")
                    let e = Array.isArray(r) ? r : [r]
                    return (0, l._)`${(0, o.checkDataTypes)(e, t, s.opts.strictNumbers, o.DataType.Wrong)}`
                  }
                  return l.nil
                })(),
                (function () {
                  if (a.validateSchema) {
                    let r = e.scopeValue("validate$data", { ref: a.validateSchema })
                    return (0, l._)`!${r}(${t})`
                  }
                  return l.nil
                })(),
              )
            }
            subschema(e, r) {
              let a = (0, n.getSubschema)(this.it, e)
              ;((0, n.extendSubschemaData)(a, this.it, e), (0, n.extendSubschemaMode)(a, e))
              let o = { ...this.it, ...a, items: void 0, props: void 0 }
              return (
                !(function (e, r) {
                  if (g(e) && (y(e), f(e)))
                    return (function (e, t) {
                      var r
                      let a,
                        { schema: o, gen: s, opts: i } = e
                      ;(i.$comment && o.$comment && _(e),
                        (a = (r = e).schema[r.opts.schemaId]) &&
                          (r.baseId = (0, u.resolveUrl)(r.opts.uriResolver, r.baseId, a)),
                        (function (e) {
                          if (e.schema.$async && !e.schemaEnv.$async) throw Error("async schema in sync schema")
                        })(e))
                      let n = s.const("_errs", c.default.errors)
                      ;(v(e, n), s.var(t, (0, l._)`${n} === ${c.default.errors}`))
                    })(e, r)
                  ;(0, t.boolOrEmptySchema)(e, r)
                })(o, r),
                o
              )
            }
            mergeEvaluated(e, t) {
              let { it: r, gen: a } = this
              r.opts.unevaluated &&
                (!0 !== r.props && void 0 !== e.props && (r.props = d.mergeEvaluated.props(a, e.props, r.props, t)),
                !0 !== r.items && void 0 !== e.items && (r.items = d.mergeEvaluated.items(a, e.items, r.items, t)))
            }
            mergeValidEvaluated(e, t) {
              let { it: r, gen: a } = this
              if (r.opts.unevaluated && (!0 !== r.props || !0 !== r.items))
                return (a.if(t, () => this.mergeEvaluated(e, l.Name)), !0)
            }
          }
          function R(e, t, r, a) {
            let o = new j(e, r, t)
            "code" in r
              ? r.code(o, a)
              : o.$data && r.validate
                ? (0, i.funcKeywordCode)(o, r)
                : "macro" in r
                  ? (0, i.macroKeywordCode)(o, r)
                  : (r.compile || r.validate) && (0, i.funcKeywordCode)(o, r)
          }
          e.KeywordCxt = j
          let w = /^\/(?:[^~]|~0|~1)*$/,
            k = /^([0-9]+)(#|\/(?:[^~]|~0|~1)*)?$/
          function I(e, { dataLevel: t, dataNames: r, dataPathArr: a }) {
            let o, s
            if ("" === e) return c.default.rootData
            if ("/" === e[0]) {
              if (!w.test(e)) throw Error(`Invalid JSON-pointer: ${e}`)
              ;((o = e), (s = c.default.rootData))
            } else {
              let i = k.exec(e)
              if (!i) throw Error(`Invalid JSON-pointer: ${e}`)
              let l = +i[1]
              if ("#" === (o = i[2])) {
                if (l >= t) throw Error(n("property/index", l))
                return a[t - l]
              }
              if (l > t) throw Error(n("data", l))
              if (((s = r[t - l]), !o)) return s
            }
            let i = s
            for (let e of o.split("/"))
              e &&
                ((s = (0, l._)`${s}${(0, l.getProperty)((0, d.unescapeJsonPointer)(e))}`), (i = (0, l._)`${i} && ${s}`))
            return i
            function n(e, r) {
              return `Cannot access ${e} ${r} levels up, current level is ${t}`
            }
          }
          e.getData = I
        }),
        oz = P((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.default = class extends Error {
              constructor(e) {
                ;(super("validation failed"), (this.errors = e), (this.ajv = this.validation = !0))
              }
            }))
        }),
        oL = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = oM()
          e.default = class extends Error {
            constructor(e, r, a, o) {
              ;(super(o || `can't resolve reference ${a} from id ${r}`),
                (this.missingRef = (0, t.resolveUrl)(e, r, a)),
                (this.missingSchema = (0, t.normalizeId)((0, t.getFullPath)(e, this.missingRef))))
            }
          }
        }),
        oA = P((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.resolveSchema = e.getCompilingSchema = e.resolveRef = e.compileSchema = e.SchemaEnv = void 0))
          let t = oP(),
            r = oz(),
            a = oj(),
            o = oM(),
            s = o$(),
            i = oN()
          var n = class {
            constructor(e) {
              var t
              let r
              ;((this.refs = {}),
                (this.dynamicAnchors = {}),
                "object" == typeof e.schema && (r = e.schema),
                (this.schema = e.schema),
                (this.schemaId = e.schemaId),
                (this.root = e.root || this),
                (this.baseId =
                  null != (t = e.baseId) ? t : (0, o.normalizeId)(null == r ? void 0 : r[e.schemaId || "$id"])),
                (this.schemaPath = e.schemaPath),
                (this.localRefs = e.localRefs),
                (this.meta = e.meta),
                (this.$async = null == r ? void 0 : r.$async),
                (this.refs = {}))
            }
          }
          function l(e) {
            let s,
              n,
              l = u.call(this, e)
            if (l) return l
            let c = (0, o.getFullPath)(this.opts.uriResolver, e.root.baseId),
              { es5: d, lines: p } = this.opts.code,
              { ownProperties: m } = this.opts,
              h = new t.CodeGen(this.scope, { es5: d, lines: p, ownProperties: m })
            e.$async &&
              (s = h.scopeValue("Error", {
                ref: r.default,
                code: (0, t._)`require("ajv/dist/runtime/validation_error").default`,
              }))
            let f = h.scopeName("validate")
            e.validateName = f
            let g = {
              gen: h,
              allErrors: this.opts.allErrors,
              data: a.default.data,
              parentData: a.default.parentData,
              parentDataProperty: a.default.parentDataProperty,
              dataNames: [a.default.data],
              dataPathArr: [t.nil],
              dataLevel: 0,
              dataTypes: [],
              definedProperties: new Set(),
              topSchemaRef: h.scopeValue(
                "schema",
                !0 === this.opts.code.source ? { ref: e.schema, code: (0, t.stringify)(e.schema) } : { ref: e.schema },
              ),
              validateName: f,
              ValidationError: s,
              schema: e.schema,
              schemaEnv: e,
              rootId: c,
              baseId: e.baseId || c,
              schemaPath: t.nil,
              errSchemaPath: e.schemaPath || (this.opts.jtd ? "" : "#"),
              errorPath: (0, t._)`""`,
              opts: this.opts,
              self: this,
            }
            try {
              ;(this._compilations.add(e), (0, i.validateFunctionCode)(g), h.optimize(this.opts.code.optimize))
              let r = h.toString()
              ;((n = `${h.scopeRefs(a.default.scope)}return ${r}`),
                this.opts.code.process && (n = this.opts.code.process(n, e)))
              let o = Function(`${a.default.self}`, `${a.default.scope}`, n)(this, this.scope.get())
              if (
                (this.scope.value(f, { ref: o }),
                (o.errors = null),
                (o.schema = e.schema),
                (o.schemaEnv = e),
                e.$async && (o.$async = !0),
                !0 === this.opts.code.source &&
                  (o.source = { validateName: f, validateCode: r, scopeValues: h._values }),
                this.opts.unevaluated)
              ) {
                let { props: e, items: r } = g
                ;((o.evaluated = {
                  props: e instanceof t.Name ? void 0 : e,
                  items: r instanceof t.Name ? void 0 : r,
                  dynamicProps: e instanceof t.Name,
                  dynamicItems: r instanceof t.Name,
                }),
                  o.source && (o.source.evaluated = (0, t.stringify)(o.evaluated)))
              }
              return ((e.validate = o), e)
            } catch (t) {
              throw (
                delete e.validate,
                delete e.validateName,
                n && this.logger.error("Error compiling schema, function code:", n),
                t
              )
            } finally {
              this._compilations.delete(e)
            }
          }
          function c(e) {
            return (0, o.inlineRef)(e.schema, this.opts.inlineRefs) ? e.schema : e.validate ? e : l.call(this, e)
          }
          function u(e) {
            for (let a of this._compilations) {
              var t, r
              if (((t = a), (r = e), t.schema === r.schema && t.root === r.root && t.baseId === r.baseId)) return a
            }
          }
          function d(e, t) {
            let r
            for (; "string" == typeof (r = this.refs[t]);) t = r
            return r || this.schemas[t] || p.call(this, e, t)
          }
          function p(e, t) {
            let r = this.opts.uriResolver.parse(t),
              a = (0, o._getFullPath)(this.opts.uriResolver, r),
              s = (0, o.getFullPath)(this.opts.uriResolver, e.baseId, void 0)
            if (Object.keys(e.schema).length > 0 && a === s) return h.call(this, r, e)
            let i = (0, o.normalizeId)(a),
              c = this.refs[i] || this.schemas[i]
            if ("string" == typeof c) {
              let t = p.call(this, e, c)
              if ("object" != typeof (null == t ? void 0 : t.schema)) return
              return h.call(this, r, t)
            }
            if ("object" == typeof (null == c ? void 0 : c.schema)) {
              if ((c.validate || l.call(this, c), i === (0, o.normalizeId)(t))) {
                let { schema: t } = c,
                  { schemaId: r } = this.opts,
                  a = t[r]
                return (
                  a && (s = (0, o.resolveUrl)(this.opts.uriResolver, s, a)),
                  new n({ schema: t, schemaId: r, root: e, baseId: s })
                )
              }
              return h.call(this, r, c)
            }
          }
          ;((e.SchemaEnv = n),
            (e.compileSchema = l),
            (e.resolveRef = function (e, t, r) {
              var a
              r = (0, o.resolveUrl)(this.opts.uriResolver, t, r)
              let s = e.refs[r]
              if (s) return s
              let i = d.call(this, e, r)
              if (void 0 === i) {
                let o = null == (a = e.localRefs) ? void 0 : a[r],
                  { schemaId: s } = this.opts
                o && (i = new n({ schema: o, schemaId: s, root: e, baseId: t }))
              }
              if (void 0 !== i) return (e.refs[r] = c.call(this, i))
            }),
            (e.getCompilingSchema = u),
            (e.resolveSchema = p))
          let m = new Set(["properties", "patternProperties", "enum", "dependencies", "definitions"])
          function h(e, { baseId: t, schema: r, root: a }) {
            var i
            let l
            if ((null == (i = e.fragment) ? void 0 : i[0]) !== "/") return
            for (let a of e.fragment.slice(1).split("/")) {
              if ("boolean" == typeof r) return
              let e = r[(0, s.unescapeFragment)(a)]
              if (void 0 === e) return
              let i = "object" == typeof (r = e) && r[this.opts.schemaId]
              !m.has(a) && i && (t = (0, o.resolveUrl)(this.opts.uriResolver, t, i))
            }
            if ("boolean" != typeof r && r.$ref && !(0, s.schemaHasRulesButRef)(r, this.RULES)) {
              let e = (0, o.resolveUrl)(this.opts.uriResolver, t, r.$ref)
              l = p.call(this, a, e)
            }
            let { schemaId: c } = this.opts
            if ((l = l || new n({ schema: r, schemaId: c, root: a, baseId: t })).schema !== l.root.schema) return l
          }
        }),
        oH = P((e, t) => {
          t.exports = {
            $id: "https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#",
            description: "Meta-schema for $data reference (JSON AnySchema extension proposal)",
            type: "object",
            required: ["$data"],
            properties: {
              $data: { type: "string", anyOf: [{ format: "relative-json-pointer" }, { format: "json-pointer" }] },
            },
            additionalProperties: !1,
          }
        }),
        oV = P((e, t) => {
          let r = RegExp.prototype.test.bind(/^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/iu),
            a = RegExp.prototype.test.bind(
              /^(?:(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]\d|\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]\d|\d)$/u,
            )
          function o(e) {
            let t = "",
              r = 0,
              a = 0
            for (a = 0; a < e.length; a++)
              if (48 !== (r = e[a].charCodeAt(0))) {
                if (!((r >= 48 && r <= 57) || (r >= 65 && r <= 70) || (r >= 97 && r <= 102))) return ""
                t += e[a]
                break
              }
            for (a += 1; a < e.length; a++) {
              if (!(((r = e[a].charCodeAt(0)) >= 48 && r <= 57) || (r >= 65 && r <= 70) || (r >= 97 && r <= 102)))
                return ""
              t += e[a]
            }
            return t
          }
          function s(e) {
            return ((e.length = 0), !0)
          }
          function i(e, t, r) {
            if (e.length) {
              let a = o(e)
              if ("" === a) return ((r.error = !0), !1)
              ;(t.push(a), (e.length = 0))
            }
            return !0
          }
          function n(e) {
            if (
              2 >
              (function (e) {
                let t = 0
                for (let r = 0; r < e.length; r++) ":" === e[r] && t++
                return t
              })(e)
            )
              return { host: e, isIPV6: !1 }
            let t = (function (e) {
              let t = 0,
                r = { error: !1, address: "", zone: "" },
                a = [],
                n = [],
                l = !1,
                c = !1,
                u = i
              for (let o = 0; o < e.length; o++) {
                let i = e[o]
                if ("[" !== i && "]" !== i)
                  if (":" === i) {
                    if ((!0 === l && (c = !0), !u(n, a, r))) break
                    if (++t > 7) {
                      r.error = !0
                      break
                    }
                    ;(o > 0 && ":" === e[o - 1] && (l = !0), a.push(":"))
                    continue
                  } else if ("%" === i) {
                    if (!u(n, a, r)) break
                    u = s
                  } else {
                    n.push(i)
                    continue
                  }
              }
              return (
                n.length && (u === s ? (r.zone = n.join("")) : c ? a.push(n.join("")) : a.push(o(n))),
                (r.address = a.join("")),
                r
              )
            })(e)
            if (t.error) return { host: e, isIPV6: !1 }
            {
              let e = t.address,
                r = t.address
              return (t.zone && ((e += "%" + t.zone), (r += "%25" + t.zone)), { host: e, isIPV6: !0, escapedHost: r })
            }
          }
          t.exports = {
            nonSimpleDomain: RegExp.prototype.test.bind(/[^!"$&'()*+,\-.;=_`a-z{}~]/u),
            recomposeAuthority: function (e) {
              let t = []
              if ((void 0 !== e.userinfo && (t.push(e.userinfo), t.push("@")), void 0 !== e.host)) {
                let r = unescape(e.host)
                if (!a(r)) {
                  let t = n(r)
                  r = !0 === t.isIPV6 ? `[${t.escapedHost}]` : e.host
                }
                t.push(r)
              }
              return (
                ("number" == typeof e.port || "string" == typeof e.port) && (t.push(":"), t.push(String(e.port))),
                t.length ? t.join("") : void 0
              )
            },
            normalizeComponentEncoding: function (e, t) {
              let r = !0 !== t ? escape : unescape
              return (
                void 0 !== e.scheme && (e.scheme = r(e.scheme)),
                void 0 !== e.userinfo && (e.userinfo = r(e.userinfo)),
                void 0 !== e.host && (e.host = r(e.host)),
                void 0 !== e.path && (e.path = r(e.path)),
                void 0 !== e.query && (e.query = r(e.query)),
                void 0 !== e.fragment && (e.fragment = r(e.fragment)),
                e
              )
            },
            removeDotSegments: function (e) {
              let t = e,
                r = [],
                a = -1,
                o = 0
              for (; (o = t.length);) {
                if (1 === o)
                  if ("." === t) break
                  else if ("/" === t) {
                    r.push("/")
                    break
                  } else {
                    r.push(t)
                    break
                  }
                if (2 === o) {
                  if ("." === t[0]) {
                    if ("." === t[1]) break
                    else if ("/" === t[1]) {
                      t = t.slice(2)
                      continue
                    }
                  } else if ("/" === t[0] && ("." === t[1] || "/" === t[1])) {
                    r.push("/")
                    break
                  }
                } else if (3 === o && "/.." === t) {
                  ;(0 !== r.length && r.pop(), r.push("/"))
                  break
                }
                if ("." === t[0]) {
                  if ("." === t[1]) {
                    if ("/" === t[2]) {
                      t = t.slice(3)
                      continue
                    }
                  } else if ("/" === t[1]) {
                    t = t.slice(2)
                    continue
                  }
                } else if ("/" === t[0] && "." === t[1]) {
                  if ("/" === t[2]) {
                    t = t.slice(2)
                    continue
                  } else if ("." === t[2] && "/" === t[3]) {
                    ;((t = t.slice(3)), 0 !== r.length && r.pop())
                    continue
                  }
                }
                if (-1 === (a = t.indexOf("/", 1))) {
                  r.push(t)
                  break
                }
                ;(r.push(t.slice(0, a)), (t = t.slice(a)))
              }
              return r.join("")
            },
            isIPv4: a,
            isUUID: r,
            normalizeIPv6: n,
            stringArrayToHexStripped: o,
          }
        }),
        oD = P((e, t) => {
          let { isUUID: r } = oV(),
            a = /([\da-z][\d\-a-z]{0,31}):((?:[\w!$'()*+,\-.:;=@]|%[\da-f]{2})+)/iu,
            o = ["http", "https", "ws", "wss", "urn", "urn:uuid"]
          function s(e) {
            return (
              !0 === e.secure ||
              (!1 !== e.secure &&
                !!e.scheme &&
                3 === e.scheme.length &&
                ("w" === e.scheme[0] || "W" === e.scheme[0]) &&
                ("s" === e.scheme[1] || "S" === e.scheme[1]) &&
                ("s" === e.scheme[2] || "S" === e.scheme[2]))
            )
          }
          function i(e) {
            return (e.host || (e.error = e.error || "HTTP URIs must have a host."), e)
          }
          function n(e) {
            let t = "https" === String(e.scheme).toLowerCase()
            return ((e.port === (t ? 443 : 80) || "" === e.port) && (e.port = void 0), e.path || (e.path = "/"), e)
          }
          let l = { scheme: "http", domainHost: !0, parse: i, serialize: n },
            c = { scheme: "https", domainHost: l.domainHost, parse: i, serialize: n },
            u = {
              scheme: "ws",
              domainHost: !0,
              parse: function (e) {
                return (
                  (e.secure = s(e)),
                  (e.resourceName = (e.path || "/") + (e.query ? "?" + e.query : "")),
                  (e.path = void 0),
                  (e.query = void 0),
                  e
                )
              },
              serialize: function (e) {
                if (
                  ((e.port === (s(e) ? 443 : 80) || "" === e.port) && (e.port = void 0),
                  "boolean" == typeof e.secure && ((e.scheme = e.secure ? "wss" : "ws"), (e.secure = void 0)),
                  e.resourceName)
                ) {
                  let [t, r] = e.resourceName.split("?")
                  ;((e.path = t && "/" !== t ? t : void 0), (e.query = r), (e.resourceName = void 0))
                }
                return ((e.fragment = void 0), e)
              },
            },
            d = { scheme: "wss", domainHost: u.domainHost, parse: u.parse, serialize: u.serialize },
            p = {
              http: l,
              https: c,
              ws: u,
              wss: d,
              urn: {
                scheme: "urn",
                parse: function (e, t) {
                  if (!e.path) return ((e.error = "URN can not be parsed"), e)
                  let r = e.path.match(a)
                  if (r) {
                    let a = t.scheme || e.scheme || "urn"
                    ;((e.nid = r[1].toLowerCase()), (e.nss = r[2]))
                    let o = m(`${a}:${t.nid || e.nid}`)
                    ;((e.path = void 0), o && (e = o.parse(e, t)))
                  } else e.error = e.error || "URN can not be parsed."
                  return e
                },
                serialize: function (e, t) {
                  if (void 0 === e.nid) throw Error("URN without nid cannot be serialized")
                  let r = t.scheme || e.scheme || "urn",
                    a = e.nid.toLowerCase(),
                    o = m(`${r}:${t.nid || a}`)
                  o && (e = o.serialize(e, t))
                  let s = e,
                    i = e.nss
                  return ((s.path = `${a || t.nid}:${i}`), (t.skipEscape = !0), s)
                },
                skipNormalize: !0,
              },
              "urn:uuid": {
                scheme: "urn:uuid",
                parse: function (e, t) {
                  return (
                    (e.uuid = e.nss),
                    (e.nss = void 0),
                    t.tolerant || (e.uuid && r(e.uuid)) || (e.error = e.error || "UUID is not valid."),
                    e
                  )
                },
                serialize: function (e) {
                  return ((e.nss = (e.uuid || "").toLowerCase()), e)
                },
                skipNormalize: !0,
              },
            }
          function m(e) {
            return (e && (p[e] || p[e.toLowerCase()])) || void 0
          }
          ;(Object.setPrototypeOf(p, null),
            (t.exports = {
              wsIsSecure: s,
              SCHEMES: p,
              isValidSchemeName: function (e) {
                return -1 !== o.indexOf(e)
              },
              getSchemeHandler: m,
            }))
        }),
        oU = P((e, t) => {
          let {
              normalizeIPv6: r,
              removeDotSegments: a,
              recomposeAuthority: o,
              normalizeComponentEncoding: s,
              isIPv4: i,
              nonSimpleDomain: n,
            } = oV(),
            { SCHEMES: l, getSchemeHandler: c } = oD()
          function u(e, t, r, o) {
            let s = {}
            return (
              o || ((e = m(d(e, r), r)), (t = m(d(t, r), r))),
              !(r = r || {}).tolerant && t.scheme
                ? ((s.scheme = t.scheme),
                  (s.userinfo = t.userinfo),
                  (s.host = t.host),
                  (s.port = t.port),
                  (s.path = a(t.path || "")),
                  (s.query = t.query))
                : (void 0 !== t.userinfo || void 0 !== t.host || void 0 !== t.port
                    ? ((s.userinfo = t.userinfo),
                      (s.host = t.host),
                      (s.port = t.port),
                      (s.path = a(t.path || "")),
                      (s.query = t.query))
                    : (t.path
                        ? ("/" === t.path[0]
                            ? (s.path = a(t.path))
                            : ((void 0 === e.userinfo && void 0 === e.host && void 0 === e.port) || e.path
                                ? e.path
                                  ? (s.path = e.path.slice(0, e.path.lastIndexOf("/") + 1) + t.path)
                                  : (s.path = t.path)
                                : (s.path = "/" + t.path),
                              (s.path = a(s.path))),
                          (s.query = t.query))
                        : ((s.path = e.path), void 0 !== t.query ? (s.query = t.query) : (s.query = e.query)),
                      (s.userinfo = e.userinfo),
                      (s.host = e.host),
                      (s.port = e.port)),
                  (s.scheme = e.scheme)),
              (s.fragment = t.fragment),
              s
            )
          }
          function d(e, t) {
            let r = {
                host: e.host,
                scheme: e.scheme,
                userinfo: e.userinfo,
                port: e.port,
                path: e.path,
                query: e.query,
                nid: e.nid,
                nss: e.nss,
                uuid: e.uuid,
                fragment: e.fragment,
                reference: e.reference,
                resourceName: e.resourceName,
                secure: e.secure,
                error: "",
              },
              s = Object.assign({}, t),
              i = [],
              n = c(s.scheme || r.scheme)
            ;(n && n.serialize && n.serialize(r, s),
              void 0 !== r.path &&
                (s.skipEscape
                  ? (r.path = unescape(r.path))
                  : ((r.path = escape(r.path)), void 0 !== r.scheme && (r.path = r.path.split("%3A").join(":")))),
              "suffix" !== s.reference && r.scheme && i.push(r.scheme, ":"))
            let l = o(r)
            if (
              (void 0 !== l &&
                ("suffix" !== s.reference && i.push("//"), i.push(l), r.path && "/" !== r.path[0] && i.push("/")),
              void 0 !== r.path)
            ) {
              let e = r.path
              ;(s.absolutePath || (n && n.absolutePath) || (e = a(e)),
                void 0 === l && "/" === e[0] && "/" === e[1] && (e = "/%2F" + e.slice(2)),
                i.push(e))
            }
            return (
              void 0 !== r.query && i.push("?", r.query),
              void 0 !== r.fragment && i.push("#", r.fragment),
              i.join("")
            )
          }
          let p =
            /^(?:([^#/:?]+):)?(?:\/\/((?:([^#/?@]*)@)?(\[[^#/?\]]+\]|[^#/:?]*)(?::(\d*))?))?([^#?]*)(?:\?([^#]*))?(?:#((?:.|[\n\r])*))?/u
          function m(e, t) {
            let a = Object.assign({}, t),
              o = {
                scheme: void 0,
                userinfo: void 0,
                host: "",
                port: void 0,
                path: "",
                query: void 0,
                fragment: void 0,
              },
              s = !1
            "suffix" === a.reference && (e = a.scheme ? a.scheme + ":" + e : "//" + e)
            let l = e.match(p)
            if (l) {
              if (
                ((o.scheme = l[1]),
                (o.userinfo = l[3]),
                (o.host = l[4]),
                (o.port = parseInt(l[5], 10)),
                (o.path = l[6] || ""),
                (o.query = l[7]),
                (o.fragment = l[8]),
                isNaN(o.port) && (o.port = l[5]),
                o.host)
              )
                if (!1 === i(o.host)) {
                  let e = r(o.host)
                  ;((o.host = e.host.toLowerCase()), (s = e.isIPV6))
                } else s = !0
              ;(void 0 !== o.scheme ||
              void 0 !== o.userinfo ||
              void 0 !== o.host ||
              void 0 !== o.port ||
              void 0 !== o.query ||
              o.path
                ? void 0 === o.scheme
                  ? (o.reference = "relative")
                  : void 0 === o.fragment
                    ? (o.reference = "absolute")
                    : (o.reference = "uri")
                : (o.reference = "same-document"),
                a.reference &&
                  "suffix" !== a.reference &&
                  a.reference !== o.reference &&
                  (o.error = o.error || "URI is not a " + a.reference + " reference."))
              let t = c(a.scheme || o.scheme)
              if (
                !a.unicodeSupport &&
                (!t || !t.unicodeSupport) &&
                o.host &&
                (a.domainHost || (t && t.domainHost)) &&
                !1 === s &&
                n(o.host)
              )
                try {
                  o.host = URL.domainToASCII(o.host.toLowerCase())
                } catch (e) {
                  o.error = o.error || "Host's domain name can not be converted to ASCII: " + e
                }
              ;((!t || (t && !t.skipNormalize)) &&
                (-1 !== e.indexOf("%") &&
                  (void 0 !== o.scheme && (o.scheme = unescape(o.scheme)),
                  void 0 !== o.host && (o.host = unescape(o.host))),
                o.path && (o.path = escape(unescape(o.path))),
                o.fragment && (o.fragment = encodeURI(decodeURIComponent(o.fragment)))),
                t && t.parse && t.parse(o, a))
            } else o.error = o.error || "URI can not be parsed."
            return o
          }
          let h = {
            SCHEMES: l,
            normalize: function (e, t) {
              return ("string" == typeof e ? (e = d(m(e, t), t)) : "object" == typeof e && (e = m(d(e, t), t)), e)
            },
            resolve: function (e, t, r) {
              let a = r ? Object.assign({ scheme: "null" }, r) : { scheme: "null" },
                o = u(m(e, a), m(t, a), a, !0)
              return ((a.skipEscape = !0), d(o, a))
            },
            resolveComponent: u,
            equal: function (e, t, r) {
              return (
                "string" == typeof e
                  ? (e = d(s(m((e = unescape(e)), r), !0), { ...r, skipEscape: !0 }))
                  : "object" == typeof e && (e = d(s(e, !0), { ...r, skipEscape: !0 })),
                "string" == typeof t
                  ? (t = d(s(m((t = unescape(t)), r), !0), { ...r, skipEscape: !0 }))
                  : "object" == typeof t && (t = d(s(t, !0), { ...r, skipEscape: !0 })),
                e.toLowerCase() === t.toLowerCase()
              )
            },
            serialize: d,
            parse: m,
          }
          ;((t.exports = h), (t.exports.default = h), (t.exports.fastUri = h))
        }),
        oK = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = oU()
          ;((t.code = 'require("ajv/dist/runtime/uri").default'), (e.default = t))
        }),
        oJ = P((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.CodeGen = e.Name = e.nil = e.stringify = e.str = e._ = e.KeywordCxt = void 0))
          var t = oN()
          Object.defineProperty(e, "KeywordCxt", {
            enumerable: !0,
            get: function () {
              return t.KeywordCxt
            },
          })
          var r = oP()
          ;(Object.defineProperty(e, "_", {
            enumerable: !0,
            get: function () {
              return r._
            },
          }),
            Object.defineProperty(e, "str", {
              enumerable: !0,
              get: function () {
                return r.str
              },
            }),
            Object.defineProperty(e, "stringify", {
              enumerable: !0,
              get: function () {
                return r.stringify
              },
            }),
            Object.defineProperty(e, "nil", {
              enumerable: !0,
              get: function () {
                return r.nil
              },
            }),
            Object.defineProperty(e, "Name", {
              enumerable: !0,
              get: function () {
                return r.Name
              },
            }),
            Object.defineProperty(e, "CodeGen", {
              enumerable: !0,
              get: function () {
                return r.CodeGen
              },
            }))
          let a = oz(),
            o = oL(),
            s = ok(),
            i = oA(),
            n = oP(),
            l = oM(),
            c = oC(),
            u = o$(),
            d = oH(),
            p = oK(),
            m = (e, t) => new RegExp(e, t)
          m.code = "new RegExp"
          let h = ["removeAdditional", "useDefaults", "coerceTypes"],
            f = new Set([
              "validate",
              "serialize",
              "parse",
              "wrapper",
              "root",
              "schema",
              "keyword",
              "pattern",
              "formats",
              "validate$data",
              "func",
              "obj",
              "Error",
            ]),
            g = {
              errorDataPath: "",
              format: "`validateFormats: false` can be used instead.",
              nullable: '"nullable" keyword is supported by default.',
              jsonPointers: "Deprecated jsPropertySyntax can be used instead.",
              extendRefs: "Deprecated ignoreKeywordsWithRef can be used instead.",
              missingRefs: "Pass empty schema with $id that should be ignored to ajv.addSchema.",
              processCode: "Use option `code: {process: (code, schemaEnv: object) => string}`",
              sourceCode: "Use option `code: {source: true}`",
              strictDefaults: "It is default now, see option `strict`.",
              strictKeywords: "It is default now, see option `strict`.",
              uniqueItems: '"uniqueItems" keyword is always validated.',
              unknownFormats: "Disable strict mode or pass `true` to `ajv.addFormat` (or `formats` option).",
              cache: "Map is used as cache, schema object as key.",
              serialize: "Map is used as cache, schema object as key.",
              ajvErrors: "It is default now.",
            },
            y = {
              ignoreKeywordsWithRef: "",
              jsPropertySyntax: "",
              unicode: '"minLength"/"maxLength" account for unicode characters by default.',
            }
          var v = class {
            constructor(e = {}) {
              var t, r, a, o, i, l, c, u, d, h, v, S, w, k, I, C, q, E, Y, T, O, x, M, N, z, L
              let A, H, V, D, U
              ;((this.schemas = {}),
                (this.refs = {}),
                (this.formats = {}),
                (this._compilations = new Set()),
                (this._loading = {}),
                (this._cache = new Map()),
                (e = this.opts =
                  {
                    ...e,
                    ...((A = (t = e).strict),
                    (V = !0 === (H = null == (r = t.code) ? void 0 : r.optimize) || void 0 === H ? 1 : H || 0),
                    (D = null != (o = null == (a = t.code) ? void 0 : a.regExp) ? o : m),
                    (U = null != (i = t.uriResolver) ? i : p.default),
                    {
                      strictSchema: null == (c = null != (l = t.strictSchema) ? l : A) || c,
                      strictNumbers: null == (d = null != (u = t.strictNumbers) ? u : A) || d,
                      strictTypes: null != (v = null != (h = t.strictTypes) ? h : A) ? v : "log",
                      strictTuples: null != (w = null != (S = t.strictTuples) ? S : A) ? w : "log",
                      strictRequired: null != (I = null != (k = t.strictRequired) ? k : A) && I,
                      code: t.code ? { ...t.code, optimize: V, regExp: D } : { optimize: V, regExp: D },
                      loopRequired: null != (C = t.loopRequired) ? C : 200,
                      loopEnum: null != (q = t.loopEnum) ? q : 200,
                      meta: null == (E = t.meta) || E,
                      messages: null == (Y = t.messages) || Y,
                      inlineRefs: null == (T = t.inlineRefs) || T,
                      schemaId: null != (O = t.schemaId) ? O : "$id",
                      addUsedSchema: null == (x = t.addUsedSchema) || x,
                      validateSchema: null == (M = t.validateSchema) || M,
                      validateFormats: null == (N = t.validateFormats) || N,
                      unicodeRegExp: null == (z = t.unicodeRegExp) || z,
                      int32range: null == (L = t.int32range) || L,
                      uriResolver: U,
                    }),
                  }))
              let { es5: K, lines: J } = this.opts.code
              ;((this.scope = new n.ValueScope({ scope: {}, prefixes: f, es5: K, lines: J })),
                (this.logger = (function (e) {
                  if (!1 === e) return R
                  if (void 0 === e) return console
                  if (e.log && e.warn && e.error) return e
                  throw Error("logger must implement log, warn and error methods")
                })(e.logger)))
              let F = e.validateFormats
              ;((e.validateFormats = !1),
                (this.RULES = (0, s.getRules)()),
                _.call(this, g, e, "NOT SUPPORTED"),
                _.call(this, y, e, "DEPRECATED", "warn"),
                (this._metaOpts = j.call(this)),
                e.formats && P.call(this),
                this._addVocabularies(),
                this._addDefaultMetaSchema(),
                e.keywords && $.call(this, e.keywords),
                "object" == typeof e.meta && this.addMetaSchema(e.meta),
                b.call(this),
                (e.validateFormats = F))
            }
            _addVocabularies() {
              this.addKeyword("$async")
            }
            _addDefaultMetaSchema() {
              let { $data: e, meta: t, schemaId: r } = this.opts,
                a = d
              ;("id" === r && (((a = { ...d }).id = a.$id), delete a.$id), t && e && this.addMetaSchema(a, a[r], !1))
            }
            defaultMeta() {
              let { meta: e, schemaId: t } = this.opts
              return (this.opts.defaultMeta = "object" == typeof e ? e[t] || e : void 0)
            }
            validate(e, t) {
              let r
              if ("string" == typeof e) {
                if (!(r = this.getSchema(e))) throw Error(`no schema with key or ref "${e}"`)
              } else r = this.compile(e)
              let a = r(t)
              return ("$async" in r || (this.errors = r.errors), a)
            }
            compile(e, t) {
              let r = this._addSchema(e, t)
              return r.validate || this._compileSchemaEnv(r)
            }
            compileAsync(e, t) {
              if ("function" != typeof this.opts.loadSchema) throw Error("options.loadSchema should be a function")
              let { loadSchema: r } = this.opts
              return a.call(this, e, t)
              async function a(e, t) {
                await s.call(this, e.$schema)
                let r = this._addSchema(e, t)
                return r.validate || i.call(this, r)
              }
              async function s(e) {
                e && !this.getSchema(e) && (await a.call(this, { $ref: e }, !0))
              }
              async function i(e) {
                try {
                  return this._compileSchemaEnv(e)
                } catch (t) {
                  if (!(t instanceof o.default)) throw t
                  return (n.call(this, t), await l.call(this, t.missingSchema), i.call(this, e))
                }
              }
              function n({ missingSchema: e, missingRef: t }) {
                if (this.refs[e]) throw Error(`AnySchema ${e} is loaded but ${t} cannot be resolved`)
              }
              async function l(e) {
                let r = await c.call(this, e)
                ;(this.refs[e] || (await s.call(this, r.$schema)), this.refs[e] || this.addSchema(r, e, t))
              }
              async function c(e) {
                let t = this._loading[e]
                if (t) return t
                try {
                  return await (this._loading[e] = r(e))
                } finally {
                  delete this._loading[e]
                }
              }
            }
            addSchema(e, t, r, a = this.opts.validateSchema) {
              let o
              if (Array.isArray(e)) {
                for (let t of e) this.addSchema(t, void 0, r, a)
                return this
              }
              if ("object" == typeof e) {
                let { schemaId: t } = this.opts
                if (void 0 !== (o = e[t]) && "string" != typeof o) throw Error(`schema ${t} must be string`)
              }
              return (
                (t = (0, l.normalizeId)(t || o)),
                this._checkUnique(t),
                (this.schemas[t] = this._addSchema(e, r, t, a, !0)),
                this
              )
            }
            addMetaSchema(e, t, r = this.opts.validateSchema) {
              return (this.addSchema(e, t, !0, r), this)
            }
            validateSchema(e, t) {
              let r
              if ("boolean" == typeof e) return !0
              if (void 0 !== (r = e.$schema) && "string" != typeof r) throw Error("$schema must be a string")
              if (!(r = r || this.opts.defaultMeta || this.defaultMeta()))
                return (this.logger.warn("meta-schema not available"), (this.errors = null), !0)
              let a = this.validate(r, e)
              if (!a && t) {
                let e = "schema is invalid: " + this.errorsText()
                if ("log" === this.opts.validateSchema) this.logger.error(e)
                else throw Error(e)
              }
              return a
            }
            getSchema(e) {
              let t
              for (; "string" == typeof (t = S.call(this, e));) e = t
              if (void 0 === t) {
                let { schemaId: r } = this.opts,
                  a = new i.SchemaEnv({ schema: {}, schemaId: r })
                if (!(t = i.resolveSchema.call(this, a, e))) return
                this.refs[e] = t
              }
              return t.validate || this._compileSchemaEnv(t)
            }
            removeSchema(e) {
              if (e instanceof RegExp)
                return (this._removeAllSchemas(this.schemas, e), this._removeAllSchemas(this.refs, e), this)
              switch (typeof e) {
                case "undefined":
                  return (
                    this._removeAllSchemas(this.schemas),
                    this._removeAllSchemas(this.refs),
                    this._cache.clear(),
                    this
                  )
                case "string": {
                  let t = S.call(this, e)
                  return (
                    "object" == typeof t && this._cache.delete(t.schema),
                    delete this.schemas[e],
                    delete this.refs[e],
                    this
                  )
                }
                case "object": {
                  this._cache.delete(e)
                  let t = e[this.opts.schemaId]
                  return (t && ((t = (0, l.normalizeId)(t)), delete this.schemas[t], delete this.refs[t]), this)
                }
                default:
                  throw Error("ajv.removeSchema: invalid parameter")
              }
            }
            addVocabulary(e) {
              for (let t of e) this.addKeyword(t)
              return this
            }
            addKeyword(e, t) {
              let r
              if ("string" == typeof e)
                ((r = e),
                  "object" == typeof t &&
                    (this.logger.warn("these parameters are deprecated, see docs for addKeyword"), (t.keyword = r)))
              else if ("object" == typeof e && void 0 === t) {
                if (Array.isArray((r = (t = e).keyword)) && !r.length)
                  throw Error("addKeywords: keyword must be string or non-empty array")
              } else throw Error("invalid addKeywords parameters")
              if ((k.call(this, r, t), !t)) return ((0, u.eachItem)(r, (e) => I.call(this, e)), this)
              q.call(this, t)
              let a = { ...t, type: (0, c.getJSONTypes)(t.type), schemaType: (0, c.getJSONTypes)(t.schemaType) }
              return (
                (0, u.eachItem)(
                  r,
                  0 === a.type.length ? (e) => I.call(this, e, a) : (e) => a.type.forEach((t) => I.call(this, e, a, t)),
                ),
                this
              )
            }
            getKeyword(e) {
              let t = this.RULES.all[e]
              return "object" == typeof t ? t.definition : !!t
            }
            removeKeyword(e) {
              let { RULES: t } = this
              for (let r of (delete t.keywords[e], delete t.all[e], t.rules)) {
                let t = r.rules.findIndex((t) => t.keyword === e)
                t >= 0 && r.rules.splice(t, 1)
              }
              return this
            }
            addFormat(e, t) {
              return ("string" == typeof t && (t = new RegExp(t)), (this.formats[e] = t), this)
            }
            errorsText(e = this.errors, { separator: t = ", ", dataVar: r = "data" } = {}) {
              return e && 0 !== e.length
                ? e.map((e) => `${r}${e.instancePath} ${e.message}`).reduce((e, r) => e + t + r)
                : "No errors"
            }
            $dataMetaSchema(e, t) {
              let r = this.RULES.all
              for (let a of ((e = JSON.parse(JSON.stringify(e))), t)) {
                let t = a.split("/").slice(1),
                  o = e
                for (let e of t) o = o[e]
                for (let e in r) {
                  let t = r[e]
                  if ("object" != typeof t) continue
                  let { $data: a } = t.definition,
                    s = o[e]
                  a && s && (o[e] = Y(s))
                }
              }
              return e
            }
            _removeAllSchemas(e, t) {
              for (let r in e) {
                let a = e[r]
                ;(!t || t.test(r)) &&
                  ("string" == typeof a ? delete e[r] : a && !a.meta && (this._cache.delete(a.schema), delete e[r]))
              }
            }
            _addSchema(e, t, r, a = this.opts.validateSchema, o = this.opts.addUsedSchema) {
              let s,
                { schemaId: n } = this.opts
              if ("object" == typeof e) s = e[n]
              else if (this.opts.jtd) throw Error("schema must be object")
              else if ("boolean" != typeof e) throw Error("schema must be object or boolean")
              let c = this._cache.get(e)
              if (void 0 !== c) return c
              r = (0, l.normalizeId)(s || r)
              let u = l.getSchemaRefs.call(this, e, r)
              return (
                (c = new i.SchemaEnv({ schema: e, schemaId: n, meta: t, baseId: r, localRefs: u })),
                this._cache.set(c.schema, c),
                o && !r.startsWith("#") && (r && this._checkUnique(r), (this.refs[r] = c)),
                a && this.validateSchema(e, !0),
                c
              )
            }
            _checkUnique(e) {
              if (this.schemas[e] || this.refs[e]) throw Error(`schema with key or id "${e}" already exists`)
            }
            _compileSchemaEnv(e) {
              if ((e.meta ? this._compileMetaSchema(e) : i.compileSchema.call(this, e), !e.validate))
                throw Error("ajv implementation error")
              return e.validate
            }
            _compileMetaSchema(e) {
              let t = this.opts
              this.opts = this._metaOpts
              try {
                i.compileSchema.call(this, e)
              } finally {
                this.opts = t
              }
            }
          }
          function _(e, t, r, a = "error") {
            for (let o in e) o in t && this.logger[a](`${r}: option ${o}. ${e[o]}`)
          }
          function S(e) {
            return ((e = (0, l.normalizeId)(e)), this.schemas[e] || this.refs[e])
          }
          function b() {
            let e = this.opts.schemas
            if (e)
              if (Array.isArray(e)) this.addSchema(e)
              else for (let t in e) this.addSchema(e[t], t)
          }
          function P() {
            for (let e in this.opts.formats) {
              let t = this.opts.formats[e]
              t && this.addFormat(e, t)
            }
          }
          function $(e) {
            if (Array.isArray(e)) return void this.addVocabulary(e)
            for (let t in (this.logger.warn("keywords option as map is deprecated, pass array"), e)) {
              let r = e[t]
              ;(r.keyword || (r.keyword = t), this.addKeyword(r))
            }
          }
          function j() {
            let e = { ...this.opts }
            for (let t of h) delete e[t]
            return e
          }
          ;((v.ValidationError = a.default), (v.MissingRefError = o.default), (e.default = v))
          let R = { log() {}, warn() {}, error() {} },
            w = /^[a-z_$][a-z0-9_$:-]*$/i
          function k(e, t) {
            let { RULES: r } = this
            if (
              ((0, u.eachItem)(e, (e) => {
                if (r.keywords[e]) throw Error(`Keyword ${e} is already defined`)
                if (!w.test(e)) throw Error(`Keyword ${e} has invalid name`)
              }),
              t && t.$data && !("code" in t || "validate" in t))
            )
              throw Error('$data keyword must have "code" or "validate" function')
          }
          function I(e, t, r) {
            var a
            let o = null == t ? void 0 : t.post
            if (r && o) throw Error('keyword with "post" flag cannot have "type"')
            let { RULES: s } = this,
              i = o ? s.post : s.rules.find(({ type: e }) => e === r)
            if ((i || ((i = { type: r, rules: [] }), s.rules.push(i)), (s.keywords[e] = !0), !t)) return
            let n = {
              keyword: e,
              definition: { ...t, type: (0, c.getJSONTypes)(t.type), schemaType: (0, c.getJSONTypes)(t.schemaType) },
            }
            ;(t.before ? C.call(this, i, n, t.before) : i.rules.push(n),
              (s.all[e] = n),
              null == (a = t.implements) || a.forEach((e) => this.addKeyword(e)))
          }
          function C(e, t, r) {
            let a = e.rules.findIndex((e) => e.keyword === r)
            a >= 0 ? e.rules.splice(a, 0, t) : (e.rules.push(t), this.logger.warn(`rule ${r} is not defined`))
          }
          function q(e) {
            let { metaSchema: t } = e
            void 0 !== t && (e.$data && this.opts.$data && (t = Y(t)), (e.validateSchema = this.compile(t, !0)))
          }
          let E = { $ref: "https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#" }
          function Y(e) {
            return { anyOf: [e, E] }
          }
        }),
        oF = P((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.default = {
              keyword: "id",
              code() {
                throw Error('NOT SUPPORTED: keyword "id", use "$id" for schema ID')
              },
            }))
        }),
        oZ = P((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }), (e.callRef = e.getValidate = void 0))
          let t = oL(),
            r = oE(),
            a = oP(),
            o = oj(),
            s = oA(),
            i = o$()
          function n(e, t) {
            let { gen: r } = e
            return t.validate
              ? r.scopeValue("validate", { ref: t.validate })
              : (0, a._)`${r.scopeValue("wrapper", { ref: t })}.validate`
          }
          function l(e, t, s, n) {
            let { gen: l, it: c } = e,
              { allErrors: u, schemaEnv: d, opts: p } = c,
              m = p.passContext ? o.default.this : a.nil
            function h(e) {
              let t = (0, a._)`${e}.errors`
              ;(l.assign(
                o.default.vErrors,
                (0, a._)`${o.default.vErrors} === null ? ${t} : ${o.default.vErrors}.concat(${t})`,
              ),
                l.assign(o.default.errors, (0, a._)`${o.default.vErrors}.length`))
            }
            function f(e) {
              var t
              if (!c.opts.unevaluated) return
              let r = null == (t = null == s ? void 0 : s.validate) ? void 0 : t.evaluated
              if (!0 !== c.props)
                if (r && !r.dynamicProps) void 0 !== r.props && (c.props = i.mergeEvaluated.props(l, r.props, c.props))
                else {
                  let t = l.var("props", (0, a._)`${e}.evaluated.props`)
                  c.props = i.mergeEvaluated.props(l, t, c.props, a.Name)
                }
              if (!0 !== c.items)
                if (r && !r.dynamicItems) void 0 !== r.items && (c.items = i.mergeEvaluated.items(l, r.items, c.items))
                else {
                  let t = l.var("items", (0, a._)`${e}.evaluated.items`)
                  c.items = i.mergeEvaluated.items(l, t, c.items, a.Name)
                }
            }
            n
              ? (function () {
                  if (!d.$async) throw Error("async schema referenced by sync schema")
                  let o = l.let("valid")
                  ;(l.try(
                    () => {
                      ;(l.code((0, a._)`await ${(0, r.callValidateCode)(e, t, m)}`), f(t), u || l.assign(o, !0))
                    },
                    (e) => {
                      ;(l.if((0, a._)`!(${e} instanceof ${c.ValidationError})`, () => l.throw(e)),
                        h(e),
                        u || l.assign(o, !1))
                    },
                  ),
                    e.ok(o))
                })()
              : e.result(
                  (0, r.callValidateCode)(e, t, m),
                  () => f(t),
                  () => h(t),
                )
          }
          ;((e.getValidate = n),
            (e.callRef = l),
            (e.default = {
              keyword: "$ref",
              schemaType: "string",
              code(e) {
                var r, o
                let i,
                  c,
                  u,
                  { gen: d, schema: p, it: m } = e,
                  { baseId: h, schemaEnv: f, validateName: g, opts: y, self: v } = m,
                  { root: _ } = f
                if (("#" === p || "#/" === p) && h === _.baseId) {
                  if (f === _) return l(e, g, f, f.$async)
                  let t = d.scopeValue("root", { ref: _ })
                  return l(e, (0, a._)`${t}.validate`, _, _.$async)
                }
                let S = s.resolveRef.call(v, _, h, p)
                if (void 0 === S) throw new t.default(m.opts.uriResolver, h, p)
                S instanceof s.SchemaEnv
                  ? void l(e, n(e, (r = S)), r, r.$async)
                  : ((o = S),
                    (i = d.scopeValue(
                      "schema",
                      !0 === y.code.source ? { ref: o, code: (0, a.stringify)(o) } : { ref: o },
                    )),
                    (c = d.name("valid")),
                    (u = e.subschema(
                      { schema: o, dataTypes: [], schemaPath: a.nil, topSchemaRef: i, errSchemaPath: p },
                      c,
                    )),
                    void (e.mergeEvaluated(u), e.ok(c)))
              },
            }))
        }),
        oB = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = oF(),
            r = oZ()
          e.default = [
            "$schema",
            "$id",
            "$defs",
            "$vocabulary",
            { keyword: "$comment" },
            "definitions",
            t.default,
            r.default,
          ]
        }),
        oG = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = oP(),
            r = t.operators,
            a = {
              maximum: { okStr: "<=", ok: r.LTE, fail: r.GT },
              minimum: { okStr: ">=", ok: r.GTE, fail: r.LT },
              exclusiveMaximum: { okStr: "<", ok: r.LT, fail: r.GTE },
              exclusiveMinimum: { okStr: ">", ok: r.GT, fail: r.LTE },
            }
          e.default = {
            keyword: Object.keys(a),
            type: "number",
            schemaType: "number",
            $data: !0,
            error: {
              message: ({ keyword: e, schemaCode: r }) => (0, t.str)`must be ${a[e].okStr} ${r}`,
              params: ({ keyword: e, schemaCode: r }) => (0, t._)`{comparison: ${a[e].okStr}, limit: ${r}}`,
            },
            code(e) {
              let { keyword: r, data: o, schemaCode: s } = e
              e.fail$data((0, t._)`${o} ${a[r].fail} ${s} || isNaN(${o})`)
            },
          }
        }),
        oW = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = oP()
          e.default = {
            keyword: "multipleOf",
            type: "number",
            schemaType: "number",
            $data: !0,
            error: {
              message: ({ schemaCode: e }) => (0, t.str)`must be multiple of ${e}`,
              params: ({ schemaCode: e }) => (0, t._)`{multipleOf: ${e}}`,
            },
            code(e) {
              let { gen: r, data: a, schemaCode: o, it: s } = e,
                i = s.opts.multipleOfPrecision,
                n = r.let("res"),
                l = i ? (0, t._)`Math.abs(Math.round(${n}) - ${n}) > 1e-${i}` : (0, t._)`${n} !== parseInt(${n})`
              e.fail$data((0, t._)`(${o} === 0 || (${n} = ${a}/${o}, ${l}))`)
            },
          }
        }),
        oQ = P((e) => {
          function t(e) {
            let t,
              r = e.length,
              a = 0,
              o = 0
            for (; o < r;)
              (a++,
                (t = e.charCodeAt(o++)) >= 55296 &&
                  t <= 56319 &&
                  o < r &&
                  (64512 & (t = e.charCodeAt(o))) == 56320 &&
                  o++)
            return a
          }
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.default = t),
            (t.code = 'require("ajv/dist/runtime/ucs2length").default'))
        }),
        oX = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = oP(),
            r = o$(),
            a = oQ()
          e.default = {
            keyword: ["maxLength", "minLength"],
            type: "string",
            schemaType: "number",
            $data: !0,
            error: {
              message: ({ keyword: e, schemaCode: r }) =>
                (0, t.str)`must NOT have ${"maxLength" === e ? "more" : "fewer"} than ${r} characters`,
              params: ({ schemaCode: e }) => (0, t._)`{limit: ${e}}`,
            },
            code(e) {
              let { keyword: o, data: s, schemaCode: i, it: n } = e,
                l = "maxLength" === o ? t.operators.GT : t.operators.LT,
                c = !1 === n.opts.unicode ? (0, t._)`${s}.length` : (0, t._)`${(0, r.useFunc)(e.gen, a.default)}(${s})`
              e.fail$data((0, t._)`${c} ${l} ${i}`)
            },
          }
        }),
        o0 = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = oE(),
            r = o$(),
            a = oP()
          e.default = {
            keyword: "pattern",
            type: "string",
            schemaType: "string",
            $data: !0,
            error: {
              message: ({ schemaCode: e }) => (0, a.str)`must match pattern "${e}"`,
              params: ({ schemaCode: e }) => (0, a._)`{pattern: ${e}}`,
            },
            code(e) {
              let { gen: o, data: s, $data: i, schema: n, schemaCode: l, it: c } = e,
                u = c.opts.unicodeRegExp ? "u" : ""
              if (i) {
                let { regExp: t } = c.opts.code,
                  i = "new RegExp" === t.code ? (0, a._)`new RegExp` : (0, r.useFunc)(o, t),
                  n = o.let("valid")
                ;(o.try(
                  () => o.assign(n, (0, a._)`${i}(${l}, ${u}).test(${s})`),
                  () => o.assign(n, !1),
                ),
                  e.fail$data((0, a._)`!${n}`))
              } else {
                let r = (0, t.usePattern)(e, n)
                e.fail$data((0, a._)`!${r}.test(${s})`)
              }
            },
          }
        }),
        o1 = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = oP()
          e.default = {
            keyword: ["maxProperties", "minProperties"],
            type: "object",
            schemaType: "number",
            $data: !0,
            error: {
              message: ({ keyword: e, schemaCode: r }) =>
                (0, t.str)`must NOT have ${"maxProperties" === e ? "more" : "fewer"} than ${r} properties`,
              params: ({ schemaCode: e }) => (0, t._)`{limit: ${e}}`,
            },
            code(e) {
              let { keyword: r, data: a, schemaCode: o } = e,
                s = "maxProperties" === r ? t.operators.GT : t.operators.LT
              e.fail$data((0, t._)`Object.keys(${a}).length ${s} ${o}`)
            },
          }
        }),
        o2 = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = oE(),
            r = oP(),
            a = o$()
          e.default = {
            keyword: "required",
            type: "object",
            schemaType: "array",
            $data: !0,
            error: {
              message: ({ params: { missingProperty: e } }) => (0, r.str)`must have required property '${e}'`,
              params: ({ params: { missingProperty: e } }) => (0, r._)`{missingProperty: ${e}}`,
            },
            code(e) {
              let { gen: o, schema: s, schemaCode: i, data: n, $data: l, it: c } = e,
                { opts: u } = c
              if (!l && 0 === s.length) return
              let d = s.length >= u.loopRequired
              if (
                (c.allErrors
                  ? (function () {
                      if (d || l) e.block$data(r.nil, p)
                      else for (let r of s) (0, t.checkReportMissingProp)(e, r)
                    })()
                  : (function () {
                      let a = o.let("missing")
                      if (d || l) {
                        let s = o.let("valid", !0)
                        ;(e.block$data(s, () => {
                          var l, c
                          ;((l = a),
                            (c = s),
                            void (e.setParams({ missingProperty: l }),
                            o.forOf(
                              l,
                              i,
                              () => {
                                ;(o.assign(c, (0, t.propertyInData)(o, n, l, u.ownProperties)),
                                  o.if((0, r.not)(c), () => {
                                    ;(e.error(), o.break())
                                  }))
                              },
                              r.nil,
                            )))
                        }),
                          e.ok(s))
                      } else (o.if((0, t.checkMissingProp)(e, s, a)), (0, t.reportMissingProp)(e, a), o.else())
                    })(),
                u.strictRequired)
              ) {
                let t = e.parentSchema.properties,
                  { definedProperties: r } = e.it
                for (let e of s)
                  if ((null == t ? void 0 : t[e]) === void 0 && !r.has(e)) {
                    let t = `required property "${e}" is not defined at "${c.schemaEnv.baseId + c.errSchemaPath}" (strictRequired)`
                    ;(0, a.checkStrictMode)(c, t, c.opts.strictRequired)
                  }
              }
              function p() {
                o.forOf("prop", i, (r) => {
                  ;(e.setParams({ missingProperty: r }),
                    o.if((0, t.noPropertyInData)(o, n, r, u.ownProperties), () => e.error()))
                })
              }
            },
          }
        }),
        o9 = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = oP()
          e.default = {
            keyword: ["maxItems", "minItems"],
            type: "array",
            schemaType: "number",
            $data: !0,
            error: {
              message: ({ keyword: e, schemaCode: r }) =>
                (0, t.str)`must NOT have ${"maxItems" === e ? "more" : "fewer"} than ${r} items`,
              params: ({ schemaCode: e }) => (0, t._)`{limit: ${e}}`,
            },
            code(e) {
              let { keyword: r, data: a, schemaCode: o } = e,
                s = "maxItems" === r ? t.operators.GT : t.operators.LT
              e.fail$data((0, t._)`${a}.length ${s} ${o}`)
            },
          }
        }),
        o5 = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = oO()
          ;((t.code = 'require("ajv/dist/runtime/equal").default'), (e.default = t))
        }),
        o3 = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = oC(),
            r = oP(),
            a = o$(),
            o = o5()
          e.default = {
            keyword: "uniqueItems",
            type: "array",
            schemaType: "boolean",
            $data: !0,
            error: {
              message: ({ params: { i: e, j: t } }) =>
                (0, r.str)`must NOT have duplicate items (items ## ${t} and ${e} are identical)`,
              params: ({ params: { i: e, j: t } }) => (0, r._)`{i: ${e}, j: ${t}}`,
            },
            code(e) {
              let { gen: s, data: i, $data: n, schema: l, parentSchema: c, schemaCode: u, it: d } = e
              if (!n && !l) return
              let p = s.let("valid"),
                m = c.items ? (0, t.getSchemaTypes)(c.items) : []
              ;(e.block$data(
                p,
                function () {
                  let n = s.let("i", (0, r._)`${i}.length`),
                    l = s.let("j")
                  ;(e.setParams({ i: n, j: l }),
                    s.assign(p, !0),
                    s.if((0, r._)`${n} > 1`, () =>
                      (m.length > 0 && !m.some((e) => "object" === e || "array" === e)
                        ? function (a, o) {
                            let n = s.name("item"),
                              l = (0, t.checkDataTypes)(m, n, d.opts.strictNumbers, t.DataType.Wrong),
                              c = s.const("indices", (0, r._)`{}`)
                            s.for((0, r._)`;${a}--;`, () => {
                              ;(s.let(n, (0, r._)`${i}[${a}]`),
                                s.if(l, (0, r._)`continue`),
                                m.length > 1 && s.if((0, r._)`typeof ${n} == "string"`, (0, r._)`${n} += "_"`),
                                s
                                  .if((0, r._)`typeof ${c}[${n}] == "number"`, () => {
                                    ;(s.assign(o, (0, r._)`${c}[${n}]`), e.error(), s.assign(p, !1).break())
                                  })
                                  .code((0, r._)`${c}[${n}] = ${a}`))
                            })
                          }
                        : function (t, n) {
                            let l = (0, a.useFunc)(s, o.default),
                              c = s.name("outer")
                            s.label(c).for((0, r._)`;${t}--;`, () =>
                              s.for((0, r._)`${n} = ${t}; ${n}--;`, () =>
                                s.if((0, r._)`${l}(${i}[${t}], ${i}[${n}])`, () => {
                                  ;(e.error(), s.assign(p, !1).break(c))
                                }),
                              ),
                            )
                          })(n, l),
                    ))
                },
                (0, r._)`${u} === false`,
              ),
                e.ok(p))
            },
          }
        }),
        o4 = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = oP(),
            r = o$(),
            a = o5()
          e.default = {
            keyword: "const",
            $data: !0,
            error: {
              message: "must be equal to constant",
              params: ({ schemaCode: e }) => (0, t._)`{allowedValue: ${e}}`,
            },
            code(e) {
              let { gen: o, data: s, $data: i, schemaCode: n, schema: l } = e
              i || (l && "object" == typeof l)
                ? e.fail$data((0, t._)`!${(0, r.useFunc)(o, a.default)}(${s}, ${n})`)
                : e.fail((0, t._)`${l} !== ${s}`)
            },
          }
        }),
        o6 = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = oP(),
            r = o$(),
            a = o5()
          e.default = {
            keyword: "enum",
            schemaType: "array",
            $data: !0,
            error: {
              message: "must be equal to one of the allowed values",
              params: ({ schemaCode: e }) => (0, t._)`{allowedValues: ${e}}`,
            },
            code(e) {
              let o,
                s,
                { gen: i, data: n, $data: l, schema: c, schemaCode: u, it: d } = e
              if (!l && 0 === c.length) throw Error("enum must have non-empty array")
              let p = c.length >= d.opts.loopEnum,
                m = () => (null != o ? o : (o = (0, r.useFunc)(i, a.default)))
              if (p || l)
                ((s = i.let("valid")),
                  e.block$data(s, function () {
                    ;(i.assign(s, !1),
                      i.forOf("v", u, (e) => i.if((0, t._)`${m()}(${n}, ${e})`, () => i.assign(s, !0).break())))
                  }))
              else {
                if (!Array.isArray(c)) throw Error("ajv implementation error")
                let e = i.const("vSchema", u)
                s = (0, t.or)(
                  ...c.map((r, a) => {
                    var o, s
                    let i
                    return (
                      (o = e),
                      "object" == typeof (i = c[(s = a)]) && null !== i
                        ? (0, t._)`${m()}(${n}, ${o}[${s}])`
                        : (0, t._)`${n} === ${i}`
                    )
                  }),
                )
              }
              e.pass(s)
            },
          }
        }),
        o8 = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = oG(),
            r = oW(),
            a = oX(),
            o = o0(),
            s = o1(),
            i = o2(),
            n = o9(),
            l = o3(),
            c = o4(),
            u = o6()
          e.default = [
            t.default,
            r.default,
            a.default,
            o.default,
            s.default,
            i.default,
            n.default,
            l.default,
            { keyword: "type", schemaType: ["string", "array"] },
            { keyword: "nullable", schemaType: "boolean" },
            c.default,
            u.default,
          ]
        }),
        o7 = P((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }), (e.validateAdditionalItems = void 0))
          let t = oP(),
            r = o$()
          function a(e, a) {
            let { gen: o, schema: s, data: i, keyword: n, it: l } = e
            l.items = !0
            let c = o.const("len", (0, t._)`${i}.length`)
            if (!1 === s) (e.setParams({ len: a.length }), e.pass((0, t._)`${c} <= ${a.length}`))
            else if ("object" == typeof s && !(0, r.alwaysValidSchema)(l, s)) {
              let s = o.var("valid", (0, t._)`${c} <= ${a.length}`)
              ;(o.if((0, t.not)(s), () => {
                var i
                ;((i = s),
                  void o.forRange("i", a.length, c, (a) => {
                    ;(e.subschema({ keyword: n, dataProp: a, dataPropType: r.Type.Num }, i),
                      l.allErrors || o.if((0, t.not)(i), () => o.break()))
                  }))
              }),
                e.ok(s))
            }
          }
          ;((e.validateAdditionalItems = a),
            (e.default = {
              keyword: "additionalItems",
              type: "array",
              schemaType: ["boolean", "object"],
              before: "uniqueItems",
              error: {
                message: ({ params: { len: e } }) => (0, t.str)`must NOT have more than ${e} items`,
                params: ({ params: { len: e } }) => (0, t._)`{limit: ${e}}`,
              },
              code(e) {
                let { parentSchema: t, it: o } = e,
                  { items: s } = t
                Array.isArray(s)
                  ? a(e, s)
                  : (0, r.checkStrictMode)(o, '"additionalItems" is ignored when "items" is not an array of schemas')
              },
            }))
        }),
        se = P((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }), (e.validateTuple = void 0))
          let t = oP(),
            r = o$(),
            a = oE()
          function o(e, a, s = e.schema) {
            let { gen: i, parentSchema: n, data: l, keyword: c, it: u } = e
            ;((function (e) {
              let { opts: t, errSchemaPath: o } = u,
                i = s.length,
                n = i === e.minItems && (i === e.maxItems || !1 === e[a])
              if (t.strictTuples && !n) {
                let e = `"${c}" is ${i}-tuple, but minItems or maxItems/${a} are not specified or different at path "${o}"`
                ;(0, r.checkStrictMode)(u, e, t.strictTuples)
              }
            })(n),
              u.opts.unevaluated &&
                s.length &&
                !0 !== u.items &&
                (u.items = r.mergeEvaluated.items(i, s.length, u.items)))
            let d = i.name("valid"),
              p = i.const("len", (0, t._)`${l}.length`)
            s.forEach((a, o) => {
              ;(0, r.alwaysValidSchema)(u, a) ||
                (i.if((0, t._)`${p} > ${o}`, () => e.subschema({ keyword: c, schemaProp: o, dataProp: o }, d)), e.ok(d))
            })
          }
          ;((e.validateTuple = o),
            (e.default = {
              keyword: "items",
              type: "array",
              schemaType: ["object", "array", "boolean"],
              before: "uniqueItems",
              code(e) {
                let { schema: t, it: s } = e
                if (Array.isArray(t)) return o(e, "additionalItems", t)
                ;((s.items = !0), (0, r.alwaysValidSchema)(s, t) || e.ok((0, a.validateArray)(e)))
              },
            }))
        }),
        st = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = se()
          e.default = {
            keyword: "prefixItems",
            type: "array",
            schemaType: ["array"],
            before: "uniqueItems",
            code: (e) => (0, t.validateTuple)(e, "items"),
          }
        }),
        sr = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = oP(),
            r = o$(),
            a = oE(),
            o = o7()
          e.default = {
            keyword: "items",
            type: "array",
            schemaType: ["object", "boolean"],
            before: "uniqueItems",
            error: {
              message: ({ params: { len: e } }) => (0, t.str)`must NOT have more than ${e} items`,
              params: ({ params: { len: e } }) => (0, t._)`{limit: ${e}}`,
            },
            code(e) {
              let { schema: t, parentSchema: s, it: i } = e,
                { prefixItems: n } = s
              ;((i.items = !0),
                (0, r.alwaysValidSchema)(i, t) ||
                  (n ? (0, o.validateAdditionalItems)(e, n) : e.ok((0, a.validateArray)(e))))
            },
          }
        }),
        sa = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = oP(),
            r = o$()
          e.default = {
            keyword: "contains",
            type: "array",
            schemaType: ["object", "boolean"],
            before: "uniqueItems",
            trackErrors: !0,
            error: {
              message: ({ params: { min: e, max: r } }) =>
                void 0 === r
                  ? (0, t.str)`must contain at least ${e} valid item(s)`
                  : (0, t.str)`must contain at least ${e} and no more than ${r} valid item(s)`,
              params: ({ params: { min: e, max: r } }) =>
                void 0 === r ? (0, t._)`{minContains: ${e}}` : (0, t._)`{minContains: ${e}, maxContains: ${r}}`,
            },
            code(e) {
              let a,
                o,
                { gen: s, schema: i, parentSchema: n, data: l, it: c } = e,
                { minContains: u, maxContains: d } = n
              c.opts.next ? ((a = void 0 === u ? 1 : u), (o = d)) : (a = 1)
              let p = s.const("len", (0, t._)`${l}.length`)
              if ((e.setParams({ min: a, max: o }), void 0 === o && 0 === a))
                return void (0, r.checkStrictMode)(
                  c,
                  '"minContains" == 0 without "maxContains": "contains" keyword ignored',
                )
              if (void 0 !== o && a > o) {
                ;((0, r.checkStrictMode)(c, '"minContains" > "maxContains" is always invalid'), e.fail())
                return
              }
              if ((0, r.alwaysValidSchema)(c, i)) {
                let r = (0, t._)`${p} >= ${a}`
                ;(void 0 !== o && (r = (0, t._)`${r} && ${p} <= ${o}`), e.pass(r))
                return
              }
              c.items = !0
              let m = s.name("valid")
              function h() {
                let e = s.name("_valid"),
                  r = s.let("count", 0)
                f(e, () =>
                  s.if(e, () => {
                    var e
                    ;((e = r),
                      void (s.code((0, t._)`${e}++`),
                      void 0 === o
                        ? s.if((0, t._)`${e} >= ${a}`, () => s.assign(m, !0).break())
                        : (s.if((0, t._)`${e} > ${o}`, () => s.assign(m, !1).break()),
                          1 === a ? s.assign(m, !0) : s.if((0, t._)`${e} >= ${a}`, () => s.assign(m, !0)))))
                  }),
                )
              }
              function f(t, a) {
                s.forRange("i", 0, p, (o) => {
                  ;(e.subschema({ keyword: "contains", dataProp: o, dataPropType: r.Type.Num, compositeRule: !0 }, t),
                    a())
                })
              }
              ;(void 0 === o && 1 === a
                ? f(m, () => s.if(m, () => s.break()))
                : 0 === a
                  ? (s.let(m, !0), void 0 !== o && s.if((0, t._)`${l}.length > 0`, h))
                  : (s.let(m, !1), h()),
                e.result(m, () => e.reset()))
            },
          }
        }),
        so = P((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.validateSchemaDeps = e.validatePropertyDeps = e.error = void 0))
          let t = oP(),
            r = o$(),
            a = oE()
          e.error = {
            message: ({ params: { property: e, depsCount: r, deps: a } }) =>
              (0, t.str)`must have ${1 === r ? "property" : "properties"} ${a} when property ${e} is present`,
            params: ({ params: { property: e, depsCount: r, deps: a, missingProperty: o } }) => (0,
            t._)`{property: ${e},
    missingProperty: ${o},
    depsCount: ${r},
    deps: ${a}}`,
          }
          let o = {
            keyword: "dependencies",
            type: "object",
            schemaType: "object",
            error: e.error,
            code(e) {
              let [t, r] = (function ({ schema: e }) {
                let t = {},
                  r = {}
                for (let a in e) "__proto__" !== a && ((Array.isArray(e[a]) ? t : r)[a] = e[a])
                return [t, r]
              })(e)
              ;(s(e, t), i(e, r))
            },
          }
          function s(e, r = e.schema) {
            let { gen: o, data: i, it: n } = e
            if (0 === Object.keys(r).length) return
            let l = o.let("missing")
            for (let s in r) {
              let c = r[s]
              if (0 === c.length) continue
              let u = (0, a.propertyInData)(o, i, s, n.opts.ownProperties)
              ;(e.setParams({ property: s, depsCount: c.length, deps: c.join(", ") }),
                n.allErrors
                  ? o.if(u, () => {
                      for (let t of c) (0, a.checkReportMissingProp)(e, t)
                    })
                  : (o.if((0, t._)`${u} && (${(0, a.checkMissingProp)(e, c, l)})`),
                    (0, a.reportMissingProp)(e, l),
                    o.else()))
            }
          }
          function i(e, t = e.schema) {
            let { gen: o, data: s, keyword: n, it: l } = e,
              c = o.name("valid")
            for (let i in t)
              (0, r.alwaysValidSchema)(l, t[i]) ||
                (o.if(
                  (0, a.propertyInData)(o, s, i, l.opts.ownProperties),
                  () => {
                    let t = e.subschema({ keyword: n, schemaProp: i }, c)
                    e.mergeValidEvaluated(t, c)
                  },
                  () => o.var(c, !0),
                ),
                e.ok(c))
          }
          ;((e.validatePropertyDeps = s), (e.validateSchemaDeps = i), (e.default = o))
        }),
        ss = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = oP(),
            r = o$()
          e.default = {
            keyword: "propertyNames",
            type: "object",
            schemaType: ["object", "boolean"],
            error: {
              message: "property name must be valid",
              params: ({ params: e }) => (0, t._)`{propertyName: ${e.propertyName}}`,
            },
            code(e) {
              let { gen: a, schema: o, data: s, it: i } = e
              if ((0, r.alwaysValidSchema)(i, o)) return
              let n = a.name("valid")
              ;(a.forIn("key", s, (r) => {
                ;(e.setParams({ propertyName: r }),
                  e.subschema(
                    { keyword: "propertyNames", data: r, dataTypes: ["string"], propertyName: r, compositeRule: !0 },
                    n,
                  ),
                  a.if((0, t.not)(n), () => {
                    ;(e.error(!0), i.allErrors || a.break())
                  }))
              }),
                e.ok(n))
            },
          }
        }),
        si = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = oE(),
            r = oP(),
            a = oj(),
            o = o$()
          e.default = {
            keyword: "additionalProperties",
            type: ["object"],
            schemaType: ["boolean", "object"],
            allowUndefined: !0,
            trackErrors: !0,
            error: {
              message: "must NOT have additional properties",
              params: ({ params: e }) => (0, r._)`{additionalProperty: ${e.additionalProperty}}`,
            },
            code(e) {
              let { gen: s, schema: i, parentSchema: n, data: l, errsCount: c, it: u } = e
              if (!c) throw Error("ajv implementation error")
              let { allErrors: d, opts: p } = u
              if (((u.props = !0), "all" !== p.removeAdditional && (0, o.alwaysValidSchema)(u, i))) return
              let m = (0, t.allSchemaProperties)(n.properties),
                h = (0, t.allSchemaProperties)(n.patternProperties)
              function f(e) {
                s.code((0, r._)`delete ${l}[${e}]`)
              }
              function g(t) {
                if ("all" === p.removeAdditional || (p.removeAdditional && !1 === i)) return void f(t)
                if (!1 === i) {
                  ;(e.setParams({ additionalProperty: t }), e.error(), d || s.break())
                  return
                }
                if ("object" == typeof i && !(0, o.alwaysValidSchema)(u, i)) {
                  let a = s.name("valid")
                  "failing" === p.removeAdditional
                    ? (y(t, a, !1),
                      s.if((0, r.not)(a), () => {
                        ;(e.reset(), f(t))
                      }))
                    : (y(t, a), d || s.if((0, r.not)(a), () => s.break()))
                }
              }
              function y(t, r, a) {
                let s = { keyword: "additionalProperties", dataProp: t, dataPropType: o.Type.Str }
                ;(!1 === a && Object.assign(s, { compositeRule: !0, createErrors: !1, allErrors: !1 }),
                  e.subschema(s, r))
              }
              ;(s.forIn("key", l, (a) => {
                m.length || h.length
                  ? s.if(
                      (function (a) {
                        let i
                        if (m.length > 8) {
                          let e = (0, o.schemaRefOrVal)(u, n.properties, "properties")
                          i = (0, t.isOwnProperty)(s, e, a)
                        } else i = m.length ? (0, r.or)(...m.map((e) => (0, r._)`${a} === ${e}`)) : r.nil
                        return (
                          h.length &&
                            (i = (0, r.or)(i, ...h.map((o) => (0, r._)`${(0, t.usePattern)(e, o)}.test(${a})`))),
                          (0, r.not)(i)
                        )
                      })(a),
                      () => g(a),
                    )
                  : g(a)
              }),
                e.ok((0, r._)`${c} === ${a.default.errors}`))
            },
          }
        }),
        sn = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = oN(),
            r = oE(),
            a = o$(),
            o = si()
          e.default = {
            keyword: "properties",
            type: "object",
            schemaType: "object",
            code(e) {
              let { gen: s, schema: i, parentSchema: n, data: l, it: c } = e
              "all" === c.opts.removeAdditional &&
                void 0 === n.additionalProperties &&
                o.default.code(new t.KeywordCxt(c, o.default, "additionalProperties"))
              let u = (0, r.allSchemaProperties)(i)
              for (let e of u) c.definedProperties.add(e)
              c.opts.unevaluated &&
                u.length &&
                !0 !== c.props &&
                (c.props = a.mergeEvaluated.props(s, (0, a.toHash)(u), c.props))
              let d = u.filter((e) => !(0, a.alwaysValidSchema)(c, i[e]))
              if (0 === d.length) return
              let p = s.name("valid")
              for (let t of d) {
                var m
                ;(((m = t), c.opts.useDefaults && !c.compositeRule && void 0 !== i[m].default)
                  ? h(t)
                  : (s.if((0, r.propertyInData)(s, l, t, c.opts.ownProperties)),
                    h(t),
                    c.allErrors || s.else().var(p, !0),
                    s.endIf()),
                  e.it.definedProperties.add(t),
                  e.ok(p))
              }
              function h(t) {
                e.subschema({ keyword: "properties", schemaProp: t, dataProp: t }, p)
              }
            },
          }
        }),
        sl = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = oE(),
            r = oP(),
            a = o$(),
            o = o$()
          e.default = {
            keyword: "patternProperties",
            type: "object",
            schemaType: "object",
            code(e) {
              let { gen: s, schema: i, data: n, parentSchema: l, it: c } = e,
                { opts: u } = c,
                d = (0, t.allSchemaProperties)(i),
                p = d.filter((e) => (0, a.alwaysValidSchema)(c, i[e]))
              if (0 === d.length || (p.length === d.length && (!c.opts.unevaluated || !0 === c.props))) return
              let m = u.strictSchema && !u.allowMatchingProperties && l.properties,
                h = s.name("valid")
              !0 === c.props || c.props instanceof r.Name || (c.props = (0, o.evaluatedPropsToName)(s, c.props))
              let { props: f } = c
              for (let e of d)
                (m &&
                  (function (e) {
                    for (let t in m)
                      new RegExp(e).test(t) &&
                        (0, a.checkStrictMode)(c, `property ${t} matches pattern ${e} (use allowMatchingProperties)`)
                  })(e),
                  c.allErrors ? g(e) : (s.var(h, !0), g(e), s.if(h)))
              function g(a) {
                s.forIn("key", n, (i) => {
                  s.if((0, r._)`${(0, t.usePattern)(e, a)}.test(${i})`, () => {
                    let t = p.includes(a)
                    ;(t ||
                      e.subschema(
                        { keyword: "patternProperties", schemaProp: a, dataProp: i, dataPropType: o.Type.Str },
                        h,
                      ),
                      c.opts.unevaluated && !0 !== f
                        ? s.assign((0, r._)`${f}[${i}]`, !0)
                        : t || c.allErrors || s.if((0, r.not)(h), () => s.break()))
                  })
                })
              }
            },
          }
        }),
        sc = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = o$()
          e.default = {
            keyword: "not",
            schemaType: ["object", "boolean"],
            trackErrors: !0,
            code(e) {
              let { gen: r, schema: a, it: o } = e
              if ((0, t.alwaysValidSchema)(o, a)) return void e.fail()
              let s = r.name("valid")
              ;(e.subschema({ keyword: "not", compositeRule: !0, createErrors: !1, allErrors: !1 }, s),
                e.failResult(
                  s,
                  () => e.reset(),
                  () => e.error(),
                ))
            },
            error: { message: "must NOT be valid" },
          }
        }),
        su = P((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.default = {
              keyword: "anyOf",
              schemaType: "array",
              trackErrors: !0,
              code: oE().validateUnion,
              error: { message: "must match a schema in anyOf" },
            }))
        }),
        sd = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = oP(),
            r = o$()
          e.default = {
            keyword: "oneOf",
            schemaType: "array",
            trackErrors: !0,
            error: {
              message: "must match exactly one schema in oneOf",
              params: ({ params: e }) => (0, t._)`{passingSchemas: ${e.passing}}`,
            },
            code(e) {
              let { gen: a, schema: o, parentSchema: s, it: i } = e
              if (!Array.isArray(o)) throw Error("ajv implementation error")
              if (i.opts.discriminator && s.discriminator) return
              let n = a.let("valid", !1),
                l = a.let("passing", null),
                c = a.name("_valid")
              ;(e.setParams({ passing: l }),
                a.block(function () {
                  o.forEach((o, s) => {
                    let u
                    ;((0, r.alwaysValidSchema)(i, o)
                      ? a.var(c, !0)
                      : (u = e.subschema({ keyword: "oneOf", schemaProp: s, compositeRule: !0 }, c)),
                      s > 0 &&
                        a
                          .if((0, t._)`${c} && ${n}`)
                          .assign(n, !1)
                          .assign(l, (0, t._)`[${l}, ${s}]`)
                          .else(),
                      a.if(c, () => {
                        ;(a.assign(n, !0), a.assign(l, s), u && e.mergeEvaluated(u, t.Name))
                      }))
                  })
                }),
                e.result(
                  n,
                  () => e.reset(),
                  () => e.error(!0),
                ))
            },
          }
        }),
        sp = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = o$()
          e.default = {
            keyword: "allOf",
            schemaType: "array",
            code(e) {
              let { gen: r, schema: a, it: o } = e
              if (!Array.isArray(a)) throw Error("ajv implementation error")
              let s = r.name("valid")
              a.forEach((r, a) => {
                if ((0, t.alwaysValidSchema)(o, r)) return
                let i = e.subschema({ keyword: "allOf", schemaProp: a }, s)
                ;(e.ok(s), e.mergeEvaluated(i))
              })
            },
          }
        }),
        sm = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = oP(),
            r = o$()
          function a(e, t) {
            let a = e.schema[t]
            return void 0 !== a && !(0, r.alwaysValidSchema)(e, a)
          }
          e.default = {
            keyword: "if",
            schemaType: ["object", "boolean"],
            trackErrors: !0,
            error: {
              message: ({ params: e }) => (0, t.str)`must match "${e.ifClause}" schema`,
              params: ({ params: e }) => (0, t._)`{failingKeyword: ${e.ifClause}}`,
            },
            code(e) {
              let o,
                { gen: s, parentSchema: i, it: n } = e
              void 0 === i.then &&
                void 0 === i.else &&
                (0, r.checkStrictMode)(n, '"if" without "then" and "else" is ignored')
              let l = a(n, "then"),
                c = a(n, "else")
              if (!l && !c) return
              let u = s.let("valid", !0),
                d = s.name("_valid")
              if (
                ((o = e.subschema({ keyword: "if", compositeRule: !0, createErrors: !1, allErrors: !1 }, d)),
                e.mergeEvaluated(o),
                e.reset(),
                l && c)
              ) {
                let t = s.let("ifClause")
                ;(e.setParams({ ifClause: t }), s.if(d, p("then", t), p("else", t)))
              } else l ? s.if(d, p("then")) : s.if((0, t.not)(d), p("else"))
              function p(r, a) {
                return () => {
                  let o = e.subschema({ keyword: r }, d)
                  ;(s.assign(u, d),
                    e.mergeValidEvaluated(o, u),
                    a ? s.assign(a, (0, t._)`${r}`) : e.setParams({ ifClause: r }))
                }
              }
              e.pass(u, () => e.error(!0))
            },
          }
        }),
        sh = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = o$()
          e.default = {
            keyword: ["then", "else"],
            schemaType: ["object", "boolean"],
            code({ keyword: e, parentSchema: r, it: a }) {
              void 0 === r.if && (0, t.checkStrictMode)(a, `"${e}" without "if" is ignored`)
            },
          }
        }),
        sf = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = o7(),
            r = st(),
            a = se(),
            o = sr(),
            s = sa(),
            i = so(),
            n = ss(),
            l = si(),
            c = sn(),
            u = sl(),
            d = sc(),
            p = su(),
            m = sd(),
            h = sp(),
            f = sm(),
            g = sh()
          e.default = function (e = !1) {
            let y = [
              d.default,
              p.default,
              m.default,
              h.default,
              f.default,
              g.default,
              n.default,
              l.default,
              i.default,
              c.default,
              u.default,
            ]
            return (e ? y.push(r.default, o.default) : y.push(t.default, a.default), y.push(s.default), y)
          }
        }),
        sg = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = oP()
          e.default = {
            keyword: "format",
            type: ["number", "string"],
            schemaType: "string",
            $data: !0,
            error: {
              message: ({ schemaCode: e }) => (0, t.str)`must match format "${e}"`,
              params: ({ schemaCode: e }) => (0, t._)`{format: ${e}}`,
            },
            code(e, r) {
              let a,
                o,
                s,
                i,
                n,
                l,
                { gen: c, data: u, $data: d, schema: p, schemaCode: m, it: h } = e,
                { opts: f, errSchemaPath: g, schemaEnv: y, self: v } = h
              f.validateFormats &&
                (d
                  ? ((a = c.scopeValue("formats", { ref: v.formats, code: f.code.formats })),
                    (o = c.const("fDef", (0, t._)`${a}[${m}]`)),
                    (s = c.let("fType")),
                    (i = c.let("format")),
                    c.if(
                      (0, t._)`typeof ${o} == "object" && !(${o} instanceof RegExp)`,
                      () => c.assign(s, (0, t._)`${o}.type || "string"`).assign(i, (0, t._)`${o}.validate`),
                      () => c.assign(s, (0, t._)`"string"`).assign(i, o),
                    ),
                    e.fail$data(
                      (0, t.or)(
                        !1 === f.strictSchema ? t.nil : (0, t._)`${m} && !${i}`,
                        ((n = y.$async ? (0, t._)`(${o}.async ? await ${i}(${u}) : ${i}(${u}))` : (0, t._)`${i}(${u})`),
                        (l = (0, t._)`(typeof ${i} == "function" ? ${n} : ${i}.test(${u}))`),
                        (0, t._)`${i} && ${i} !== true && ${s} === ${r} && !${l}`),
                      ),
                    ))
                  : (function () {
                      var a
                      let o,
                        s,
                        i = v.formats[p]
                      if (!i) {
                        if (!1 === f.strictSchema) return v.logger.warn(n())
                        throw Error(n())
                        function n() {
                          return `unknown format "${p}" ignored in schema at path "${g}"`
                        }
                      }
                      if (!0 === i) return
                      let [l, d, m] =
                        ((o =
                          (a = i) instanceof RegExp
                            ? (0, t.regexpCode)(a)
                            : f.code.formats
                              ? (0, t._)`${f.code.formats}${(0, t.getProperty)(p)}`
                              : void 0),
                        (s = c.scopeValue("formats", { key: p, ref: a, code: o })),
                        "object" != typeof a || a instanceof RegExp
                          ? ["string", a, s]
                          : [a.type || "string", a.validate, (0, t._)`${s}.validate`])
                      l === r &&
                        e.pass(
                          (function () {
                            if ("object" == typeof i && !(i instanceof RegExp) && i.async) {
                              if (!y.$async) throw Error("async format in sync schema")
                              return (0, t._)`await ${m}(${u})`
                            }
                            return "function" == typeof d ? (0, t._)`${m}(${u})` : (0, t._)`${m}.test(${u})`
                          })(),
                        )
                    })())
            },
          }
        }),
        sy = P((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }), (e.default = [sg().default]))
        }),
        sv = P((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.contentVocabulary = e.metadataVocabulary = void 0),
            (e.metadataVocabulary = [
              "title",
              "description",
              "default",
              "deprecated",
              "readOnly",
              "writeOnly",
              "examples",
            ]),
            (e.contentVocabulary = ["contentMediaType", "contentEncoding", "contentSchema"]))
        }),
        s_ = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = oB(),
            r = o8(),
            a = sf(),
            o = sy(),
            s = sv()
          e.default = [t.default, r.default, (0, a.default)(), o.default, s.metadataVocabulary, s.contentVocabulary]
        }),
        sS = P((e) => {
          var t, r
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.DiscrError = void 0),
            ((r = t || (e.DiscrError = t = {})).Tag = "tag"),
            (r.Mapping = "mapping"))
        }),
        sb = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = oP(),
            r = sS(),
            a = oA(),
            o = oL(),
            s = o$()
          e.default = {
            keyword: "discriminator",
            type: "object",
            schemaType: "object",
            error: {
              message: ({ params: { discrError: e, tagName: t } }) =>
                e === r.DiscrError.Tag ? `tag "${t}" must be string` : `value of tag "${t}" must be in oneOf`,
              params: ({ params: { discrError: e, tag: r, tagName: a } }) =>
                (0, t._)`{error: ${e}, tag: ${a}, tagValue: ${r}}`,
            },
            code(e) {
              let { gen: i, data: n, schema: l, parentSchema: c, it: u } = e,
                { oneOf: d } = c
              if (!u.opts.discriminator) throw Error("discriminator: requires discriminator option")
              let p = l.propertyName
              if ("string" != typeof p) throw Error("discriminator: requires propertyName")
              if (l.mapping) throw Error("discriminator: mapping is not supported")
              if (!d) throw Error("discriminator: requires oneOf keyword")
              let m = i.let("valid", !1),
                h = i.const("tag", (0, t._)`${n}${(0, t.getProperty)(p)}`)
              ;(i.if(
                (0, t._)`typeof ${h} == "string"`,
                () =>
                  (function () {
                    let n = (function () {
                      var e
                      let t = {},
                        r = n(c),
                        i = !0
                      for (let t = 0; t < d.length; t++) {
                        let c = d[t]
                        if ((null == c ? void 0 : c.$ref) && !(0, s.schemaHasRulesButRef)(c, u.self.RULES)) {
                          let e = c.$ref
                          if (
                            ((c = a.resolveRef.call(u.self, u.schemaEnv.root, u.baseId, e)) instanceof a.SchemaEnv &&
                              (c = c.schema),
                            void 0 === c)
                          )
                            throw new o.default(u.opts.uriResolver, u.baseId, e)
                        }
                        let m = null == (e = null == c ? void 0 : c.properties) ? void 0 : e[p]
                        if ("object" != typeof m)
                          throw Error(
                            `discriminator: oneOf subschemas (or referenced schemas) must have "properties/${p}"`,
                          )
                        ;((i = i && (r || n(c))),
                          (function (e, t) {
                            if (e.const) l(e.const, t)
                            else if (e.enum) for (let r of e.enum) l(r, t)
                            else throw Error(`discriminator: "properties/${p}" must have "const" or "enum"`)
                          })(m, t))
                      }
                      if (!i) throw Error(`discriminator: "${p}" must be required`)
                      return t
                      function n({ required: e }) {
                        return Array.isArray(e) && e.includes(p)
                      }
                      function l(e, r) {
                        if ("string" != typeof e || e in t)
                          throw Error(`discriminator: "${p}" values must be unique strings`)
                        t[e] = r
                      }
                    })()
                    for (let r in (i.if(!1), n))
                      (i.elseIf((0, t._)`${h} === ${r}`),
                        i.assign(
                          m,
                          (function (r) {
                            let a = i.name("valid"),
                              o = e.subschema({ keyword: "oneOf", schemaProp: r }, a)
                            return (e.mergeEvaluated(o, t.Name), a)
                          })(n[r]),
                        ))
                    ;(i.else(), e.error(!1, { discrError: r.DiscrError.Mapping, tag: h, tagName: p }), i.endIf())
                  })(),
                () => e.error(!1, { discrError: r.DiscrError.Tag, tag: h, tagName: p }),
              ),
                e.ok(m))
            },
          }
        }),
        sP = P((e, t) => {
          t.exports = {
            $schema: "http://json-schema.org/draft-07/schema#",
            $id: "http://json-schema.org/draft-07/schema#",
            title: "Core schema meta-schema",
            definitions: {
              schemaArray: { type: "array", minItems: 1, items: { $ref: "#" } },
              nonNegativeInteger: { type: "integer", minimum: 0 },
              nonNegativeIntegerDefault0: { allOf: [{ $ref: "#/definitions/nonNegativeInteger" }, { default: 0 }] },
              simpleTypes: { enum: ["array", "boolean", "integer", "null", "number", "object", "string"] },
              stringArray: { type: "array", items: { type: "string" }, uniqueItems: !0, default: [] },
            },
            type: ["object", "boolean"],
            properties: {
              $id: { type: "string", format: "uri-reference" },
              $schema: { type: "string", format: "uri" },
              $ref: { type: "string", format: "uri-reference" },
              $comment: { type: "string" },
              title: { type: "string" },
              description: { type: "string" },
              default: !0,
              readOnly: { type: "boolean", default: !1 },
              examples: { type: "array", items: !0 },
              multipleOf: { type: "number", exclusiveMinimum: 0 },
              maximum: { type: "number" },
              exclusiveMaximum: { type: "number" },
              minimum: { type: "number" },
              exclusiveMinimum: { type: "number" },
              maxLength: { $ref: "#/definitions/nonNegativeInteger" },
              minLength: { $ref: "#/definitions/nonNegativeIntegerDefault0" },
              pattern: { type: "string", format: "regex" },
              additionalItems: { $ref: "#" },
              items: { anyOf: [{ $ref: "#" }, { $ref: "#/definitions/schemaArray" }], default: !0 },
              maxItems: { $ref: "#/definitions/nonNegativeInteger" },
              minItems: { $ref: "#/definitions/nonNegativeIntegerDefault0" },
              uniqueItems: { type: "boolean", default: !1 },
              contains: { $ref: "#" },
              maxProperties: { $ref: "#/definitions/nonNegativeInteger" },
              minProperties: { $ref: "#/definitions/nonNegativeIntegerDefault0" },
              required: { $ref: "#/definitions/stringArray" },
              additionalProperties: { $ref: "#" },
              definitions: { type: "object", additionalProperties: { $ref: "#" }, default: {} },
              properties: { type: "object", additionalProperties: { $ref: "#" }, default: {} },
              patternProperties: {
                type: "object",
                additionalProperties: { $ref: "#" },
                propertyNames: { format: "regex" },
                default: {},
              },
              dependencies: {
                type: "object",
                additionalProperties: { anyOf: [{ $ref: "#" }, { $ref: "#/definitions/stringArray" }] },
              },
              propertyNames: { $ref: "#" },
              const: !0,
              enum: { type: "array", items: !0, minItems: 1, uniqueItems: !0 },
              type: {
                anyOf: [
                  { $ref: "#/definitions/simpleTypes" },
                  { type: "array", items: { $ref: "#/definitions/simpleTypes" }, minItems: 1, uniqueItems: !0 },
                ],
              },
              format: { type: "string" },
              contentMediaType: { type: "string" },
              contentEncoding: { type: "string" },
              if: { $ref: "#" },
              then: { $ref: "#" },
              else: { $ref: "#" },
              allOf: { $ref: "#/definitions/schemaArray" },
              anyOf: { $ref: "#/definitions/schemaArray" },
              oneOf: { $ref: "#/definitions/schemaArray" },
              not: { $ref: "#" },
            },
            default: !0,
          }
        }),
        s$ = P((e, t) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.MissingRefError =
              e.ValidationError =
              e.CodeGen =
              e.Name =
              e.nil =
              e.stringify =
              e.str =
              e._ =
              e.KeywordCxt =
              e.Ajv =
                void 0))
          let r = oJ(),
            a = s_(),
            o = sb(),
            s = sP(),
            i = ["/properties"],
            n = "http://json-schema.org/draft-07/schema"
          var l = class extends r.default {
            _addVocabularies() {
              ;(super._addVocabularies(),
                a.default.forEach((e) => this.addVocabulary(e)),
                this.opts.discriminator && this.addKeyword(o.default))
            }
            _addDefaultMetaSchema() {
              if ((super._addDefaultMetaSchema(), !this.opts.meta)) return
              let e = this.opts.$data ? this.$dataMetaSchema(s, i) : s
              ;(this.addMetaSchema(e, n, !1), (this.refs["http://json-schema.org/schema"] = n))
            }
            defaultMeta() {
              return (this.opts.defaultMeta = super.defaultMeta() || (this.getSchema(n) ? n : void 0))
            }
          }
          ;((e.Ajv = l),
            (t.exports = e = l),
            (t.exports.Ajv = l),
            Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.default = l))
          var c = oN()
          Object.defineProperty(e, "KeywordCxt", {
            enumerable: !0,
            get: function () {
              return c.KeywordCxt
            },
          })
          var u = oP()
          ;(Object.defineProperty(e, "_", {
            enumerable: !0,
            get: function () {
              return u._
            },
          }),
            Object.defineProperty(e, "str", {
              enumerable: !0,
              get: function () {
                return u.str
              },
            }),
            Object.defineProperty(e, "stringify", {
              enumerable: !0,
              get: function () {
                return u.stringify
              },
            }),
            Object.defineProperty(e, "nil", {
              enumerable: !0,
              get: function () {
                return u.nil
              },
            }),
            Object.defineProperty(e, "Name", {
              enumerable: !0,
              get: function () {
                return u.Name
              },
            }),
            Object.defineProperty(e, "CodeGen", {
              enumerable: !0,
              get: function () {
                return u.CodeGen
              },
            }))
          var d = oz()
          Object.defineProperty(e, "ValidationError", {
            enumerable: !0,
            get: function () {
              return d.default
            },
          })
          var p = oL()
          Object.defineProperty(e, "MissingRefError", {
            enumerable: !0,
            get: function () {
              return p.default
            },
          })
        }),
        sj = P((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }), (e.dynamicAnchor = void 0))
          let t = oP(),
            r = oj(),
            a = oA(),
            o = oZ()
          function s(e, s) {
            let { gen: i, it: n } = e
            n.schemaEnv.root.dynamicAnchors[s] = !0
            let l = (0, t._)`${r.default.dynamicAnchors}${(0, t.getProperty)(s)}`,
              c =
                "#" === n.errSchemaPath
                  ? n.validateName
                  : (function (e) {
                      let { schemaEnv: t, schema: r, self: s } = e.it,
                        { root: i, baseId: n, localRefs: l, meta: c } = t.root,
                        { schemaId: u } = s.opts,
                        d = new a.SchemaEnv({ schema: r, schemaId: u, root: i, baseId: n, localRefs: l, meta: c })
                      return (a.compileSchema.call(s, d), (0, o.getValidate)(e, d))
                    })(e)
            i.if((0, t._)`!${l}`, () => i.assign(l, c))
          }
          ;((e.dynamicAnchor = s),
            (e.default = { keyword: "$dynamicAnchor", schemaType: "string", code: (e) => s(e, e.schema) }))
        }),
        sR = P((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }), (e.dynamicRef = void 0))
          let t = oP(),
            r = oj(),
            a = oZ()
          function o(e, o) {
            let { gen: s, keyword: i, it: n } = e
            if ("#" !== o[0]) throw Error(`"${i}" only supports hash fragment reference`)
            let l = o.slice(1)
            if (n.allErrors) c()
            else {
              let t = s.let("valid", !1)
              ;(c(t), e.ok(t))
            }
            function c(e) {
              if (n.schemaEnv.root.dynamicAnchors[l]) {
                let a = s.let("_v", (0, t._)`${r.default.dynamicAnchors}${(0, t.getProperty)(l)}`)
                s.if(a, u(a, e), u(n.validateName, e))
              } else u(n.validateName, e)()
            }
            function u(t, r) {
              return r
                ? () =>
                    s.block(() => {
                      ;((0, a.callRef)(e, t), s.let(r, !0))
                    })
                : () => (0, a.callRef)(e, t)
            }
          }
          ;((e.dynamicRef = o),
            (e.default = { keyword: "$dynamicRef", schemaType: "string", code: (e) => o(e, e.schema) }))
        }),
        sw = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = sj(),
            r = o$()
          e.default = {
            keyword: "$recursiveAnchor",
            schemaType: "boolean",
            code(e) {
              e.schema
                ? (0, t.dynamicAnchor)(e, "")
                : (0, r.checkStrictMode)(e.it, "$recursiveAnchor: false is ignored")
            },
          }
        }),
        sk = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = sR()
          e.default = { keyword: "$recursiveRef", schemaType: "string", code: (e) => (0, t.dynamicRef)(e, e.schema) }
        }),
        sI = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = sj(),
            r = sR(),
            a = sw(),
            o = sk()
          e.default = [t.default, r.default, a.default, o.default]
        }),
        sC = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = so()
          e.default = {
            keyword: "dependentRequired",
            type: "object",
            schemaType: "object",
            error: t.error,
            code: (e) => (0, t.validatePropertyDeps)(e),
          }
        }),
        sq = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = so()
          e.default = {
            keyword: "dependentSchemas",
            type: "object",
            schemaType: "object",
            code: (e) => (0, t.validateSchemaDeps)(e),
          }
        }),
        sE = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = o$()
          e.default = {
            keyword: ["maxContains", "minContains"],
            type: "array",
            schemaType: "number",
            code({ keyword: e, parentSchema: r, it: a }) {
              void 0 === r.contains && (0, t.checkStrictMode)(a, `"${e}" without "contains" is ignored`)
            },
          }
        }),
        sY = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = sC(),
            r = sq(),
            a = sE()
          e.default = [t.default, r.default, a.default]
        }),
        sT = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = oP(),
            r = o$(),
            a = oj()
          e.default = {
            keyword: "unevaluatedProperties",
            type: "object",
            schemaType: ["boolean", "object"],
            trackErrors: !0,
            error: {
              message: "must NOT have unevaluated properties",
              params: ({ params: e }) => (0, t._)`{unevaluatedProperty: ${e.unevaluatedProperty}}`,
            },
            code(e) {
              let { gen: o, schema: s, data: i, errsCount: n, it: l } = e
              if (!n) throw Error("ajv implementation error")
              let { allErrors: c, props: u } = l
              function d(a) {
                if (!1 === s) {
                  ;(e.setParams({ unevaluatedProperty: a }), e.error(), c || o.break())
                  return
                }
                if (!(0, r.alwaysValidSchema)(l, s)) {
                  let s = o.name("valid")
                  ;(e.subschema({ keyword: "unevaluatedProperties", dataProp: a, dataPropType: r.Type.Str }, s),
                    c || o.if((0, t.not)(s), () => o.break()))
                }
              }
              ;(u instanceof t.Name
                ? o.if((0, t._)`${u} !== true`, () =>
                    o.forIn("key", i, (e) => {
                      var r, a
                      return o.if(((r = u), (a = e), (0, t._)`!${r} || !${r}[${a}]`), () => d(e))
                    }),
                  )
                : !0 !== u &&
                  o.forIn("key", i, (e) =>
                    void 0 === u
                      ? d(e)
                      : o.if(
                          (function (e, r) {
                            let a = []
                            for (let o in e) !0 === e[o] && a.push((0, t._)`${r} !== ${o}`)
                            return (0, t.and)(...a)
                          })(u, e),
                          () => d(e),
                        ),
                  ),
                (l.props = !0),
                e.ok((0, t._)`${n} === ${a.default.errors}`))
            },
          }
        }),
        sO = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = oP(),
            r = o$()
          e.default = {
            keyword: "unevaluatedItems",
            type: "array",
            schemaType: ["boolean", "object"],
            error: {
              message: ({ params: { len: e } }) => (0, t.str)`must NOT have more than ${e} items`,
              params: ({ params: { len: e } }) => (0, t._)`{limit: ${e}}`,
            },
            code(e) {
              let { gen: a, schema: o, data: s, it: i } = e,
                n = i.items || 0
              if (!0 === n) return
              let l = a.const("len", (0, t._)`${s}.length`)
              if (!1 === o) (e.setParams({ len: n }), e.fail((0, t._)`${l} > ${n}`))
              else if ("object" == typeof o && !(0, r.alwaysValidSchema)(i, o)) {
                let o = a.var("valid", (0, t._)`${l} <= ${n}`)
                ;(a.if((0, t.not)(o), () => {
                  var s, c
                  ;((s = o),
                    (c = n),
                    void a.forRange("i", c, l, (o) => {
                      ;(e.subschema({ keyword: "unevaluatedItems", dataProp: o, dataPropType: r.Type.Num }, s),
                        i.allErrors || a.if((0, t.not)(s), () => a.break()))
                    }))
                }),
                  e.ok(o))
              }
              i.items = !0
            },
          }
        }),
        sx = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = sT(),
            r = sO()
          e.default = [t.default, r.default]
        }),
        sM = P((e, t) => {
          t.exports = {
            $schema: "https://json-schema.org/draft/2019-09/schema",
            $id: "https://json-schema.org/draft/2019-09/schema",
            $vocabulary: {
              "https://json-schema.org/draft/2019-09/vocab/core": !0,
              "https://json-schema.org/draft/2019-09/vocab/applicator": !0,
              "https://json-schema.org/draft/2019-09/vocab/validation": !0,
              "https://json-schema.org/draft/2019-09/vocab/meta-data": !0,
              "https://json-schema.org/draft/2019-09/vocab/format": !1,
              "https://json-schema.org/draft/2019-09/vocab/content": !0,
            },
            $recursiveAnchor: !0,
            title: "Core and Validation specifications meta-schema",
            allOf: [
              { $ref: "meta/core" },
              { $ref: "meta/applicator" },
              { $ref: "meta/validation" },
              { $ref: "meta/meta-data" },
              { $ref: "meta/format" },
              { $ref: "meta/content" },
            ],
            type: ["object", "boolean"],
            properties: {
              definitions: {
                $comment:
                  "While no longer an official keyword as it is replaced by $defs, this keyword is retained in the meta-schema to prevent incompatible extensions as it remains in common use.",
                type: "object",
                additionalProperties: { $recursiveRef: "#" },
                default: {},
              },
              dependencies: {
                $comment:
                  '"dependencies" is no longer a keyword, but schema authors should avoid redefining it to facilitate a smooth transition to "dependentSchemas" and "dependentRequired"',
                type: "object",
                additionalProperties: {
                  anyOf: [{ $recursiveRef: "#" }, { $ref: "meta/validation#/$defs/stringArray" }],
                },
              },
            },
          }
        }),
        sN = P((e, t) => {
          t.exports = {
            $schema: "https://json-schema.org/draft/2019-09/schema",
            $id: "https://json-schema.org/draft/2019-09/meta/applicator",
            $vocabulary: { "https://json-schema.org/draft/2019-09/vocab/applicator": !0 },
            $recursiveAnchor: !0,
            title: "Applicator vocabulary meta-schema",
            type: ["object", "boolean"],
            properties: {
              additionalItems: { $recursiveRef: "#" },
              unevaluatedItems: { $recursiveRef: "#" },
              items: { anyOf: [{ $recursiveRef: "#" }, { $ref: "#/$defs/schemaArray" }] },
              contains: { $recursiveRef: "#" },
              additionalProperties: { $recursiveRef: "#" },
              unevaluatedProperties: { $recursiveRef: "#" },
              properties: { type: "object", additionalProperties: { $recursiveRef: "#" }, default: {} },
              patternProperties: {
                type: "object",
                additionalProperties: { $recursiveRef: "#" },
                propertyNames: { format: "regex" },
                default: {},
              },
              dependentSchemas: { type: "object", additionalProperties: { $recursiveRef: "#" } },
              propertyNames: { $recursiveRef: "#" },
              if: { $recursiveRef: "#" },
              then: { $recursiveRef: "#" },
              else: { $recursiveRef: "#" },
              allOf: { $ref: "#/$defs/schemaArray" },
              anyOf: { $ref: "#/$defs/schemaArray" },
              oneOf: { $ref: "#/$defs/schemaArray" },
              not: { $recursiveRef: "#" },
            },
            $defs: { schemaArray: { type: "array", minItems: 1, items: { $recursiveRef: "#" } } },
          }
        }),
        sz = P((e, t) => {
          t.exports = {
            $schema: "https://json-schema.org/draft/2019-09/schema",
            $id: "https://json-schema.org/draft/2019-09/meta/content",
            $vocabulary: { "https://json-schema.org/draft/2019-09/vocab/content": !0 },
            $recursiveAnchor: !0,
            title: "Content vocabulary meta-schema",
            type: ["object", "boolean"],
            properties: {
              contentMediaType: { type: "string" },
              contentEncoding: { type: "string" },
              contentSchema: { $recursiveRef: "#" },
            },
          }
        }),
        sL = P((e, t) => {
          t.exports = {
            $schema: "https://json-schema.org/draft/2019-09/schema",
            $id: "https://json-schema.org/draft/2019-09/meta/core",
            $vocabulary: { "https://json-schema.org/draft/2019-09/vocab/core": !0 },
            $recursiveAnchor: !0,
            title: "Core vocabulary meta-schema",
            type: ["object", "boolean"],
            properties: {
              $id: {
                type: "string",
                format: "uri-reference",
                $comment: "Non-empty fragments not allowed.",
                pattern: "^[^#]*#?$",
              },
              $schema: { type: "string", format: "uri" },
              $anchor: { type: "string", pattern: "^[A-Za-z][-A-Za-z0-9.:_]*$" },
              $ref: { type: "string", format: "uri-reference" },
              $recursiveRef: { type: "string", format: "uri-reference" },
              $recursiveAnchor: { type: "boolean", default: !1 },
              $vocabulary: {
                type: "object",
                propertyNames: { type: "string", format: "uri" },
                additionalProperties: { type: "boolean" },
              },
              $comment: { type: "string" },
              $defs: { type: "object", additionalProperties: { $recursiveRef: "#" }, default: {} },
            },
          }
        }),
        sA = P((e, t) => {
          t.exports = {
            $schema: "https://json-schema.org/draft/2019-09/schema",
            $id: "https://json-schema.org/draft/2019-09/meta/format",
            $vocabulary: { "https://json-schema.org/draft/2019-09/vocab/format": !0 },
            $recursiveAnchor: !0,
            title: "Format vocabulary meta-schema",
            type: ["object", "boolean"],
            properties: { format: { type: "string" } },
          }
        }),
        sH = P((e, t) => {
          t.exports = {
            $schema: "https://json-schema.org/draft/2019-09/schema",
            $id: "https://json-schema.org/draft/2019-09/meta/meta-data",
            $vocabulary: { "https://json-schema.org/draft/2019-09/vocab/meta-data": !0 },
            $recursiveAnchor: !0,
            title: "Meta-data vocabulary meta-schema",
            type: ["object", "boolean"],
            properties: {
              title: { type: "string" },
              description: { type: "string" },
              default: !0,
              deprecated: { type: "boolean", default: !1 },
              readOnly: { type: "boolean", default: !1 },
              writeOnly: { type: "boolean", default: !1 },
              examples: { type: "array", items: !0 },
            },
          }
        }),
        sV = P((e, t) => {
          t.exports = {
            $schema: "https://json-schema.org/draft/2019-09/schema",
            $id: "https://json-schema.org/draft/2019-09/meta/validation",
            $vocabulary: { "https://json-schema.org/draft/2019-09/vocab/validation": !0 },
            $recursiveAnchor: !0,
            title: "Validation vocabulary meta-schema",
            type: ["object", "boolean"],
            properties: {
              multipleOf: { type: "number", exclusiveMinimum: 0 },
              maximum: { type: "number" },
              exclusiveMaximum: { type: "number" },
              minimum: { type: "number" },
              exclusiveMinimum: { type: "number" },
              maxLength: { $ref: "#/$defs/nonNegativeInteger" },
              minLength: { $ref: "#/$defs/nonNegativeIntegerDefault0" },
              pattern: { type: "string", format: "regex" },
              maxItems: { $ref: "#/$defs/nonNegativeInteger" },
              minItems: { $ref: "#/$defs/nonNegativeIntegerDefault0" },
              uniqueItems: { type: "boolean", default: !1 },
              maxContains: { $ref: "#/$defs/nonNegativeInteger" },
              minContains: { $ref: "#/$defs/nonNegativeInteger", default: 1 },
              maxProperties: { $ref: "#/$defs/nonNegativeInteger" },
              minProperties: { $ref: "#/$defs/nonNegativeIntegerDefault0" },
              required: { $ref: "#/$defs/stringArray" },
              dependentRequired: { type: "object", additionalProperties: { $ref: "#/$defs/stringArray" } },
              const: !0,
              enum: { type: "array", items: !0 },
              type: {
                anyOf: [
                  { $ref: "#/$defs/simpleTypes" },
                  { type: "array", items: { $ref: "#/$defs/simpleTypes" }, minItems: 1, uniqueItems: !0 },
                ],
              },
            },
            $defs: {
              nonNegativeInteger: { type: "integer", minimum: 0 },
              nonNegativeIntegerDefault0: { $ref: "#/$defs/nonNegativeInteger", default: 0 },
              simpleTypes: { enum: ["array", "boolean", "integer", "null", "number", "object", "string"] },
              stringArray: { type: "array", items: { type: "string" }, uniqueItems: !0, default: [] },
            },
          }
        }),
        sD = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = sM(),
            r = sN(),
            a = sz(),
            o = sL(),
            s = sA(),
            i = sH(),
            n = sV(),
            l = ["/properties"]
          e.default = function (e) {
            return ([t, r, a, o, c(this, s), i, c(this, n)].forEach((e) => this.addMetaSchema(e, void 0, !1)), this)
            function c(t, r) {
              return e ? t.$dataMetaSchema(r, l) : r
            }
          }
        }),
        sU = P((e, t) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.MissingRefError =
              e.ValidationError =
              e.CodeGen =
              e.Name =
              e.nil =
              e.stringify =
              e.str =
              e._ =
              e.KeywordCxt =
              e.Ajv2019 =
                void 0))
          let r = oJ(),
            a = s_(),
            o = sI(),
            s = sY(),
            i = sx(),
            n = sb(),
            l = sD(),
            c = "https://json-schema.org/draft/2019-09/schema"
          var u = class extends r.default {
            constructor(e = {}) {
              super({ ...e, dynamicRef: !0, next: !0, unevaluated: !0 })
            }
            _addVocabularies() {
              ;(super._addVocabularies(),
                this.addVocabulary(o.default),
                a.default.forEach((e) => this.addVocabulary(e)),
                this.addVocabulary(s.default),
                this.addVocabulary(i.default),
                this.opts.discriminator && this.addKeyword(n.default))
            }
            _addDefaultMetaSchema() {
              super._addDefaultMetaSchema()
              let { $data: e, meta: t } = this.opts
              t && (l.default.call(this, e), (this.refs["http://json-schema.org/schema"] = c))
            }
            defaultMeta() {
              return (this.opts.defaultMeta = super.defaultMeta() || (this.getSchema(c) ? c : void 0))
            }
          }
          ;((e.Ajv2019 = u),
            (t.exports = e = u),
            (t.exports.Ajv2019 = u),
            Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.default = u))
          var d = oN()
          Object.defineProperty(e, "KeywordCxt", {
            enumerable: !0,
            get: function () {
              return d.KeywordCxt
            },
          })
          var p = oP()
          ;(Object.defineProperty(e, "_", {
            enumerable: !0,
            get: function () {
              return p._
            },
          }),
            Object.defineProperty(e, "str", {
              enumerable: !0,
              get: function () {
                return p.str
              },
            }),
            Object.defineProperty(e, "stringify", {
              enumerable: !0,
              get: function () {
                return p.stringify
              },
            }),
            Object.defineProperty(e, "nil", {
              enumerable: !0,
              get: function () {
                return p.nil
              },
            }),
            Object.defineProperty(e, "Name", {
              enumerable: !0,
              get: function () {
                return p.Name
              },
            }),
            Object.defineProperty(e, "CodeGen", {
              enumerable: !0,
              get: function () {
                return p.CodeGen
              },
            }))
          var m = oz()
          Object.defineProperty(e, "ValidationError", {
            enumerable: !0,
            get: function () {
              return m.default
            },
          })
          var h = oL()
          Object.defineProperty(e, "MissingRefError", {
            enumerable: !0,
            get: function () {
              return h.default
            },
          })
        }),
        sK = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = oB(),
            r = o8(),
            a = sf(),
            o = sI(),
            s = sY(),
            i = sx(),
            n = sy(),
            l = sv()
          e.default = [
            o.default,
            t.default,
            r.default,
            (0, a.default)(!0),
            n.default,
            l.metadataVocabulary,
            l.contentVocabulary,
            s.default,
            i.default,
          ]
        }),
        sJ = P((e, t) => {
          t.exports = {
            $schema: "https://json-schema.org/draft/2020-12/schema",
            $id: "https://json-schema.org/draft/2020-12/schema",
            $vocabulary: {
              "https://json-schema.org/draft/2020-12/vocab/core": !0,
              "https://json-schema.org/draft/2020-12/vocab/applicator": !0,
              "https://json-schema.org/draft/2020-12/vocab/unevaluated": !0,
              "https://json-schema.org/draft/2020-12/vocab/validation": !0,
              "https://json-schema.org/draft/2020-12/vocab/meta-data": !0,
              "https://json-schema.org/draft/2020-12/vocab/format-annotation": !0,
              "https://json-schema.org/draft/2020-12/vocab/content": !0,
            },
            $dynamicAnchor: "meta",
            title: "Core and Validation specifications meta-schema",
            allOf: [
              { $ref: "meta/core" },
              { $ref: "meta/applicator" },
              { $ref: "meta/unevaluated" },
              { $ref: "meta/validation" },
              { $ref: "meta/meta-data" },
              { $ref: "meta/format-annotation" },
              { $ref: "meta/content" },
            ],
            type: ["object", "boolean"],
            $comment:
              "This meta-schema also defines keywords that have appeared in previous drafts in order to prevent incompatible extensions as they remain in common use.",
            properties: {
              definitions: {
                $comment: '"definitions" has been replaced by "$defs".',
                type: "object",
                additionalProperties: { $dynamicRef: "#meta" },
                deprecated: !0,
                default: {},
              },
              dependencies: {
                $comment:
                  '"dependencies" has been split and replaced by "dependentSchemas" and "dependentRequired" in order to serve their differing semantics.',
                type: "object",
                additionalProperties: {
                  anyOf: [{ $dynamicRef: "#meta" }, { $ref: "meta/validation#/$defs/stringArray" }],
                },
                deprecated: !0,
                default: {},
              },
              $recursiveAnchor: {
                $comment: '"$recursiveAnchor" has been replaced by "$dynamicAnchor".',
                $ref: "meta/core#/$defs/anchorString",
                deprecated: !0,
              },
              $recursiveRef: {
                $comment: '"$recursiveRef" has been replaced by "$dynamicRef".',
                $ref: "meta/core#/$defs/uriReferenceString",
                deprecated: !0,
              },
            },
          }
        }),
        sF = P((e, t) => {
          t.exports = {
            $schema: "https://json-schema.org/draft/2020-12/schema",
            $id: "https://json-schema.org/draft/2020-12/meta/applicator",
            $vocabulary: { "https://json-schema.org/draft/2020-12/vocab/applicator": !0 },
            $dynamicAnchor: "meta",
            title: "Applicator vocabulary meta-schema",
            type: ["object", "boolean"],
            properties: {
              prefixItems: { $ref: "#/$defs/schemaArray" },
              items: { $dynamicRef: "#meta" },
              contains: { $dynamicRef: "#meta" },
              additionalProperties: { $dynamicRef: "#meta" },
              properties: { type: "object", additionalProperties: { $dynamicRef: "#meta" }, default: {} },
              patternProperties: {
                type: "object",
                additionalProperties: { $dynamicRef: "#meta" },
                propertyNames: { format: "regex" },
                default: {},
              },
              dependentSchemas: { type: "object", additionalProperties: { $dynamicRef: "#meta" }, default: {} },
              propertyNames: { $dynamicRef: "#meta" },
              if: { $dynamicRef: "#meta" },
              then: { $dynamicRef: "#meta" },
              else: { $dynamicRef: "#meta" },
              allOf: { $ref: "#/$defs/schemaArray" },
              anyOf: { $ref: "#/$defs/schemaArray" },
              oneOf: { $ref: "#/$defs/schemaArray" },
              not: { $dynamicRef: "#meta" },
            },
            $defs: { schemaArray: { type: "array", minItems: 1, items: { $dynamicRef: "#meta" } } },
          }
        }),
        sZ = P((e, t) => {
          t.exports = {
            $schema: "https://json-schema.org/draft/2020-12/schema",
            $id: "https://json-schema.org/draft/2020-12/meta/unevaluated",
            $vocabulary: { "https://json-schema.org/draft/2020-12/vocab/unevaluated": !0 },
            $dynamicAnchor: "meta",
            title: "Unevaluated applicator vocabulary meta-schema",
            type: ["object", "boolean"],
            properties: { unevaluatedItems: { $dynamicRef: "#meta" }, unevaluatedProperties: { $dynamicRef: "#meta" } },
          }
        }),
        sB = P((e, t) => {
          t.exports = {
            $schema: "https://json-schema.org/draft/2020-12/schema",
            $id: "https://json-schema.org/draft/2020-12/meta/content",
            $vocabulary: { "https://json-schema.org/draft/2020-12/vocab/content": !0 },
            $dynamicAnchor: "meta",
            title: "Content vocabulary meta-schema",
            type: ["object", "boolean"],
            properties: {
              contentEncoding: { type: "string" },
              contentMediaType: { type: "string" },
              contentSchema: { $dynamicRef: "#meta" },
            },
          }
        }),
        sG = P((e, t) => {
          t.exports = {
            $schema: "https://json-schema.org/draft/2020-12/schema",
            $id: "https://json-schema.org/draft/2020-12/meta/core",
            $vocabulary: { "https://json-schema.org/draft/2020-12/vocab/core": !0 },
            $dynamicAnchor: "meta",
            title: "Core vocabulary meta-schema",
            type: ["object", "boolean"],
            properties: {
              $id: {
                $ref: "#/$defs/uriReferenceString",
                $comment: "Non-empty fragments not allowed.",
                pattern: "^[^#]*#?$",
              },
              $schema: { $ref: "#/$defs/uriString" },
              $ref: { $ref: "#/$defs/uriReferenceString" },
              $anchor: { $ref: "#/$defs/anchorString" },
              $dynamicRef: { $ref: "#/$defs/uriReferenceString" },
              $dynamicAnchor: { $ref: "#/$defs/anchorString" },
              $vocabulary: {
                type: "object",
                propertyNames: { $ref: "#/$defs/uriString" },
                additionalProperties: { type: "boolean" },
              },
              $comment: { type: "string" },
              $defs: { type: "object", additionalProperties: { $dynamicRef: "#meta" } },
            },
            $defs: {
              anchorString: { type: "string", pattern: "^[A-Za-z_][-A-Za-z0-9._]*$" },
              uriString: { type: "string", format: "uri" },
              uriReferenceString: { type: "string", format: "uri-reference" },
            },
          }
        }),
        sW = P((e, t) => {
          t.exports = {
            $schema: "https://json-schema.org/draft/2020-12/schema",
            $id: "https://json-schema.org/draft/2020-12/meta/format-annotation",
            $vocabulary: { "https://json-schema.org/draft/2020-12/vocab/format-annotation": !0 },
            $dynamicAnchor: "meta",
            title: "Format vocabulary meta-schema for annotation results",
            type: ["object", "boolean"],
            properties: { format: { type: "string" } },
          }
        }),
        sQ = P((e, t) => {
          t.exports = {
            $schema: "https://json-schema.org/draft/2020-12/schema",
            $id: "https://json-schema.org/draft/2020-12/meta/meta-data",
            $vocabulary: { "https://json-schema.org/draft/2020-12/vocab/meta-data": !0 },
            $dynamicAnchor: "meta",
            title: "Meta-data vocabulary meta-schema",
            type: ["object", "boolean"],
            properties: {
              title: { type: "string" },
              description: { type: "string" },
              default: !0,
              deprecated: { type: "boolean", default: !1 },
              readOnly: { type: "boolean", default: !1 },
              writeOnly: { type: "boolean", default: !1 },
              examples: { type: "array", items: !0 },
            },
          }
        }),
        sX = P((e, t) => {
          t.exports = {
            $schema: "https://json-schema.org/draft/2020-12/schema",
            $id: "https://json-schema.org/draft/2020-12/meta/validation",
            $vocabulary: { "https://json-schema.org/draft/2020-12/vocab/validation": !0 },
            $dynamicAnchor: "meta",
            title: "Validation vocabulary meta-schema",
            type: ["object", "boolean"],
            properties: {
              type: {
                anyOf: [
                  { $ref: "#/$defs/simpleTypes" },
                  { type: "array", items: { $ref: "#/$defs/simpleTypes" }, minItems: 1, uniqueItems: !0 },
                ],
              },
              const: !0,
              enum: { type: "array", items: !0 },
              multipleOf: { type: "number", exclusiveMinimum: 0 },
              maximum: { type: "number" },
              exclusiveMaximum: { type: "number" },
              minimum: { type: "number" },
              exclusiveMinimum: { type: "number" },
              maxLength: { $ref: "#/$defs/nonNegativeInteger" },
              minLength: { $ref: "#/$defs/nonNegativeIntegerDefault0" },
              pattern: { type: "string", format: "regex" },
              maxItems: { $ref: "#/$defs/nonNegativeInteger" },
              minItems: { $ref: "#/$defs/nonNegativeIntegerDefault0" },
              uniqueItems: { type: "boolean", default: !1 },
              maxContains: { $ref: "#/$defs/nonNegativeInteger" },
              minContains: { $ref: "#/$defs/nonNegativeInteger", default: 1 },
              maxProperties: { $ref: "#/$defs/nonNegativeInteger" },
              minProperties: { $ref: "#/$defs/nonNegativeIntegerDefault0" },
              required: { $ref: "#/$defs/stringArray" },
              dependentRequired: { type: "object", additionalProperties: { $ref: "#/$defs/stringArray" } },
            },
            $defs: {
              nonNegativeInteger: { type: "integer", minimum: 0 },
              nonNegativeIntegerDefault0: { $ref: "#/$defs/nonNegativeInteger", default: 0 },
              simpleTypes: { enum: ["array", "boolean", "integer", "null", "number", "object", "string"] },
              stringArray: { type: "array", items: { type: "string" }, uniqueItems: !0, default: [] },
            },
          }
        }),
        s0 = P((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = sJ(),
            r = sF(),
            a = sZ(),
            o = sB(),
            s = sG(),
            i = sW(),
            n = sQ(),
            l = sX(),
            c = ["/properties"]
          e.default = function (e) {
            return ([t, r, a, o, s, u(this, i), n, u(this, l)].forEach((e) => this.addMetaSchema(e, void 0, !1)), this)
            function u(t, r) {
              return e ? t.$dataMetaSchema(r, c) : r
            }
          }
        }),
        s1 = P((e, t) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.MissingRefError =
              e.ValidationError =
              e.CodeGen =
              e.Name =
              e.nil =
              e.stringify =
              e.str =
              e._ =
              e.KeywordCxt =
              e.Ajv2020 =
                void 0))
          let r = oJ(),
            a = sK(),
            o = sb(),
            s = s0(),
            i = "https://json-schema.org/draft/2020-12/schema"
          var n = class extends r.default {
            constructor(e = {}) {
              super({ ...e, dynamicRef: !0, next: !0, unevaluated: !0 })
            }
            _addVocabularies() {
              ;(super._addVocabularies(),
                a.default.forEach((e) => this.addVocabulary(e)),
                this.opts.discriminator && this.addKeyword(o.default))
            }
            _addDefaultMetaSchema() {
              super._addDefaultMetaSchema()
              let { $data: e, meta: t } = this.opts
              t && (s.default.call(this, e), (this.refs["http://json-schema.org/schema"] = i))
            }
            defaultMeta() {
              return (this.opts.defaultMeta = super.defaultMeta() || (this.getSchema(i) ? i : void 0))
            }
          }
          ;((e.Ajv2020 = n),
            (t.exports = e = n),
            (t.exports.Ajv2020 = n),
            Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.default = n))
          var l = oN()
          Object.defineProperty(e, "KeywordCxt", {
            enumerable: !0,
            get: function () {
              return l.KeywordCxt
            },
          })
          var c = oP()
          ;(Object.defineProperty(e, "_", {
            enumerable: !0,
            get: function () {
              return c._
            },
          }),
            Object.defineProperty(e, "str", {
              enumerable: !0,
              get: function () {
                return c.str
              },
            }),
            Object.defineProperty(e, "stringify", {
              enumerable: !0,
              get: function () {
                return c.stringify
              },
            }),
            Object.defineProperty(e, "nil", {
              enumerable: !0,
              get: function () {
                return c.nil
              },
            }),
            Object.defineProperty(e, "Name", {
              enumerable: !0,
              get: function () {
                return c.Name
              },
            }),
            Object.defineProperty(e, "CodeGen", {
              enumerable: !0,
              get: function () {
                return c.CodeGen
              },
            }))
          var u = oz()
          Object.defineProperty(e, "ValidationError", {
            enumerable: !0,
            get: function () {
              return u.default
            },
          })
          var d = oL()
          Object.defineProperty(e, "MissingRefError", {
            enumerable: !0,
            get: function () {
              return d.default
            },
          })
        }),
        s2 = P((e) => {
          function t(e, t) {
            return { validate: e, compare: t }
          }
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.formatNames = e.fastFormats = e.fullFormats = void 0),
            (e.fullFormats = {
              date: t(o, s),
              time: t(n(!0), l),
              "date-time": t(d(!0), p),
              "iso-time": t(n(), c),
              "iso-date-time": t(d(), m),
              duration: /^P(?!$)((\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+S)?)?|(\d+W)?)$/,
              uri: function (e) {
                return h.test(e) && f.test(e)
              },
              "uri-reference":
                /^(?:[a-z][a-z0-9+\-.]*:)?(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'"()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?(?:\?(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i,
              "uri-template":
                /^(?:(?:[^\x00-\x20"'<>%\\^`{|}]|%[0-9a-f]{2})|\{[+#./;?&=,!@|]?(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?(?:,(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?)*\})*$/i,
              url: /^(?:https?|ftp):\/\/(?:\S+(?::\S*)?@)?(?:(?!(?:10|127)(?:\.\d{1,3}){3})(?!(?:169\.254|192\.168)(?:\.\d{1,3}){2})(?!172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2})(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z0-9\u{00a1}-\u{ffff}]+-)*[a-z0-9\u{00a1}-\u{ffff}]+)(?:\.(?:[a-z0-9\u{00a1}-\u{ffff}]+-)*[a-z0-9\u{00a1}-\u{ffff}]+)*(?:\.(?:[a-z\u{00a1}-\u{ffff}]{2,})))(?::\d{2,5})?(?:\/[^\s]*)?$/iu,
              email:
                /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i,
              hostname:
                /^(?=.{1,253}\.?$)[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[-0-9a-z]{0,61}[0-9a-z])?)*\.?$/i,
              ipv4: /^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/,
              ipv6: /^((([0-9a-f]{1,4}:){7}([0-9a-f]{1,4}|:))|(([0-9a-f]{1,4}:){6}(:[0-9a-f]{1,4}|((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){5}(((:[0-9a-f]{1,4}){1,2})|:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){4}(((:[0-9a-f]{1,4}){1,3})|((:[0-9a-f]{1,4})?:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){3}(((:[0-9a-f]{1,4}){1,4})|((:[0-9a-f]{1,4}){0,2}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){2}(((:[0-9a-f]{1,4}){1,5})|((:[0-9a-f]{1,4}){0,3}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){1}(((:[0-9a-f]{1,4}){1,6})|((:[0-9a-f]{1,4}){0,4}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(:(((:[0-9a-f]{1,4}){1,7})|((:[0-9a-f]{1,4}){0,5}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:)))$/i,
              regex: function (e) {
                if (S.test(e)) return !1
                try {
                  return (new RegExp(e), !0)
                } catch (e) {
                  return !1
                }
              },
              uuid: /^(?:urn:uuid:)?[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i,
              "json-pointer": /^(?:\/(?:[^~/]|~0|~1)*)*$/,
              "json-pointer-uri-fragment": /^#(?:\/(?:[a-z0-9_\-.!$&'()*+,;:=@]|%[0-9a-f]{2}|~0|~1)*)*$/i,
              "relative-json-pointer": /^(?:0|[1-9][0-9]*)(?:#|(?:\/(?:[^~/]|~0|~1)*)*)$/,
              byte: function (e) {
                return ((g.lastIndex = 0), g.test(e))
              },
              int32: {
                type: "number",
                validate: function (e) {
                  return Number.isInteger(e) && e <= v && e >= y
                },
              },
              int64: {
                type: "number",
                validate: function (e) {
                  return Number.isInteger(e)
                },
              },
              float: { type: "number", validate: _ },
              double: { type: "number", validate: _ },
              password: !0,
              binary: !0,
            }),
            (e.fastFormats = {
              ...e.fullFormats,
              date: t(/^\d\d\d\d-[0-1]\d-[0-3]\d$/, s),
              time: t(/^(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)$/i, l),
              "date-time": t(
                /^\d\d\d\d-[0-1]\d-[0-3]\dt(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)$/i,
                p,
              ),
              "iso-time": t(/^(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)?$/i, c),
              "iso-date-time": t(
                /^\d\d\d\d-[0-1]\d-[0-3]\d[t\s](?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)?$/i,
                m,
              ),
              uri: /^(?:[a-z][a-z0-9+\-.]*:)(?:\/?\/)?[^\s]*$/i,
              "uri-reference": /^(?:(?:[a-z][a-z0-9+\-.]*:)?\/?\/)?(?:[^\\\s#][^\s#]*)?(?:#[^\\\s]*)?$/i,
              email:
                /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*$/i,
            }),
            (e.formatNames = Object.keys(e.fullFormats)))
          let r = /^(\d\d\d\d)-(\d\d)-(\d\d)$/,
            a = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
          function o(e) {
            var t
            let o = r.exec(e)
            if (!o) return !1
            let s = +o[1],
              i = +o[2],
              n = +o[3]
            return (
              i >= 1 &&
              i <= 12 &&
              n >= 1 &&
              n <= (2 === i && (t = s) % 4 == 0 && (t % 100 != 0 || t % 400 == 0) ? 29 : a[i])
            )
          }
          function s(e, t) {
            if (e && t) return e > t ? 1 : e < t ? -1 : 0
          }
          let i = /^(\d\d):(\d\d):(\d\d(?:\.\d+)?)(z|([+-])(\d\d)(?::?(\d\d))?)?$/i
          function n(e) {
            return function (t) {
              let r = i.exec(t)
              if (!r) return !1
              let a = +r[1],
                o = +r[2],
                s = +r[3],
                n = r[4],
                l = "-" === r[5] ? -1 : 1,
                c = +(r[6] || 0),
                u = +(r[7] || 0)
              if (c > 23 || u > 59 || (e && !n)) return !1
              if (a <= 23 && o <= 59 && s < 60) return !0
              let d = o - u * l,
                p = a - c * l - (d < 0)
              return (23 === p || -1 === p) && (59 === d || -1 === d) && s < 61
            }
          }
          function l(e, t) {
            if (!(e && t)) return
            let r = new Date("2020-01-01T" + e).valueOf(),
              a = new Date("2020-01-01T" + t).valueOf()
            if (r && a) return r - a
          }
          function c(e, t) {
            if (!(e && t)) return
            let r = i.exec(e),
              a = i.exec(t)
            if (r && a) return (e = r[1] + r[2] + r[3]) > (t = a[1] + a[2] + a[3]) ? 1 : e < t ? -1 : 0
          }
          let u = /t|\s/i
          function d(e) {
            let t = n(e)
            return function (e) {
              let r = e.split(u)
              return 2 === r.length && o(r[0]) && t(r[1])
            }
          }
          function p(e, t) {
            if (!(e && t)) return
            let r = new Date(e).valueOf(),
              a = new Date(t).valueOf()
            if (r && a) return r - a
          }
          function m(e, t) {
            if (!(e && t)) return
            let [r, a] = e.split(u),
              [o, i] = t.split(u),
              n = s(r, o)
            if (void 0 !== n) return n || l(a, i)
          }
          let h = /\/|:/,
            f =
              /^(?:[a-z][a-z0-9+\-.]*:)(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)(?:\?(?:[a-z0-9\-._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i,
            g = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/gm,
            y = -0x80000000,
            v = 0x7fffffff
          function _() {
            return !0
          }
          let S = /[^\\]\\Z/
        }),
        s9 = P((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }), (e.formatLimitDefinition = void 0))
          let t = s$(),
            r = oP(),
            a = r.operators,
            o = {
              formatMaximum: { okStr: "<=", ok: a.LTE, fail: a.GT },
              formatMinimum: { okStr: ">=", ok: a.GTE, fail: a.LT },
              formatExclusiveMaximum: { okStr: "<", ok: a.LT, fail: a.GTE },
              formatExclusiveMinimum: { okStr: ">", ok: a.GT, fail: a.LTE },
            }
          ;((e.formatLimitDefinition = {
            keyword: Object.keys(o),
            type: "string",
            schemaType: "string",
            $data: !0,
            error: {
              message: ({ keyword: e, schemaCode: t }) => (0, r.str)`should be ${o[e].okStr} ${t}`,
              params: ({ keyword: e, schemaCode: t }) => (0, r._)`{comparison: ${o[e].okStr}, limit: ${t}}`,
            },
            code(e) {
              let a,
                s,
                { gen: i, data: n, schemaCode: l, keyword: c, it: u } = e,
                { opts: d, self: p } = u
              if (!d.validateFormats) return
              let m = new t.KeywordCxt(u, p.RULES.all.format.definition, "format")
              function h(e) {
                return (0, r._)`${e}.compare(${n}, ${l}) ${o[c].fail} 0`
              }
              m.$data
                ? ((a = i.scopeValue("formats", { ref: p.formats, code: d.code.formats })),
                  (s = i.const("fmt", (0, r._)`${a}[${m.schemaCode}]`)),
                  e.fail$data(
                    (0, r.or)(
                      (0, r._)`typeof ${s} != "object"`,
                      (0, r._)`${s} instanceof RegExp`,
                      (0, r._)`typeof ${s}.compare != "function"`,
                      h(s),
                    ),
                  ))
                : (function () {
                    let t = m.schema,
                      a = p.formats[t]
                    if (!a || !0 === a) return
                    if ("object" != typeof a || a instanceof RegExp || "function" != typeof a.compare)
                      throw Error(`"${c}": format "${t}" does not define "compare" function`)
                    let o = i.scopeValue("formats", {
                      key: t,
                      ref: a,
                      code: d.code.formats ? (0, r._)`${d.code.formats}${(0, r.getProperty)(t)}` : void 0,
                    })
                    e.fail$data(h(o))
                  })()
            },
            dependencies: ["format"],
          }),
            (e.default = (t) => (t.addKeyword(e.formatLimitDefinition), t)))
        }),
        s5 = P((e, t) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let r = s2(),
            a = s9(),
            o = oP(),
            s = new o.Name("fullFormats"),
            i = new o.Name("fastFormats"),
            n = (e, t = { keywords: !0 }) => {
              if (Array.isArray(t)) return (l(e, t, r.fullFormats, s), e)
              let [o, n] = "fast" === t.mode ? [r.fastFormats, i] : [r.fullFormats, s]
              return (l(e, t.formats || r.formatNames, o, n), t.keywords && (0, a.default)(e), e)
            }
          function l(e, t, r, a) {
            var s
            for (let i of (null != (s = e.opts.code).formats ||
              (s.formats = (0, o._)`require("ajv-formats/dist/formats").${a}`),
            t))
              e.addFormat(i, r[i])
          }
          ;((n.get = (e, t = "full") => {
            let a = ("fast" === t ? r.fastFormats : r.fullFormats)[e]
            if (!a) throw Error(`Unknown format "${e}"`)
            return a
          }),
            (t.exports = e = n),
            Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.default = n))
        }),
        s3 = s$(),
        s4 = sU(),
        s6 = s1()
      let s8 = ((e, t, r) => {
        if ((t && "object" == typeof t) || "function" == typeof t)
          for (var a, o = _(t), s = 0, i = o.length; s < i; s++)
            ((a = o[s]),
              b.call(e, a) ||
                void 0 === a ||
                y(e, a, { get: ((e) => t[e]).bind(null, a), enumerable: !(r = v(t, a)) || r.enumerable }))
        return e
      })(y(null != (d = s5()) ? g(S(d)) : {}, "default", { value: d, enumerable: !0 }), d).default
      function s7(e) {
        let t = new e({ strict: !1, validateFormats: !0, validateSchema: !1, allErrors: !0 })
        return (s8(t), t)
      }
      var ie = class {
        _ajv
        _ajvDraft7
        _ajv2019
        _userAjv
        constructor(e) {
          ;((this._userAjv = void 0 !== e), (this._ajv = e))
        }
        get ajv() {
          return (this._ajv ??= s7(s6.Ajv2020))
        }
        _engineFor(e) {
          if (this._userAjv) return this.ajv
          let t = (function (e, t) {
            if (!("$schema" in e) || "string" != typeof e.$schema) return "2020-12"
            let r = e.$schema.replace(/#$/, "")
            if ($.has(r)) return "2020-12"
            if (j.has(r)) return "2019-09"
            if (R.has(r) || w.has(r)) return "draft-7"
            throw Error(
              `JSON Schema declares an unsupported dialect ("$schema": "${e.$schema.slice(0, 200)}"). The default validator supports JSON Schema 2020-12, 2019-09, draft-07, and draft-06; ${t}`,
            )
          })(e, "pass a pre-configured Ajv instance to AjvJsonSchemaValidator(ajv) to validate other dialects.")
          return "2020-12" === t
            ? this.ajv
            : "2019-09" === t
              ? (this._ajv2019 ??= s7(s4.Ajv2019))
              : (this._ajvDraft7 ??= s7(s3.Ajv))
        }
        getValidator(e) {
          let t = this._engineFor(e),
            r = "$id" in e && "string" == typeof e.$id ? (t.getSchema(e.$id) ?? t.compile(e)) : t.compile(e)
          return (e) =>
            r(e)
              ? { valid: !0, data: e, errorMessage: void 0 }
              : { valid: !1, data: void 0, errorMessage: t.errorsText(r.errors) }
        }
      }
      s3.Ajv
      var it = r(6467)
      let ir = Symbol.for("mcp.completable")
      function ia(e) {
        return !!e && "object" == typeof e && ir in e
      }
      function io(e, t) {
        return { method: e.method, params: { ...e.params, _meta: { ...e.params?._meta, [N]: t } } }
      }
      let is = new Set([
        "notifications/tools/list_changed",
        "notifications/prompts/list_changed",
        "notifications/resources/list_changed",
        "notifications/resources/updated",
      ])
      var ii = class {
        _subs = new Map()
        _serverCapabilities
        _serverInfo
        constructor(e = 1024, t, r) {
          ;((this._maxSubscriptions = e), (this._serverCapabilities = t), (this._serverInfo = r))
        }
        setServerCapabilities(e, t) {
          ;((this._serverCapabilities = e), void 0 !== t && (this._serverInfo = t))
        }
        has(e) {
          return this._subs.has(e)
        }
        serve(e) {
          var t
          let r, a, o
          if (void 0 === this._serverCapabilities)
            throw Error(
              "StdioListenRouter.serve() called before setServerCapabilities(); refusing to honor a filter without capabilities",
            )
          if (this._subs.size >= this._maxSubscriptions)
            return { jsonrpc: "2.0", id: e.id, error: { code: -32603, message: "Subscription limit reached" } }
          let s = (r = aY(aE).validateRequest("subscriptions/listen", e)).ok ? r.value.params?.notifications : void 0
          if (void 0 === s)
            return {
              jsonrpc: "2.0",
              id: e.id,
              error: {
                code: -32602,
                message: "Invalid params: 'notifications' is required and must be a valid SubscriptionFilter",
              },
            }
          let i =
            ((t = this._serverCapabilities),
            (a = {}),
            (o = (e) => void 0 === t || !0 === e),
            !0 === s.toolsListChanged && o(t?.tools?.listChanged) && (a.toolsListChanged = !0),
            !0 === s.promptsListChanged && o(t?.prompts?.listChanged) && (a.promptsListChanged = !0),
            !0 === s.resourcesListChanged && o(t?.resources?.listChanged) && (a.resourcesListChanged = !0),
            void 0 !== s.resourceSubscriptions &&
              s.resourceSubscriptions.length > 0 &&
              o(t?.resources?.subscribe) &&
              (a.resourceSubscriptions = [...s.resourceSubscriptions]),
            a)
          return (
            this._subs.set(e.id, i),
            io({ method: "notifications/subscriptions/acknowledged", params: { notifications: i } }, e.id)
          )
        }
        cancel(e) {
          return this._subs.delete(e)
        }
        routeOutbound(e) {
          if (!is.has(e.method)) return "passthrough"
          let t = e.params?.uri,
            r = (function (e, t) {
              switch (e) {
                case "notifications/tools/list_changed":
                  return { kind: "tools_list_changed" }
                case "notifications/prompts/list_changed":
                  return { kind: "prompts_list_changed" }
                case "notifications/resources/list_changed":
                  return { kind: "resources_list_changed" }
                default:
                  return { kind: "resource_updated", uri: t ?? "" }
              }
            })(e.method, "string" == typeof t ? t : void 0),
            a = []
          for (let [t, o] of this._subs)
            (function (e, t) {
              switch (t.kind) {
                case "tools_list_changed":
                  return !0 === e.toolsListChanged
                case "prompts_list_changed":
                  return !0 === e.promptsListChanged
                case "resources_list_changed":
                  return !0 === e.resourcesListChanged
                case "resource_updated":
                  return void 0 !== e.resourceSubscriptions && e.resourceSubscriptions.includes(t.uri)
              }
            })(o, r) && a.push(io({ method: e.method, params: e.params ?? {} }, t))
          return a
        }
        teardownAll() {
          let e = []
          for (let t of this._subs.keys())
            e.push({
              jsonrpc: "2.0",
              id: t,
              result: {
                resultType: "complete",
                _meta: { [N]: t, ...(void 0 !== this._serverInfo && { [x]: this._serverInfo }) },
              },
            })
          return (this._subs.clear(), e)
        }
      }
      function il(e, t, r) {
        if (null === r || "object" != typeof r || "string" != typeof r.method)
          throw new ap(
            ad.InternalError,
            `Handler for ${e} returned an invalid input request '${t}': each inputRequests entry must be an embedded elicitation/create, sampling/createMessage, or roots/list request`,
          )
        let a = (function (e) {
          switch (e.method) {
            case "elicitation/create":
              if (e.params?.mode === "url") return { elicitation: { url: {} } }
              return { elicitation: { form: {} } }
            case "sampling/createMessage": {
              let t = e.params
              if (void 0 !== t && (void 0 !== t.tools || void 0 !== t.toolChoice)) return { sampling: { tools: {} } }
              return { sampling: {} }
            }
            case "roots/list":
              return { roots: {} }
            default:
              return
          }
        })(r)
        if (void 0 === a)
          throw new ap(
            ad.InternalError,
            `Handler for ${e} returned an input request '${t}' of kind '${r.method}', which is not an embedded request the 2026-07-28 revision defines`,
          )
        return { embedded: r, required: a }
      }
      function ic(e, t) {
        if ("tools/call" === e) return { content: [{ type: "text", text: t }], isError: !0 }
        throw new ap(ad.InternalError, t)
      }
      var iu = class {
        constructor(e) {
          this._host = e
        }
        async fulfill(e, t, r, a, o) {
          let { maxRounds: s, roundTimeoutMs: i } = this._host,
            n = a.mcpReq.signal,
            l = o,
            c = 0
          for (;;) {
            let o
            if ((c += 1) > s)
              return ic(
                e,
                `Multi-round-trip request '${e}' still required input after ${s} rounds (inputRequired.maxRounds)`,
              )
            let u = l.inputRequests,
              d = null != u && Object.keys(u).length > 0,
              p = "string" == typeof l.requestState ? l.requestState : void 0
            if (!d && void 0 === p)
              throw new ap(
                ad.InternalError,
                `Handler for ${e} returned an input-required result with neither inputRequests nor requestState (every InputRequiredResult must include at least one of the two)`,
              )
            if (d) {
              let t = this._host.resolvedClientCapabilities(a),
                r = []
              for (let [a, o] of Object.entries(u)) {
                let { embedded: s, required: i } = il(e, a, o)
                if ("roots/list" !== s.method && void 0 === s.params)
                  throw new ap(
                    ad.InternalError,
                    `Handler for ${e} returned an input request '${a}' of kind '${s.method}' without params`,
                  )
                if (void 0 !== rK(i, t))
                  return ic(
                    e,
                    `Cannot request input '${a}' (${s.method}): the client on this 2025-era connection did not declare the required capability${void 0 === t ? " (no client capabilities are available on this connection \u2014 per-request legacy serving cannot receive server-to-client requests)" : ""}`,
                  )
                r.push([a, s])
              }
              let s = (function (e) {
                let t = new AbortController(),
                  r = () => t.abort(e?.reason)
                return (
                  e?.addEventListener("abort", r, { once: !0 }),
                  e?.aborted && t.abort(e.reason),
                  { signal: t.signal, abort: (e) => t.abort(e), dispose: () => e?.removeEventListener("abort", r) }
                )
              })(n)
              try {
                let e = {
                    relatedRequestId: a.mcpReq.id,
                    timeout: i,
                    resetTimeoutOnProgress: !0,
                    onprogress: () => {},
                    signal: s.signal,
                  },
                  t = await Promise.all(
                    r.map(async ([t, r]) => {
                      try {
                        return [t, await this._dispatchLeg(r, e)]
                      } catch (e) {
                        throw (s.abort(e), e)
                      }
                    }),
                  )
                o = Object.fromEntries(t)
              } catch (t) {
                if (n.aborted) throw t
                return ic(
                  e,
                  `Fulfilling input required by '${e}' failed: ${t instanceof Error ? t.message : String(t)}`,
                )
              } finally {
                s.dispose()
              }
            } else
              await (function (e) {
                return new Promise((t, r) => {
                  if (e?.aborted)
                    return void r(e.reason instanceof rD ? e.reason : new rD(rV.RequestTimeout, String(e.reason)))
                  let a = setTimeout(() => {
                      ;(e?.removeEventListener("abort", o), t())
                    }, 250),
                    o = () => {
                      ;(clearTimeout(a),
                        r(e?.reason instanceof rD ? e.reason : new rD(rV.RequestTimeout, String(e?.reason))))
                    }
                  e?.addEventListener("abort", o, { once: !0 })
                })
              })(n)
            let m = {
              ...a,
              mcpReq: {
                ...a.mcpReq,
                inputResponses: o,
                droppedInputResponseKeys: void 0,
                requestState: (function (e) {
                  return () => e
                })(p),
              },
            }
            if (void 0 !== p) {
              let t = await this._host.verifyRequestState(p, m, e)
              void 0 !== t && (m = od(m, t))
            }
            let h = await t(r, m)
            if (!aK(h)) return h
            l = h
          }
        }
        async _dispatchLeg(e, t) {
          switch (e.method) {
            case "elicitation/create": {
              let r = e.params
              return (
                "url" === r.mode &&
                  void 0 === r.elicitationId &&
                  (r = {
                    ...r,
                    elicitationId: (function () {
                      let e = globalThis.crypto
                      if (e?.randomUUID !== void 0) return e.randomUUID()
                      let t = new Uint8Array(16)
                      ;(e.getRandomValues(t), (t[6] = (15 & t[6]) | 64), (t[8] = (63 & t[8]) | 128))
                      let r = [...t].map((e) => e.toString(16).padStart(2, "0")).join("")
                      return `${r.slice(0, 8)}-${r.slice(8, 12)}-${r.slice(12, 16)}-${r.slice(16, 20)}-${r.slice(20)}`
                    })(),
                  }),
                await this._host.sendElicitation(r, t)
              )
            }
            case "sampling/createMessage":
              return await this._host.sendSampling(e.params, t)
            case "roots/list":
              return await this._host.listRoots(e.params, t)
          }
        }
      }
      let id = new Set(["tools/call", "prompts/get", "resources/read"])
      var ip = class extends op {
          _clientCapabilities
          _clientVersion
          static {
            ;((c = (e, t) => {
              let r = t.filter((t) => !e._supportedProtocolVersions.includes(t))
              ;(r.length > 0 && (e._supportedProtocolVersions = [...e._supportedProtocolVersions, ...r]),
                e.setRequestHandler("server/discover", () => e._ondiscover()))
            }),
              (u = (e) => e._serverInfo))
          }
          _capabilities
          _instructions
          _jsonSchemaValidator
          _cacheHints
          _requestStateVerify
          _inputRequiredServing
          _legacyShim
          _legacyInputRequiredShim() {
            return (this._legacyShim ??= new iu({
              maxRounds: this._inputRequiredServing.maxRounds,
              roundTimeoutMs: this._inputRequiredServing.roundTimeoutMs,
              resolvedClientCapabilities: (e) => this._inputRequestCapabilityView(e),
              verifyRequestState: (e, t, r) => this._verifyRequestState(e, t, r),
              sendElicitation: (e, t) => this._sendElicitationLeg(e, t, { validateAcceptedContent: !1 }),
              sendSampling: (e, t) => this.createMessage(e, t),
              listRoots: (e, t) => this.listRoots(e, t),
            }))
          }
          oninitialized
          constructor(e, t) {
            if (
              (super(t),
              (this._serverInfo = e),
              (this._capabilities = t?.capabilities ? { ...t.capabilities } : {}),
              (this._instructions = t?.instructions),
              (this._jsonSchemaValidator = t?.jsonSchemaValidator ?? new ie()),
              (this._requestStateVerify = t?.requestState?.verify),
              (this._inputRequiredServing = (function (e) {
                if (e?.maxRounds !== void 0 && (!Number.isInteger(e.maxRounds) || e.maxRounds < 1))
                  throw RangeError(`inputRequired.maxRounds must be a positive integer (got ${e.maxRounds})`)
                if (e?.roundTimeoutMs !== void 0 && (!Number.isFinite(e.roundTimeoutMs) || e.roundTimeoutMs <= 0))
                  throw RangeError(`inputRequired.roundTimeoutMs must be a positive number (got ${e.roundTimeoutMs})`)
                return {
                  maxRounds: e?.maxRounds ?? 8,
                  roundTimeoutMs: e?.roundTimeoutMs ?? 6e5,
                  legacyShim: e?.legacyShim ?? !0,
                }
              })(t?.inputRequired)),
              t?.cacheHints !== void 0)
            ) {
              for (let [e, r] of Object.entries(t.cacheHints)) void 0 !== r && au(r, `cacheHints['${e}']`)
              this._cacheHints = t.cacheHints
            }
            ;(this.setRequestHandler("initialize", (e) => this._oninitialize(e)),
              this.setNotificationHandler("notifications/initialized", () => this.oninitialized?.()),
              rZ(this._supportedProtocolVersions).length > 0 &&
                this.setRequestHandler("server/discover", () => this._ondiscover()),
              this._capabilities.logging && this._registerLoggingHandler())
          }
          async connect(e) {
            if (void 0 !== this.transport)
              throw new rD(
                rV.AlreadyConnected,
                "Use a separate Server instance per connection: this instance is already connected to a transport. To connect it to a new transport, call close() first.",
              )
            await super.connect(e)
          }
          _registerLoggingHandler() {
            this.setRequestHandler("logging/setLevel", async (e, t) => {
              let r = t.sessionId || t.http?.req?.headers.get("mcp-session-id") || void 0,
                { level: a } = e.params,
                o = rN.xL(t$, a)
              return (o.success && this._loggingLevels.set(r, o.data), {})
            })
          }
          buildContext(e, t) {
            let r = e.http || t?.request || t?.closeSSEStream || t?.closeStandaloneSSEStream
            return {
              ...e,
              mcpReq: {
                ...e.mcpReq,
                log: (t, r, a) => {
                  let o
                  if (!this._capabilities.logging) return Promise.resolve()
                  if (this._servedModernEra()) {
                    if (void 0 === (o = e.mcpReq.envelope?.[z])) return Promise.resolve()
                  } else o = this._loggingLevels.get(e.sessionId) ?? this._loggingLevels.get(void 0)
                  return void 0 !== o && this.LOG_LEVEL_SEVERITY.get(t) < this.LOG_LEVEL_SEVERITY.get(o)
                    ? Promise.resolve()
                    : e.mcpReq.notify({ method: "notifications/message", params: { level: t, data: r, logger: a } })
                },
                elicitInput: (e, t) => this.elicitInput(e, t),
                requestSampling: (e, t) => this.createMessage(e, t),
              },
              http: r
                ? {
                    ...e.http,
                    req: t?.request,
                    closeSSE: t?.closeSSEStream,
                    closeStandaloneSSE: t?.closeStandaloneSSEStream,
                  }
                : void 0,
            }
          }
          _loggingLevels = new Map()
          LOG_LEVEL_SEVERITY = new Map(t$.options.map((e, t) => [e, t]))
          isMessageIgnored = (e, t) => {
            let r = this._loggingLevels.get(t)
            return !!r && this.LOG_LEVEL_SEVERITY.get(e) < this.LOG_LEVEL_SEVERITY.get(r)
          }
          registerCapabilities(e) {
            if (this.transport)
              throw new rD(rV.AlreadyConnected, "Cannot register capabilities after connecting to transport")
            let t = !!this._capabilities.logging
            ;((this._capabilities = (function (e, t) {
              let r = { ...e }
              for (let e in t) {
                let a = t[e]
                if (void 0 === a) continue
                let o = r[e]
                r[e] = om(o) && om(a) ? { ...o, ...a } : a
              }
              return r
            })(this._capabilities, e)),
              !t && this._capabilities.logging && this._registerLoggingHandler())
          }
          _wrapHandler(e, t) {
            if ("tools/call" !== e) {
              let r = this._cacheHints?.[e],
                a = id.has(e)
              return void 0 !== r || a
                ? async (o, s) => {
                    let i = a ? await this._invokeInputRequiredCapableHandler(e, t, o, s) : await t(o, s)
                    if (aK(i)) {
                      if (!a)
                        throw new ap(
                          ad.InternalError,
                          `Handler for ${e} returned an input-required result, but only tools/call, prompts/get and resources/read support input_required (protocol revision 2026-07-28)`,
                        )
                      return i
                    }
                    return void 0 === r ? i : an(i, r)
                  }
                : async (r, a) => {
                    let o = await t(r, a)
                    if (aK(o))
                      throw new ap(
                        ad.InternalError,
                        `Handler for ${e} returned an input-required result, but only tools/call, prompts/get and resources/read support input_required (protocol revision 2026-07-28)`,
                      )
                    return o
                  }
            }
            return async (e, r) => {
              let a = aY(this._negotiatedProtocolVersion),
                o = a.validateRequest("tools/call", e)
              if (!o.ok)
                throw new ap(
                  "not-in-era" === o.reason ? ad.InternalError : ad.InvalidParams,
                  "not-in-era" === o.reason
                    ? "No wire schema for tools/call in the resolved era"
                    : `Invalid tools/call request: ${o.message}`,
                )
              let s = await this._invokeInputRequiredCapableHandler("tools/call", t, e, r)
              if (aK(s)) return s
              let i = rW(s),
                n = a.validateResult("tools/call", i)
              if (!n.ok)
                throw new ap(
                  "not-in-era" === n.reason ? ad.InternalError : ad.InvalidParams,
                  "not-in-era" === n.reason
                    ? "No wire schema for tools/call in the resolved era"
                    : `Invalid tools/call result: ${n.message}`,
                )
              return n.value
            }
          }
          _servedModernEra() {
            return void 0 !== this._negotiatedProtocolVersion && this._negotiatedProtocolVersion >= rJ
          }
          async _invokeInputRequiredCapableHandler(e, t, r, a) {
            let o,
              s = this._servedModernEra(),
              i = a.mcpReq.requestState()
            if (void 0 !== i && "string" != typeof i)
              throw new ap(ad.InvalidParams, "Invalid or expired requestState", { reason: "invalid_request_state" })
            let n = a
            if ("string" == typeof i) {
              let t = await this._verifyRequestState(i, a, e)
              void 0 !== t && (n = od(a, t))
            }
            try {
              o = await t(r, n)
            } catch (e) {
              if (e instanceof ap && e.code === ad.UrlElicitationRequired) {
                if (!s) throw e
                throw new ap(
                  ad.InternalError,
                  `URL elicitation cannot be signalled by throwing UrlElicitationRequiredError on protocol revision ${this._negotiatedProtocolVersion}: return inputRequired({ inputRequests: { \u{2026}: inputRequired.elicitUrl(...) } }) from the handler instead. The urlElicitationRequired error (-32042) of earlier revisions is not available on this revision.`,
                )
              }
              throw e
            }
            if (!aK(o)) return o
            if (!s) {
              if (!this._inputRequiredServing.legacyShim)
                throw new ap(
                  ad.InternalError,
                  `Handler for ${e} returned an input-required result, but this request is served on protocol revision ${this._negotiatedProtocolVersion ?? E}, which has no input_required vocabulary`,
                )
              return await this._legacyInputRequiredShim().fulfill(e, t, r, n, o)
            }
            let l = o.inputRequests,
              c = null != l && Object.keys(l).length > 0,
              u = "string" == typeof o.requestState
            if (!c && !u)
              throw new ap(
                ad.InternalError,
                `Handler for ${e} returned an input-required result with neither inputRequests nor requestState (every InputRequiredResult must include at least one of the two)`,
              )
            if (c) {
              let t = this._inputRequestCapabilityView(a)
              for (let [r, a] of Object.entries(l)) {
                let { embedded: o, required: s } = il(e, r, a),
                  i = rK(s, t)
                if (void 0 !== i)
                  throw new ag(
                    { requiredCapabilities: i },
                    `Cannot request input '${r}' (${o.method}): the request's client capabilities do not declare the required capability`,
                  )
              }
            }
            return o
          }
          async _verifyRequestState(e, t, r) {
            if (void 0 !== this._requestStateVerify)
              try {
                return await this._requestStateVerify(e, t)
              } catch (e) {
                throw (
                  this.onerror?.(
                    Error(`requestState verification rejected ${r}: ${e instanceof Error ? e.message : String(e)}`),
                  ),
                  new ap(ad.InvalidParams, "Invalid or expired requestState", { reason: "invalid_request_state" })
                )
              }
          }
          _inputRequestCapabilityView(e) {
            return this._servedModernEra() ? e.mcpReq.envelope?.[M] : this._clientCapabilities
          }
          _assertPushApiInServedEra(e) {
            if (this._servedModernEra())
              throw new rD(
                rV.MethodNotSupportedByProtocolVersion,
                `Server-to-client requests are not available on protocol revision ${this._negotiatedProtocolVersion}: '${e}' cannot be sent while serving a request on that revision. Return inputRequired({ ... }) from the handler instead \u{2014} the client fulfils the embedded requests and retries the original request (multi round-trip requests).`,
                { method: e, era: "2026-07-28" },
              )
          }
          assertCapabilityForMethod(e) {
            switch (e) {
              case "sampling/createMessage":
                if (!this._clientCapabilities?.sampling)
                  throw new rD(rV.CapabilityNotSupported, `Client does not support sampling (required for ${e})`)
                break
              case "elicitation/create":
                if (!this._clientCapabilities?.elicitation)
                  throw new rD(rV.CapabilityNotSupported, `Client does not support elicitation (required for ${e})`)
                break
              case "roots/list":
                if (!this._clientCapabilities?.roots)
                  throw new rD(rV.CapabilityNotSupported, `Client does not support listing roots (required for ${e})`)
            }
          }
          assertNotificationCapability(e) {
            switch (e) {
              case "notifications/message":
                if (!this._capabilities.logging)
                  throw new rD(rV.CapabilityNotSupported, `Server does not support logging (required for ${e})`)
                break
              case "notifications/resources/updated":
              case "notifications/resources/list_changed":
                if (!this._capabilities.resources)
                  throw new rD(
                    rV.CapabilityNotSupported,
                    `Server does not support notifying about resources (required for ${e})`,
                  )
                break
              case "notifications/tools/list_changed":
                if (!this._capabilities.tools)
                  throw new rD(
                    rV.CapabilityNotSupported,
                    `Server does not support notifying of tool list changes (required for ${e})`,
                  )
                break
              case "notifications/prompts/list_changed":
                if (!this._capabilities.prompts)
                  throw new rD(
                    rV.CapabilityNotSupported,
                    `Server does not support notifying of prompt list changes (required for ${e})`,
                  )
                break
              case "notifications/elicitation/complete":
                if (!this._clientCapabilities?.elicitation?.url)
                  throw new rD(rV.CapabilityNotSupported, `Client does not support URL elicitation (required for ${e})`)
            }
          }
          assertRequestHandlerCapability(e) {
            switch (e) {
              case "completion/complete":
                if (!this._capabilities.completions)
                  throw new rD(rV.CapabilityNotSupported, `Server does not support completions (required for ${e})`)
                break
              case "logging/setLevel":
                if (!this._capabilities.logging)
                  throw new rD(rV.CapabilityNotSupported, `Server does not support logging (required for ${e})`)
                break
              case "prompts/get":
              case "prompts/list":
                if (!this._capabilities.prompts)
                  throw new rD(rV.CapabilityNotSupported, `Server does not support prompts (required for ${e})`)
                break
              case "resources/list":
              case "resources/templates/list":
              case "resources/read":
                if (!this._capabilities.resources)
                  throw new rD(rV.CapabilityNotSupported, `Server does not support resources (required for ${e})`)
                break
              case "tools/call":
              case "tools/list":
                if (!this._capabilities.tools)
                  throw new rD(rV.CapabilityNotSupported, `Server does not support tools (required for ${e})`)
            }
          }
          async _oninitialize(e) {
            let t = e.params.protocolVersion
            ;((this._clientCapabilities = e.params.capabilities), (this._clientVersion = e.params.clientInfo))
            let r = this._supportedProtocolVersions.filter((e) => !(e >= rJ)),
              a = r.includes(t) ? t : (r[0] ?? E)
            return (
              (this._negotiatedProtocolVersion = a),
              this.transport?.setProtocolVersion?.(a),
              {
                protocolVersion: a,
                capabilities: this.getCapabilities(),
                serverInfo: this._serverInfo,
                ...(this._instructions && { instructions: this._instructions }),
              }
            )
          }
          _ondiscover() {
            return {
              supportedVersions: rZ(this._supportedProtocolVersions),
              capabilities: { ...this.getCapabilities() },
              ...(this._instructions && { instructions: this._instructions }),
            }
          }
          _outboundServerInfo() {
            return this._serverInfo
          }
          getClientCapabilities() {
            return this._clientCapabilities
          }
          getClientVersion() {
            return this._clientVersion
          }
          getNegotiatedProtocolVersion() {
            return this._negotiatedProtocolVersion
          }
          projectCallToolResult(e, t) {
            return this._wireCodec().projectCallToolResult(e, t)
          }
          getCapabilities() {
            return this._capabilities
          }
          async ping() {
            return (this._assertPushApiInServedEra("ping"), this.request({ method: "ping" }))
          }
          async createMessage(e, t) {
            if (
              (this._assertPushApiInServedEra("sampling/createMessage"),
              (e.tools || e.toolChoice) && !this._clientCapabilities?.sampling?.tools)
            )
              throw new rD(rV.CapabilityNotSupported, "Client does not support sampling tools capability.")
            if (e.messages.length > 0) {
              let t = e.messages.at(-1),
                r = Array.isArray(t.content) ? t.content : [t.content],
                a = r.some((e) => "tool_result" === e.type),
                o = e.messages.length > 1 ? e.messages.at(-2) : void 0,
                s = o ? (Array.isArray(o.content) ? o.content : [o.content]) : [],
                i = s.some((e) => "tool_use" === e.type)
              if (a) {
                if (r.some((e) => "tool_result" !== e.type))
                  throw new ap(
                    ad.InvalidParams,
                    "The last message must contain only tool_result content if any is present",
                  )
                if (!i)
                  throw new ap(
                    ad.InvalidParams,
                    "tool_result blocks are not matching any tool_use from the previous message",
                  )
              }
              if (i) {
                let e = new Set(s.filter((e) => "tool_use" === e.type).map((e) => e.id)),
                  t = new Set(r.filter((e) => "tool_result" === e.type).map((e) => e.toolUseId))
                if (e.size !== t.size || ![...e].every((e) => t.has(e)))
                  throw new ap(
                    ad.InvalidParams,
                    "ids of tool_result blocks and tool_use blocks from previous message do not match",
                  )
              }
            }
            let r = !!(e.tools || e.toolChoice),
              a = await this.request({ method: "sampling/createMessage", params: e }, t),
              o = this._wireCodec().samplingResultVariant(r, a)
            if (!o.ok)
              throw new rD(
                rV.InvalidResult,
                `Invalid sampling/createMessage result: ${"invalid" === o.reason ? o.message : o.reason}`,
              )
            return o.value
          }
          async elicitInput(e, t) {
            switch ((this._assertPushApiInServedEra("elicitation/create"), e.mode ?? "form")) {
              case "url":
                if (!this._clientCapabilities?.elicitation?.url)
                  throw new rD(rV.CapabilityNotSupported, "Client does not support url elicitation.")
                break
              case "form":
                if (!this._clientCapabilities?.elicitation?.form)
                  throw new rD(rV.CapabilityNotSupported, "Client does not support form elicitation.")
            }
            return this._sendElicitationLeg(e, t)
          }
          async _sendElicitationLeg(e, t, r) {
            let a = e.mode ?? "form",
              o = r?.validateAcceptedContent ?? !0
            switch (a) {
              case "url":
                return this.request({ method: "elicitation/create", params: e }, t)
              case "form": {
                let r = "form" === e.mode ? e : { ...e, mode: "form" },
                  a = await this.request({ method: "elicitation/create", params: r }, t)
                if (o && "accept" === a.action && a.content && r.requestedSchema)
                  try {
                    let e = this._jsonSchemaValidator.getValidator(r.requestedSchema)(a.content)
                    if (!e.valid)
                      throw new ap(
                        ad.InvalidParams,
                        `Elicitation response content does not match requested schema: ${e.errorMessage}`,
                      )
                  } catch (e) {
                    if (e instanceof ap) throw e
                    throw new ap(
                      ad.InternalError,
                      `Error validating elicitation response: ${e instanceof Error ? e.message : String(e)}`,
                    )
                  }
                return a
              }
            }
          }
          createElicitationCompletionNotifier(e, t) {
            if (!this._clientCapabilities?.elicitation?.url)
              throw new rD(
                rV.CapabilityNotSupported,
                "Client does not support URL elicitation (required for notifications/elicitation/complete)",
              )
            return () =>
              this.notification({ method: "notifications/elicitation/complete", params: { elicitationId: e } }, t)
          }
          async listRoots(e, t) {
            return (this._assertPushApiInServedEra("roots/list"), this.request({ method: "roots/list", params: e }, t))
          }
          async sendLoggingMessage(e, t) {
            if (this._capabilities.logging && !this.isMessageIgnored(e.level, t))
              return this.notification({ method: "notifications/message", params: e })
          }
          async sendResourceUpdated(e) {
            return this.notification({ method: "notifications/resources/updated", params: e })
          }
          async sendResourceListChanged() {
            return this.notification({ method: "notifications/resources/list_changed" })
          }
          async sendToolListChanged() {
            return this.notification({ method: "notifications/tools/list_changed" })
          }
          async sendPromptListChanged() {
            return this.notification({ method: "notifications/prompts/list_changed" })
          }
        },
        im = class {
          server
          _maxToolInputElements
          _registeredResources = {}
          _registeredResourceTemplates = {}
          _registeredTools = {}
          _registeredPrompts = {}
          _toolInputSchemaJson = {}
          toolInputSchemaJson(e) {
            let t = this._registeredTools[e]
            if (void 0 !== t && t.enabled) {
              if (Object.hasOwn(this._toolInputSchemaJson, e)) return this._toolInputSchemaJson[e]
              if (void 0 === t.inputSchema) return ig
              try {
                let r = a5(t.inputSchema, "input")
                return ((this._toolInputSchemaJson[e] = r), r)
              } catch {
                return
              }
            }
          }
          constructor(e, t) {
            ;((this.server = new ip(e, t)),
              (this._maxToolInputElements = (function (e) {
                if (void 0 !== e && 1 / 0 !== e) {
                  if ("number" != typeof e || Number.isNaN(e) || e < 1)
                    throw RangeError(
                      `maxToolInputElements must be a number of at least 1, or Infinity, got ${String(e)}`,
                    )
                  return e
                }
              })(t?.maxToolInputElements)),
              t?.capabilities?.tools && this.setToolRequestHandlers(),
              t?.capabilities?.resources && this.setResourceRequestHandlers(),
              t?.capabilities?.prompts && this.setPromptRequestHandlers())
          }
          async connect(e) {
            return (
              "object" == typeof e &&
                null !== e &&
                "setScopeChallengeResolver" in e &&
                "function" == typeof e.setScopeChallengeResolver &&
                e.setScopeChallengeResolver((e) => this.resolveScopeChallenge(e)),
              await this.server.connect(e)
            )
          }
          async close() {
            await this.server.close()
          }
          resolveScopeChallenge = (e) => {
            switch (e.request.method) {
              case "tools/call": {
                let t = e.request.params?.name
                if ("string" != typeof t) return
                let r = this._registeredTools[t]
                if (void 0 === r || !r.enabled) return
                return r.scopeChallenge?.(e)
              }
              case "resources/read": {
                let t,
                  r = e.request.params?.uri
                if ("string" != typeof r) return
                try {
                  t = new URL(r)
                } catch {
                  return
                }
                let a = this._registeredResources[t.toString()]
                if (void 0 !== a) return a.enabled ? a.scopeChallenge?.(e) : void 0
                for (let r of Object.values(this._registeredResourceTemplates))
                  if (r.resourceTemplate.uriTemplate.match(t.toString()))
                    return r.enabled ? r.scopeChallenge?.(e) : void 0
                return
              }
              case "prompts/get": {
                let t = e.request.params?.name
                if ("string" != typeof t) return
                let r = this._registeredPrompts[t]
                if (void 0 === r || !r.enabled) return
                return r.scopeChallenge?.(e)
              }
              default:
                return
            }
          }
          _toolHandlersInitialized = !1
          setToolRequestHandlers() {
            this._toolHandlersInitialized ||
              (this.server.assertCanSetRequestHandler("tools/list"),
              this.server.assertCanSetRequestHandler("tools/call"),
              this.server.registerCapabilities({
                tools: { listChanged: this.server.getCapabilities().tools?.listChanged ?? !0 },
              }),
              this.server.setRequestHandler("tools/list", () => ({
                tools: Object.entries(this._registeredTools)
                  .filter(([, e]) => e.enabled)
                  .map(([e, t]) => {
                    let r = {
                      name: e,
                      title: t.title,
                      description: t.description,
                      inputSchema: t.inputSchema
                        ? (function (e, t) {
                            let r,
                              a,
                              o,
                              s,
                              i = a5(t, "input"),
                              n =
                                ((r = []),
                                (a = new Map()),
                                void 0 ===
                                (s = (o = (e, t, s) => {
                                  if (null === e || "object" != typeof e) return
                                  if (aJ in e) {
                                    if (!s || 0 === t.length)
                                      return `${aW(t)}: x-mcp-header is only permitted on properties statically reachable via a chain of 'properties' keys (not under items, additionalProperties, oneOf/anyOf/allOf/not, if/then/else, or $ref)`
                                    let o = e[aJ]
                                    if ("string" != typeof o || 0 === o.length)
                                      return `${aW(t)}: x-mcp-header MUST be a non-empty string`
                                    if (!aF.test(o))
                                      return `${aW(t)}: x-mcp-header '${o}' is not a valid RFC 9110 token (no spaces, control characters or HTTP delimiters)`
                                    let i = "string" == typeof e.type ? e.type : void 0
                                    if (void 0 === i || !aZ.has(i))
                                      return `${aW(t)}: x-mcp-header is only permitted on primitive-typed properties (string, integer, boolean); got ${i ?? "<none>"}`
                                    let n = o.toLowerCase(),
                                      l = a.get(n)
                                    if (void 0 !== l)
                                      return `x-mcp-header '${o}' is not case-insensitively unique (also declared as '${l}')`
                                    ;(a.set(n, o), r.push({ path: t, headerName: o, type: i }))
                                  }
                                  let i = e.properties
                                  if (null !== i && "object" == typeof i)
                                    for (let [e, r] of Object.entries(i)) {
                                      let a = o(r, [...t, e], s)
                                      if (void 0 !== a) return a
                                    }
                                  for (let r of aB) {
                                    let a = e[r]
                                    if (void 0 !== a)
                                      for (let e of Array.isArray(a)
                                        ? a
                                        : null !== a && "object" == typeof a && aG.has(r)
                                          ? Object.values(a)
                                          : [a]) {
                                        let a = o(e, [...t, `<${r}>`], !1)
                                        if (void 0 !== a) return a
                                      }
                                  }
                                })(i, [], !0))
                                  ? { valid: !0, declarations: r }
                                  : { valid: !1, reason: s })
                            return (
                              n.valid ||
                                console.warn(
                                  `[mcp-sdk] tool '${e}' carries an invalid x-mcp-header declaration and will be excluded by conforming Streamable HTTP clients: ${n.reason}`,
                                ),
                              i
                            )
                          })(e, t.inputSchema)
                        : ig,
                      annotations: t.annotations,
                      icons: t.icons,
                      execution: t.execution,
                      _meta: t._meta,
                    }
                    return (t.outputSchema && (r.outputSchema = a5(t.outputSchema, "output")), r)
                  }),
              })),
              this.server.setRequestHandler("tools/call", async (e, t) => {
                let r = this._registeredTools[e.params.name]
                if (!r) throw new ap(ad.InvalidParams, `Tool ${e.params.name} not found`)
                if (!r.enabled) throw new ap(ad.InvalidParams, `Tool ${e.params.name} disabled`)
                try {
                  let a = await this.validateToolInput(r, e.params.arguments, e.params.name),
                    o = await this.executeToolHandler(r, a, t)
                  if ((await this.validateToolOutput(r, o, e.params.name), aK(o))) return o
                  return this.server.projectCallToolResult(o, r.outputSchemaJson)
                } catch (e) {
                  if (e instanceof ap && e.code === ad.UrlElicitationRequired) throw e
                  return this.createToolError(e instanceof Error ? e.message : String(e))
                }
              }),
              (this._toolHandlersInitialized = !0))
          }
          createToolError(e) {
            return { content: [{ type: "text", text: e }], isError: !0 }
          }
          async validateToolInput(e, t, r) {
            if (
              void 0 !== this._maxToolInputElements &&
              (function (e, t) {
                let r = 0,
                  a = [e]
                for (; a.length > 0;) {
                  let e = a.pop()
                  if (null !== e && "object" == typeof e)
                    if (Array.isArray(e))
                      for (let o of e) {
                        if (++r > t) return r
                        null !== o && "object" == typeof o && a.push(o)
                      }
                    else
                      for (let o in e) {
                        if (!Object.prototype.hasOwnProperty.call(e, o)) continue
                        if (++r > t) return r
                        let s = e[o]
                        null !== s && "object" == typeof s && a.push(s)
                      }
                }
                return r
              })(t, this._maxToolInputElements) > this._maxToolInputElements
            )
              throw new ap(
                ad.InvalidParams,
                `Invalid arguments for tool ${r}: arguments contain more than the maximum of ${this._maxToolInputElements} elements`,
              )
            if (!e.inputSchema) return
            let a = await a3(e.inputSchema, t ?? {})
            if (!a.success)
              throw new ap(ad.InvalidParams, `Input validation error: Invalid arguments for tool ${r}: ${a.error}`)
            return a.data
          }
          async validateToolOutput(e, t, r) {
            if (!e.outputSchema || aK(t) || t.isError) return
            if (void 0 === t.structuredContent)
              throw new ap(
                ad.InvalidParams,
                `Output validation error: Tool ${r} has an output schema but no structured content was provided`,
              )
            let a = await a3(e.outputSchema, t.structuredContent)
            if (!a.success)
              throw new ap(
                ad.InvalidParams,
                `Output validation error: Invalid structured content for tool ${r}: ${a.error}`,
              )
          }
          async executeToolHandler(e, t, r) {
            return e.executor(t, r)
          }
          _completionHandlerInitialized = !1
          setCompletionRequestHandler() {
            this._completionHandlerInitialized ||
              (this.server.assertCanSetRequestHandler("completion/complete"),
              this.server.registerCapabilities({ completions: {} }),
              this.server.setRequestHandler("completion/complete", async (e) => {
                switch (e.params.ref.type) {
                  case "ref/prompt":
                    if ("ref/prompt" !== e.params.ref.type)
                      throw TypeError(`Expected CompleteRequestPrompt, but got ${e.params.ref.type}`)
                    return this.handlePromptCompletion(e, e.params.ref)
                  case "ref/resource":
                    if ("ref/resource" !== e.params.ref.type)
                      throw TypeError(`Expected CompleteRequestResourceTemplate, but got ${e.params.ref.type}`)
                    return this.handleResourceCompletion(e, e.params.ref)
                  default:
                    throw new ap(ad.InvalidParams, `Invalid completion reference: ${e.params.ref}`)
                }
              }),
              (this._completionHandlerInitialized = !0))
          }
          async handlePromptCompletion(e, t) {
            let r = this._registeredPrompts[t.name]
            if (!r) throw new ap(ad.InvalidParams, `Prompt ${t.name} not found`)
            if (!r.enabled) throw new ap(ad.InvalidParams, `Prompt ${t.name} disabled`)
            if (!r.argsSchema) return iS
            let a = iP(ib(r.argsSchema)?.[e.params.argument.name])
            if (!ia(a)) return iS
            let o = a[ir]?.complete
            return o ? i_(await o(e.params.argument.value, e.params.context)) : iS
          }
          async handleResourceCompletion(e, t) {
            let r = Object.values(this._registeredResourceTemplates).find(
              (e) => e.resourceTemplate.uriTemplate.toString() === t.uri,
            )
            if (!r) {
              if (this._registeredResources[t.uri]) return iS
              throw new ap(ad.InvalidParams, `Resource template ${e.params.ref.uri} not found`)
            }
            let a = r.resourceTemplate.completeCallback(e.params.argument.name)
            return a ? i_(await a(e.params.argument.value, e.params.context)) : iS
          }
          _resourceHandlersInitialized = !1
          setResourceRequestHandlers() {
            this._resourceHandlersInitialized ||
              (this.server.assertCanSetRequestHandler("resources/list"),
              this.server.assertCanSetRequestHandler("resources/templates/list"),
              this.server.assertCanSetRequestHandler("resources/read"),
              this.server.registerCapabilities({
                resources: { listChanged: this.server.getCapabilities().resources?.listChanged ?? !0 },
              }),
              this.server.setRequestHandler("resources/list", async (e, t) => {
                let r = Object.entries(this._registeredResources)
                    .filter(([e, t]) => t.enabled)
                    .map(([e, t]) => ({ uri: e, name: t.name, ...t.metadata })),
                  a = []
                for (let e of Object.values(this._registeredResourceTemplates))
                  if (e.resourceTemplate.listCallback)
                    for (let r of (await e.resourceTemplate.listCallback(t)).resources) a.push({ ...e.metadata, ...r })
                return { resources: [...r, ...a] }
              }),
              this.server.setRequestHandler("resources/templates/list", async () => ({
                resourceTemplates: Object.entries(this._registeredResourceTemplates).map(([e, t]) => ({
                  name: e,
                  uriTemplate: t.resourceTemplate.uriTemplate.toString(),
                  ...t.metadata,
                })),
              })),
              this.server.setRequestHandler("resources/read", async (e, t) => {
                let r
                try {
                  r = new URL(e.params.uri)
                } catch {
                  throw new ap(ad.InvalidParams, `Resource URI ${e.params.uri} is invalid`, {
                    uri: e.params.uri,
                    reason: "invalid_uri",
                  })
                }
                let a = this._registeredResources[r.toString()]
                if (a) {
                  if (!a.enabled) throw new ap(ad.InvalidParams, `Resource ${r} disabled`)
                  return an(await a.readCallback(r, t), a.cacheHint)
                }
                for (let e of Object.values(this._registeredResourceTemplates)) {
                  let a = e.resourceTemplate.uriTemplate.match(r.toString())
                  if (a) {
                    if (!e.enabled)
                      throw new ap(ad.InvalidParams, `Resource template ${e.resourceTemplate.uriTemplate} disabled`)
                    return an(await e.readCallback(r, a, t), e.cacheHint)
                  }
                }
                throw new am(e.params.uri)
              }),
              (this._resourceHandlersInitialized = !0))
          }
          _promptHandlersInitialized = !1
          setPromptRequestHandlers() {
            this._promptHandlersInitialized ||
              (this.server.assertCanSetRequestHandler("prompts/list"),
              this.server.assertCanSetRequestHandler("prompts/get"),
              this.server.registerCapabilities({
                prompts: { listChanged: this.server.getCapabilities().prompts?.listChanged ?? !0 },
              }),
              this.server.setRequestHandler("prompts/list", () => ({
                prompts: Object.entries(this._registeredPrompts)
                  .filter(([, e]) => e.enabled)
                  .map(([e, t]) => {
                    let r, a, o
                    return {
                      name: e,
                      title: t.title,
                      description: t.description,
                      arguments: t.argsSchema
                        ? ((a = (r = a5(t.argsSchema, "input")).properties || {}),
                          (o = r.required || []),
                          Object.entries(a).map(([e, t]) => ({
                            name: e,
                            description: t?.description,
                            required: o.includes(e),
                          })))
                        : void 0,
                      icons: t.icons,
                      _meta: t._meta,
                    }
                  }),
              })),
              this.server.setRequestHandler("prompts/get", async (e, t) => {
                let r = this._registeredPrompts[e.params.name]
                if (!r) throw new ap(ad.InvalidParams, `Prompt ${e.params.name} not found`)
                if (!r.enabled) throw new ap(ad.InvalidParams, `Prompt ${e.params.name} disabled`)
                return r.handler(e.params.arguments, t)
              }),
              (this._promptHandlersInitialized = !0))
          }
          registerResource(e, t, r, a) {
            let { cacheHint: o, scopeChallenge: s, ...i } = r
            if ((void 0 !== o && au(o, `resource ${e}`), "string" == typeof t)) {
              if (this._registeredResources[t]) throw Error(`Resource ${t} is already registered`)
              let n = this._createRegisteredResource(e, r.title, t, i, s, a)
              return (
                void 0 !== o && (n.cacheHint = o),
                this.setResourceRequestHandlers(),
                this.sendResourceListChanged(),
                n
              )
            }
            {
              if (this._registeredResourceTemplates[e]) throw Error(`Resource template ${e} is already registered`)
              let n = this._createRegisteredResourceTemplate(e, r.title, t, i, s, a)
              return (
                void 0 !== o && (n.cacheHint = o),
                this.setResourceRequestHandlers(),
                this.sendResourceListChanged(),
                n
              )
            }
          }
          _createRegisteredResource(e, t, r, a, o, s) {
            let i = {
              name: e,
              title: t,
              metadata: a,
              readCallback: s,
              scopeChallenge: o,
              enabled: !0,
              disable: () => i.update({ enabled: !1 }),
              enable: () => i.update({ enabled: !0 }),
              remove: () => i.update({ uri: null }),
              update: (e) => {
                ;(void 0 !== e.uri &&
                  e.uri !== r &&
                  (delete this._registeredResources[r], e.uri && (this._registeredResources[e.uri] = i)),
                  void 0 !== e.name && (i.name = e.name),
                  void 0 !== e.title && (i.title = e.title),
                  void 0 !== e.metadata && (i.metadata = e.metadata),
                  void 0 !== e.callback && (i.readCallback = e.callback),
                  void 0 !== e.scopeChallenge &&
                    (i.scopeChallenge = null === e.scopeChallenge ? void 0 : e.scopeChallenge),
                  void 0 !== e.enabled && (i.enabled = e.enabled),
                  this.sendResourceListChanged())
              },
            }
            return ((this._registeredResources[r] = i), i)
          }
          _createRegisteredResourceTemplate(e, t, r, a, o, s) {
            let i = {
              resourceTemplate: r,
              title: t,
              metadata: a,
              readCallback: s,
              scopeChallenge: o,
              enabled: !0,
              disable: () => i.update({ enabled: !1 }),
              enable: () => i.update({ enabled: !0 }),
              remove: () => i.update({ name: null }),
              update: (t) => {
                ;(void 0 !== t.name &&
                  t.name !== e &&
                  (delete this._registeredResourceTemplates[e],
                  t.name && (this._registeredResourceTemplates[t.name] = i)),
                  void 0 !== t.title && (i.title = t.title),
                  void 0 !== t.template && (i.resourceTemplate = t.template),
                  void 0 !== t.metadata && (i.metadata = t.metadata),
                  void 0 !== t.callback && (i.readCallback = t.callback),
                  void 0 !== t.scopeChallenge &&
                    (i.scopeChallenge = null === t.scopeChallenge ? void 0 : t.scopeChallenge),
                  void 0 !== t.enabled && (i.enabled = t.enabled),
                  this.sendResourceListChanged())
              },
            }
            this._registeredResourceTemplates[e] = i
            let n = r.uriTemplate.variableNames
            return (Array.isArray(n) && n.some((e) => !!r.completeCallback(e)) && this.setCompletionRequestHandler(), i)
          }
          _createRegisteredPrompt(e, t, r, a, o, s, i, n) {
            let l = a,
              c = o,
              u = {
                title: t,
                description: r,
                argsSchema: a,
                icons: s,
                scopeChallenge: i,
                _meta: n,
                handler: iv(e, a, o),
                enabled: !0,
                disable: () => u.update({ enabled: !1 }),
                enable: () => u.update({ enabled: !0 }),
                remove: () => u.update({ name: null }),
                update: (t) => {
                  ;(void 0 !== t.name &&
                    t.name !== e &&
                    (delete this._registeredPrompts[e], t.name && (this._registeredPrompts[t.name] = u)),
                    void 0 !== t.title && (u.title = t.title),
                    void 0 !== t.description && (u.description = t.description),
                    void 0 !== t.icons && (u.icons = t.icons),
                    void 0 !== t.scopeChallenge &&
                      (u.scopeChallenge = null === t.scopeChallenge ? void 0 : t.scopeChallenge),
                    void 0 !== t._meta && (u._meta = t._meta))
                  let r = !1
                  ;(void 0 !== t.argsSchema && ((u.argsSchema = t.argsSchema), (l = t.argsSchema), (r = !0)),
                    void 0 !== t.callback && ((c = t.callback), (r = !0)),
                    r && (u.handler = iv(e, l, c)),
                    void 0 !== t.enabled && (u.enabled = t.enabled),
                    this.sendPromptListChanged())
                },
              }
            if (((this._registeredPrompts[e] = u), a)) {
              let e = ib(a)
              e && Object.values(e).some((e) => ia(iP(e))) && this.setCompletionRequestHandler()
            }
            return u
          }
          _createRegisteredTool(e, t, r, a, o, s, i, n, l, c, u) {
            let d
            ov(e)
            let p = u,
              m = {
                title: t,
                description: r,
                inputSchema: a,
                outputSchema: o,
                get outputSchemaJson() {
                  return (d ??= iy(m.outputSchema))
                },
                set outputSchemaJson(e) {
                  d = e
                },
                annotations: s,
                icons: i,
                execution: n,
                scopeChallenge: l,
                _meta: c,
                handler: u,
                executor: ih(a, u),
                enabled: !0,
                disable: () => m.update({ enabled: !1 }),
                enable: () => m.update({ enabled: !0 }),
                remove: () => m.update({ name: null }),
                update: (t) => {
                  ;(void 0 !== t.name &&
                    t.name !== e &&
                    ("string" == typeof t.name && ov(t.name),
                    delete this._registeredTools[e],
                    delete this._toolInputSchemaJson[e],
                    t.name &&
                      (delete this._toolInputSchemaJson[t.name], (this._registeredTools[t.name] = m), (e = t.name))),
                    void 0 !== t.title && (m.title = t.title),
                    void 0 !== t.description && (m.description = t.description))
                  let r = !1
                  ;(void 0 !== t.paramsSchema &&
                    ((m.inputSchema = t.paramsSchema), delete this._toolInputSchemaJson[e], (r = !0)),
                    void 0 !== t.callback && ((m.handler = t.callback), (p = t.callback), (r = !0)),
                    r && (m.executor = ih(m.inputSchema, p)),
                    void 0 !== t.outputSchema &&
                      ((m.outputSchema = t.outputSchema), (m.outputSchemaJson = iy(t.outputSchema))),
                    void 0 !== t.annotations && (m.annotations = t.annotations),
                    void 0 !== t.icons && (m.icons = t.icons),
                    void 0 !== t.scopeChallenge &&
                      (m.scopeChallenge = null === t.scopeChallenge ? void 0 : t.scopeChallenge),
                    void 0 !== t._meta && (m._meta = t._meta),
                    void 0 !== t.enabled && (m.enabled = t.enabled),
                    this.sendToolListChanged())
                },
              }
            return ((this._registeredTools[e] = m), this.setToolRequestHandlers(), this.sendToolListChanged(), m)
          }
          registerTool(e, t, r) {
            if (this._registeredTools[e]) throw Error(`Tool ${e} is already registered`)
            let {
              title: a,
              description: o,
              inputSchema: s,
              outputSchema: i,
              annotations: n,
              icons: l,
              scopeChallenge: c,
              _meta: u,
            } = t
            return this._createRegisteredTool(e, a, o, o_(s), o_(i), n, l, void 0, c, u, r)
          }
          registerPrompt(e, t, r) {
            if (this._registeredPrompts[e]) throw Error(`Prompt ${e} is already registered`)
            let { title: a, description: o, argsSchema: s, icons: i, scopeChallenge: n, _meta: l } = t,
              c = this._createRegisteredPrompt(e, a, o, o_(s), r, i, n, l)
            return (this.setPromptRequestHandlers(), this.sendPromptListChanged(), c)
          }
          isConnected() {
            return void 0 !== this.server.transport
          }
          async sendLoggingMessage(e, t) {
            return this.server.sendLoggingMessage(e, t)
          }
          sendResourceListChanged() {
            this.isConnected() && this.server.sendResourceListChanged()
          }
          sendToolListChanged() {
            this.isConnected() && this.server.sendToolListChanged()
          }
          sendPromptListChanged() {
            this.isConnected() && this.server.sendPromptListChanged()
          }
        }
      function ih(e, t) {
        return e ? async (e, r) => t(e, r) : async (e, r) => t(r)
      }
      let ig = { type: "object", properties: {} }
      function iy(e) {
        if (void 0 !== e)
          try {
            return a5(e, "output")
          } catch {
            return
          }
      }
      function iv(e, t, r) {
        return t
          ? async (a, o) => {
              let s = await a3(t, a ?? {})
              if (!s.success) throw new ap(ad.InvalidParams, `Invalid arguments for prompt ${e}: ${s.error}`)
              return r(s.data, o)
            }
          : async (e, t) => r(t)
      }
      function i_(e) {
        return { completion: { values: e.map(String).slice(0, 100), total: e.length, hasMore: e.length > 100 } }
      }
      let iS = { completion: { values: [], hasMore: !1 } }
      function ib(e) {
        if (e.shape && "object" == typeof e.shape) return e.shape
      }
      function iP(e) {
        return e?.type !== "optional" ? e : (e.def?.innerType ?? e)
      }
      let i$ = Symbol("swallowsErrorsAfterClose")
      var ij = class {
          _readBuffer
          _started = !1
          _closed = !1
          constructor(e = it.stdin, t = it.stdout, r) {
            ;((this._stdin = e), (this._stdout = t), (this._readBuffer = new of({ maxBufferSize: r?.maxBufferSize })))
          }
          onclose
          onerror
          onmessage
          _ondata = (e) => {
            try {
              ;(this._readBuffer.append(e), this.processReadBuffer())
            } catch (e) {
              ;(this.onerror?.(e), this.close().catch(() => {}))
            }
          }
          _onerror = (e) => {
            this.onerror?.(e)
          }
          _onstdouterror = (e) => {
            this._closed || (this.onerror?.(e), this.close().catch(() => {}))
          }
          _onstdinclose = () => {
            this.close().catch(() => {})
          }
          async start() {
            if (this._started)
              throw Error(
                "StdioServerTransport already started! If using Server class, note that connect() calls start() automatically.",
              )
            for (let e of ((this._started = !0), this._stdout.listeners("error"))) e[i$] && this._stdout.off("error", e)
            ;((this._stdin.readableEnded || this._stdin.destroyed) && setImmediate(this._onstdinclose),
              this._stdin.on("data", this._ondata),
              this._stdin.on("error", this._onerror),
              this._stdin.on("end", this._onstdinclose),
              this._stdin.on("close", this._onstdinclose),
              this._stdout.on("error", this._onstdouterror))
          }
          processReadBuffer() {
            for (;;)
              try {
                let e = this._readBuffer.readMessage()
                if (null === e) break
                this.onmessage?.(e)
              } catch (e) {
                this.onerror?.(e)
              }
          }
          async close() {
            this._closed ||
              ((this._closed = !0),
              this._stdin.off("data", this._ondata),
              this._stdin.off("error", this._onerror),
              this._stdin.off("end", this._onstdinclose),
              this._stdin.off("close", this._onstdinclose),
              (this._onstdouterror[i$] = !0),
              0 === this._stdin.listenerCount("data") && this._stdin.pause(),
              this._readBuffer.clear(),
              this.onclose?.())
          }
          send(e) {
            return this._closed
              ? Promise.reject(Error("StdioServerTransport is closed"))
              : new Promise((t, r) => {
                  let a = og(e),
                    o = !1,
                    s = (e) => {
                      o || ((o = !0), this._stdout.off("error", s), this._stdout.off("drain", i), r(e))
                    },
                    i = () => {
                      o || ((o = !0), this._stdout.off("error", s), this._stdout.off("drain", i), t())
                    }
                  if ((this._stdout.once("error", s), this._stdout.write(a))) {
                    if (o) return
                    ;((o = !0), this._stdout.off("error", s), t())
                  } else o || this._stdout.once("drain", i)
                })
          }
        },
        iR = class {
          onclose
          onerror
          onmessage
          _closed = !1
          _pendingRequests = new Set()
          _drainWaiters = []
          constructor(e, t, r) {
            ;((this._wire = e), (this._onInstanceClose = t), (this._outboundIntercept = r))
          }
          async start() {}
          async send(e, t) {
            if (ea.safeParse(e).success || eo.safeParse(e).success) {
              let { id: t } = e
              void 0 !== t && this._settle(t)
            }
            if (!this._closed && this._outboundIntercept?.(e) !== "handled") return this._wire.send(e, t)
          }
          setProtocolVersion = (e) => {
            this._wire.setProtocolVersion?.(e)
          }
          deliver(e, t) {
            if (!this._closed) {
              if (aU(e)) this._pendingRequests.add(e.id)
              else if (er.safeParse(e).success && "notifications/cancelled" === e.method) {
                let t = e.params?.requestId
                void 0 !== t && this._settle(t)
              }
              this.onmessage?.(e, t)
            }
          }
          async whenRequestsAnswered(e) {
            return (
              !!this._closed ||
              0 === this._pendingRequests.size ||
              (await new Promise((t) => {
                let r = () => {
                    ;(clearTimeout(a), t(!0))
                  },
                  a = setTimeout(() => {
                    ;((this._drainWaiters = this._drainWaiters.filter((e) => e !== r)), t(!1))
                  }, e)
                this._drainWaiters.push(r)
              }))
            )
          }
          async close() {
            if (!this._closed) {
              ;((this._closed = !0), this._pendingRequests.clear(), this._releaseDrainWaiters())
              try {
                this._onInstanceClose()
              } finally {
                this.onclose?.()
              }
            }
          }
          _settle(e) {
            ;(this._pendingRequests.delete(e), 0 === this._pendingRequests.size && this._releaseDrainWaiters())
          }
          _releaseDrainWaiters() {
            let e = this._drainWaiters
            for (let t of ((this._drainWaiters = []), e)) t()
          }
        }
      function iw(e) {
        return e instanceof Error ? e : Error(String(e))
      }
      var ik = r(78335),
        iI = r(76027)
      let iC = th.extend({
          inputSchema: k.vkY(
            (e) => (null == e || "object" != typeof e || "type" in e ? e : { ...e, type: "object" }),
            th.shape.inputSchema,
          ),
          namespace: k.YjP(),
        }),
        iq = k.Ikc({ tools: k.YOg(iC) }),
        iE = k.Ikc({ reasoning_effort: k.YjP().nullish(), thread_id: k.YjP().optional(), turn_id: k.YjP().optional() }),
        iY = k.Ikc({ mode: k.k5n(["view", "delete"]) }),
        iT = k.Ikc({
          contentItems: k.YOg(
            k.gMt("type", [
              k.Ikc({ text: k.YjP(), type: k.euz("inputText") }),
              k.Ikc({ imageUrl: k.YjP(), type: k.euz("inputImage") }),
              k.Ikc({ audioUrl: k.YjP(), type: k.euz("inputAudio") }),
            ]),
          ),
          success: k.zMY(),
        })
      function iO(e) {
        if ("inputText" === e.type) return { text: e.text, type: "text" }
        let t = "inputImage" === e.type ? e.imageUrl : e.audioUrl,
          r = /^data:([^;,]+);base64,(.*)$/s.exec(t)
        return null == r
          ? { text: t, type: "text" }
          : { data: r[2], mimeType: r[1], type: "inputImage" === e.type ? "image" : "audio" }
      }
      function ix(e, t) {
        for (let r of t) {
          let t = e[r]
          if ("string" == typeof t && t.trim()) return t
        }
        return null
      }
      function iM(e, t) {
        let r = e[t]
        return "object" == typeof r && null != r && "id" in r && "string" == typeof r.id && r.id.trim() ? r.id : null
      }
      function iN(e, t) {
        let r = async (e, r, a) => {
          try {
            let o = await t.request(e, r, a)
            if (null == o) throw Error("The app tool call ended before producing a result")
            return o
          } catch (r) {
            throw (a?.aborted || t.onRequestFailure(e, r), new ap(-32e3, "Codex app tool request failed"))
          }
        }
        !(function (e, t = {}) {
          let r,
            a = t.legacy ?? "serve",
            o = t.transport ?? new ij(),
            s = { phase: "opening" },
            i = !1,
            n = () => i || "closed" === s.phase,
            d = (e) => {
              try {
                t.onerror?.(e)
              } catch {}
            },
            p = (e, t, r, a) =>
              o
                .send({ jsonrpc: "2.0", id: e, error: { code: t, message: r, ...(void 0 !== a && { data: a }) } })
                .catch((e) => d(iw(e))),
            m = new ii(t.maxSubscriptions ?? 1024),
            h = (e) => {
              if (!er.safeParse(e).success) return
              let t = m.routeOutbound(e)
              if ("passthrough" !== t) {
                for (let e of t) o.send({ jsonrpc: "2.0", ...e }).catch((e) => d(iw(e)))
                return "handled"
              }
            },
            f = async (e) => {
              if (aU(e) && "subscriptions/listen" === e.method) {
                let t,
                  r = aL(e.params),
                  a = aA(e.params)
                    ? (void 0 === r ? [] : aV(r))[0]
                    : { key: "_meta", problem: "the per-request envelope is required on protocol revision 2026-07-28" },
                  s = aH(e.params)
                if (void 0 !== a)
                  t = {
                    jsonrpc: "2.0",
                    id: e.id,
                    error: { code: -32602, message: `Invalid _meta envelope: ${a.key}: ${a.problem}` },
                  }
                else if (void 0 !== s && rF.includes(s)) t = m.serve(e)
                else {
                  let r = new af({ supported: [...rF], requested: s ?? "unknown" })
                  t = { jsonrpc: "2.0", id: e.id, error: { code: r.code, message: r.message, data: r.data } }
                }
                return (
                  await o
                    .send("error" in t ? t : { jsonrpc: "2.0", method: t.method, params: t.params })
                    .catch((e) => d(iw(e))),
                  !0
                )
              }
              if (er.safeParse(e).success && "notifications/cancelled" === e.method) {
                let t = e.params?.requestId
                if (void 0 !== t && m.cancel(t)) return !0
              }
              return !1
            },
            g = (e, t, r) => {
              let a = (function (e, t) {
                switch (e.reason) {
                  case "http-method":
                    return aQ(
                      "http-method",
                      "modern-only-method-not-allowed",
                      405,
                      new ap(-32e3, "Method not allowed."),
                      !0,
                    )
                  case "batch":
                    return aQ(
                      "jsonrpc-shape",
                      "modern-only-batch-not-supported",
                      400,
                      new ap(ad.InvalidRequest, "Bad Request: JSON-RPC batches are not supported by this endpoint"),
                      !0,
                    )
                  case "response":
                    return aQ(
                      "jsonrpc-shape",
                      "modern-only-response-post",
                      400,
                      new ap(ad.InvalidRequest, "Bad Request: JSON-RPC responses cannot be posted to this endpoint"),
                      !0,
                    )
                  case "notification":
                    return
                  case "initialize":
                  case "no-claim": {
                    let r = e.requestedVersion
                    return aQ(
                      "era-classification",
                      "modern-only-missing-envelope",
                      400,
                      void 0 === r
                        ? new ap(
                            ad.UnsupportedProtocolVersion,
                            "Unsupported protocol version: the request did not name a protocol version",
                            { supported: [...t] },
                          )
                        : new af({ supported: [...t], requested: r }),
                      !0,
                    )
                  }
                }
              })({ kind: "legacy", reason: t, ...(void 0 !== r && { requestedVersion: r }) }, rF)
              return void 0 === a
                ? Promise.resolve()
                : (d(Error(`Rejected 2025-era request on a modern-only stdio connection (${a.cell}): ${a.message}`)),
                  p(e.id, a.code, a.message, a.data))
            },
            y = async (t, a) => {
              let s = await e({ era: t }),
                n = s instanceof im ? s.server : s
              "modern" === t && (l(n, a), c(n, rF), m.setServerCapabilities(n.getCapabilities(), u(n)))
              let d = new iR(
                o,
                () => {
                  i || d === r || P()
                },
                "modern" === t ? h : void 0,
              )
              return (await s.connect(d), { product: s, channel: d })
            },
            v = (e) => e.product.close().catch((e) => d(iw(e))),
            _ = async (e) => {
              if ("closed" === s.phase) return
              if ("pinned" === s.phase)
                return "modern" === s.era && aU(e) && "initialize" === e.method && !aX(e.params)
                  ? void (await g(
                      e,
                      "initialize",
                      null !== e.params && "object" == typeof e.params && "string" == typeof e.params.protocolVersion
                        ? e.params.protocolVersion
                        : void 0,
                    ))
                  : void (("modern" === s.era && (await f(e))) || n() || s.instance.channel.deliver(e))
              if (!aU(e) && !er.safeParse(e).success)
                return void d(Error("Discarded a JSON-RPC response received before the connection negotiated an era"))
              let t = (function (e) {
                let t = e.params
                if ("initialize" === e.method && !aX(t)) {
                  let e =
                    null !== t && "object" == typeof t && "string" == typeof t.protocolVersion
                      ? t.protocolVersion
                      : void 0
                  return { kind: "legacy", reason: "initialize", ...(void 0 !== e && { requestedVersion: e }) }
                }
                if (!aA(t)) return { kind: "legacy", reason: "no-claim" }
                let r = aL(t),
                  a = (void 0 === r ? [] : aV(r))[0]
                if (void 0 !== a) return { kind: "invalid-envelope", issue: a }
                let o = aH(t)
                return void 0 !== o && rF.includes(o)
                  ? { kind: "modern", revision: o, classification: { era: "modern", revision: o } }
                  : { kind: "unsupported-revision", requested: o ?? "unknown" }
              })(e)
              switch (t.kind) {
                case "invalid-envelope": {
                  let r = `Invalid _meta envelope for protocol revision 2026-07-28: ${t.issue.key}: ${t.issue.problem}`
                  aU(e)
                    ? await p(e.id, ad.InvalidParams, r, { envelope: t.issue })
                    : d(Error(`Discarded a notification with a malformed envelope: ${r}`))
                  return
                }
                case "unsupported-revision":
                  if (aU(e)) {
                    let r = new af({ supported: [...rF], requested: t.requested })
                    ;(d(r), await p(e.id, r.code, r.message, r.data))
                  } else d(Error(`Discarded a notification claiming unsupported protocol revision ${t.requested}`))
                  return
                case "modern":
                  if (aU(e) && "server/discover" === e.method) {
                    if ("probe" === s.phase)
                      return void s.instance.channel.deliver(e, { classification: t.classification })
                    let r = await y("modern", t.revision)
                    if (n()) return void (await v(r))
                    ;((s = { phase: "probe", instance: r }), r.channel.deliver(e, { classification: t.classification }))
                    return
                  }
                  if ("probe" === s.phase) {
                    if (er.safeParse(e).success)
                      return void s.instance.channel.deliver(e, { classification: t.classification })
                    s = { phase: "pinned", era: "modern", instance: s.instance }
                  } else {
                    let e = await y("modern", t.revision)
                    if (n()) return void (await v(e))
                    s = { phase: "pinned", era: "modern", instance: e }
                  }
                  if ((await f(e)) || n()) return
                  s.instance.channel.deliver(e, { classification: t.classification })
                  return
                case "legacy": {
                  if ("reject" === a) {
                    aU(e) && (await g(e, t.reason, t.requestedVersion))
                    return
                  }
                  if ("probe" === s.phase) {
                    if (
                      (await (async (e) => {
                        r = e.channel
                        try {
                          ;((await e.channel.whenRequestsAnswered(3e3)) ||
                            d(
                              Error(
                                "Discarded the probe instance with requests still unanswered after 3000ms; continuing with the fallback",
                              ),
                            ),
                            await e.product.close())
                        } catch (e) {
                          d(iw(e))
                        } finally {
                          r = void 0
                        }
                      })(s.instance),
                      n())
                    )
                      return
                    s = { phase: "opening" }
                  }
                  let o = await y("legacy")
                  if (n()) return void (await v(o))
                  ;(s = { phase: "pinned", era: "legacy", instance: o }).instance.channel.deliver(e)
                  return
                }
              }
            },
            S = [],
            b = !1,
            P = async () => {
              if (i || "closed" === s.phase) return
              i = !0
              let e = s
              for (let e of ((s = { phase: "closed" }), m.teardownAll())) await o.send(e).catch((e) => d(iw(e)))
              ;(("probe" === e.phase || "pinned" === e.phase) &&
                (await e.instance.product.close().catch((e) => d(iw(e)))),
                await o.close().catch((e) => d(iw(e))))
            }
          ;((o.onmessage = (e) => {
            ;(S.push(e),
              (async () => {
                if (!b) {
                  b = !0
                  try {
                    for (; S.length > 0;) {
                      let e = S.shift()
                      try {
                        await _(e)
                      } catch (t) {
                        ;(aU(e) && (await p(e.id, ad.InternalError, "Internal server error")), d(iw(t)))
                      }
                    }
                  } finally {
                    b = !1
                  }
                }
              })())
          }),
            (o.onerror = (e) => {
              ;(d(e), ("probe" === s.phase || "pinned" === s.phase) && s.instance.channel.onerror?.(e))
            }),
            (o.onclose = () => {
              if (i || "closed" === s.phase) return
              i = !0
              let e = s
              ;((s = { phase: "closed" }),
                ("probe" === e.phase || "pinned" === e.phase) && e.instance.product.close().catch((e) => d(iw(e))))
            }),
            o
              .start()
              .catch((e) => {
                throw (d(iw(e)), e)
              })
              .catch(() => {}))
        })(
          () =>
            (function ({ request: e, interactionClientId: t, callerHostId: r }) {
              let a = new Map(),
                o = new ip(
                  { name: "codex-app-tools", title: "ChatGPT App Tools", version: "0.1.0" },
                  {
                    capabilities: { tools: {} },
                    instructions:
                      "Schedule reminders and automations. When available, use attach_pull_request for reviews you create or the user asks you to work on. Manage the Codex desktop app: find, create, and update chats; organize projects, sidebar, and pinned items; manage worktrees; open app panels; and locate bundled libraries for documents, spreadsheets, slides, and PDFs.",
                  },
                )
              return (
                o.setRequestHandler("tools/list", async () => ({
                  tools: (await s()).map(({ namespace: e, ...t }) => t),
                })),
                o.setRequestHandler("tools/call", async (o, i) => {
                  0 === a.size && (await s())
                  let n = a.get(o.params.name)
                  if (null == n) throw new ap(ad.InvalidParams, `Unknown Codex app tool: ${o.params.name}`)
                  let l = o.params._meta ?? {},
                    c = (function (e) {
                      let t = e
                      if ("string" == typeof e)
                        try {
                          t = JSON.parse(e)
                        } catch {
                          return null
                        }
                      let r = iE.safeParse(t)
                      return r.success ? r.data : null
                    })(l["x-codex-turn-metadata"]),
                    u =
                      t ??
                      ix(l, [
                        "openai/threadId",
                        "openai/thread_id",
                        "codexThreadId",
                        "codex_thread_id",
                        "threadId",
                        "thread_id",
                      ]) ??
                      c?.thread_id ??
                      iM(l, "thread")
                  if (null == u)
                    throw new ap(ad.InvalidParams, "Codex app tools require thread metadata from the executor.")
                  if (
                    o.params.name === iI.Fy &&
                    c?.reasoning_effort === "persistent" &&
                    !iY.safeParse(o.params.arguments).success
                  )
                    return {
                      isError: !0,
                      content: [
                        {
                          type: "text",
                          text: "Creating or updating automations is unavailable in Persistent mode. Use the sleep tool to wait and continue working within this thread instead.",
                        },
                      ],
                    }
                  let d = String(i.mcpReq.id),
                    p = iT.parse(
                      await e(
                        "tools/call",
                        {
                          arguments: o.params.arguments ?? {},
                          callerSource: null == t ? "codex" : "chatgpt",
                          callId:
                            ix(l, [
                              "openai/toolCallId",
                              "openai/tool_call_id",
                              "codexCallId",
                              "codex_call_id",
                              "callId",
                              "call_id",
                            ]) ??
                            iM(l, "call") ??
                            `mcp-call-${(0, ik.randomUUID)()}`,
                          hostId: null == t ? r : void 0,
                          namespace: n,
                          threadId: u,
                          tool: o.params.name,
                          turnId:
                            ix(l, [
                              "openai/turnId",
                              "openai/turn_id",
                              "codexTurnId",
                              "codex_turn_id",
                              "turnId",
                              "turn_id",
                            ]) ??
                            c?.turn_id ??
                            iM(l, "turn") ??
                            `mcp-turn-${d}`,
                        },
                        i.mcpReq.signal,
                      ),
                    )
                  return { content: p.contentItems.map(iO), isError: !p.success }
                }),
                o
              )
              async function s() {
                let { tools: r } = iq.parse(await e("tools/list", { threadStartKind: null == t ? "all" : "default" }))
                for (let e of r) a.set(e.name, e.namespace)
                return r
              }
            })({ ...t, request: r }),
          { transport: new iz(e) },
        )
      }
      class iz extends ij {
        socket
        constructor(e) {
          ;(super(e, e, { maxBufferSize: 8388608 }), (this.socket = e))
        }
        close() {
          return (this.socket.destroy(), super.close())
        }
        async send(e) {
          let t = og(e)
          if (Buffer.byteLength(t) > 8388608) {
            if ("method" in e || null == e.id) throw Error("Codex app tool message exceeds the size limit")
            if (
              ((t = og({
                jsonrpc: "2.0",
                id: e.id,
                error: { code: -32e3, message: "Codex app tool response exceeds the size limit" },
              })),
              Buffer.byteLength(t) > 8388608)
            )
              return void (await this.close())
          }
          await new Promise((e, r) => {
            this.socket.write(t, (t) => (t ? r(t) : e()))
          })
        }
      }
    },
  }))
//# sourceMappingURL=early-bootstrap-708-44fae070f70d971e.js.map
