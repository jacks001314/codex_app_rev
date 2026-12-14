export const __rspack_esm_ids = [807357]
export const __webpack_modules__ = {
  oVAd(e, t, a) {
    var n = a("alUj"),
      l = a("niyd"),
      s = a("kCYE"),
      o = a("Kh43"),
      i = a("on57"),
      r = a("AApV"),
      u = a("VsZQ"),
      d = a("Uokk"),
      c = a("H5Qk"),
      m = a("odKs"),
      f = a("meRA"),
      g = a("cOBD"),
      h = a("BCU4"),
      b = a("gM9O"),
      y = a("dUCV"),
      x = a("sn2N"),
      p = a("eHqt"),
      M = a("ygO2"),
      v = a("fUne"),
      j = a("mUDD"),
      D = a("HOLv"),
      k = a("zLIa"),
      w = a("AWNZ"),
      R = a("ZEx5")
    function T(e) {
      let t,
        a,
        s,
        o,
        i,
        r,
        d = (0, l.c)(31),
        { appearance: c, scheduleConfig: m, timeZone: f, onChange: h } = e,
        y = (0, u.A)()
      if (null != m.oneTimeDate) {
        let e, t, a, l, s
        return (
          d[0] !== y
            ? ((e = y.formatMessage({
                id: "inbox.automations.oneTimeDate.ariaLabel",
                defaultMessage: "Scheduled date",
              })),
              (d[0] = y),
              (d[1] = e))
            : (e = d[1]),
          d[2] !== h ? ((t = (e) => h({ oneTimeDate: e })), (d[2] = h), (d[3] = t)) : (t = d[3]),
          d[4] !== c || d[5] !== m.oneTimeDate || d[6] !== e || d[7] !== t || d[8] !== f
            ? ((a = (0, n.jsx)(A, { appearance: c, ariaLabel: e, timeZone: f, value: m.oneTimeDate, onChange: t })),
              (d[4] = c),
              (d[5] = m.oneTimeDate),
              (d[6] = e),
              (d[7] = t),
              (d[8] = f),
              (d[9] = a))
            : (a = d[9]),
          d[10] !== y
            ? ((l = y.formatMessage({ id: "inbox.automations.oneTimeDate.label", defaultMessage: "Date" })),
              (d[10] = y),
              (d[11] = l))
            : (l = d[11]),
          d[12] !== a || d[13] !== l
            ? ((s = (0, n.jsx)(w.ic, { control: a, label: l, variant: "nested" })),
              (d[12] = a),
              (d[13] = l),
              (d[14] = s))
            : (s = d[14]),
          s
        )
      }
      if ("monthly" !== m.mode) return null
      let x = m.monthDay ?? 1
      ;(d[15] !== y
        ? ((t = y.formatMessage({ id: "inbox.automations.monthDay.ariaLabel", defaultMessage: "Day of the month" })),
          (d[15] = y),
          (d[16] = t))
        : (t = d[16]),
        d[17] === Symbol.for("react.memo_cache_sentinel") ? ((a = g.nb.map(S)), (d[17] = a)) : (a = d[17]))
      let p = String(x)
      return (
        d[18] !== h ? ((s = (e) => h({ monthDay: e })), (d[18] = h), (d[19] = s)) : (s = d[19]),
        d[20] !== c || d[21] !== x || d[22] !== t || d[23] !== p || d[24] !== s
          ? ((o = (0, n.jsx)(b.H, {
              appearance: c,
              ariaLabel: t,
              options: a,
              selectedId: x,
              selectedLabel: p,
              onSelect: s,
            })),
            (d[20] = c),
            (d[21] = x),
            (d[22] = t),
            (d[23] = p),
            (d[24] = s),
            (d[25] = o))
          : (o = d[25]),
        d[26] !== y
          ? ((i = y.formatMessage({ id: "inbox.automations.day.label", defaultMessage: "On" })),
            (d[26] = y),
            (d[27] = i))
          : (i = d[27]),
        d[28] !== o || d[29] !== i
          ? ((r = (0, n.jsx)(w.ic, { control: o, label: i, variant: "nested" })), (d[28] = o), (d[29] = i), (d[30] = r))
          : (r = d[30]),
        r
      )
    }
    function S(e) {
      return { id: e, label: String(e) }
    }
    function A(e) {
      let t,
        a,
        s,
        u,
        d,
        c,
        m,
        f,
        g = (0, l.c)(22),
        { appearance: h, ariaLabel: b, timeZone: y, value: x, onChange: p } = e,
        M = void 0 === h ? "default" : h,
        v = (0, r.useId)()
      g[0] !== y
        ? ((t = new Intl.DateTimeFormat("en-CA", {
            timeZone: y,
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
          }).format(new Date())),
          (g[0] = y),
          (g[1] = t))
        : (t = g[1])
      let j = t,
        D = "form" === M ? "text-secondary" : "text-tertiary"
      g[2] !== D ? ((a = (0, i.A)("-me-1.5 text-base", D)), (g[2] = D), (g[3] = a)) : (a = g[3])
      let k = `${j}T00:00:00`
      g[4] !== k ? ((s = new Date(k)), (g[4] = k), (g[5] = s)) : (s = g[5])
      let w =
        "form" === M
          ? "[--select-control-font-size:var(--text-form-body)]"
          : "[--select-control-font-size:var(--text-base)]"
      g[6] !== w
        ? ((u = (0, i.A)("[--select-control-font-weight:var(--font-ui-weight)]", w)), (g[6] = w), (g[7] = u))
        : (u = g[7])
      let R = `${x}T00:00:00`
      return (
        g[8] !== R ? ((d = new Date(R)), (g[8] = R), (g[9] = d)) : (d = g[9]),
        g[10] !== p
          ? ((c = (e) => {
              null != e &&
                p(new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit" }).format(e))
            }),
            (g[10] = p),
            (g[11] = c))
          : (c = g[11]),
        g[12] !== v || g[13] !== d || g[14] !== c || g[15] !== s || g[16] !== u
          ? ((m = (0, n.jsx)(o.l, {
              id: v,
              align: "end",
              dropdownIconType: "chevronDown",
              min: s,
              size: "sm",
              triggerClassName: u,
              triggerDateFormat: "MMM d, yyyy",
              triggerShowIcon: !1,
              value: d,
              valueType: "date",
              variant: "ghost",
              onChange: c,
            })),
            (g[12] = v),
            (g[13] = d),
            (g[14] = c),
            (g[15] = s),
            (g[16] = u),
            (g[17] = m))
          : (m = g[17]),
        g[18] !== b || g[19] !== m || g[20] !== a
          ? ((f = (0, n.jsx)("div", { "aria-label": b, className: a, role: "group", children: m })),
            (g[18] = b),
            (g[19] = m),
            (g[20] = a),
            (g[21] = f))
          : (f = g[21]),
        f
      )
    }
    let C = (0, c.YK)({
      intervalUnit: {
        id: "automations.schedule.intervalUnit",
        defaultMessage: "{unit, select, hour {hours} other {minutes}}",
      },
      endRepeatNever: { id: "inbox.automations.endRepeat.never", defaultMessage: "Never" },
      endRepeatOnDate: { id: "inbox.automations.endRepeat.onDate", defaultMessage: "On date" },
    })
    a.d(
      t,
      {},
      {
        Rr: function (e) {
          let t,
            a,
            o,
            i,
            c,
            S,
            L,
            I,
            N,
            U,
            O,
            q,
            _,
            z,
            F,
            H,
            E,
            $,
            K,
            V,
            W,
            B,
            Z,
            Q,
            P,
            Y,
            G,
            J,
            X,
            ee,
            et,
            ea,
            en,
            el,
            es,
            eo,
            ei,
            er,
            eu = (0, l.c)(168),
            {
              appearance: ed,
              afterScheduleRows: ec,
              beforeScheduleRows: em,
              grouped: ef,
              showCustomRuleFallback: eg,
              frequencyLabel: eh,
              heading: eb,
              scheduleConfig: ey,
              intervalStyle: ex,
              scheduleSource: ep,
              minuteIntervals: eM,
              minuteIntervalDisabled: ev,
              intervalError: ej,
              timeZone: eD,
              onChangeEndDate: ek,
              onUpdateScheduleDraft: ew,
            } = e,
            eR = void 0 === ed ? "default" : ed,
            eT = void 0 !== ef && ef,
            eS = void 0 !== eg && eg,
            eA = void 0 !== ev && ev,
            eC = (0, u.A)(),
            eL = (0, r.useRef)(null),
            [eI, eN] = (0, r.useState)(!1),
            [eU, eO] = (0, r.useState)("")
          eu[0] !== ey.intervalMinutes
            ? ((t = () => (null != ey.intervalMinutes && ey.intervalMinutes % 60 != 0 ? "minute" : "hour")),
              (eu[0] = ey.intervalMinutes),
              (eu[1] = t))
            : (t = eu[1])
          let [eq, e_] = (0, r.useState)(t),
            ez = "heartbeat" === ex,
            eF = ey.intervalMinutes ?? 60 * ey.intervalHours,
            eH = "local" === ep || (null != eM && eM.length > 0) || null != ey.intervalMinutes,
            eE = eH ? eq : "hour",
            e$ = "hour" === eE ? 60 : 1,
            eK = null != ey.intervalMinutes && ("local" === ep || (null != eM && eM.length > 0)),
            eV = "cloud" === ep ? g.TJ : g.f0
          if (eu[2] !== eC || eu[3] !== eV) {
            let e
            ;(eu[5] !== eC
              ? ((e = (e) => ({ id: e.id, label: eC.formatMessage(e.labelMessage) })), (eu[5] = eC), (eu[6] = e))
              : (e = eu[6]),
              (a = eV.map(e)),
              (eu[2] = eC),
              (eu[3] = eV),
              (eu[4] = a))
          } else a = eu[4]
          let eW = a
          if (
            eu[7] !== eR ||
            eu[8] !== em ||
            eu[9] !== eH ||
            eu[10] !== eh ||
            eu[11] !== eT ||
            eu[12] !== eb ||
            eu[13] !== ej ||
            eu[14] !== eF ||
            eu[15] !== eE ||
            eu[16] !== eC ||
            eu[17] !== ez ||
            eu[18] !== eA ||
            eu[19] !== eM ||
            eu[20] !== eW ||
            eu[21] !== ek ||
            eu[22] !== ew ||
            eu[23] !== eK ||
            eu[24] !== eU ||
            eu[25] !== ey ||
            eu[26] !== eV ||
            eu[27] !== ep ||
            eu[28] !== eD ||
            eu[29] !== e$
          ) {
            let e,
              t,
              a,
              l,
              r,
              u = eV.find((e) => e.id === ey.mode) ?? eV[0],
              h = ey.weekdays[0] ?? g.O0["0"].id,
              p = g.O0.find((e) => e.id === h) ?? g.O0["0"]
            ;((I =
              null != ey.oneTimeDate ||
              "daily" === ey.mode ||
              "weekdays" === ey.mode ||
              "weekly" === ey.mode ||
              "monthly" === ey.mode),
              eu[45] !== ey.customRrule || eu[46] !== ey.mode || eu[47] !== ey.oneTimeDate
                ? ((e = null == ey.oneTimeDate && "custom" === ey.mode ? (0, m.RD)(ey.customRrule) : null),
                  (eu[45] = ey.customRrule),
                  (eu[46] = ey.mode),
                  (eu[47] = ey.oneTimeDate),
                  (eu[48] = e))
                : (e = eu[48]),
              (c = e),
              eu[49] !== eU || eu[50] !== ey
                ? ((t = (0, m.SK)({ ...ey, mode: "custom", customRrule: eU })),
                  (eu[49] = eU),
                  (eu[50] = ey),
                  (eu[51] = t))
                : (t = eu[51]),
              (L = t),
              eu[52] !== ew || eu[53] !== ey
                ? ((a = (e) => {
                    ew({ ...ey, ...e })
                  }),
                  (eu[52] = ew),
                  (eu[53] = ey),
                  (eu[54] = a))
                : (a = eu[54]),
              (E = a),
              eu[55] !== ek || eu[56] !== E
                ? ((l = (e) => {
                    null != ek ? ek(e) : E({ untilDate: e })
                  }),
                  (eu[55] = ek),
                  (eu[56] = E),
                  (eu[57] = l))
                : (l = eu[57]))
            let v = l
            ;(eu[58] !== eR ||
            eu[59] !== v ||
            eu[60] !== eC ||
            eu[61] !== ey.oneTimeDate ||
            eu[62] !== ey.untilDate ||
            eu[63] !== ep ||
            eu[64] !== eD
              ? ((r =
                  "cloud" === ep && null == ey.oneTimeDate
                    ? (0, n.jsxs)(n.Fragment, {
                        children: [
                          (0, n.jsx)(w.ic, {
                            control: (0, n.jsx)(b.H, {
                              appearance: eR,
                              ariaLabel: eC.formatMessage({
                                id: "inbox.automations.endRepeat.ariaLabel",
                                defaultMessage: "End repeat",
                              }),
                              options: [
                                { id: "never", label: eC.formatMessage(C.endRepeatNever) },
                                { id: "on-date", label: eC.formatMessage(C.endRepeatOnDate) },
                              ],
                              selectedId: null == ey.untilDate ? "never" : "on-date",
                              selectedLabel: eC.formatMessage(
                                null == ey.untilDate ? C.endRepeatNever : C.endRepeatOnDate,
                              ),
                              onSelect: (e) => {
                                if (e === (null == ey.untilDate ? "never" : "on-date")) return
                                if ("never" === e) return void v(void 0)
                                let t = new Date()
                                ;(t.setMonth(t.getMonth() + 1),
                                  v(
                                    new Intl.DateTimeFormat("en-CA", {
                                      timeZone: eD,
                                      year: "numeric",
                                      month: "2-digit",
                                      day: "2-digit",
                                    }).format(t),
                                  ))
                              },
                            }),
                            label: eC.formatMessage({
                              id: "inbox.automations.endRepeat.label",
                              defaultMessage: "End repeat",
                            }),
                            variant: "nested",
                          }),
                          null != ey.untilDate
                            ? (0, n.jsx)(w.ic, {
                                control: (0, n.jsx)(A, {
                                  appearance: eR,
                                  ariaLabel: eC.formatMessage({
                                    id: "inbox.automations.endRepeatDate.ariaLabel",
                                    defaultMessage: "End date",
                                  }),
                                  timeZone: eD,
                                  value: ey.untilDate,
                                  onChange: v,
                                }),
                                label: eC.formatMessage({
                                  id: "inbox.automations.endRepeatDate.label",
                                  defaultMessage: "Date",
                                }),
                                variant: "nested",
                              })
                            : null,
                        ],
                      })
                    : null),
                (eu[58] = eR),
                (eu[59] = v),
                (eu[60] = eC),
                (eu[61] = ey.oneTimeDate),
                (eu[62] = ey.untilDate),
                (eu[63] = ep),
                (eu[64] = eD),
                (eu[65] = r))
              : (r = eu[65]),
              (S = r),
              (i = x.C),
              eu[66] !== eb ||
              eu[67] !== eC ||
              eu[68] !== ey.customRrule ||
              eu[69] !== ey.mode ||
              eu[70] !== ey.oneTimeDate
                ? ((q =
                    null == ey.oneTimeDate && "custom" === ey.mode && (void 0 === eb || null != eb)
                      ? (0, n.jsx)(M.$, {
                          "aria-label": eC.formatMessage({
                            id: "inbox.automations.scheduleRule.open",
                            defaultMessage: "Edit schedule rule",
                          }),
                          className: "h-7 w-7 rounded-md !p-1 text-default opacity-75 hover:opacity-100",
                          color: "ghostActive",
                          size: "icon",
                          onClick: (e) => {
                            ;((eL.current = e.currentTarget), eO(ey.customRrule), eN(!0))
                          },
                          children: (0, n.jsx)(D.I, { asset: s.T }),
                        })
                      : null),
                  (eu[66] = eb),
                  (eu[67] = eC),
                  (eu[68] = ey.customRrule),
                  (eu[69] = ey.mode),
                  (eu[70] = ey.oneTimeDate),
                  (eu[71] = q))
                : (q = eu[71]),
              eu[72] !== eb
                ? ((_ =
                    void 0 !== eb
                      ? eb
                      : (0, n.jsx)(d.A, { id: "inbox.automations.frequency", defaultMessage: "Frequency" })),
                  (eu[72] = eb),
                  (eu[73] = _))
                : (_ = eu[73]),
              (o = R.t),
              (z = eT ? "input" : "default"),
              (F = em),
              (H =
                null == ey.oneTimeDate
                  ? (0, n.jsx)(w.ic, {
                      control: (0, n.jsx)(b.H, {
                        appearance: eR,
                        ariaLabel: eC.formatMessage({
                          id: "settings.automations.scheduleModeLabel",
                          defaultMessage: "Repeat schedule",
                        }),
                        options: eW,
                        selectedId: ey.mode,
                        selectedLabel: eC.formatMessage(u.labelMessage),
                        onSelect: (e) => {
                          e !== ey.mode && ew((0, m.dl)(ey, e))
                        },
                      }),
                      label: eh ?? eC.formatMessage({ id: "inbox.automations.repeat.label", defaultMessage: "Repeat" }),
                      variant: "nested",
                    })
                  : null),
              eu[74] !== eR || eu[75] !== ey || eu[76] !== eD || eu[77] !== E
                ? ((N = (0, n.jsx)(T, { appearance: eR, scheduleConfig: ey, timeZone: eD, onChange: E })),
                  (eu[74] = eR),
                  (eu[75] = ey),
                  (eu[76] = eD),
                  (eu[77] = E),
                  (eu[78] = N))
                : (N = eu[78]),
              eu[79] !== eR ||
              eu[80] !== eH ||
              eu[81] !== ej ||
              eu[82] !== eF ||
              eu[83] !== eE ||
              eu[84] !== eC ||
              eu[85] !== ez ||
              eu[86] !== eA ||
              eu[87] !== eM ||
              eu[88] !== eK ||
              eu[89] !== ey.mode ||
              eu[90] !== ey.oneTimeDate ||
              eu[91] !== e$ ||
              eu[92] !== E
                ? ((U =
                    null == ey.oneTimeDate && "hourly" === ey.mode
                      ? (0, n.jsx)(w.ic, {
                          control: (0, n.jsxs)("div", {
                            className: "flex items-center gap-1.5",
                            children: [
                              "minute" === eE && null != eM
                                ? (0, n.jsx)(b.H, {
                                    appearance: eR,
                                    ariaLabel: eC.formatMessage({
                                      id: "settings.automations.scheduleIntervalDuration",
                                      defaultMessage: "Interval duration",
                                    }),
                                    disabled: eA,
                                    error: ej,
                                    options: eM.map((e) => ({ id: String(e), label: eC.formatNumber(e) })),
                                    selectedId: String(eF),
                                    selectedLabel: eC.formatNumber(eF),
                                    onSelect: (e) => E({ intervalMinutes: Number(e) }),
                                  })
                                : (0, n.jsx)(f.w, {
                                    appearance: eR,
                                    ariaLabel: eC.formatMessage({
                                      id: "settings.automations.scheduleIntervalDuration",
                                      defaultMessage: "Interval duration",
                                    }),
                                    error: ej,
                                    max: ez || "minute" === eE ? 999 / e$ : 23,
                                    min: ez ? 1 / e$ : 1,
                                    step: ez || eK ? 1 / e$ : 1,
                                    value: eF / e$,
                                    onChange: (e) => {
                                      let t = Math.round(e * e$)
                                      t !== eF &&
                                        E(
                                          "minute" === eE || ez || eK
                                            ? { intervalMinutes: t }
                                            : { intervalHours: e, intervalMinutes: null },
                                        )
                                    },
                                  }),
                              (0, n.jsx)(b.H, {
                                appearance: eR,
                                ariaLabel: eC.formatMessage({
                                  id: "settings.automations.scheduleIntervalUnit",
                                  defaultMessage: "Interval unit",
                                }),
                                options: (eH ? ["minute", "hour"] : ["hour"]).map((e) => ({
                                  id: e,
                                  label: eC.formatMessage(C.intervalUnit, { unit: e }),
                                })),
                                selectedId: eE,
                                selectedLabel: eC.formatMessage(C.intervalUnit, { unit: eE }),
                                onSelect: e_,
                              }),
                            ],
                          }),
                          label: eC.formatMessage({
                            id: "settings.automations.scheduleIntervalLabel",
                            defaultMessage: "Every",
                          }),
                          variant: "nested",
                        })
                      : null),
                  (eu[79] = eR),
                  (eu[80] = eH),
                  (eu[81] = ej),
                  (eu[82] = eF),
                  (eu[83] = eE),
                  (eu[84] = eC),
                  (eu[85] = ez),
                  (eu[86] = eA),
                  (eu[87] = eM),
                  (eu[88] = eK),
                  (eu[89] = ey.mode),
                  (eu[90] = ey.oneTimeDate),
                  (eu[91] = e$),
                  (eu[92] = E),
                  (eu[93] = U))
                : (U = eu[93]),
              (O =
                null == ey.oneTimeDate && "weekly" === ey.mode
                  ? (0, n.jsx)(w.ic, {
                      control:
                        "cloud" === ep || ey.weekdays.length > 1
                          ? (0, n.jsx)(y.l, {
                              appearance: eR,
                              value: ey.weekdays,
                              onChange: (e) => {
                                E({ weekdays: e })
                              },
                            })
                          : (0, n.jsx)(b.H, {
                              appearance: eR,
                              ariaLabel: eC.formatMessage({
                                id: "inbox.automations.scheduleWeekday.ariaLabel",
                                defaultMessage: "Day of the week",
                              }),
                              options: g.O0.map((e) => ({ id: e.id, label: eC.formatMessage(e.longLabelMessage) })),
                              selectedId: p.id,
                              selectedLabel: eC.formatMessage(p.longLabelMessage),
                              onSelect: (e) => {
                                E({ weekdays: [e] })
                              },
                            }),
                      label: eC.formatMessage({ id: "inbox.automations.day.label", defaultMessage: "On" }),
                      labelSizing: "content",
                      variant: "nested",
                    })
                  : null),
              (eu[7] = eR),
              (eu[8] = em),
              (eu[9] = eH),
              (eu[10] = eh),
              (eu[11] = eT),
              (eu[12] = eb),
              (eu[13] = ej),
              (eu[14] = eF),
              (eu[15] = eE),
              (eu[16] = eC),
              (eu[17] = ez),
              (eu[18] = eA),
              (eu[19] = eM),
              (eu[20] = eW),
              (eu[21] = ek),
              (eu[22] = ew),
              (eu[23] = eK),
              (eu[24] = eU),
              (eu[25] = ey),
              (eu[26] = eV),
              (eu[27] = ep),
              (eu[28] = eD),
              (eu[29] = e$),
              (eu[30] = o),
              (eu[31] = i),
              (eu[32] = c),
              (eu[33] = S),
              (eu[34] = L),
              (eu[35] = I),
              (eu[36] = N),
              (eu[37] = U),
              (eu[38] = O),
              (eu[39] = q),
              (eu[40] = _),
              (eu[41] = z),
              (eu[42] = F),
              (eu[43] = H),
              (eu[44] = E))
          } else
            ((o = eu[30]),
              (i = eu[31]),
              (c = eu[32]),
              (S = eu[33]),
              (L = eu[34]),
              (I = eu[35]),
              (N = eu[36]),
              (U = eu[37]),
              (O = eu[38]),
              (q = eu[39]),
              (_ = eu[40]),
              (z = eu[41]),
              (F = eu[42]),
              (H = eu[43]),
              (E = eu[44]))
          ;(eu[94] !== eR ||
          eu[95] !== eC ||
          eu[96] !== ey.oneTimeDate ||
          eu[97] !== ey.time ||
          eu[98] !== I ||
          eu[99] !== eD ||
          eu[100] !== E
            ? (($ = I
                ? (0, n.jsx)(w.ic, {
                    control: (0, n.jsx)(h.b, {
                      appearance: eR,
                      value: ey.time,
                      timeZone: eD,
                      date: ey.oneTimeDate,
                      onChange: (e) => {
                        E({ time: e })
                      },
                    }),
                    label:
                      null != ey.oneTimeDate
                        ? eC.formatMessage({
                            id: "inbox.automations.scheduleStartTime.label",
                            defaultMessage: "Start time",
                          })
                        : eC.formatMessage({ id: "inbox.automations.scheduleTime.label", defaultMessage: "Time" }),
                    variant: "nested",
                  })
                : null),
              (eu[94] = eR),
              (eu[95] = eC),
              (eu[96] = ey.oneTimeDate),
              (eu[97] = ey.time),
              (eu[98] = I),
              (eu[99] = eD),
              (eu[100] = E),
              (eu[101] = $))
            : ($ = eu[101]),
            eu[102] !== eR || eu[103] !== c || eu[104] !== eD || eu[105] !== E
              ? ((K =
                  null != c
                    ? (0, n.jsx)(p.A, {
                        appearance: eR,
                        fields: c,
                        timeZone: eD,
                        onChange: (e) => E({ customRrule: e }),
                      })
                    : null),
                (eu[102] = eR),
                (eu[103] = c),
                (eu[104] = eD),
                (eu[105] = E),
                (eu[106] = K))
              : (K = eu[106]),
            eu[107] !== c ||
            eu[108] !== eC ||
            eu[109] !== ey.customRrule ||
            eu[110] !== ey.mode ||
            eu[111] !== ey.oneTimeDate ||
            eu[112] !== eS
              ? ((V =
                  eS && "custom" === ey.mode && null == ey.oneTimeDate && null == c
                    ? (0, n.jsx)(w.ic, {
                        variant: "nested",
                        label: (0, m.em)({
                          rrule: ey.customRrule,
                          intl: eC,
                          fallbackMessage: eC.formatMessage({
                            id: "inbox.automations.scheduleRule.advanced",
                            defaultMessage: "Advanced schedule",
                          }),
                        }),
                        control: (0, n.jsx)(M.$, {
                          color: "ghost",
                          size: "composerSm",
                          type: "button",
                          onClick: (e) => {
                            ;((eL.current = e.currentTarget), eO(ey.customRrule), eN(!0))
                          },
                          children: (0, n.jsx)(d.A, {
                            id: "inbox.automations.scheduleRule.edit",
                            defaultMessage: "Edit rule",
                          }),
                        }),
                      })
                    : null),
                (eu[107] = c),
                (eu[108] = eC),
                (eu[109] = ey.customRrule),
                (eu[110] = ey.mode),
                (eu[111] = ey.oneTimeDate),
                (eu[112] = eS),
                (eu[113] = V))
              : (V = eu[113]))
          let eB = eT ? S : null
          ;(eu[114] !== o ||
          eu[115] !== ec ||
          eu[116] !== N ||
          eu[117] !== U ||
          eu[118] !== O ||
          eu[119] !== $ ||
          eu[120] !== K ||
          eu[121] !== V ||
          eu[122] !== eB ||
          eu[123] !== z ||
          eu[124] !== F ||
          eu[125] !== H
            ? ((W = (0, n.jsxs)(o, { variant: z, children: [F, H, N, U, O, $, K, V, ec, eB] })),
              (eu[114] = o),
              (eu[115] = ec),
              (eu[116] = N),
              (eu[117] = U),
              (eu[118] = O),
              (eu[119] = $),
              (eu[120] = K),
              (eu[121] = V),
              (eu[122] = eB),
              (eu[123] = z),
              (eu[124] = F),
              (eu[125] = H),
              (eu[126] = W))
            : (W = eu[126]),
            eu[127] !== S || eu[128] !== eT
              ? ((B = eT || null == S ? null : (0, n.jsx)(R.t, { className: "mt-2", children: S })),
                (eu[127] = S),
                (eu[128] = eT),
                (eu[129] = B))
              : (B = eu[129]),
            eu[130] === Symbol.for("react.memo_cache_sentinel")
              ? ((Z = {
                  onCloseAutoFocus: (e) => {
                    ;(e.preventDefault(), eL.current?.focus({ preventScroll: !0 }))
                  },
                }),
                (eu[130] = Z))
              : (Z = eu[130]),
            eu[131] !== L || eu[132] !== eU || eu[133] !== E
              ? ((Q = (e) => {
                  ;(e.preventDefault(), L && (E({ customRrule: eU }), eN(!1)))
                }),
                (eu[131] = L),
                (eu[132] = eU),
                (eu[133] = E),
                (eu[134] = Q))
              : (Q = eu[134]),
            eu[135] === Symbol.for("react.memo_cache_sentinel")
              ? ((P = (0, n.jsx)(v.L3, {
                  className: "contents",
                  children: (0, n.jsx)(d.A, {
                    id: "inbox.automations.scheduleRule.title",
                    defaultMessage: "Edit schedule rule",
                  }),
                })),
                (eu[135] = P))
              : (P = eu[135]),
            eu[136] === Symbol.for("react.memo_cache_sentinel")
              ? ((Y = (0, n.jsx)(j.OO, {
                  children: (0, n.jsx)(j.c7, {
                    title: P,
                    subtitle: (0, n.jsx)(v.rr, {
                      className: "contents",
                      children: (0, n.jsx)(d.A, {
                        id: "inbox.automations.scheduleRule.description",
                        defaultMessage: "Use an RRULE to define a custom schedule",
                      }),
                    }),
                  }),
                })),
                (eu[136] = Y))
              : (Y = eu[136]),
            eu[137] === Symbol.for("react.memo_cache_sentinel")
              ? ((G = (0, n.jsx)("span", {
                  className: "text-sm font-medium text-default",
                  children: (0, n.jsx)(d.A, {
                    id: "inbox.automations.scheduleRule.inputLabel",
                    defaultMessage: "RRULE",
                  }),
                })),
                (eu[137] = G))
              : (G = eu[137]))
          let eZ = !L
          ;(eu[138] !== eC
            ? ((J = eC.formatMessage({
                id: "settings.automations.scheduleCustomPlaceholder",
                defaultMessage: "RRULE:FREQ=MONTHLY;BYMONTHDAY=1;BYHOUR=9;BYMINUTE=0",
              })),
              (eu[138] = eC),
              (eu[139] = J))
            : (J = eu[139]),
            eu[140] === Symbol.for("react.memo_cache_sentinel")
              ? ((X = (e) => {
                  eO(e.currentTarget.value)
                }),
                (eu[140] = X))
              : (X = eu[140]),
            eu[141] !== eU || eu[142] !== eZ || eu[143] !== J
              ? ((ee = (0, n.jsx)(k.pd, {
                  variant: "code",
                  autoFocus: !0,
                  "aria-invalid": eZ,
                  placeholder: J,
                  spellCheck: !1,
                  value: eU,
                  onChange: X,
                })),
                (eu[141] = eU),
                (eu[142] = eZ),
                (eu[143] = J),
                (eu[144] = ee))
              : (ee = eu[144]),
            eu[145] !== L
              ? ((et = L
                  ? null
                  : (0, n.jsx)("span", {
                      role: "alert",
                      className: "text-sm text-danger",
                      children: (0, n.jsx)(d.A, {
                        id: "inbox.automations.scheduleRule.invalid",
                        defaultMessage: "Enter a valid RRULE",
                      }),
                    })),
                (eu[145] = L),
                (eu[146] = et))
              : (et = eu[146]),
            eu[147] !== ee || eu[148] !== et
              ? ((ea = (0, n.jsx)(j.OO, {
                  children: (0, n.jsxs)("label", { className: "flex flex-col gap-2", children: [G, ee, et] }),
                })),
                (eu[147] = ee),
                (eu[148] = et),
                (eu[149] = ea))
              : (ea = eu[149]),
            eu[150] === Symbol.for("react.memo_cache_sentinel")
              ? ((en = (0, n.jsx)(M.$, {
                  color: "ghost",
                  type: "button",
                  onClick: () => {
                    eN(!1)
                  },
                  children: (0, n.jsx)(d.A, { id: "inbox.automations.scheduleRule.cancel", defaultMessage: "Cancel" }),
                })),
                (eu[150] = en))
              : (en = eu[150]))
          let eQ = !L
          return (
            eu[151] === Symbol.for("react.memo_cache_sentinel")
              ? ((el = (0, n.jsx)(d.A, { id: "inbox.automations.scheduleRule.save", defaultMessage: "Save" })),
                (eu[151] = el))
              : (el = eu[151]),
            eu[152] !== eQ
              ? ((es = (0, n.jsx)(j.OO, {
                  children: (0, n.jsxs)(j.Es, {
                    children: [en, (0, n.jsx)(M.$, { disabled: eQ, type: "submit", children: el })],
                  }),
                })),
                (eu[152] = eQ),
                (eu[153] = es))
              : (es = eu[153]),
            eu[154] !== Q || eu[155] !== ea || eu[156] !== es
              ? ((eo = (0, n.jsxs)(j.R4, { as: "form", onSubmit: Q, children: [Y, ea, es] })),
                (eu[154] = Q),
                (eu[155] = ea),
                (eu[156] = es),
                (eu[157] = eo))
              : (eo = eu[157]),
            eu[158] !== eI || eu[159] !== eo
              ? ((ei = (0, n.jsx)(v.lG, {
                  contentProps: Z,
                  open: eI,
                  size: "compact",
                  onOpenChange: eN,
                  children: eo,
                })),
                (eu[158] = eI),
                (eu[159] = eo),
                (eu[160] = ei))
              : (ei = eu[160]),
            eu[161] !== i || eu[162] !== q || eu[163] !== _ || eu[164] !== W || eu[165] !== B || eu[166] !== ei
              ? ((er = (0, n.jsxs)(i, { actions: q, title: _, children: [W, B, ei] })),
                (eu[161] = i),
                (eu[162] = q),
                (eu[163] = _),
                (eu[164] = W),
                (eu[165] = B),
                (eu[166] = ei),
                (eu[167] = er))
              : (er = eu[167]),
            er
          )
        },
        hE: A,
        zh: T,
      },
    )
  },
  meRA(e, t, a) {
    var n = a("alUj"),
      l = a("niyd"),
      s = a("JyQW"),
      o = a("on57"),
      i = a("AApV"),
      r = a("Dl4g")
    function u(e) {
      "Enter" !== e.key || e.nativeEvent.isComposing || (e.preventDefault(), e.currentTarget.blur())
    }
    a.d(
      t,
      {},
      {
        w: function (e) {
          let t,
            a,
            d,
            c,
            m,
            f,
            g,
            h,
            b,
            y = (0, l.c)(36),
            { appearance: x, ariaLabel: p, error: M, max: v, min: j, step: D, suffix: k, value: w, onChange: R } = e,
            T = void 0 === D ? 1 : D,
            S = (0, i.useId)(),
            A = "form" === (void 0 === x ? "default" : x) ? "text-form-body" : "text-base"
          ;(y[0] !== A
            ? ((t = (0, o.A)("flex items-center gap-1.5 text-default", A)), (y[0] = A), (y[1] = t))
            : (t = y[1]),
            y[2] !== M ? ((a = null != M ? (0, n.jsx)(r.y, {}) : null), (y[2] = M), (y[3] = a)) : (a = y[3]))
          let C = null != M || void 0,
            L = null == M ? void 0 : S,
            I = String(w),
            N = 1 === T ? "numeric" : "decimal",
            U = 1 === T ? "[0-9]*" : "[0-9]*[.]?[0-9]*"
          return (
            y[4] !== v || y[5] !== j || y[6] !== R || y[7] !== T || y[8] !== w
              ? ((d = (e) => {
                  if (e.currentTarget.value === String(w)) return
                  if (0 === e.currentTarget.value.length || !Number.isFinite(Number(e.currentTarget.value))) {
                    e.currentTarget.value = String(w)
                    return
                  }
                  let t = Math.min(v, Math.max(j, Math.round(Number(e.currentTarget.value) / T) * T))
                  ;((e.currentTarget.value = String(t)), t !== w && R(t))
                }),
                (y[4] = v),
                (y[5] = j),
                (y[6] = R),
                (y[7] = T),
                (y[8] = w),
                (y[9] = d))
              : (d = y[9]),
            y[10] !== T
              ? ((c = (e) => {
                  e.currentTarget.value = e.currentTarget.value.replaceAll(1 === T ? /[^0-9]/g : /[^0-9.]/g, "")
                }),
                (y[10] = T),
                (y[11] = c))
              : (c = y[11]),
            y[12] !== p ||
            y[13] !== U ||
            y[14] !== d ||
            y[15] !== c ||
            y[16] !== C ||
            y[17] !== L ||
            y[18] !== I ||
            y[19] !== N ||
            y[20] !== w
              ? ((m = (0, n.jsx)(
                  "input",
                  {
                    "aria-label": p,
                    "aria-invalid": C,
                    "aria-describedby": L,
                    className: "w-12 bg-transparent text-end tabular-nums outline-none",
                    defaultValue: I,
                    inputMode: N,
                    pattern: U,
                    type: "text",
                    onBlur: d,
                    onChange: c,
                    onKeyDown: u,
                  },
                  w,
                )),
                (y[12] = p),
                (y[13] = U),
                (y[14] = d),
                (y[15] = c),
                (y[16] = C),
                (y[17] = L),
                (y[18] = I),
                (y[19] = N),
                (y[20] = w),
                (y[21] = m))
              : (m = y[21]),
            y[22] !== k
              ? ((f = null != k ? (0, n.jsx)("span", { className: "text-codex-description", children: k }) : null),
                (y[22] = k),
                (y[23] = f))
              : (f = y[23]),
            y[24] !== S || y[25] !== M
              ? ((g = null != M && (0, n.jsx)("span", { hidden: !0, id: S, children: M })),
                (y[24] = S),
                (y[25] = M),
                (y[26] = g))
              : (g = y[26]),
            y[27] !== m || y[28] !== f || y[29] !== g || y[30] !== t || y[31] !== a
              ? ((h = (0, n.jsxs)("label", { className: t, children: [a, m, f, g] })),
                (y[27] = m),
                (y[28] = f),
                (y[29] = g),
                (y[30] = t),
                (y[31] = a),
                (y[32] = h))
              : (h = y[32]),
            y[33] !== M || y[34] !== h
              ? ((b = (0, n.jsx)(s.m, { content: M, children: h })), (y[33] = M), (y[34] = h), (y[35] = b))
              : (b = y[35]),
            b
          )
        },
      },
    )
  },
  cOBD(e, t, a) {
    var n = a("H5Qk"),
      l = a("odKs"),
      s = a("mmmg")
    let o = Array.from({ length: 96 }, (e, t) => {
        let a = 15 * t
        return (0, l.mR)(Math.floor(a / 60), a % 60)
      }),
      i = [
        {
          id: "hourly",
          labelMessage: (0, n.zR)({ id: "settings.automations.scheduleMode.interval", defaultMessage: "Interval" }),
        },
        {
          id: "daily",
          labelMessage: (0, n.zR)({ id: "settings.automations.scheduleMode.daily", defaultMessage: "Daily" }),
        },
        {
          id: "weekdays",
          labelMessage: (0, n.zR)({ id: "settings.automations.scheduleMode.weekdays", defaultMessage: "Weekdays" }),
        },
        {
          id: "weekly",
          labelMessage: (0, n.zR)({ id: "settings.automations.scheduleMode.weekly", defaultMessage: "Weekly" }),
        },
      ],
      r = {
        id: "custom",
        labelMessage: (0, n.zR)({ id: "settings.automations.scheduleMode.custom", defaultMessage: "Custom" }),
      },
      u = [...i, r],
      d = [
        ...i,
        {
          id: "monthly",
          labelMessage: (0, n.zR)({ id: "settings.automations.scheduleMode.monthly", defaultMessage: "Monthly" }),
        },
        r,
      ],
      c = Array.from({ length: 31 }, (e, t) => t + 1),
      m = [
        {
          id: "MO",
          labelMessage: (0, n.zR)({ id: "settings.automations.rrule.weekday.mon", defaultMessage: "Mo" }),
          longLabelMessage: (0, n.zR)({ id: "settings.automations.rrule.weekday.monday", defaultMessage: "Monday" }),
        },
        {
          id: "TU",
          labelMessage: (0, n.zR)({ id: "settings.automations.rrule.weekday.tue", defaultMessage: "Tu" }),
          longLabelMessage: (0, n.zR)({ id: "settings.automations.rrule.weekday.tuesday", defaultMessage: "Tuesday" }),
        },
        {
          id: "WE",
          labelMessage: (0, n.zR)({ id: "settings.automations.rrule.weekday.wed", defaultMessage: "We" }),
          longLabelMessage: (0, n.zR)({
            id: "settings.automations.rrule.weekday.wednesday",
            defaultMessage: "Wednesday",
          }),
        },
        {
          id: "TH",
          labelMessage: (0, n.zR)({ id: "settings.automations.rrule.weekday.thu", defaultMessage: "Th" }),
          longLabelMessage: (0, n.zR)({
            id: "settings.automations.rrule.weekday.thursday",
            defaultMessage: "Thursday",
          }),
        },
        {
          id: "FR",
          labelMessage: (0, n.zR)({ id: "settings.automations.rrule.weekday.fri", defaultMessage: "Fr" }),
          longLabelMessage: (0, n.zR)({ id: "settings.automations.rrule.weekday.friday", defaultMessage: "Friday" }),
        },
        {
          id: "SA",
          labelMessage: (0, n.zR)({ id: "settings.automations.rrule.weekday.sat", defaultMessage: "Sa" }),
          longLabelMessage: (0, n.zR)({
            id: "settings.automations.rrule.weekday.saturday",
            defaultMessage: "Saturday",
          }),
        },
        {
          id: "SU",
          labelMessage: (0, n.zR)({ id: "settings.automations.rrule.weekday.sun", defaultMessage: "Su" }),
          longLabelMessage: (0, n.zR)({ id: "settings.automations.rrule.weekday.sunday", defaultMessage: "Sunday" }),
        },
      ]
    a.d(
      t,
      {},
      {
        O0: m,
        T6: function (e, t, a = !1) {
          return (0, s.mm)(e, t, a) ?? e
        },
        TJ: d,
        f0: u,
        gP: o,
        nb: c,
      },
    )
  },
  BCU4(e, t, a) {
    a.d(t, { b: () => h })
    var n = a("alUj"),
      l = a("niyd"),
      s = a("TDVu"),
      o = a("KoXI"),
      i = a("M4by"),
      r = a("on57"),
      u = a("AApV"),
      d = a("VsZQ"),
      c = a("cOBD"),
      m = a("vHop"),
      f = a("HOLv"),
      g = a("nzx4")
    function h(e) {
      let t,
        a,
        h,
        M,
        v,
        j,
        D,
        k,
        w,
        R,
        T,
        S,
        A,
        C,
        L,
        I,
        N,
        U,
        O,
        q,
        _,
        z,
        F,
        H,
        E,
        $,
        K,
        V,
        W = (0, l.c)(115),
        { appearance: B, value: Z, onChange: Q, isOptionVisible: P, timeZone: Y, date: G } = e,
        J = void 0 === B ? "default" : B,
        X = (0, d.A)(),
        ee = (0, u.useId)(),
        et = (0, u.useRef)(null),
        ea = (0, u.useRef)(Z),
        [en, el] = (0, u.useState)(!1),
        [es, eo] = (0, u.useState)(!1),
        [ei, er] = (0, u.useState)(""),
        [eu, ed] = (0, u.useState)(null),
        [ec, em] = (0, u.useState)(Z),
        [ef, eg] = (0, u.useState)()
      if (W[0] !== P || W[1] !== Z) {
        let e = c.gP.includes(Z) ? c.gP : [...c.gP, Z].sort()
        ;((t = P ? e.filter(P) : e), (W[0] = P), (W[1] = Z), (W[2] = t))
      } else t = W[2]
      let eh = t
      W[3] !== P || W[4] !== eu
        ? ((a = null != eu && (P?.(eu) ?? !0)), (W[3] = P), (W[4] = eu), (W[5] = a))
        : (a = W[5])
      let eb = a
      W[6] !== X
        ? ((h = X.formatMessage({ id: "settings.automations.scheduleTime", defaultMessage: "Time" })),
          (W[6] = X),
          (W[7] = h))
        : (h = W[7])
      let ey = h
      W[8] !== J || W[9] !== G || W[10] !== X || W[11] !== Y || W[12] !== Z
        ? ((M =
            null == Y
              ? (0, c.T6)(Z, X, "field" === J)
              : X.formatTime((0, m.dQ)(G ?? "2026-01-01", Z, Y, 0), {
                  timeZone: Y,
                  hour: "numeric",
                  minute: "2-digit",
                  timeZoneName: null == G ? "shortGeneric" : "short",
                })),
          (W[8] = J),
          (W[9] = G),
          (W[10] = X),
          (W[11] = Y),
          (W[12] = Z),
          (W[13] = M))
        : (M = W[13])
      let ex = M
      W[14] === Symbol.for("react.memo_cache_sentinel")
        ? ((v = () => {
            ;(el(!1), eo(!1), er(""))
          }),
          (W[14] = v))
        : (v = W[14])
      let ep = v
      W[15] !== es || W[16] !== Q || W[17] !== eu || W[18] !== eb
        ? ((j = () => {
            ;(es && eb && Q(eu), ep())
          }),
          (W[15] = es),
          (W[16] = Q),
          (W[17] = eu),
          (W[18] = eb),
          (W[19] = j))
        : (j = W[19])
      let eM = j
      W[20] !== Q
        ? ((D = (e) => {
            ;(Q(e), ep(), et.current?.focus())
          }),
          (W[20] = Q),
          (W[21] = D))
        : (D = W[21])
      let ev = D
      W[22] !== en || W[23] !== Z
        ? ((k = () => {
            en || (em(Z), el(!0))
          }),
          (W[22] = en),
          (W[23] = Z),
          (W[24] = k))
        : (k = W[24])
      let ej = k
      W[25] !== es || W[26] !== eh || W[27] !== eu || W[28] !== Z
        ? ((w = (e) => {
            ;(er(e), es ? "" === e && null != eu && (ea.current = eu) : (ea.current = Z))
            let t = (function (e, t) {
              let a = e
                  .trim()
                  .toLowerCase()
                  .replace(/([ap])\.?m\.?$/, "$1m"),
                n = /^(\d{1,4})(?::(\d{2}))?\s*([ap](?:m)?)?$/.exec(a)
              if (null == n) return null
              let [, l = "", s, o] = n
              if (null != s && l.length > 2) return null
              let i = Number(l.length > 2 ? l.slice(0, -2) : l),
                r = Number(s ?? (l.length > 2 ? l.slice(-2) : "0"))
              if (r > 59 || i > (null == o ? 23 : 12) || (null != o && i < 1)) return null
              if (null != o) i = (i % 12) + 12 * !!o.startsWith("p")
              else if (null != t && i >= 1 && i <= 12 && !l.startsWith("0")) {
                let e = 60 * Number(t.slice(0, 2)) + Number(t.slice(3)),
                  a = i % 12
                i = [a, a + 12].find((t) => 60 * t + r > e) ?? a
              }
              return `${String(i).padStart(2, "0")}:${String(r).padStart(2, "0")}`
            })(e, ea.current)
            if ((ed(t), null != t && eh.length > 0)) {
              let e = p,
                a = e(t)
              em(eh.reduce((t, n) => (Math.abs(e(n) - a) < Math.abs(e(t) - a) ? n : t)))
            }
          }),
          (W[25] = es),
          (W[26] = eh),
          (W[27] = eu),
          (W[28] = Z),
          (W[29] = w))
        : (w = W[29])
      let eD = w
      W[30] !== eM || W[31] !== ej
        ? ((R = (e) => {
            e ? ej() : eM()
          }),
          (W[30] = eM),
          (W[31] = ej),
          (W[32] = R))
        : (R = W[32])
      let ek =
        "field" === J
          ? "focus-within:border-text/50 forced-colors:focus-within:outline-2 forced-colors:focus-within:outline-solid"
          : "has-focus-visible:outline has-focus-visible:outline-2"
      W[33] !== J || W[34] !== ek
        ? ((T = (0, r.A)(
            "inline-flex min-w-0 items-center gap-2",
            ek,
            {
              default: "h-token-button-composer-sm rounded-md text-base leading-5 text-tertiary",
              form: "min-h-10 rounded-md text-form-body text-secondary",
              field: "h-9 w-full rounded-lg border border-secondary-outline px-3 text-sm leading-5 text-default",
              prominent: "h-10 rounded-md heading-lg font-semibold text-default",
            }[J],
          )),
          (W[33] = J),
          (W[34] = ek),
          (W[35] = T))
        : (T = W[35])
      let ew = en ? ee : void 0,
        eR = en ? `${ee}-${ec}` : void 0,
        eT = es && "" !== ei && !eb,
        eS = !es,
        eA = es ? ei : ex,
        eC = Math.max(ex.length, ei.length, 5),
        eL = "field" === J ? "flex-1 text-start" : "field-sizing-content min-w-[5ch] text-end",
        eI = !es && "cursor-interaction caret-transparent"
      ;(W[36] !== eL || W[37] !== eI
        ? ((S = (0, r.A)(
            "min-w-0 max-w-full border-0 bg-transparent p-0 text-[length:inherit] leading-[inherit] text-inherit tabular-nums outline-none",
            eL,
            eI,
          )),
          (W[36] = eL),
          (W[37] = eI),
          (W[38] = S))
        : (S = W[38]),
        W[39] === Symbol.for("react.memo_cache_sentinel")
          ? ((A = (e) => eg(e.currentTarget.closest('[role="dialog"]') ?? void 0)), (W[39] = A))
          : (A = W[39]),
        W[40] !== eD ? ((C = (e) => eD(e.target.value)), (W[40] = eD), (W[41] = C)) : (C = W[41]),
        W[42] !== ec ||
        W[43] !== eM ||
        W[44] !== es ||
        W[45] !== ei.length ||
        W[46] !== en ||
        W[47] !== eh ||
        W[48] !== eu ||
        W[49] !== ev ||
        W[50] !== ej ||
        W[51] !== eD ||
        W[52] !== eb
          ? ((L = (e) => {
              if (!e.nativeEvent.isComposing)
                if (
                  (!es ||
                    null == eu ||
                    0 !== e.currentTarget.selectionStart ||
                    e.currentTarget.selectionEnd !== ei.length ||
                    e.metaKey ||
                    e.ctrlKey ||
                    e.altKey ||
                    (1 !== e.key.length && "Backspace" !== e.key && "Delete" !== e.key) ||
                    (ea.current = eu),
                  "Escape" === e.key)
                )
                  (e.preventDefault(), e.stopPropagation(), ep())
                else if ("Tab" === e.key) eM()
                else if ("Enter" === e.key)
                  (e.preventDefault(), e.stopPropagation(), en ? (es ? eb && eM() : eh.includes(ec) && ev(ec)) : ej())
                else if ("ArrowDown" === e.key || "ArrowUp" === e.key)
                  if ((e.preventDefault(), en)) {
                    let t = eh.indexOf(ec),
                      a = eh[Math.max(0, Math.min(eh.length - 1, t + ("ArrowDown" === e.key ? 1 : -1)))]
                    null != a &&
                      (em(a),
                      ed(a),
                      er(
                        `${Number(a.slice(0, 2)) % 12 || 12}:${a.slice(3)} ${Number(a.slice(0, 2)) >= 12 ? "pm" : "am"}`,
                      ),
                      eo(!0))
                  } else ej()
                else
                  es ||
                    e.metaKey ||
                    e.ctrlKey ||
                    e.altKey ||
                    (1 !== e.key.length && "Backspace" !== e.key && "Delete" !== e.key) ||
                    (e.preventDefault(), ej(), eo(!0), eD(1 === e.key.length ? e.key : ""))
            }),
            (W[42] = ec),
            (W[43] = eM),
            (W[44] = es),
            (W[45] = ei.length),
            (W[46] = en),
            (W[47] = eh),
            (W[48] = eu),
            (W[49] = ev),
            (W[50] = ej),
            (W[51] = eD),
            (W[52] = eb),
            (W[53] = L))
          : (L = W[53]),
        W[54] !== es || W[55] !== eu || W[56] !== ej || W[57] !== eD
          ? ((I = (e) => {
              ;(e.preventDefault(),
                ej(),
                eo(!0),
                es && null != eu && (ea.current = eu),
                eD(e.clipboardData.getData("text")))
            }),
            (W[54] = es),
            (W[55] = eu),
            (W[56] = ej),
            (W[57] = eD),
            (W[58] = I))
          : (I = W[58]),
        W[59] !== ey ||
        W[60] !== en ||
        W[61] !== ej ||
        W[62] !== ew ||
        W[63] !== eR ||
        W[64] !== eT ||
        W[65] !== eS ||
        W[66] !== eA ||
        W[67] !== eC ||
        W[68] !== S ||
        W[69] !== C ||
        W[70] !== L ||
        W[71] !== I
          ? ((N = (0, n.jsx)("input", {
              ref: et,
              role: "combobox",
              "aria-label": ey,
              "aria-expanded": en,
              "aria-controls": ew,
              "aria-activedescendant": eR,
              "aria-autocomplete": "none",
              "aria-invalid": eT,
              autoComplete: "off",
              readOnly: eS,
              value: eA,
              size: eC,
              className: S,
              onFocus: A,
              onClick: ej,
              onChange: C,
              onKeyDown: L,
              onPaste: I,
            })),
            (W[59] = ey),
            (W[60] = en),
            (W[61] = ej),
            (W[62] = ew),
            (W[63] = eR),
            (W[64] = eT),
            (W[65] = eS),
            (W[66] = eA),
            (W[67] = eC),
            (W[68] = S),
            (W[69] = C),
            (W[70] = L),
            (W[71] = I),
            (W[72] = N))
          : (N = W[72]),
        W[73] !== ej
          ? ((U = () => {
              ;(et.current?.focus(), ej())
            }),
            (W[73] = ej),
            (W[74] = U))
          : (U = W[74]))
      let eN = "form" === J ? i.U : o.K
      if (
        (W[75] !== eN ? ((O = (0, n.jsx)(f.I, { asset: eN })), (W[75] = eN), (W[76] = O)) : (O = W[76]),
        W[77] !== ey || W[78] !== U || W[79] !== O
          ? ((q = (0, n.jsx)("button", {
              type: "button",
              tabIndex: -1,
              "aria-label": ey,
              className: "shrink-0 cursor-interaction",
              onClick: U,
              children: O,
            })),
            (W[77] = ey),
            (W[78] = U),
            (W[79] = O),
            (W[80] = q))
          : (q = W[80]),
        W[81] !== T || W[82] !== N || W[83] !== q
          ? ((_ = (0, n.jsx)(g.dT, { asChild: !0, children: (0, n.jsxs)("div", { className: T, children: [N, q] }) })),
            (W[81] = T),
            (W[82] = N),
            (W[83] = q),
            (W[84] = _))
          : (_ = W[84]),
        W[85] === Symbol.for("react.memo_cache_sentinel")
          ? ((z = (e) => {
              e.target instanceof Node && et.current?.parentElement?.contains(e.target) && e.preventDefault()
            }),
            (F = (e) => {
              ;(e.preventDefault(), ep())
            }),
            (W[85] = z),
            (W[86] = F))
          : ((z = W[85]), (F = W[86])),
        W[87] !== ec
          ? ((H = (e) => {
              let t = e?.querySelector(`[data-time="${ec}"]`)
              null != e && null != t && (e.scrollTop = t.offsetTop - (e.clientHeight - t.offsetHeight) / 2)
            }),
            (W[87] = ec),
            (W[88] = H))
          : (H = W[88]),
        W[89] !== ec || W[90] !== X || W[91] !== ee || W[92] !== eh || W[93] !== ev || W[94] !== Z)
      ) {
        let e
        ;(W[96] !== ec || W[97] !== X || W[98] !== ee || W[99] !== ev || W[100] !== Z
          ? ((e = (e) =>
              (0, n.jsxs)(
                "button",
                {
                  id: `${ee}-${e}`,
                  type: "button",
                  role: "option",
                  "aria-selected": e === ec,
                  "data-time": e,
                  tabIndex: -1,
                  className: (0, r.A)(
                    "flex w-full cursor-interaction items-center justify-between gap-2 rounded-xl px-row-x py-row-y text-sm text-default tabular-nums hover:bg-secondary-ghost-hover",
                    e === ec && "bg-secondary-ghost-hover",
                  ),
                  onPointerDown: b,
                  onClick: () => ev(e),
                  children: [(0, c.T6)(e, X), e === Z ? (0, n.jsx)(f.I, { asset: s.G }) : null],
                },
                e,
              )),
            (W[96] = ec),
            (W[97] = X),
            (W[98] = ee),
            (W[99] = ev),
            (W[100] = Z),
            (W[101] = e))
          : (e = W[101]),
          (E = eh.map(e)),
          (W[89] = ec),
          (W[90] = X),
          (W[91] = ee),
          (W[92] = eh),
          (W[93] = ev),
          (W[94] = Z),
          (W[95] = E))
      } else E = W[95]
      return (
        W[102] !== ey || W[103] !== ee || W[104] !== H || W[105] !== E
          ? (($ = (0, n.jsx)("div", {
              ref: H,
              id: ee,
              role: "listbox",
              "aria-label": ey,
              className: "relative max-h-72 min-h-0 overflow-y-auto",
              children: E,
            })),
            (W[102] = ey),
            (W[103] = ee),
            (W[104] = H),
            (W[105] = E),
            (W[106] = $))
          : ($ = W[106]),
        W[107] !== ef || W[108] !== $
          ? ((K = (0, n.jsx)(g.hl, {
              align: "end",
              variant: "menu",
              size: "content",
              className: "min-w-40 overflow-hidden",
              portalContainer: ef,
              onOpenAutoFocus: x,
              onCloseAutoFocus: y,
              onInteractOutside: z,
              onEscapeKeyDown: F,
              children: $,
            })),
            (W[107] = ef),
            (W[108] = $),
            (W[109] = K))
          : (K = W[109]),
        W[110] !== en || W[111] !== R || W[112] !== _ || W[113] !== K
          ? ((V = (0, n.jsxs)(g.AM, { open: en, onOpenChange: R, children: [_, K] })),
            (W[110] = en),
            (W[111] = R),
            (W[112] = _),
            (W[113] = K),
            (W[114] = V))
          : (V = W[114]),
        V
      )
    }
    function b(e) {
      return e.preventDefault()
    }
    function y(e) {
      return e.preventDefault()
    }
    function x(e) {
      return e.preventDefault()
    }
    function p(e) {
      return 60 * Number(e.slice(0, 2)) + Number(e.slice(3))
    }
  },
  gM9O(e, t, a) {
    var n = a("alUj"),
      l = a("niyd"),
      s = a("JyQW"),
      o = a("TDVu"),
      i = a("KoXI"),
      r = a("M4by"),
      u = a("on57"),
      d = a("AApV"),
      c = a("Dl4g"),
      m = a("ygO2"),
      f = a("MrQ5"),
      g = a("HOLv")
    a.d(
      t,
      {},
      {
        H: function (e) {
          let t,
            a,
            h,
            b,
            y,
            x,
            p,
            M,
            v,
            j,
            D,
            k = (0, l.c)(49),
            { appearance: w, ariaLabel: R, disabled: T, error: S, options: A, selectedLabel: C, ...L } = e,
            I = void 0 === w ? "default" : w,
            N = void 0 !== T && T,
            U = "selectedIds" in L,
            O = (0, d.useRef)(null),
            q = (0, d.useId)(),
            [_, z] = (0, d.useState)(!1),
            [F, H] = (0, d.useState)(null),
            E = f.Ab,
            $ = !U
          k[0] !== U
            ? ((t = (e) => {
                let t = O.current?.querySelector('[data-selected="true"], [aria-checked="true"]')
                null != t &&
                  (e.preventDefault(),
                  t.focus({ preventScroll: !0 }),
                  requestAnimationFrame(() => {
                    t.scrollIntoView({ block: U ? "center" : "nearest" })
                  }))
              }),
              (k[0] = U),
              (k[1] = t))
            : (t = k[1])
          let K = U ? "tall" : "list",
            V = !_ && void 0
          k[2] !== U
            ? ((a = U
                ? (e) => {
                    H(e?.closest(".codex-dialog") ?? null)
                  }
                : void 0),
              (k[2] = U),
              (k[3] = a))
            : (a = k[3])
          let W = null == S ? void 0 : q,
            B = null != S || void 0,
            Z = "form" === I && "not-disabled:not-aria-disabled:text-secondary",
            Q = "default" === I && "pe-0"
          k[4] !== Z || k[5] !== Q
            ? ((h = (0, u.A)("max-w-full min-w-0", Z, Q)), (k[4] = Z), (k[5] = Q), (k[6] = h))
            : (h = k[6])
          let P = "form" === I ? "ghostTertiary" : "ghost",
            Y = "form" === I ? "formValue" : "composerSm"
          k[7] !== S ? ((b = null != S ? (0, n.jsx)(c.y, {}) : null), (k[7] = S), (k[8] = b)) : (b = k[8])
          let G = "default" === I && "text-tertiary",
            J = "default" === I && "text-base leading-5"
          ;(k[9] !== G || k[10] !== J
            ? ((y = (0, u.A)("truncate", G, J)), (k[9] = G), (k[10] = J), (k[11] = y))
            : (y = k[11]),
            k[12] !== C || k[13] !== y
              ? ((x = (0, n.jsx)("span", { className: y, children: C })), (k[12] = C), (k[13] = y), (k[14] = x))
              : (x = k[14]))
          let X = "default" === I ? "text-tertiary" : void 0,
            ee = "form" === I ? r.U : i.K
          ;(k[15] !== X || k[16] !== ee
            ? ((p = (0, n.jsx)(g.I, { className: X, asset: ee })), (k[15] = X), (k[16] = ee), (k[17] = p))
            : (p = k[17]),
            k[18] !== q || k[19] !== S
              ? ((M = null != S && (0, n.jsx)("span", { hidden: !0, id: q, children: S })),
                (k[18] = q),
                (k[19] = S),
                (k[20] = M))
              : (M = k[20]),
            k[21] !== R ||
            k[22] !== N ||
            k[23] !== a ||
            k[24] !== W ||
            k[25] !== B ||
            k[26] !== h ||
            k[27] !== P ||
            k[28] !== Y ||
            k[29] !== b ||
            k[30] !== x ||
            k[31] !== p ||
            k[32] !== M
              ? ((v = (0, n.jsxs)(m.$, {
                  ref: a,
                  "aria-label": R,
                  "aria-describedby": W,
                  "aria-invalid": B,
                  disabled: N,
                  className: h,
                  color: P,
                  size: Y,
                  children: [b, x, p, M],
                })),
                (k[21] = R),
                (k[22] = N),
                (k[23] = a),
                (k[24] = W),
                (k[25] = B),
                (k[26] = h),
                (k[27] = P),
                (k[28] = Y),
                (k[29] = b),
                (k[30] = x),
                (k[31] = p),
                (k[32] = M),
                (k[33] = v))
              : (v = k[33]),
            k[34] !== S || k[35] !== v || k[36] !== V
              ? ((j = (0, n.jsx)(s.m, { content: S, forceOpen: V, children: v })),
                (k[34] = S),
                (k[35] = v),
                (k[36] = V),
                (k[37] = j))
              : (j = k[37]))
          let et = A.map((e) =>
            U
              ? (0, n.jsx)(
                  f.ms.CheckboxItem,
                  {
                    checked: L.selectedIds.includes(e.id),
                    onCheckedChange: (t) => {
                      let a = !0 === t ? [...L.selectedIds, e.id] : L.selectedIds.filter((t) => t !== e.id)
                      a.length > 0 && L.onChange(a)
                    },
                    children: e.label,
                  },
                  e.id,
                )
              : (0, n.jsx)(
                  f.ms.Item,
                  {
                    "data-selected": e.id === L.selectedId,
                    rightIconAsset: e.id === L.selectedId ? o.G : void 0,
                    onSelect: () => {
                      L.onSelect(e.id)
                    },
                    children: e.label,
                  },
                  e.id,
                ),
          )
          return (
            k[38] !== E ||
            k[39] !== N ||
            k[40] !== _ ||
            k[41] !== F ||
            k[42] !== z ||
            k[43] !== j ||
            k[44] !== et ||
            k[45] !== $ ||
            k[46] !== t ||
            k[47] !== K
              ? ((D = (0, n.jsx)(E, {
                  open: _,
                  onOpenChange: z,
                  scrollFade: !0,
                  disabled: N,
                  modal: $,
                  portalContainer: F,
                  align: "end",
                  contentRef: O,
                  onOpenAutoFocus: t,
                  contentWidth: "sm",
                  contentMaxHeight: K,
                  triggerButton: j,
                  children: et,
                })),
                (k[38] = E),
                (k[39] = N),
                (k[40] = _),
                (k[41] = F),
                (k[42] = z),
                (k[43] = j),
                (k[44] = et),
                (k[45] = $),
                (k[46] = t),
                (k[47] = K),
                (k[48] = D))
              : (D = k[48]),
            D
          )
        },
      },
    )
  },
  dUCV(e, t, a) {
    var n = a("alUj"),
      l = a("niyd"),
      s = a("VsZQ"),
      o = a("cOBD"),
      i = a("gM9O")
    function r(e) {
      return e.label
    }
    a.d(
      t,
      {},
      {
        l: function (e) {
          let t,
            a,
            u,
            d,
            c,
            m,
            f,
            g = (0, l.c)(25),
            { appearance: h, value: b, onChange: y, weekdayLabelFormat: x } = e,
            p = void 0 === h ? "default" : h,
            M = (0, s.A)()
          if (g[0] !== p || g[1] !== M || g[2] !== b || g[3] !== x) {
            let e, n
            g[10] !== M || g[11] !== x
              ? ((e = (e, t) => ({
                  id: e.id,
                  label:
                    "short" === x
                      ? M.formatDate(Date.UTC(2024, 0, t + 1), { weekday: "short", timeZone: "UTC" })
                      : M.formatMessage(e.longLabelMessage),
                })),
                (g[10] = M),
                (g[11] = x),
                (g[12] = e))
              : (e = g[12])
            let l = o.O0.map(e)
            g[13] !== b ? ((n = (e) => b.includes(e.id)), (g[13] = b), (g[14] = n)) : (n = g[14])
            let s = l.filter(n).map(r)
            ;((t = i.H),
              (a = p),
              g[15] !== M
                ? ((u = M.formatMessage({
                    id: "inbox.automations.customWeekdays.ariaLabel",
                    defaultMessage: "Days of the week",
                  })),
                  (g[15] = M),
                  (g[16] = u))
                : (u = g[16]),
              (d = l),
              (c = b),
              (m = M.formatList(s, { type: "conjunction" })),
              (g[0] = p),
              (g[1] = M),
              (g[2] = b),
              (g[3] = x),
              (g[4] = t),
              (g[5] = a),
              (g[6] = u),
              (g[7] = d),
              (g[8] = c),
              (g[9] = m))
          } else ((t = g[4]), (a = g[5]), (u = g[6]), (d = g[7]), (c = g[8]), (m = g[9]))
          return (
            g[17] !== t || g[18] !== y || g[19] !== a || g[20] !== u || g[21] !== d || g[22] !== c || g[23] !== m
              ? ((f = (0, n.jsx)(t, {
                  appearance: a,
                  ariaLabel: u,
                  options: d,
                  selectedIds: c,
                  selectedLabel: m,
                  onChange: y,
                })),
                (g[17] = t),
                (g[18] = y),
                (g[19] = a),
                (g[20] = u),
                (g[21] = d),
                (g[22] = c),
                (g[23] = m),
                (g[24] = f))
              : (f = g[24]),
            f
          )
        },
      },
    )
  },
  sn2N(e, t, a) {
    var n = a("alUj"),
      l = a("niyd")
    a.d(
      t,
      {},
      {
        C: function (e) {
          let t,
            a,
            s,
            o = (0, l.c)(8),
            { actions: i, children: r, title: u } = e
          return (
            o[0] !== i || o[1] !== u
              ? ((t =
                  null != u || null != i
                    ? (0, n.jsxs)("div", {
                        className: "flex h-8 shrink-0 items-center justify-between gap-2 px-1 text-base text-tertiary",
                        children: [(0, n.jsx)("span", { className: "opacity-75", children: u }), i],
                      })
                    : null),
                (o[0] = i),
                (o[1] = u),
                (o[2] = t))
              : (t = o[2]),
            o[3] !== r
              ? ((a = (0, n.jsx)("div", { className: "flex min-h-0 flex-col", children: r })), (o[3] = r), (o[4] = a))
              : (a = o[4]),
            o[5] !== t || o[6] !== a
              ? ((s = (0, n.jsxs)("section", { className: "flex min-h-0 flex-col", children: [t, a] })),
                (o[5] = t),
                (o[6] = a),
                (o[7] = s))
              : (s = o[7]),
            s
          )
        },
      },
    )
  },
  eHqt(e, t, a) {
    a.d(t, { A: () => M })
    var n = a("alUj"),
      l = a("niyd"),
      s = a("VsZQ"),
      o = a("Uokk"),
      i = a("H5Qk"),
      r = a("AWNZ"),
      u = a("odKs"),
      d = a("cOBD"),
      c = a("gM9O")
    function m(e) {
      let t,
        a,
        o,
        i,
        r,
        u = (0, l.c)(14),
        { appearance: m, value: h, onChange: b } = e,
        y = void 0 === m ? "default" : m,
        x = (0, s.A)()
      u[0] !== x || u[1] !== h
        ? ((t =
            h.length <= 3
              ? h.join(", ")
              : x.formatMessage(
                  {
                    id: "inbox.automations.customMonthDays.summary",
                    defaultMessage: "{count, plural, one {# day} other {# days}}",
                  },
                  { count: h.length },
                )),
          (u[0] = x),
          (u[1] = h),
          (u[2] = t))
        : (t = u[2])
      let p = t
      return (
        u[3] !== x
          ? ((a = x.formatMessage({
              id: "inbox.automations.customMonthDays.ariaLabel",
              defaultMessage: "Days of the month",
            })),
            (u[3] = x),
            (u[4] = a))
          : (a = u[4]),
        u[5] === Symbol.for("react.memo_cache_sentinel") ? ((o = d.nb.map(g)), (u[5] = o)) : (o = u[5]),
        u[6] !== b ? ((i = (e) => b(e.sort(f))), (u[6] = b), (u[7] = i)) : (i = u[7]),
        u[8] !== y || u[9] !== p || u[10] !== a || u[11] !== i || u[12] !== h
          ? ((r = (0, n.jsx)(c.H, {
              appearance: y,
              ariaLabel: a,
              options: o,
              selectedIds: h,
              selectedLabel: p,
              onChange: i,
            })),
            (u[8] = y),
            (u[9] = p),
            (u[10] = a),
            (u[11] = i),
            (u[12] = h),
            (u[13] = r))
          : (r = u[13]),
        r
      )
    }
    function f(e, t) {
      return e - t
    }
    function g(e) {
      return { id: e, label: String(e) }
    }
    var h = a("meRA"),
      b = a("BCU4"),
      y = a("dUCV")
    let x = ["hourly", "daily", "weekly", "monthly", "yearly"],
      p = Array.from({ length: 12 }, (e, t) => t + 1)
    function M(e) {
      let t,
        a,
        i,
        d,
        f,
        g,
        M,
        j,
        D,
        k,
        w,
        R,
        T,
        S,
        A,
        C,
        L,
        I,
        N,
        U,
        O,
        q,
        _,
        z = (0, l.c)(87),
        { appearance: F, fields: H, supportsFrequency: E, timeZone: $, onChange: K } = e,
        V = void 0 === F ? "default" : F,
        W = (0, s.A)()
      if (z[0] !== V || z[1] !== H || z[2] !== W || z[3] !== K || z[4] !== E) {
        let e,
          n,
          l,
          s = null == E ? x : x.filter(E)
        ;(z[12] !== W
          ? ((e = (e) => W.formatDate(new Date(2024, e - 1, 1), { month: "long" })), (z[12] = W), (z[13] = e))
          : (e = z[13]),
          (i = e),
          z[14] !== H || z[15] !== K
            ? ((n = (e) => {
                K((0, u.vQ)({ ...H, ...e }))
              }),
              (z[14] = H),
              (z[15] = K),
              (z[16] = n))
            : (n = z[16]),
          (M = n),
          (a = r.ic),
          (t = c.H),
          (d = V),
          z[17] !== W
            ? ((f = W.formatMessage({
                id: "inbox.automations.customFrequency.ariaLabel",
                defaultMessage: "Repeat frequency",
              })),
              (z[17] = W),
              (z[18] = f))
            : (f = z[18]),
          z[19] !== W
            ? ((l = (e) => ({ id: e, label: W.formatMessage(v[e]) })), (z[19] = W), (z[20] = l))
            : (l = z[20]),
          (g = s.map(l)),
          (z[0] = V),
          (z[1] = H),
          (z[2] = W),
          (z[3] = K),
          (z[4] = E),
          (z[5] = t),
          (z[6] = a),
          (z[7] = i),
          (z[8] = d),
          (z[9] = f),
          (z[10] = g),
          (z[11] = M))
      } else ((t = z[5]), (a = z[6]), (i = z[7]), (d = z[8]), (f = z[9]), (g = z[10]), (M = z[11]))
      let B = H.frequency
      return (
        z[21] !== H.frequency || z[22] !== W
          ? ((j = W.formatMessage(v[H.frequency])), (z[21] = H.frequency), (z[22] = W), (z[23] = j))
          : (j = z[23]),
        z[24] !== M ? ((D = (e) => M({ frequency: e })), (z[24] = M), (z[25] = D)) : (D = z[25]),
        z[26] !== t || z[27] !== H.frequency || z[28] !== d || z[29] !== f || z[30] !== g || z[31] !== j || z[32] !== D
          ? ((k = (0, n.jsx)(t, {
              appearance: d,
              ariaLabel: f,
              options: g,
              selectedId: B,
              selectedLabel: j,
              onSelect: D,
            })),
            (z[26] = t),
            (z[27] = H.frequency),
            (z[28] = d),
            (z[29] = f),
            (z[30] = g),
            (z[31] = j),
            (z[32] = D),
            (z[33] = k))
          : (k = z[33]),
        z[34] === Symbol.for("react.memo_cache_sentinel")
          ? ((w = (0, n.jsx)(o.A, { id: "inbox.automations.customFrequency.label", defaultMessage: "Repeats" })),
            (z[34] = w))
          : (w = z[34]),
        z[35] !== a || z[36] !== k
          ? ((R = (0, n.jsx)(a, { control: k, label: w, variant: "nested" })), (z[35] = a), (z[36] = k), (z[37] = R))
          : (R = z[37]),
        z[38] !== W
          ? ((T = W.formatMessage({
              id: "inbox.automations.customInterval.ariaLabel",
              defaultMessage: "Repeat interval",
            })),
            (z[38] = W),
            (z[39] = T))
          : (T = z[39]),
        z[40] !== H.frequency || z[41] !== H.interval || z[42] !== W
          ? ((S = W.formatMessage(v[`${H.frequency}Unit`], { count: H.interval })),
            (z[40] = H.frequency),
            (z[41] = H.interval),
            (z[42] = W),
            (z[43] = S))
          : (S = z[43]),
        z[44] !== M ? ((A = (e) => M({ interval: e })), (z[44] = M), (z[45] = A)) : (A = z[45]),
        z[46] !== V || z[47] !== H.interval || z[48] !== T || z[49] !== S || z[50] !== A
          ? ((C = (0, n.jsx)(h.w, {
              appearance: V,
              ariaLabel: T,
              max: 999,
              min: 1,
              suffix: S,
              value: H.interval,
              onChange: A,
            })),
            (z[46] = V),
            (z[47] = H.interval),
            (z[48] = T),
            (z[49] = S),
            (z[50] = A),
            (z[51] = C))
          : (C = z[51]),
        z[52] === Symbol.for("react.memo_cache_sentinel")
          ? ((L = (0, n.jsx)(o.A, { id: "inbox.automations.customInterval.label", defaultMessage: "Every" })),
            (z[52] = L))
          : (L = z[52]),
        z[53] !== C
          ? ((I = (0, n.jsx)(r.ic, { control: C, label: L, variant: "nested" })), (z[53] = C), (z[54] = I))
          : (I = z[54]),
        z[55] !== V || z[56] !== H.frequency || z[57] !== H.weekdays || z[58] !== M
          ? ((N =
              "weekly" === H.frequency
                ? (0, n.jsx)(r.ic, {
                    control: (0, n.jsx)(y.l, { appearance: V, value: H.weekdays, onChange: (e) => M({ weekdays: e }) }),
                    label: (0, n.jsx)(o.A, { id: "inbox.automations.customWeekdays.label", defaultMessage: "On" }),
                    labelSizing: "content",
                    variant: "nested",
                  })
                : null),
            (z[55] = V),
            (z[56] = H.frequency),
            (z[57] = H.weekdays),
            (z[58] = M),
            (z[59] = N))
          : (N = z[59]),
        z[60] !== V || z[61] !== H.frequency || z[62] !== H.month || z[63] !== i || z[64] !== W || z[65] !== M
          ? ((U =
              "yearly" === H.frequency
                ? (0, n.jsx)(r.ic, {
                    control: (0, n.jsx)(c.H, {
                      appearance: V,
                      ariaLabel: W.formatMessage({
                        id: "inbox.automations.customMonth.ariaLabel",
                        defaultMessage: "Month",
                      }),
                      options: p.map((e) => ({ id: e, label: i(e) })),
                      selectedId: H.month,
                      selectedLabel: i(H.month),
                      onSelect: (e) => M({ month: e }),
                    }),
                    label: (0, n.jsx)(o.A, { id: "inbox.automations.customMonth.label", defaultMessage: "In" }),
                    variant: "nested",
                  })
                : null),
            (z[60] = V),
            (z[61] = H.frequency),
            (z[62] = H.month),
            (z[63] = i),
            (z[64] = W),
            (z[65] = M),
            (z[66] = U))
          : (U = z[66]),
        z[67] !== V || z[68] !== H.frequency || z[69] !== H.monthDays || z[70] !== M
          ? ((O =
              "monthly" === H.frequency || "yearly" === H.frequency
                ? (0, n.jsx)(r.ic, {
                    control: (0, n.jsx)(m, { appearance: V, value: H.monthDays, onChange: (e) => M({ monthDays: e }) }),
                    label: (0, n.jsx)(o.A, { id: "inbox.automations.customMonthDay.label", defaultMessage: "On days" }),
                    variant: "nested",
                  })
                : null),
            (z[67] = V),
            (z[68] = H.frequency),
            (z[69] = H.monthDays),
            (z[70] = M),
            (z[71] = O))
          : (O = z[71]),
        z[72] !== V ||
        z[73] !== H.frequency ||
        z[74] !== H.minute ||
        z[75] !== H.time ||
        z[76] !== W ||
        z[77] !== $ ||
        z[78] !== M
          ? ((q =
              "hourly" === H.frequency
                ? (0, n.jsx)(r.ic, {
                    control: (0, n.jsx)(h.w, {
                      appearance: V,
                      ariaLabel: W.formatMessage({
                        id: "inbox.automations.customMinute.ariaLabel",
                        defaultMessage: "Minute past the hour",
                      }),
                      max: 59,
                      min: 0,
                      value: H.minute,
                      onChange: (e) => M({ minute: e }),
                    }),
                    label: (0, n.jsx)(o.A, { id: "inbox.automations.customMinute.label", defaultMessage: "At minute" }),
                    variant: "nested",
                  })
                : (0, n.jsx)(r.ic, {
                    control: (0, n.jsx)(b.b, {
                      appearance: V,
                      value: H.time,
                      timeZone: $,
                      onChange: (e) => M({ time: e }),
                    }),
                    label: (0, n.jsx)(o.A, {
                      id: "inbox.automations.customStartTime.label",
                      defaultMessage: "Start time",
                    }),
                    variant: "nested",
                  })),
            (z[72] = V),
            (z[73] = H.frequency),
            (z[74] = H.minute),
            (z[75] = H.time),
            (z[76] = W),
            (z[77] = $),
            (z[78] = M),
            (z[79] = q))
          : (q = z[79]),
        z[80] !== R || z[81] !== I || z[82] !== N || z[83] !== U || z[84] !== O || z[85] !== q
          ? ((_ = (0, n.jsxs)(n.Fragment, { children: [R, I, N, U, O, q] })),
            (z[80] = R),
            (z[81] = I),
            (z[82] = N),
            (z[83] = U),
            (z[84] = O),
            (z[85] = q),
            (z[86] = _))
          : (_ = z[86]),
        _
      )
    }
    let v = (0, i.YK)({
      hourly: { id: "inbox.automations.customFrequency.hourly", defaultMessage: "Hourly" },
      daily: { id: "inbox.automations.customFrequency.daily", defaultMessage: "Daily" },
      weekly: { id: "inbox.automations.customFrequency.weekly", defaultMessage: "Weekly" },
      monthly: { id: "inbox.automations.customFrequency.monthly", defaultMessage: "Monthly" },
      yearly: { id: "inbox.automations.customFrequency.yearly", defaultMessage: "Yearly" },
      hourlyUnit: {
        id: "inbox.automations.customFrequencyUnit.hours",
        defaultMessage: "{count, plural, one {hour} other {hours}}",
      },
      dailyUnit: {
        id: "inbox.automations.customFrequencyUnit.days",
        defaultMessage: "{count, plural, one {day} other {days}}",
      },
      weeklyUnit: {
        id: "inbox.automations.customFrequencyUnit.weeks",
        defaultMessage: "{count, plural, one {week} other {weeks}}",
      },
      monthlyUnit: {
        id: "inbox.automations.customFrequencyUnit.months",
        defaultMessage: "{count, plural, one {month} other {months}}",
      },
      yearlyUnit: {
        id: "inbox.automations.customFrequencyUnit.years",
        defaultMessage: "{count, plural, one {year} other {years}}",
      },
    })
  },
  Dl4g(e, t, a) {
    var n = a("alUj"),
      l = a("niyd"),
      s = a("Uokk"),
      o = a("TjgH")
    a.d(
      t,
      {},
      {
        y: function () {
          let e,
            t = (0, l.c)(1)
          return (
            t[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, n.jsx)(o.E, {
                  variant: "caution",
                  children: (0, n.jsx)(s.A, {
                    id: "automation.schedule.unsupportedInterval",
                    defaultMessage: "Unsupported",
                  }),
                })),
                (t[0] = e))
              : (e = t[0]),
            e
          )
        },
      },
    )
  },
}
//# sourceMappingURL=807357.5ddbaebd55.js.map
