export const __rspack_esm_ids = [418269]
export const __webpack_modules__ = {
  wpq1(e, a, i) {
    var s = i("gbEN"),
      t = i("reLf")
    let n = i.n(t)()(
      {
        backdropStyle: "dim",
        iconNextVariant: "light",
        menuAnimations: !0,
        pill: !0,
        squircle: !1,
        pressable: !1,
        pressableScaleMultiplier: 1,
        tooltipSideOffset: 5,
        tooltipCollisionPadding: 15,
      },
      s.l,
    )
    i.d(a, {}, { N: n })
  },
  A4GZ(e, a, i) {
    i.d(a, { mr: () => u, Ny: () => l, mW: () => d, yQ: () => c })
    var s = i("wpq1")
    let t = "u" > typeof document,
      n = "u" > typeof window && t,
      r = "u" > typeof navigator,
      o = r ? (navigator.userAgent ?? "") : "",
      l =
        ((r && /(jsdom|happy-dom)/i.test(o)) || Reflect.get(globalThis, "happyDOM"),
        (e) => {
          if (!s.N.pressable) return
          let a = e.currentTarget
          if (!n || !(a instanceof HTMLElement)) return
          let i = a.offsetWidth,
            t = 0.985
          ;(i <= 80 ? (t = 0.96) : i <= 150 ? (t = 0.97) : i <= 220 ? (t = 0.98) : i > 600 && (t = 0.995),
            a.style.setProperty("--scale", (1 + (t - 1) * s.N.pressableScaleMultiplier).toString()))
        }),
      c = (e, a) => {
        if (!n || "function" != typeof window.requestAnimationFrame || (t && "hidden" === document.visibilityState)) {
          let a
          return (
            (a = setTimeout(e)),
            () => {
              clearTimeout(a)
            }
          )
        }
        let i = a?.frames ?? 2,
          s = window.requestAnimationFrame(function a() {
            0 == (i -= 1) ? e() : (s = window.requestAnimationFrame(a))
          })
        return () => {
          "function" == typeof window.cancelAnimationFrame && window.cancelAnimationFrame(s)
        }
      },
      d = (e) =>
        Object.keys(e).reduce((a, i) => {
          let s = e[i]
          if (s || 0 === s) {
            let e = i.startsWith("--") ? "" : "--",
              t = "number" == typeof s ? `${s}px` : s
            a[`${e}${i}`] = t
          }
          return a
        }, {}),
      u = (e) =>
        Array.from(
          e.querySelectorAll(
            'a[href], button, input:not([type="hidden"]), select, textarea, [tabindex], [contenteditable]:not([contenteditable="false"])',
          ),
        ).filter(
          (e) =>
            !e.matches(':disabled, input[type="hidden"], [tabindex^="-"]') &&
            !e.closest("[hidden], [inert]") &&
            (e.checkVisibility?.({ visibilityProperty: !0 }) ?? !0),
        )
  },
  taGD(e, a, i) {
    i.d(a, { RosalindCustomerApplicationRoute: () => aJ })
    var s = i("alUj"),
      t = i("niyd"),
      n = i("fo2r"),
      r = i("To5n"),
      o = i("h6fL"),
      l = i("vlmc"),
      c = i("OMIV")
    let d = [
      "team",
      "self_serve_business_prolite",
      "self_serve_business_usage_based",
      "business",
      "enterprise_cbp_usage_based",
      "enterprise_cbp_automation",
      "enterprise_cbp_trial",
      "enterprise_cbp_view_only",
      "hc",
      "hc_consumption",
      "finserv",
      "law",
      "ent26",
      "enterprise",
      "education",
      "edu_plus",
      "edu_pro",
      "edu",
    ]
    var u = i("Qj3r"),
      p = i("AApV"),
      g = i("Uokk"),
      f = i("CLax"),
      m = i("ygO2"),
      h = i("RNul"),
      _ = i("KJsA"),
      A = i("UR81"),
      x = i("H5Qk"),
      b = i("ASxG"),
      v = i("fDv2"),
      y = i("yGJW"),
      I = i("nPFn"),
      P = i("meUz"),
      S = i("Kwur"),
      R = i("VDGE")
    let T = b.Ikc({
        inquiryId: b.YjP().regex(/^inq_[A-Za-z0-9]{16,64}$/),
        environmentId: b.YjP().regex(/^env_[A-Za-z0-9]{16,64}$/),
        status: b.k5n([
          "created",
          "started",
          "pending",
          "completed",
          "needs_review",
          "failed",
          "approved",
          "declined",
          "expired",
        ]),
        fields: b.g1P(b.YjP(), b.YjP()),
        sessionToken: b
          .YjP()
          .regex(/^[A-Za-z0-9._~+/=-]{16,2048}$/)
          .optional(),
      }),
      j = b.Ikc({ ok: b.euz(!0), result: T }),
      N = b.Ikc({
        organizationId: b.YjP(),
        state: b.IeY(I.kO),
        bioagentsApplicationReference: b.YjP().regex(/^[0-9a-f]{64}$/),
        canCancel: b.zMY(),
        canResumeVerification: b.zMY().optional(),
        enhancedPrivacyFollowUpRequested: b.zMY().optional(),
        requestedResearchMode: b.IeY(I.PI).optional(),
        kybStatus: b
          .k5n(["not_started", "in_progress", "pending", "action_required", "passed", "failed", "expired", "error"])
          .optional(),
        requiredAction: b.YjP().optional(),
        actionOwner: b.euz("applicant").optional(),
        personaInquiryId: b
          .YjP()
          .regex(/^inq_[A-Za-z0-9]{16,64}$/)
          .optional(),
        personaEnvironmentId: b
          .YjP()
          .regex(/^env_[A-Za-z0-9]{16,64}$/)
          .optional(),
      }),
      C = b._H3({ code: b.YjP().optional() }),
      O = b.k5n([
        "backend_unavailable",
        "invalid_provider_response",
        "invalid_request",
        "not_configured",
        "organization_unavailable",
        "provider_unavailable",
      ])
    class E extends Error {
      code
      status
      constructor(e, a) {
        ;(super("Rosalind business verification is unavailable"),
          (this.code = e),
          (this.status = a),
          (this.name = "RosalindPersonaRequestError"))
      }
    }
    async function L(e, a = {}) {
      return S.Request.safeRequest("get", "/rosalind/access/context", {
        parameters: { query: { fastDiscovery: !1, organizationId: a.organizationId } },
        additionalHeaders: { [P.zBc]: e.accountId },
        expectedIdentity: e,
        expectedErrorStatuses: [400, 401, 403, 404, 422, 502, 503],
        retry: !1,
        signal: a.signal,
      })
    }
    async function w(e) {
      try {
        let a = j.safeParse(await e)
        if (!a.success) throw new E("invalid_provider_response")
        return a.data.result
      } catch (a) {
        if (a instanceof E) throw a
        let e = M(a)
        throw new E(O.safeParse(e?.body.code).data ?? "backend_unavailable", e?.status)
      }
    }
    function M(e) {
      if (!(e instanceof R.fk)) return null
      try {
        let a = C.safeParse(JSON.parse(e.message))
        return a.success ? { body: a.data, status: e.status } : null
      } catch {
        return null
      }
    }
    let z = (0, x.YK)({
        responsibleOfficial: {
          id: "rosalind.customerApplication.responsibleOfficial",
          defaultMessage: "Responsible Official",
        },
        responsibleOfficialName: {
          id: "rosalind.customerApplication.responsibleOfficialName",
          defaultMessage: "Responsible Official\u2019s full name",
        },
        responsibleOfficialRole: {
          id: "rosalind.customerApplication.responsibleOfficialRole",
          defaultMessage: "Responsible Official\u2019s role and responsibilities",
        },
        responsibleOfficialEmail: {
          id: "rosalind.customerApplication.responsibleOfficialEmail",
          defaultMessage: "Responsible Official\u2019s email",
        },
        responsibleOfficialNameRequired: {
          id: "rosalind.customerApplication.responsibleOfficialNameRequired",
          defaultMessage: "Enter the Responsible Official\u2019s full name",
        },
        responsibleOfficialRoleInvalid: {
          id: "rosalind.customerApplication.responsibleOfficialRoleInvalid",
          defaultMessage: "Enter a valid role and responsibilities",
        },
        responsibleOfficialEmailRequired: {
          id: "rosalind.customerApplication.responsibleOfficialEmailRequired",
          defaultMessage: "Enter a valid email for the Responsible Official",
        },
        summaryOrganization: {
          id: "chatgpt.rosalind_access.review.summary.organization.label",
          defaultMessage: "Organization",
        },
        applicationDetailsVisualHeading: {
          id: "chatgpt.rosalind_access.review.summary.visual_heading",
          defaultMessage: "Application details",
        },
        applicationProgress: {
          id: "chatgpt.rosalind_access.progress.navigation.aria_label",
          defaultMessage: "Application progress",
        },
        personaStep: { id: "chatgpt.rosalind_access.progress.persona.title", defaultMessage: "Persona" },
        personaHeading: { id: "chatgpt.rosalind_access.persona.heading", defaultMessage: "Verify your organization." },
        personaVisualHeading: {
          id: "chatgpt.rosalind_access.persona.visual_heading",
          defaultMessage: "Business verification",
        },
        personaVisualDescription: {
          id: "chatgpt.rosalind_access.persona.organization_verification_description",
          defaultMessage: "OpenAI uses Persona to verify your organization.",
        },
        personaRequired: {
          id: "chatgpt.rosalind_access.persona.required",
          defaultMessage: "Complete Persona verification before continuing.",
        },
        personaPending: {
          id: "chatgpt.rosalind_access.persona.required.pending",
          defaultMessage: "Verification is still pending.",
        },
        personaExpired: {
          id: "chatgpt.rosalind_access.persona.required.expired",
          defaultMessage: "Reopen Persona before continuing.",
        },
        organizationStep: { id: "chatgpt.rosalind_access.progress.organization.title", defaultMessage: "Organization" },
        researchStep: { id: "chatgpt.rosalind_access.progress.research.title", defaultMessage: "Research" },
        locationsStep: {
          id: "chatgpt.rosalind_access.progress.locations.title",
          defaultMessage: "Locations and safeguards",
        },
        reviewStep: { id: "chatgpt.rosalind_access.progress.review.title", defaultMessage: "Review" },
        organizationHeading: {
          id: "chatgpt.rosalind_access.organization.heading",
          defaultMessage: "Advance research with GPT-Rosalind.",
        },
        organizationDescription: {
          id: "chatgpt.rosalind_access.organization.description",
          defaultMessage: "Apply for GPT-Rosalind access for biology and life sciences research.",
        },
        researchHeading: {
          id: "chatgpt.rosalind_access.research.heading",
          defaultMessage: "Tell us about your research.",
        },
        researchPurposeVisualPlaceholder: {
          id: "chatgpt.rosalind_access.research.purpose.visual_placeholder",
          defaultMessage: "Describe your planned research",
        },
        researchScopeVisualDescription: {
          id: "chatgpt.rosalind_access.research.scope.visual_description",
          defaultMessage: "Select all that apply to your proposed work.",
        },
        researchDescription: {
          id: "chatgpt.rosalind_access.research.description",
          defaultMessage: "Tell us what you\u2019re working on and where you would like to use GPT-Rosalind.",
        },
        locationsHeading: {
          id: "chatgpt.rosalind_access.locations.heading",
          defaultMessage: "Confirm your access locations.",
        },
        locationsDescription: {
          id: "chatgpt.rosalind_access.locations.description",
          defaultMessage: "Tell us where approved users will primarily access the program.",
        },
        reviewHeading: { id: "chatgpt.rosalind_access.review.heading", defaultMessage: "Review your application." },
        reviewDescription: {
          id: "chatgpt.rosalind_access.review.application_attestations.description",
          defaultMessage: "Check your research details and confirm your authority to apply.",
        },
        organizationVerificationDescription: {
          id: "chatgpt.rosalind_access.organization.selection.verification_description",
          defaultMessage: "Organizations are verified using your signed-in OpenAI account.",
        },
        organizationNotEligible: {
          id: "chatgpt.rosalind_access.organization.selection.submission_unavailable.help_text",
          defaultMessage: "Applications are currently unavailable for this organization.",
        },
        organizationEligibilityUnavailable: {
          id: "chatgpt.rosalind_access.organization.selection.eligibility_unavailable.help_text",
          defaultMessage: "We couldn\u2019t check whether you can apply. Try again.",
        },
        selectOrganization: {
          id: "chatgpt.rosalind_access.organization.selection.placeholder",
          defaultMessage: "Select an OpenAI organization",
        },
        noOrganizations: {
          id: "chatgpt.rosalind_access.organization.selection.empty",
          defaultMessage: "No account organizations available",
        },
        organizationsLoading: {
          id: "chatgpt.rosalind_access.organization.selection.loading.status",
          defaultMessage: "Loading your organizations\u2026",
        },
        retryOrganizationLookup: {
          id: "chatgpt.rosalind_access.organization.selection.lookup_unavailable.retry_button",
          defaultMessage: "Retry loading organizations",
        },
        researchScope: { id: "chatgpt.rosalind_access.research.scope.legend", defaultMessage: "Research scope" },
        pathogenEngineering: {
          id: "chatgpt.rosalind_access.research.scope.option.pathogen_engineering.label",
          defaultMessage: "Pathogen engineering",
        },
        pathogenEngineeringDescription: {
          id: "chatgpt.rosalind_access.research.scope.option.pathogen_engineering.description",
          defaultMessage: "Research involving the modification of pathogenic organisms.",
        },
        biologicalToxins: {
          id: "chatgpt.rosalind_access.research.scope.option.biological_toxins.label",
          defaultMessage: "Biological toxins",
        },
        biologicalToxinsDescription: {
          id: "chatgpt.rosalind_access.research.scope.option.biological_toxins.description",
          defaultMessage: "Research involving biological toxins or related materials.",
        },
        highContainmentResearch: {
          id: "chatgpt.rosalind_access.research.scope.option.high_containment_wet_lab.label",
          defaultMessage: "High-containment wet-lab research",
        },
        highContainmentResearchDescription: {
          id: "chatgpt.rosalind_access.research.scope.option.high_containment_wet_lab.description",
          defaultMessage: "Wet-lab research requiring specialized containment or oversight.",
        },
        geneDriveResearch: {
          id: "chatgpt.rosalind_access.research.scope.option.gene_drive.label",
          defaultMessage: "Gene-drive research",
        },
        geneDriveResearchDescription: {
          id: "chatgpt.rosalind_access.research.scope.option.gene_drive.description",
          defaultMessage: "Research involving gene-drive systems.",
        },
        humanAnimalInfectionStudies: {
          id: "chatgpt.rosalind_access.research.scope.option.human_animal_infection.label",
          defaultMessage: "Human or animal infection studies",
        },
        humanAnimalInfectionStudiesDescription: {
          id: "chatgpt.rosalind_access.research.scope.option.human_animal_infection.description",
          defaultMessage: "Studies involving infection in human or animal subjects.",
        },
        noneOfAbove: {
          id: "chatgpt.rosalind_access.research.scope.option.none.label",
          defaultMessage: "None of the above",
        },
        noneOfAboveDescription: {
          id: "chatgpt.rosalind_access.research.scope.option.none.description",
          defaultMessage: "The proposed work does not involve any listed category.",
        },
        safeguardsConfirmation: {
          id: "chatgpt.rosalind_access.safeguards.confirmation.label",
          defaultMessage:
            "I confirm that our organization maintains reasonable safeguards appropriate to the proposed research, including limiting access to authorized personnel, following relevant research oversight or safety processes where applicable, and requiring qualified human review before AI-generated outputs inform experiments, publications, or other consequential decisions.",
        },
        safeguardAuthorized: {
          id: "chatgpt.rosalind_access.safeguards.options.authorized_personnel.label",
          defaultMessage: "Access limited to authorized researchers or staff",
        },
        safeguardOversight: {
          id: "chatgpt.rosalind_access.safeguards.options.institutional_oversight.label",
          defaultMessage:
            "Institutional research oversight when applicable, such as IRB, IBC, IACUC, EHS, biosafety, or ethics review",
        },
        safeguardTraining: {
          id: "chatgpt.rosalind_access.safeguards.options.training_and_sops.label",
          defaultMessage: "Staff training, SOPs, or laboratory safety procedures",
        },
        safeguardData: {
          id: "chatgpt.rosalind_access.safeguards.options.secure_research_data.label",
          defaultMessage: "Secure storage or access controls for sensitive research data",
        },
        safeguardHumanReview: {
          id: "chatgpt.rosalind_access.safeguards.options.human_review.label",
          defaultMessage: "Human review of AI-generated hypotheses, protocols, analyses, or decisions",
        },
        safeguardIncidents: {
          id: "chatgpt.rosalind_access.safeguards.options.incident_reporting.label",
          defaultMessage: "Incident reporting or escalation process",
        },
        safeguardDualUse: {
          id: "chatgpt.rosalind_access.safeguards.options.dual_use_review.label",
          defaultMessage: "Dual-use, misuse, or biosecurity review when relevant",
        },
        safeguardOther: { id: "chatgpt.rosalind_access.safeguards.options.other.label", defaultMessage: "Other" },
        otherSafeguards: {
          id: "chatgpt.rosalind_access.safeguards.other.label",
          defaultMessage: "Describe the other safeguards currently in place",
        },
        primaryCountryVisualHeading: {
          id: "chatgpt.rosalind_access.locations.primary_country.visual_heading",
          defaultMessage: "Primary country or region",
        },
        primaryCountryVisualDescription: {
          id: "chatgpt.rosalind_access.locations.primary_country.visual_description",
          defaultMessage: "Where will GPT-Rosalind primarily be accessed?",
        },
        additionalLocationsVisualHeading: {
          id: "chatgpt.rosalind_access.locations.additional.visual_heading",
          defaultMessage: "Will access occur from additional countries or regions?",
        },
        safeguardsVisualHeading: {
          id: "chatgpt.rosalind_access.safeguards.options.visual_heading",
          defaultMessage: "Existing safeguards",
        },
        safeguardsOptionalLabel: {
          id: "chatgpt.rosalind_access.safeguards.options.optional_label",
          defaultMessage: "Optional",
        },
        safeguardsVisualDescription: {
          id: "chatgpt.rosalind_access.safeguards.options.visual_description",
          defaultMessage: "Select any research safeguards your organization currently maintains.",
        },
        safeguardAuthorizedVisualLabel: {
          id: "chatgpt.rosalind_access.safeguards.options.authorized_personnel.visual_label",
          defaultMessage: "Authorized personnel",
        },
        safeguardOversightVisualLabel: {
          id: "chatgpt.rosalind_access.safeguards.options.institutional_oversight.visual_label",
          defaultMessage: "Institutional oversight",
        },
        safeguardTrainingVisualLabel: {
          id: "chatgpt.rosalind_access.safeguards.options.training.visual_label",
          defaultMessage: "Training and standard procedures",
        },
        safeguardDataVisualLabel: {
          id: "chatgpt.rosalind_access.safeguards.options.research_data.visual_label",
          defaultMessage: "Secure research data",
        },
        safeguardHumanReviewVisualLabel: {
          id: "chatgpt.rosalind_access.safeguards.options.human_review.visual_label",
          defaultMessage: "Human review",
        },
        safeguardIncidentsVisualLabel: {
          id: "chatgpt.rosalind_access.safeguards.options.incidents.visual_label",
          defaultMessage: "Incident reporting",
        },
        safeguardDualUseVisualLabel: {
          id: "chatgpt.rosalind_access.safeguards.options.dual_use.visual_label",
          defaultMessage: "Dual-use review",
        },
        safeguardOtherVisualLabel: {
          id: "chatgpt.rosalind_access.safeguards.options.other.visual_label",
          defaultMessage: "Other safeguards",
        },
        primaryCountry: {
          id: "chatgpt.rosalind_access.locations.primary_country.label",
          defaultMessage: "Primary country of access",
        },
        countryPlaceholder: {
          id: "chatgpt.rosalind_access.locations.primary_country.placeholder",
          defaultMessage: "Select a country or region",
        },
        additionalLocations: {
          id: "chatgpt.rosalind_access.locations.additional.legend",
          defaultMessage: "Will any users access the program from additional locations?",
        },
        additionalNo: { id: "chatgpt.rosalind_access.locations.additional.option.no.label", defaultMessage: "No" },
        additionalYes: { id: "chatgpt.rosalind_access.locations.additional.option.yes.label", defaultMessage: "Yes" },
        additionalUnsure: {
          id: "chatgpt.rosalind_access.locations.additional.option.unsure.label",
          defaultMessage: "Not sure",
        },
        additionalCountries: {
          id: "chatgpt.rosalind_access.locations.additional.countries.label",
          defaultMessage: "Additional countries or territories",
        },
        additionalCountriesPlaceholder: {
          id: "chatgpt.rosalind_access.locations.additional.countries.placeholder",
          defaultMessage: "Select an additional country or region",
        },
        additionalCountriesSearch: {
          id: "chatgpt.rosalind_access.locations.additional.countries.search.label",
          defaultMessage: "Search countries or territories",
        },
        additionalCountriesNoResults: {
          id: "chatgpt.rosalind_access.locations.additional.countries.search.empty",
          defaultMessage: "No matching countries or territories.",
        },
        editApplication: { id: "chatgpt.rosalind_access.review.summary.edit.button", defaultMessage: "Edit" },
        safeguardsVisualLabel: {
          id: "chatgpt.rosalind_access.review.summary.safeguards.visual_label",
          defaultMessage: "Safeguards",
        },
        requestedAccess: {
          id: "chatgpt.rosalind_access.review.summary.requested_access.label",
          defaultMessage: "Requested access",
        },
        summaryScope: {
          id: "chatgpt.rosalind_access.review.summary.research_scope.label",
          defaultMessage: "Research scope",
        },
        summaryPrimaryLocation: {
          id: "chatgpt.rosalind_access.review.summary.primary_location.label",
          defaultMessage: "Primary access location",
        },
        summaryAdditionalLocations: {
          id: "chatgpt.rosalind_access.review.summary.additional_locations.label",
          defaultMessage: "Additional countries or regions",
        },
        none: { id: "chatgpt.rosalind_access.review.summary.none.label", defaultMessage: "None" },
        researchPurposeSummary: {
          id: "chatgpt.rosalind_access.review.summary.research_purpose.label",
          defaultMessage: "Research purpose",
        },
        termsVisualHeading: {
          id: "chatgpt.rosalind_access.review.application_attestations.visual_heading",
          defaultMessage: "Application attestations",
        },
        confirmOrganizationHeading: {
          id: "chatgpt.rosalind_access.review.organization_confirmation.dialog.title",
          defaultMessage: "Confirm your organization",
        },
        confirmOrganizationQuestion: {
          id: "chatgpt.rosalind_access.review.organization_confirmation.dialog.question",
          defaultMessage: "Submit application for {organizationName} ({organizationId})?",
        },
        confirmOrganizationNameLabel: {
          id: "chatgpt.rosalind_access.review.organization_confirmation.dialog.organization_name.label",
          defaultMessage: "Organization name",
        },
        confirmOrganizationIdLabel: {
          id: "chatgpt.rosalind_access.review.organization_confirmation.dialog.organization_id.label",
          defaultMessage: "Organization ID",
        },
        confirmOrganizationBack: {
          id: "chatgpt.rosalind_access.review.organization_confirmation.dialog.back.button",
          defaultMessage: "Go back",
        },
        confirmOrganizationSubmit: {
          id: "chatgpt.rosalind_access.review.organization_confirmation.dialog.submit.button",
          defaultMessage: "Confirm and submit",
        },
        certifyAccuracy: {
          id: "chatgpt.rosalind_access.review.terms.accuracy.label",
          defaultMessage: "I certify that this application is accurate and complete.",
        },
        certifyAuthority: {
          id: "chatgpt.rosalind_access.review.terms.authority.label",
          defaultMessage: "I am authorized to apply on behalf of this organization.",
        },
        confirmInternalApiUseOnly: {
          id: "chatgpt.rosalind_access.review.terms.internal_api_use_only.label",
          defaultMessage:
            "I confirm that our organization will use the GPT-Rosalind API only for internal workflows and will not use it to serve external users.",
        },
        reviewStartsVisual: {
          id: "chatgpt.rosalind_access.review.submission.visual_notice",
          defaultMessage: "Submitting an application starts a review and does not grant access.",
        },
        reviewStarts: {
          id: "chatgpt.rosalind_access.review.submission.after_agreement.notice",
          defaultMessage:
            "Submitting starts a review. GPT-Rosalind access is enabled only after organization verification and suitability and policy checks.",
        },
        back: { id: "chatgpt.rosalind_access.navigation.back.button", defaultMessage: "Back" },
        next: { id: "chatgpt.rosalind_access.navigation.continue.button", defaultMessage: "Continue" },
        submit: { id: "chatgpt.rosalind_access.review.submit.button", defaultMessage: "Submit application" },
        submitting: {
          id: "chatgpt.rosalind_access.review.submitting.button",
          defaultMessage: "Submitting application\u2026",
        },
        organizationRequired: {
          id: "chatgpt.rosalind_access.validation.organization.error",
          defaultMessage: "Please select an OpenAI organization for this application.",
        },
        productRequired: {
          id: "chatgpt.rosalind_access.validation.products.error",
          defaultMessage: "Please select at least one place to use GPT-Rosalind.",
        },
        researchScopeRequired: {
          id: "chatgpt.rosalind_access.validation.research_scope.error",
          defaultMessage: "Please select the research scope that applies to your work.",
        },
        countryRequired: {
          id: "chatgpt.rosalind_access.validation.primary_country.error",
          defaultMessage: "Please select your primary country of access.",
        },
        additionalLocationsRequired: {
          id: "chatgpt.rosalind_access.validation.additional_locations.error",
          defaultMessage: "Please tell us whether access is expected from additional locations.",
        },
        additionalCountriesRequired: {
          id: "chatgpt.rosalind_access.validation.additional_countries.error",
          defaultMessage: "Please select at least one additional access location.",
        },
        safeguardsRequired: {
          id: "chatgpt.rosalind_access.validation.safeguards.error",
          defaultMessage:
            "Please confirm that your organization maintains reasonable safeguards appropriate to the proposed research.",
        },
        otherSafeguardsRequired: {
          id: "chatgpt.rosalind_access.validation.other_safeguards.error",
          defaultMessage: "Please describe the other safeguards currently in place.",
        },
        internalApiUseOnlyRequired: {
          id: "chatgpt.rosalind_access.validation.internal_api_use_only.required",
          defaultMessage: "Confirm internal-only use of the GPT-Rosalind API to submit",
        },
        accuracyRequired: {
          id: "chatgpt.rosalind_access.validation.accuracy.error",
          defaultMessage: "Please certify that your application is accurate and complete.",
        },
        authorityRequired: {
          id: "chatgpt.rosalind_access.validation.authority.error",
          defaultMessage: "Please certify that you are authorized to apply on behalf of your organization.",
        },
        submissionUnavailable: {
          id: "chatgpt.rosalind_access.validation.submission_unavailable.error",
          defaultMessage: "Applications are not open yet. Your answers cannot be submitted or saved.",
        },
        submissionFailed: {
          id: "chatgpt.rosalind_access.validation.submission_failed.error",
          defaultMessage: "Your application could not be submitted. Please try again.",
        },
        organizationUnavailable: {
          id: "chatgpt.rosalind_access.validation.organization_unavailable.error",
          defaultMessage:
            "The selected organization is unavailable or your membership could not be verified. Please choose an organization you can access.",
        },
        applicationUnprocessable: {
          id: "chatgpt.rosalind_access.validation.application_unprocessable.error",
          defaultMessage: "We couldn't process your application details. Please review your answers and try again.",
        },
        applicationHistoryLimit: {
          id: "chatgpt.rosalind_access.validation.application_history_limit.error",
          defaultMessage: "This organization has reached its application limit and cannot submit another application.",
        },
        submissionUnconfirmed: {
          id: "chatgpt.rosalind_access.validation.submission_unconfirmed.error",
          defaultMessage: "Your application could not be confirmed. Please try again.",
        },
        secureSubmissionFailed: {
          id: "chatgpt.rosalind_access.validation.secure_submission.error",
          defaultMessage: "A secure submission could not be started. Refresh the page and try again.",
        },
        chatgptCodex: {
          id: "chatgpt.rosalind_access.research.products.option.chatgpt_codex.label",
          defaultMessage: "ChatGPT / Codex",
        },
        chatgptCodexDescription: {
          id: "chatgpt.rosalind_access.research.products.option.chatgpt_codex.description",
          defaultMessage: "Use GPT-Rosalind directly in your organization\u2019s workspaces.",
        },
        internalApi: {
          id: "chatgpt.rosalind_access.research.products.option.internal_api.label",
          defaultMessage: "API \xb7 internal applications",
        },
        internalApiDescription: {
          id: "chatgpt.rosalind_access.research.products.option.internal_api.description",
          defaultMessage: "Build research workflows for members of your organization. External API use is not allowed.",
        },
        yourOrganization: {
          id: "chatgpt.rosalind_access.organization.selection.section_label",
          defaultMessage: "Your organization",
        },
        organizationVisualDescription: {
          id: "chatgpt.rosalind_access.organization.visual_description",
          defaultMessage: "Select the organization that will be associated with this application.",
        },
        organizationAccountVerified: {
          id: "chatgpt.rosalind_access.organization.selection.account_verified",
          defaultMessage: "Verified",
        },
        organizationDisplayName: {
          id: "chatgpt.rosalind_access.organization.selection.option.label",
          defaultMessage: "{name} \xb7 {id}",
        },
        organizationWorkspaceDescription: {
          id: "chatgpt.rosalind_access.organization.selection.workspace_description",
          defaultMessage: "OpenAI organization",
        },
        applicationConflict: {
          id: "chatgpt.rosalind_access.validation.application_conflict.organization_error",
          defaultMessage: "Application for {organizationId} already submitted",
        },
        applicationStatusLabel: {
          id: "chatgpt.rosalind_access.application.status.heading",
          defaultMessage: "Application status",
        },
        pricingChatgptRateCardLink: {
          id: "chatgpt.rosalind_access.pricing.chatgpt_rate_card.link.label",
          defaultMessage: "ChatGPT rate card",
        },
        pricingApiLink: { id: "chatgpt.rosalind_access.pricing.api.link.label", defaultMessage: "API pricing page" },
        researchVisualHeading: {
          id: "chatgpt.rosalind_access.research.visual_heading",
          defaultMessage: "Research details",
        },
        researchVisualDescription: {
          id: "chatgpt.rosalind_access.research.visual_description",
          defaultMessage: "Tell us how your organization intends to use GPT-Rosalind.",
        },
        locationsVisualDescription: {
          id: "chatgpt.rosalind_access.locations.visual_description",
          defaultMessage: "Describe where GPT-Rosalind will be accessed and how the research is protected.",
        },
        reviewVisualHeading: {
          id: "chatgpt.rosalind_access.review.visual_heading",
          defaultMessage: "Review your application",
        },
        reviewVisualDescription: {
          id: "chatgpt.rosalind_access.review.application_attestations.screen_description",
          defaultMessage: "Confirm the information below and your authority to apply.",
        },
        requestedAccessVisualHeading: {
          id: "chatgpt.rosalind_access.research.requested_access.visual_heading",
          defaultMessage: "Requested access",
        },
        requestedAccessVisualDescription: {
          id: "chatgpt.rosalind_access.research.requested_access.visual_description",
          defaultMessage: "Select every product surface your organization plans to use.",
        },
        chatgptCodexVisualLabel: {
          id: "chatgpt.rosalind_access.research.products.option.chatgpt_codex.visual_label",
          defaultMessage: "ChatGPT and Codex",
        },
        internalApiVisualLabel: {
          id: "chatgpt.rosalind_access.research.products.option.internal_api.visual_label",
          defaultMessage: "Internal API",
        },
        submittedStatus: {
          id: "chatgpt.rosalind_access.application.status.submitted.label",
          defaultMessage: "Submitted",
        },
        inProgressStatus: {
          id: "chatgpt.rosalind_access.application.status.in_progress.label",
          defaultMessage: "In progress",
        },
        actionRequiredStatus: {
          id: "chatgpt.rosalind_access.application.status.action_required.label",
          defaultMessage: "Action required",
        },
        approvedStatus: { id: "chatgpt.rosalind_access.application.status.approved.label", defaultMessage: "Approved" },
        accessGrantedStatus: {
          id: "chatgpt.rosalind_access.application.status.access_granted.label",
          defaultMessage: "Access granted",
        },
        accessRevokedStatus: {
          id: "chatgpt.rosalind_access.application.status.access_revoked.label",
          defaultMessage: "Access revoked",
        },
        deniedStatus: { id: "chatgpt.rosalind_access.application.status.denied.label", defaultMessage: "Denied" },
        trackOrganizationApplication: {
          id: "chatgpt.rosalind_access.organization.tracking.link.accessible_label",
          defaultMessage: "Track application status for {organizationName} ({organizationId})",
        },
        trackApplicationStatus: {
          id: "chatgpt.rosalind_access.organization.tracking.link.label",
          defaultMessage: "Track application status",
        },
        organizationLabel: {
          id: "chatgpt.rosalind_access.organization.selection.account_organizations.label",
          defaultMessage: "OpenAI organizations associated with your account.",
        },
      }),
      k = (0, x.YK)({
        organizationIdentity: {
          id: "chatgpt.rosalind_access.receipt.organization_identity",
          defaultMessage: "{name} \xb7 {id}",
        },
        canceled: { id: "chatgpt.rosalind_access.customer.receipt.canceled", defaultMessage: "Canceled" },
        title: {
          id: "chatgpt.rosalind_access.customer.receipt.title",
          defaultMessage: "Your application has been submitted",
        },
        description: {
          id: "chatgpt.rosalind_access.customer.receipt.description",
          defaultMessage: "We\u2019ll review your organization, proposed research, access locations, and safeguards",
        },
        details: { id: "chatgpt.rosalind_access.customer.receipt.details", defaultMessage: "Application details" },
        reference: {
          id: "chatgpt.rosalind_access.customer.receipt.reference",
          defaultMessage: "Application reference",
        },
        primaryContact: {
          id: "chatgpt.rosalind_access.customer.receipt.contact_name",
          defaultMessage: "Primary contact",
        },
        contactEmail: { id: "chatgpt.rosalind_access.customer.receipt.contact_email", defaultMessage: "Contact email" },
        verification: {
          id: "chatgpt.rosalind_access.customer.receipt.verification",
          defaultMessage: "Business verification",
        },
        verificationDuringReview: {
          id: "chatgpt.rosalind_access.customer.receipt.verification_review",
          defaultMessage: "Existing verification checked during review",
        },
        unconfirmedLocations: {
          id: "chatgpt.rosalind_access.customer.receipt.locations_unsure",
          defaultMessage: "Not yet confirmed",
        },
        safeguards: {
          id: "chatgpt.rosalind_access.customer.receipt.safeguards",
          defaultMessage: "Research safeguards",
        },
        safeguardsConfirmed: {
          id: "chatgpt.rosalind_access.customer.receipt.safeguards_confirmed",
          defaultMessage: "Reasonable safeguards confirmed",
        },
        safeguardsInPlace: {
          id: "chatgpt.rosalind_access.customer.receipt.safeguards_in_place",
          defaultMessage: "Safeguards in place",
        },
        otherSafeguards: {
          id: "chatgpt.rosalind_access.customer.receipt.other_safeguards",
          defaultMessage: "Other safeguards",
        },
        noAccess: {
          id: "chatgpt.rosalind_access.customer.receipt.no_access",
          defaultMessage: "Submission does not grant access",
        },
        refresh: { id: "chatgpt.rosalind_access.customer.status.refresh", defaultMessage: "Refresh status" },
      }),
      D = {
        submitted: z.submittedStatus,
        in_progress: z.inProgressStatus,
        action_required: z.actionRequiredStatus,
        approved: z.approvedStatus,
        access_granted: z.accessGrantedStatus,
        revoked: z.accessRevokedStatus,
        denied: z.deniedStatus,
        canceled: k.canceled,
      }
    var q = i("AGJY")
    function U(e, a, i, s = "CHATGPT_WEB_ROSALIND_APPLICATION_SURFACE_STATUS") {
      try {
        e.logProductEvent(q.op, {
          surface: s,
          action: a,
          result: i,
          failureReason:
            "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_FAILED" === i
              ? "CHATGPT_WEB_ROSALIND_APPLICATION_FAILURE_REASON_REQUEST_FAILED"
              : void 0,
        })
      } catch {}
    }
    let H = b.k5n(["research_non_zdr", "research_zdr"]),
      V = b.Ikc({
        products: b.YOg(b.k5n(I.ii)),
        researchPurpose: b.YjP(),
        researchScopes: b.YOg(b.k5n(I.tF)),
        primaryCountry: b.YjP(),
        additionalLocations: b.k5n(["no", "yes", "unsure"]),
        additionalCountries: b.YOg(b.YjP()).optional(),
        selectedSafeguards: b.YOg(b.k5n(I.pK)),
        otherSafeguardDetails: b.YjP().optional(),
        requestedResearchMode: H,
      }),
      G = b.k5n([...I.si, "canceled"]),
      B = b.Ikc({
        organizationId: b.YjP(),
        applicantName: b.YjP().optional(),
        applicantEmail: b.YjP().optional(),
        bioagentsApplicationReference: b.YjP().regex(/^[0-9a-f]{64}$/),
        state: G,
        canCancel: b.zMY(),
        canResumeVerification: b.zMY(),
        canApproveProvisioning: b.zMY().optional(),
        requiresInternalApiAcknowledgement: b.zMY().optional(),
        requestedResearchMode: H.optional(),
        grantedResearchMode: H.optional(),
        activeTier: b.k5n(["discovery", "research"]).optional(),
        canRequestResearchUpgrade: b.zMY().optional(),
        researchUpgrade: b
          .Ikc({
            requestId: b.YjP().regex(/^[0-9a-f]{64}$/),
            status: b.k5n(["pending", "approved", "declined"]),
            requestedAt: v.w$({ offset: !0 }),
          })
          .optional(),
        existingZdrEnabled: b.zMY().optional(),
        zdrUpgradeRequested: b.zMY().optional(),
        zdrUpgradeApproved: b.zMY().optional(),
        provisioningPricing: b
          .Ikc({
            pricingVersion: b.YjP(),
            requestedResearchMode: H,
            pricingStatus: b.k5n(["provisional", "final"]),
            rateDisplay: b.YjP(),
            separateCharge: b.zMY(),
          })
          .optional(),
        customerAcceptedAt: v.w$({ offset: !0 }).optional(),
        provisioningApproval: b
          .Ikc({
            approvedAt: v.w$({ offset: !0 }),
            pricingVersion: b.YjP(),
            requestedResearchMode: H,
            pricingStatus: b.k5n(["provisional", "final"]),
            acceptedResearchTerms: b.euz(!0).optional(),
            acceptedInternalApiOnly: b.euz(!0).optional(),
            researchTermsVersion: b.YjP().optional(),
          })
          .optional(),
        researchTermsVersion: b.YjP().optional(),
        researchTermsUrl: b
          .OZ5()
          .refine((e) => {
            let a = new URL(e)
            return (
              "https:" === a.protocol &&
              ["openai.com", "cdn.openai.com"].includes(a.hostname) &&
              !a.username &&
              !a.password
            )
          })
          .optional(),
        approvalSummary: V.optional(),
        applicationSummary: V.optional(),
        submittedAt: v.w$({ offset: !0 }).optional(),
        statusUpdatedAt: v.w$({ offset: !0 }).optional(),
        decisionAt: v.w$({ offset: !0 }).optional(),
        accessGrantedAt: v.w$({ offset: !0 }).optional(),
        requiredAction: b.YjP().optional(),
        actionOwner: b.k5n(["applicant", "reviewer"]).optional(),
        kybStatus: b
          .k5n(["not_started", "in_progress", "pending", "action_required", "passed", "failed", "expired", "error"])
          .optional(),
        processingPending: b.zMY().optional(),
        personaInquiryId: b
          .YjP()
          .regex(/^inq_[A-Za-z0-9]{16,64}$/)
          .optional(),
        personaEnvironmentId: b
          .YjP()
          .regex(/^env_[A-Za-z0-9]{16,64}$/)
          .optional(),
        personaSessionToken: b
          .YjP()
          .regex(/^[A-Za-z0-9._~+/=-]{16,2048}$/)
          .optional(),
      })
    function W(e, a) {
      let i = B.parse(e)
      if (i.organizationId !== a.organizationId || i.bioagentsApplicationReference !== a.bioagentsApplicationReference)
        throw Error("The Rosalind response belongs to another application")
      return i
    }
    async function F(e, a, i) {
      return W(
        await S.Request.safeRequest("get", "/rosalind/access/applications/{application_reference}", {
          parameters: {
            path: { application_reference: a.bioagentsApplicationReference },
            query: { organizationId: a.organizationId, includeDecisionMetadata: !0, includeApprovalSummary: !0 },
          },
          additionalHeaders: { [P.zBc]: e.accountId },
          expectedIdentity: e,
          expectedErrorStatuses: [400, 401, 403, 404, 422, 502, 503],
          retry: !1,
          signal: i,
        }),
        a,
      )
    }
    var Y = i("V6y6"),
      $ = i("wBBm"),
      K = i("bVeK"),
      Z = i("VsZQ"),
      X = i("TjgH"),
      Q = i("sgGK"),
      J = i("ArVo"),
      ee = i("on57"),
      ea = i("UIGa"),
      ei = i("A4GZ")
    let es = (e) => {
      let a = (0, p.useRef)(null),
        i = (0, p.useId)(),
        t = `search-ui-input-${i}`,
        {
          id: n,
          name: r,
          variant: o = "outline",
          size: l = "md",
          gutterSize: c,
          className: d,
          autoComplete: u,
          disabled: g = !1,
          readOnly: f = !1,
          invalid: m = !1,
          allowAutofillExtensions: h = !!r || (!!u && "off" !== u),
          onFocus: _,
          onBlur: A,
          onAnimationStart: x,
          onAutofill: b,
          autoSelect: v,
          rows: y = 3,
          maxRows: I,
          autoResize: P,
          maxHeight: S,
          resize: R = "none",
          ref: T,
          onChange: j,
          __isWidget: N,
          ...C
        } = e,
        [O, E] = (0, p.useState)(!1),
        L = P ? Math.max(I ?? 10, y) : y,
        w = "none" !== R
      ;(0, p.useEffect)(() => {
        v && a.current?.select()
      }, [v])
      let M = (0, p.useCallback)(() => {
        if (!P || !a.current || void 0 === L) return
        a.current.style.height = "0px"
        let e = a.current.scrollHeight
        a.current.style.height = e + "px"
      }, [P, L])
      return (
        (0, p.useEffect)(() => {
          M()
        }, [e.value, y, M]),
        (0, s.jsx)("div", {
          className: (0, ee.A)("Container-kMS3fo", d),
          "data-w-component": N ? "textarea" : "",
          "data-variant": o,
          "data-size": l,
          "data-gutter-size": c,
          "data-focused": O,
          "data-disabled": g ? "" : void 0,
          "data-readonly": f ? "" : void 0,
          "data-invalid": m ? "" : void 0,
          style: (0, ei.mW)({
            "textarea-min-rows": `${y}`,
            "textarea-max-rows": `${L}`,
            "textarea-max-height": S,
            ...(w ? { "textarea-resize": R, "textarea-resizer-visibility": "visible" } : null),
          }),
          children: (0, s.jsx)("textarea", {
            ...C,
            onChange: (e) => {
              ;(j?.(e), M())
            },
            ref: (0, ea.P)([a, T]),
            id: n || (h ? void 0 : t),
            className: "Textarea-LwkaZS",
            name: r,
            autoComplete: u,
            readOnly: f,
            disabled: g,
            rows: y,
            onFocus: (e) => {
              ;(E(!0), _?.(e))
            },
            onBlur: (e) => {
              ;(E(!1), A?.(e))
            },
            onAnimationStart: (e) => {
              ;(x?.(e), "native-autofill-in" === e.animationName && b?.())
            },
            "data-lpignore": !h || void 0,
            "data-1p-ignore": !h || void 0,
          }),
        })
      )
    }
    var et = i("NXhR"),
      en = i("CtJU"),
      er = i("qvry"),
      eo = i("wgaZ"),
      el = i("vZhU"),
      ec = i("SARm")
    let ed = (e) => `application-error-${e}`,
      eu = (e, a) => ({ "aria-invalid": !!a || void 0, "aria-describedby": a ? ed(e) : void 0 }),
      ep = {
        organizationId: z.organizationRequired,
        responsibleOfficialName: z.responsibleOfficialNameRequired,
        responsibleOfficialRole: z.responsibleOfficialRoleInvalid,
        responsibleOfficialEmail: z.responsibleOfficialEmailRequired,
        researchScopes: z.researchScopeRequired,
        products: z.productRequired,
        primaryCountry: z.countryRequired,
        additionalLocations: z.additionalLocationsRequired,
        additionalCountries: z.additionalCountriesRequired,
        otherSafeguardDetails: z.otherSafeguardsRequired,
        confirmResearchSafeguards: z.safeguardsRequired,
        certifyAccuracy: z.accuracyRequired,
        certifyAuthority: z.authorityRequired,
        confirmInternalApiUseOnly: z.internalApiUseOnlyRequired,
      }
    function eg(e) {
      requestAnimationFrame(() => {
        let a = document.querySelector(`form[data-step="${e}"] [data-field-error]`)
        if (!a) return
        let i = a.closest("[data-validation-field]")
        ;((i?.querySelector("textarea,select,input:not(:disabled),summary,button:not(:disabled)") ?? a).focus({
          preventScroll: !0,
        }),
          (i ?? a).scrollIntoView({ block: "start", behavior: "instant" }))
      })
    }
    let ef = ["US", "AU", "CA", "FR", "DE", "IN", "JP", "MX", "NL", "SG", "CH", "GB"],
      em = [
        {
          title: z.organizationStep,
          heading: z.organizationHeading,
          description: z.organizationDescription,
          visualHeading: z.yourOrganization,
          visualDescription: z.organizationVisualDescription,
        },
        {
          title: z.researchStep,
          heading: z.researchHeading,
          description: z.researchDescription,
          visualHeading: z.researchVisualHeading,
          visualDescription: z.researchVisualDescription,
        },
        {
          title: z.locationsStep,
          heading: z.locationsHeading,
          description: z.locationsDescription,
          visualHeading: z.locationsStep,
          visualDescription: z.locationsVisualDescription,
        },
        {
          title: z.reviewStep,
          heading: z.reviewHeading,
          description: z.reviewDescription,
          visualHeading: z.reviewVisualHeading,
          visualDescription: z.reviewVisualDescription,
        },
      ],
      eh = [
        {
          id: "chatgpt-codex",
          Icon: K.VhP,
          visualTitle: z.chatgptCodexVisualLabel,
          title: z.chatgptCodex,
          description: z.chatgptCodexDescription,
        },
        {
          id: "internal-api",
          Icon: K.u1Q,
          visualTitle: z.internalApiVisualLabel,
          title: z.internalApi,
          description: z.internalApiDescription,
        },
      ].filter((e) => I.ii.includes(e.id)),
      e_ = [
        { id: "pathogen-engineering", title: z.pathogenEngineering, description: z.pathogenEngineeringDescription },
        { id: "biological-toxins", title: z.biologicalToxins, description: z.biologicalToxinsDescription },
        { id: "high-containment", title: z.highContainmentResearch, description: z.highContainmentResearchDescription },
        { id: "gene-drive", title: z.geneDriveResearch, description: z.geneDriveResearchDescription },
        {
          id: "human-animal-infection",
          title: z.humanAnimalInfectionStudies,
          description: z.humanAnimalInfectionStudiesDescription,
        },
        { id: "none", title: z.noneOfAbove, description: z.noneOfAboveDescription },
      ].filter((e) => I.tF.includes(e.id)),
      eA = [
        { id: "authorized-personnel", title: z.safeguardAuthorized, visualTitle: z.safeguardAuthorizedVisualLabel },
        { id: "institutional-oversight", title: z.safeguardOversight, visualTitle: z.safeguardOversightVisualLabel },
        { id: "training-and-sops", title: z.safeguardTraining, visualTitle: z.safeguardTrainingVisualLabel },
        { id: "secure-research-data", title: z.safeguardData, visualTitle: z.safeguardDataVisualLabel },
        { id: "human-review", title: z.safeguardHumanReview, visualTitle: z.safeguardHumanReviewVisualLabel },
        { id: "incident-reporting", title: z.safeguardIncidents, visualTitle: z.safeguardIncidentsVisualLabel },
        { id: "dual-use-review", title: z.safeguardDualUse, visualTitle: z.safeguardDualUseVisualLabel },
        { id: "other", title: z.safeguardOther, visualTitle: z.safeguardOtherVisualLabel },
      ].filter((e) => I.pK.includes(e.id))
    function ex(e) {
      let a,
        i,
        n,
        r,
        o,
        l,
        c = (0, t.c)(23),
        { id: d, checked: u, disabled: p, onChange: g, title: f, description: m, invalid: h, describedBy: _ } = e,
        A = void 0 !== p && p,
        x = h || void 0
      return (
        c[0] !== _ || c[1] !== m || c[2] !== d
          ? ((a = m ? `${d}-description ${_ ?? ""}`.trim() : _), (c[0] = _), (c[1] = m), (c[2] = d), (c[3] = a))
          : (a = c[3]),
        c[4] !== u || c[5] !== A || c[6] !== d || c[7] !== g || c[8] !== x || c[9] !== a
          ? ((i = (0, s.jsx)(et.S, {
              id: d,
              name: d,
              className: "mt-0.5",
              checked: u,
              disabled: A,
              onCheckedChange: g,
              "aria-invalid": x,
              "aria-describedby": a,
              size: "sm",
              variant: "choice",
            })),
            (c[4] = u),
            (c[5] = A),
            (c[6] = d),
            (c[7] = g),
            (c[8] = x),
            (c[9] = a),
            (c[10] = i))
          : (i = c[10]),
        c[11] !== d || c[12] !== f
          ? ((n = (0, s.jsx)("label", {
              className: "cursor-interaction text-sm leading-4.5 select-none",
              htmlFor: d,
              children: f,
            })),
            (c[11] = d),
            (c[12] = f),
            (c[13] = n))
          : (n = c[13]),
        c[14] !== m || c[15] !== d
          ? ((r = m && (0, s.jsx)(eo.Rr, { id: `${d}-description`, size: "body", children: m })),
            (c[14] = m),
            (c[15] = d),
            (c[16] = r))
          : (r = c[16]),
        c[17] !== n || c[18] !== r
          ? ((o = (0, s.jsxs)("div", { className: "flex min-w-0 flex-col gap-0.5", children: [n, r] })),
            (c[17] = n),
            (c[18] = r),
            (c[19] = o))
          : (o = c[19]),
        c[20] !== i || c[21] !== o
          ? ((l = (0, s.jsxs)("div", { className: "relative flex items-start gap-2.5", children: [i, o] })),
            (c[20] = i),
            (c[21] = o),
            (c[22] = l))
          : (l = c[22]),
        l
      )
    }
    function eb(e) {
      let a,
        i = (0, t.c)(3),
        { field: n, error: r } = e
      return (
        i[0] !== r || i[1] !== n
          ? ((a = r
              ? (0, s.jsx)("p", {
                  className: "text-sm text-danger",
                  "data-field-error": !0,
                  id: ed(n),
                  role: "alert",
                  tabIndex: -1,
                  children: r,
                })
              : null),
            (i[0] = r),
            (i[1] = n),
            (i[2] = a))
          : (a = i[2]),
        a
      )
    }
    function ev(e) {
      let a,
        i,
        n = (0, t.c)(5),
        { label: r, children: o } = e
      return (
        n[0] !== r ? ((a = (0, s.jsx)(g.A, { ...r })), (n[0] = r), (n[1] = a)) : (a = n[1]),
        n[2] !== o || n[3] !== a
          ? ((i = (0, s.jsx)(en.l, { align: "start", spacing: "relaxed", label: a, children: o })),
            (n[2] = o),
            (n[3] = a),
            (n[4] = i))
          : (i = n[4]),
        i
      )
    }
    function ey(e) {
      let a,
        i,
        n,
        r,
        o,
        l,
        c,
        d,
        u,
        f,
        m,
        h = (0, t.c)(30),
        {
          capabilities: _,
          researchPurpose: A,
          researchScopes: x,
          setResearchPurpose: b,
          toggleResearchScope: v,
          fieldErrors: y,
          disabled: I,
        } = e
      h[0] !== y ? ((a = void 0 === y ? {} : y), (h[0] = y), (h[1] = a)) : (a = h[1])
      let P = a,
        S = (0, Z.A)(),
        R = (0, p.useId)()
      h[2] !== S ? ((i = S.formatMessage(z.researchPurposeVisualPlaceholder)), (h[2] = S), (h[3] = i)) : (i = h[3])
      let T = _?.discoveryApplications
      return (
        h[4] !== I || h[5] !== P.researchPurpose || h[6] !== A || h[7] !== b || h[8] !== i || h[9] !== T
          ? ((n = (0, s.jsx)(el.i, {
              name: "research-purpose",
              value: A,
              onChange: b,
              disabled: I,
              placeholder: i,
              error: P.researchPurpose,
              showTierReview: T,
            })),
            (h[4] = I),
            (h[5] = P.researchPurpose),
            (h[6] = A),
            (h[7] = b),
            (h[8] = i),
            (h[9] = T),
            (h[10] = n))
          : (n = h[10]),
        h[11] !== P.researchScopes
          ? ((r = eu("researchScopes", P.researchScopes)), (h[11] = P.researchScopes), (h[12] = r))
          : (r = h[12]),
        h[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, s.jsx)("legend", {
              className: "text-sm leading-5 font-medium select-none",
              children: (0, s.jsx)(g.A, { ...z.researchScope }),
            })),
            (h[13] = o))
          : (o = h[13]),
        h[14] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, s.jsx)("p", {
              className: "text-sm leading-5 text-secondary select-text",
              children: (0, s.jsx)(g.A, { ...z.researchScopeVisualDescription }),
            })),
            (h[14] = l))
          : (l = h[14]),
        h[15] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, s.jsx)("p", {
              className: "text-sm leading-5 text-secondary select-text",
              children: (0, s.jsx)(g.A, {
                id: "chatgpt.rosalind_access.research.scope.eligibility.help_text",
                defaultMessage:
                  "Making a selection does not disqualify you from access. Your responses help us understand your research and review your application.",
              }),
            })),
            (h[15] = c))
          : (c = h[15]),
        h[16] !== R || h[17] !== x || h[18] !== v
          ? ((d = e_.map((e) =>
              (0, s.jsx)(
                ex,
                {
                  id: `${R}-research-scope-${e.id}`,
                  checked: x.includes(e.id),
                  onChange: (a) => v(e.id, a),
                  title: (0, s.jsx)(g.A, { ...e.title }),
                  description: e.description && (0, s.jsx)(g.A, { ...e.description }),
                },
                e.id,
              ),
            )),
            (h[16] = R),
            (h[17] = x),
            (h[18] = v),
            (h[19] = d))
          : (d = h[19]),
        h[20] !== P.researchScopes
          ? ((u = (0, s.jsx)(eb, { field: "researchScopes", error: P.researchScopes })),
            (h[20] = P.researchScopes),
            (h[21] = u))
          : (u = h[21]),
        h[22] !== I || h[23] !== d || h[24] !== u || h[25] !== r
          ? ((f = (0, s.jsxs)("fieldset", {
              className: "flex min-w-0 flex-col gap-3",
              disabled: I,
              "data-validation-field": "researchScopes",
              ...r,
              children: [o, l, c, d, u],
            })),
            (h[22] = I),
            (h[23] = d),
            (h[24] = u),
            (h[25] = r),
            (h[26] = f))
          : (f = h[26]),
        h[27] !== f || h[28] !== n
          ? ((m = (0, s.jsxs)(s.Fragment, { children: [n, f] })), (h[27] = f), (h[28] = n), (h[29] = m))
          : (m = h[29]),
        m
      )
    }
    function eI(e) {
      let a,
        i,
        n,
        r,
        o,
        l,
        c,
        d,
        u,
        f = (0, t.c)(28),
        { answers: m, fieldErrors: h, disabled: _, onChange: A } = e,
        x = (0, p.useId)()
      ;(f[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((a = (0, s.jsx)(eo.I3, {
            as: "legend",
            emphasis: !0,
            description: (0, s.jsx)(g.A, {
              id: "rosalind.customerApplication.responsibleOfficialDescription",
              defaultMessage:
                "Nominate your institution's biosafety, biosecurity, or compliance official. Include their full name, title, office/program, and institutional email.",
            }),
            children: (0, s.jsx)(g.A, {
              id: "rosalind.members.requiredBiosafetyHeading",
              defaultMessage: "Trained biosafety contact",
            }),
          })),
          (f[0] = a))
        : (a = f[0]),
        f[1] !== m || f[2] !== _ || f[3] !== h || f[4] !== x || f[5] !== A
          ? ((i = (0, s.jsx)("div", {
              className: "grid grid-cols-1 gap-4 sm:grid-cols-2",
              children: ["responsibleOfficialName", "responsibleOfficialEmail"].map((e) =>
                (0, s.jsx)(
                  "div",
                  {
                    "data-validation-field": e,
                    children: (0, s.jsxs)(er.t, {
                      htmlFor: `${x}-${e}`,
                      title:
                        "responsibleOfficialName" === e
                          ? (0, s.jsx)(g.A, {
                              id: "rosalind.customerApplication.responsibleOfficialFullName",
                              defaultMessage: "Full name",
                            })
                          : (0, s.jsx)(g.A, {
                              id: "rosalind.customerApplication.responsibleOfficialEmailAddress",
                              defaultMessage: "Email address",
                            }),
                      children: [
                        (0, s.jsx)(J.p, {
                          id: `${x}-${e}`,
                          name: e,
                          type: "responsibleOfficialEmail" === e ? "email" : "text",
                          autoComplete: "responsibleOfficialEmail" === e ? "email" : "name",
                          gutterSize: "md",
                          invalid: !!h[e],
                          size: "2xl",
                          variant: "outline",
                          value: m[e],
                          onChange: (a) => A(e, a.target.value),
                          disabled: _,
                          required: !0,
                          maxLength: I.XO[e].max,
                          ...eu(e, h[e]),
                        }),
                        (0, s.jsx)(eb, { field: e, error: h[e] }),
                      ],
                    }),
                  },
                  e,
                ),
              ),
            })),
            (f[1] = m),
            (f[2] = _),
            (f[3] = h),
            (f[4] = x),
            (f[5] = A),
            (f[6] = i))
          : (i = f[6]))
      let b = `${x}-responsibleOfficialRole`
      f[7] === Symbol.for("react.memo_cache_sentinel")
        ? ((n = (0, s.jsx)(g.A, {
            id: "rosalind.customerApplication.responsibleOfficialRoleOptional",
            defaultMessage: "Role and responsibilities <optional>Optional</optional>",
            values: { optional: eP },
          })),
          (f[7] = n))
        : (n = f[7])
      let v = `${x}-responsibleOfficialRole`,
        y = !!h.responsibleOfficialRole,
        P = m.responsibleOfficialRole
      return (
        f[8] !== A ? ((r = (e) => A("responsibleOfficialRole", e.target.value)), (f[8] = A), (f[9] = r)) : (r = f[9]),
        f[10] !== h.responsibleOfficialRole
          ? ((o = eu("responsibleOfficialRole", h.responsibleOfficialRole)),
            (f[10] = h.responsibleOfficialRole),
            (f[11] = o))
          : (o = f[11]),
        f[12] !== m.responsibleOfficialRole || f[13] !== _ || f[14] !== v || f[15] !== y || f[16] !== r || f[17] !== o
          ? ((l = (0, s.jsx)(es, {
              id: v,
              invalid: y,
              maxHeight: "none",
              name: "responsibleOfficialRole",
              resize: "vertical",
              size: "2xl",
              variant: "outline",
              value: P,
              onChange: r,
              disabled: _,
              rows: 4,
              maxLength: I.XO.responsibleOfficialRole.max,
              ...o,
            })),
            (f[12] = m.responsibleOfficialRole),
            (f[13] = _),
            (f[14] = v),
            (f[15] = y),
            (f[16] = r),
            (f[17] = o),
            (f[18] = l))
          : (l = f[18]),
        f[19] !== h.responsibleOfficialRole
          ? ((c = (0, s.jsx)(eb, { field: "responsibleOfficialRole", error: h.responsibleOfficialRole })),
            (f[19] = h.responsibleOfficialRole),
            (f[20] = c))
          : (c = f[20]),
        f[21] !== l || f[22] !== c || f[23] !== b
          ? ((d = (0, s.jsx)("div", {
              "data-validation-field": "responsibleOfficialRole",
              children: (0, s.jsxs)(er.t, { htmlFor: b, title: n, children: [l, c] }),
            })),
            (f[21] = l),
            (f[22] = c),
            (f[23] = b),
            (f[24] = d))
          : (d = f[24]),
        f[25] !== d || f[26] !== i
          ? ((u = (0, s.jsxs)("fieldset", { className: "mt-1 flex min-w-0 flex-col gap-4", children: [a, i, d] })),
            (f[25] = d),
            (f[26] = i),
            (f[27] = u))
          : (u = f[27]),
        u
      )
    }
    function eP(e) {
      return (0, s.jsx)("span", { className: "ms-2 text-xs leading-4.5 font-normal text-secondary", children: e })
    }
    function eS(e) {
      let a,
        i,
        n,
        r,
        o,
        l,
        c,
        d,
        u,
        p,
        f,
        m,
        h,
        _,
        A,
        x,
        b,
        v,
        y,
        I,
        P,
        S,
        R,
        T,
        j,
        N,
        C,
        O,
        E,
        L,
        w = (0, t.c)(88),
        {
          application: M,
          answers: q,
          applicantName: U,
          applicantEmail: H,
          organization: V,
          headingRef: G,
          children: B,
          footer: W,
        } = e,
        F = (0, Z.A)()
      w[0] !== F ? ((a = (e) => F.formatDisplayName(e, { type: "region" }) ?? e), (w[0] = F), (w[1] = a)) : (a = w[1])
      let Y = a
      w[2] !== q.selectedSafeguards
        ? ((i = q.selectedSafeguards ?? []), (w[2] = q.selectedSafeguards), (w[3] = i))
        : (i = w[3])
      let $ = i,
        J = "action_required" === M.state && "applicant" !== M.actionOwner ? "in_progress" : M.state,
        ee = D[J]
      if (
        (w[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, s.jsx)("span", {
              className: "flex size-12 items-center justify-center rounded-full bg-success-soft text-success-soft",
              "aria-hidden": "true",
              children: (0, s.jsx)(K.lIO, {}),
            })),
            (w[4] = n))
          : (n = w[4]),
        w[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, s.jsx)(g.A, { ...k.title })), (w[5] = r))
          : (r = w[5]),
        w[6] !== G
          ? ((o = (0, s.jsx)("h1", {
              ref: G,
              className: "text-heading-md leading-8 font-semibold outline-none select-text md:text-heading-lg",
              tabIndex: -1,
              children: r,
            })),
            (w[6] = G),
            (w[7] = o))
          : (o = w[7]),
        w[8] !== J
          ? ((l =
              ("submitted" === J || "in_progress" === J) &&
              (0, s.jsx)("p", {
                className: "text-sm leading-5 text-secondary select-text",
                children: (0, s.jsx)(g.A, { ...k.description }),
              })),
            (w[8] = J),
            (w[9] = l))
          : (l = w[9]),
        w[10] !== o || w[11] !== l
          ? ((c = (0, s.jsxs)("header", { className: "flex flex-col items-start gap-3", children: [n, o, l] })),
            (w[10] = o),
            (w[11] = l),
            (w[12] = c))
          : (c = w[12]),
        w[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, s.jsx)(g.A, { ...k.details })), (w[13] = d))
          : (d = w[13]),
        w[14] !== ee
          ? ((u = (0, s.jsx)(X.E, { variant: "neutral", children: (0, s.jsx)(g.A, { ...ee }) })),
            (w[14] = ee),
            (w[15] = u))
          : (u = w[15]),
        w[16] !== M.bioagentsApplicationReference
          ? ((p = (0, s.jsx)(ev, {
              label: k.reference,
              children: (0, s.jsx)("span", {
                className: "font-mono text-xs break-all",
                children: M.bioagentsApplicationReference,
              }),
            })),
            (w[16] = M.bioagentsApplicationReference),
            (w[17] = p))
          : (p = w[17]),
        w[18] !== U
          ? ((f = U && (0, s.jsx)(ev, { label: k.primaryContact, children: U })), (w[18] = U), (w[19] = f))
          : (f = w[19]),
        w[20] !== H
          ? ((m = H && (0, s.jsx)(ev, { label: k.contactEmail, children: H })), (w[20] = H), (w[21] = m))
          : (m = w[21]),
        w[22] !== V
          ? ((h = (0, s.jsx)(ev, {
              label: z.summaryOrganization,
              children: (0, s.jsx)(g.A, { ...k.organizationIdentity, values: V }),
            })),
            (w[22] = V),
            (w[23] = h))
          : (h = w[23]),
        w[24] === Symbol.for("react.memo_cache_sentinel")
          ? ((_ = (0, s.jsx)(ev, {
              label: k.verification,
              children: (0, s.jsx)(g.A, { ...k.verificationDuringReview }),
            })),
            (w[24] = _))
          : (_ = w[24]),
        w[25] !== q.products || w[26] !== F)
      ) {
        let e, a
        ;(w[28] !== q.products
          ? ((e = (e) => {
              let { id: a } = e
              return q.products.includes(a)
            }),
            (w[28] = q.products),
            (w[29] = e))
          : (e = w[29]),
          w[30] !== F
            ? ((a = (e) => {
                let { title: a } = e
                return F.formatMessage(a)
              }),
              (w[30] = F),
              (w[31] = a))
            : (a = w[31]),
          (A = F.formatList(eh.filter(e).map(a))),
          (w[25] = q.products),
          (w[26] = F),
          (w[27] = A))
      } else A = w[27]
      if (
        (w[32] !== A
          ? ((x = (0, s.jsx)(ev, { label: z.requestedAccess, children: A })), (w[32] = A), (w[33] = x))
          : (x = w[33]),
        w[34] !== q.researchScopes || w[35] !== F)
      ) {
        let e, a
        ;(w[37] !== q.researchScopes
          ? ((e = (e) => {
              let { id: a } = e
              return q.researchScopes.includes(a)
            }),
            (w[37] = q.researchScopes),
            (w[38] = e))
          : (e = w[38]),
          w[39] !== F
            ? ((a = (e) => {
                let { title: a } = e
                return F.formatMessage(a)
              }),
              (w[39] = F),
              (w[40] = a))
            : (a = w[40]),
          (b = F.formatList(e_.filter(e).map(a))),
          (w[34] = q.researchScopes),
          (w[35] = F),
          (w[36] = b))
      } else b = w[36]
      return (
        w[41] !== b
          ? ((v = (0, s.jsx)(ev, { label: z.summaryScope, children: b })), (w[41] = b), (w[42] = v))
          : (v = w[42]),
        w[43] !== q.primaryCountry || w[44] !== Y
          ? ((y = Y(q.primaryCountry)), (w[43] = q.primaryCountry), (w[44] = Y), (w[45] = y))
          : (y = w[45]),
        w[46] !== y
          ? ((I = (0, s.jsx)(ev, { label: z.summaryPrimaryLocation, children: y })), (w[46] = y), (w[47] = I))
          : (I = w[47]),
        w[48] !== q.additionalLocations
          ? ((P = "no" === q.additionalLocations && (0, s.jsx)(g.A, { ...z.none })),
            (w[48] = q.additionalLocations),
            (w[49] = P))
          : (P = w[49]),
        w[50] !== q.additionalLocations
          ? ((S = "unsure" === q.additionalLocations && (0, s.jsx)(g.A, { ...k.unconfirmedLocations })),
            (w[50] = q.additionalLocations),
            (w[51] = S))
          : (S = w[51]),
        w[52] !== q.additionalCountries || w[53] !== q.additionalLocations || w[54] !== Y || w[55] !== F
          ? ((R = "yes" === q.additionalLocations && F.formatList((q.additionalCountries ?? []).map(Y))),
            (w[52] = q.additionalCountries),
            (w[53] = q.additionalLocations),
            (w[54] = Y),
            (w[55] = F),
            (w[56] = R))
          : (R = w[56]),
        w[57] !== P || w[58] !== S || w[59] !== R
          ? ((T = (0, s.jsxs)(ev, { label: z.summaryAdditionalLocations, children: [P, S, R] })),
            (w[57] = P),
            (w[58] = S),
            (w[59] = R),
            (w[60] = T))
          : (T = w[60]),
        w[61] === Symbol.for("react.memo_cache_sentinel")
          ? ((j = (0, s.jsx)(ev, { label: k.safeguards, children: (0, s.jsx)(g.A, { ...k.safeguardsConfirmed }) })),
            (w[61] = j))
          : (j = w[61]),
        w[62] !== F || w[63] !== $
          ? ((N =
              $.length > 0 &&
              (0, s.jsx)(ev, {
                label: k.safeguardsInPlace,
                children: F.formatList(
                  eA
                    .filter((e) => {
                      let { id: a } = e
                      return $.includes(a)
                    })
                    .map((e) => {
                      let { title: a } = e
                      return F.formatMessage(a)
                    }),
                ),
              })),
            (w[62] = F),
            (w[63] = $),
            (w[64] = N))
          : (N = w[64]),
        w[65] !== q.otherSafeguardDetails || w[66] !== $
          ? ((C =
              $.includes("other") &&
              q.otherSafeguardDetails &&
              (0, s.jsx)(ev, { label: k.otherSafeguards, children: q.otherSafeguardDetails })),
            (w[65] = q.otherSafeguardDetails),
            (w[66] = $),
            (w[67] = C))
          : (C = w[67]),
        w[68] !== q.researchPurpose
          ? ((O = (0, s.jsx)(ev, {
              label: z.researchPurposeSummary,
              children: (0, s.jsx)("p", { className: "whitespace-pre-wrap", children: q.researchPurpose }),
            })),
            (w[68] = q.researchPurpose),
            (w[69] = O))
          : (O = w[69]),
        w[70] !== W ||
        w[71] !== p ||
        w[72] !== f ||
        w[73] !== m ||
        w[74] !== h ||
        w[75] !== x ||
        w[76] !== v ||
        w[77] !== I ||
        w[78] !== T ||
        w[79] !== N ||
        w[80] !== C ||
        w[81] !== O ||
        w[82] !== u
          ? ((E = (0, s.jsxs)(Q.e, {
              title: d,
              trailing: u,
              footer: W,
              children: [p, f, m, h, _, x, v, I, T, j, N, C, O],
            })),
            (w[70] = W),
            (w[71] = p),
            (w[72] = f),
            (w[73] = m),
            (w[74] = h),
            (w[75] = x),
            (w[76] = v),
            (w[77] = I),
            (w[78] = T),
            (w[79] = N),
            (w[80] = C),
            (w[81] = O),
            (w[82] = u),
            (w[83] = E))
          : (E = w[83]),
        w[84] !== B || w[85] !== E || w[86] !== c
          ? ((L = (0, s.jsxs)("section", {
              className: "flex flex-col gap-6 text-sm text-default",
              "aria-live": "polite",
              children: [c, B, E],
            })),
            (w[84] = B),
            (w[85] = E),
            (w[86] = c),
            (w[87] = L))
          : (L = w[87]),
        L
      )
    }
    let eR = (0, x.YK)({
        expiredVerificationTitle: {
          id: "chatgpt.rosalind_access.tracking.action.expired_verification.title",
          defaultMessage: "Your organization verification expired",
        },
        expiredVerificationDescription: {
          id: "chatgpt.rosalind_access.tracking.action.expired_verification.description",
          defaultMessage:
            "Cancel this application and start a new one to complete your organization's business verification.",
        },
        expiredVerificationUnauthorizedDescription: {
          id: "chatgpt.rosalind_access.tracking.action.expired_verification.description.unauthorized",
          defaultMessage:
            "Your organization's verification expired. Ask an authorized organization administrator to cancel this application and submit a new one.",
        },
        expiredVerificationButton: {
          id: "chatgpt.rosalind_access.tracking.action.expired_verification.button.label",
          defaultMessage: "Review application options",
        },
        organizationVerificationTitle: {
          id: "chatgpt.rosalind_access.tracking.action.organization_verification.title",
          defaultMessage: "Complete Persona verification",
        },
        organizationVerificationDescription: {
          id: "chatgpt.rosalind_access.tracking.action.organization_verification.email.description",
          defaultMessage: "Please go to your email to continue with Persona.",
        },
        additionalInformationTitle: {
          id: "chatgpt.rosalind_access.tracking.action.additional_information.title",
          defaultMessage: "Complete application information",
        },
        additionalInformationDescription: {
          id: "chatgpt.rosalind_access.tracking.action.additional_information.description",
          defaultMessage:
            "Some application information is missing or incomplete. Cancel this application, then submit a new application with the complete information.",
        },
        additionalInformationUnauthorizedDescription: {
          id: "chatgpt.rosalind_access.tracking.action.additional_information.description.unauthorized",
          defaultMessage:
            "Some application information is missing or incomplete. Ask an authorized organization member to cancel this application and submit a new one.",
        },
        additionalInformationButton: {
          id: "chatgpt.rosalind_access.tracking.action.additional_information.button.cancel_and_reapply.label",
          defaultMessage: "Cancel and reapply",
        },
        enterpriseAgreementTitle: {
          id: "chatgpt.rosalind_access.tracking.action.enterprise_agreement.required.title",
          defaultMessage: "Enterprise agreement required",
        },
        enterpriseAgreementDescription: {
          id: "chatgpt.rosalind_access.tracking.action.enterprise_agreement.required.description",
          defaultMessage:
            "Your organization must sign an Enterprise agreement and receive OpenAI approval before access can be granted.",
        },
        enterpriseAgreementButton: {
          id: "chatgpt.rosalind_access.tracking.action.enterprise_agreement.button.label",
          defaultMessage: "Review and sign forms",
        },
        genericActionTitle: {
          id: "chatgpt.rosalind_access.tracking.action.other.title",
          defaultMessage: "Additional action required",
        },
        genericActionDescription: {
          id: "chatgpt.rosalind_access.tracking.action.other.description",
          defaultMessage: "Next step: {action}",
        },
      }),
      eT = {
        cancel_and_reapply_persona_verification: {
          title: eR.expiredVerificationTitle,
          description: eR.expiredVerificationDescription,
        },
        complete_organization_verification: {
          title: eR.organizationVerificationTitle,
          description: eR.organizationVerificationDescription,
        },
        provide_organization_verification: {
          title: eR.organizationVerificationTitle,
          description: eR.organizationVerificationDescription,
        },
        provide_additional_information: {
          title: eR.additionalInformationTitle,
          description: eR.additionalInformationDescription,
        },
        sign_enterprise_zdr_agreement: {
          title: eR.enterpriseAgreementTitle,
          description: eR.enterpriseAgreementDescription,
          buttonLabel: eR.enterpriseAgreementButton,
        },
      }
    function ej(e) {
      if (
        "action_required" !== e.state ||
        "applicant" !== e.actionOwner ||
        void 0 === e.requiredAction ||
        "upload_verification_documents" === e.requiredAction
      )
        return
      if (!Object.hasOwn(eT, e.requiredAction))
        return {
          title: eR.genericActionTitle,
          description: eR.genericActionDescription,
          descriptionValues: { action: e.requiredAction.replaceAll("_", " ") },
        }
      let a = eT[e.requiredAction]
      if ("sign_enterprise_zdr_agreement" !== e.requiredAction || "research_zdr" === e.requestedResearchMode)
        return "provide_additional_information" === e.requiredAction
          ? e.canCancel
            ? { ...a, buttonLabel: eR.additionalInformationButton }
            : { ...a, description: eR.additionalInformationUnauthorizedDescription }
          : "cancel_and_reapply_persona_verification" === e.requiredAction
            ? e.canCancel
              ? { ...a, buttonLabel: eR.expiredVerificationButton, href: "/rosalind/application" }
              : { ...a, description: eR.expiredVerificationUnauthorizedDescription }
            : a
    }
    var eN = i("ZtSy")
    function eC(e) {
      let { provisioningApproval: a, provisioningPricing: i } = e
      return null != e.customerAcceptedAt
        ? !0 !== e.requiresInternalApiAcknowledgement || a?.acceptedInternalApiOnly === !0
        : null != a &&
            null != i &&
            (a.pricingVersion === i.pricingVersion ||
              (!1 === e.canApproveProvisioning &&
                !0 === a.acceptedResearchTerms &&
                "rosalind-provisioning-no-separate-charge-v1" === a.pricingVersion &&
                "rosalind-provisioning-agreement-pricing-v1" === i.pricingVersion &&
                "final" === i.pricingStatus &&
                i.separateCharge)) &&
            a.requestedResearchMode === i.requestedResearchMode &&
            a.pricingStatus === i.pricingStatus &&
            a.researchTermsVersion === e.researchTermsVersion &&
            (!0 !== e.requiresInternalApiAcknowledgement || !0 === a.acceptedInternalApiOnly)
    }
    let eO = (0, x.YK)({
        decisionStage: { id: "chatgpt.rosalind_access.tracking.progress.decision.label", defaultMessage: "Decision" },
        submittedStatus: {
          id: "chatgpt.rosalind_access.application.status.submitted.label",
          defaultMessage: "Submitted",
        },
        actionRequiredStatus: {
          id: "chatgpt.rosalind_access.application.status.action_required.label",
          defaultMessage: "Action required",
        },
        approvedStatus: { id: "chatgpt.rosalind_access.application.status.approved.label", defaultMessage: "Approved" },
        accessGrantedStatus: {
          id: "chatgpt.rosalind_access.application.status.access_granted.label",
          defaultMessage: "Access granted",
        },
        accessRevokedStatus: {
          id: "chatgpt.rosalind_access.application.status.access_revoked.label",
          defaultMessage: "Access revoked",
        },
        deniedStatus: { id: "chatgpt.rosalind_access.application.status.denied.label", defaultMessage: "Denied" },
        canceledStatus: { id: "chatgpt.rosalind_access.application.status.canceled.label", defaultMessage: "Canceled" },
        statusSubmittedHeadline: {
          id: "chatgpt.rosalind_access.tracking.status.submitted.heading",
          defaultMessage: "Application received",
        },
        statusSubmittedDescription: {
          id: "chatgpt.rosalind_access.tracking.status.submitted.description",
          defaultMessage: "Your organization\u2019s application has been submitted and is awaiting review.",
        },
        statusInProgressHeadline: {
          id: "chatgpt.rosalind_access.tracking.status.in_progress.heading",
          defaultMessage: "Your application is under review",
        },
        statusInProgressDescription: {
          id: "chatgpt.rosalind_access.tracking.status.in_progress.description",
          defaultMessage:
            "We\u2019re reviewing your organization and application details. No action is required from you right now.",
        },
        statusInReviewBadge: {
          id: "chatgpt.rosalind_access.tracking.status.in_progress.badge",
          defaultMessage: "In review",
        },
        statusActionRequiredHeadline: {
          id: "chatgpt.rosalind_access.tracking.status.action_required.heading",
          defaultMessage: "Action needed to continue",
        },
        statusActionRequiredDescription: {
          id: "chatgpt.rosalind_access.tracking.status.action_required.description",
          defaultMessage: "Complete the requested next step so your organization\u2019s application can move forward.",
        },
        statusApprovedHeadline: {
          id: "chatgpt.rosalind_access.tracking.status.approved.heading",
          defaultMessage: "Your application has been approved",
        },
        statusApprovedDescription: {
          id: "chatgpt.rosalind_access.tracking.status.approved.description",
          defaultMessage:
            "Your organization has been approved. Access is not available until provisioning is complete.",
        },
        statusAccessGrantedHeadline: {
          id: "chatgpt.rosalind_access.tracking.status.access_granted.heading",
          defaultMessage: "Your organization now has access",
        },
        statusAccessGrantedDescription: {
          id: "chatgpt.rosalind_access.tracking.status.access_granted.description",
          defaultMessage: "GPT-Rosalind access has been granted to your organization.",
        },
        statusDeniedHeadline: {
          id: "chatgpt.rosalind_access.tracking.status.denied.heading",
          defaultMessage: "Application not approved",
        },
        statusDeniedDescription: {
          id: "chatgpt.rosalind_access.tracking.status.denied.description",
          defaultMessage: "Your organization\u2019s application was not approved. Access has not been granted.",
        },
        statusRevokedHeadline: {
          id: "chatgpt.rosalind_access.tracking.status.revoked.heading",
          defaultMessage: "Access has been revoked",
        },
        statusRevokedDescription: {
          id: "chatgpt.rosalind_access.tracking.status.revoked.description",
          defaultMessage: "GPT-Rosalind access previously granted to your organization is no longer available.",
        },
        statusCanceledHeadline: {
          id: "chatgpt.rosalind_access.tracking.status.canceled.heading",
          defaultMessage: "Application canceled",
        },
        statusCanceledDescription: {
          id: "chatgpt.rosalind_access.tracking.status.canceled.description",
          defaultMessage:
            "This application was permanently canceled. Your organization can start a new application if eligible.",
        },
        statusProvisioningApprovalHeading: {
          id: "chatgpt.rosalind_access.tracking.approved.provisioning.heading",
          defaultMessage: "Approve access provisioning",
        },
        statusProvisioningApprovalReceivedHeading: {
          id: "chatgpt.rosalind_access.tracking.approved.provisioning.received.heading",
          defaultMessage: "Provisioning approval received",
        },
        statusProvisioningApprovalReceivedDescription: {
          id: "chatgpt.rosalind_access.tracking.approved.provisioning.received.description",
          defaultMessage:
            "Your organization\u2019s approval has been recorded. You do not have access yet. No action is required while access provisioning is pending.",
        },
        statusProvisioningApprovalAdministratorRequired: {
          id: "chatgpt.rosalind_access.tracking.approved.provisioning.organization_workspace_or_tenant_administrator_required.description",
          defaultMessage:
            "An organization owner or administrator, an Enterprise Global Admin, or an eligible Business workspace owner or administrator must accept the GPT-Rosalind Terms, confirm provisioning, and acknowledge the current pricing notice before access can be granted.",
        },
        statusProvisioningApprovalDescription: {
          id: "chatgpt.rosalind_access.tracking.approved.provisioning.legal_and_pricing_notice.description",
          defaultMessage:
            "Review the application, research terms, and current pricing notice before approving access for your organization.",
        },
        statusProvisioningNoSeparateCharge: {
          id: "chatgpt.rosalind_access.tracking.approved.provisioning.pricing.no_separate_charge.notice",
          defaultMessage:
            "GPT-Rosalind does not currently have a separate charge. We\u2019ll notify your organization before any separate pricing takes effect.",
        },
        statusProvisioningAgreementRates: {
          id: "codex.rosalind.provisioning.agreement_rates",
          defaultMessage:
            "GPT-Rosalind usage is subject to your organization\u2019s pricing agreement and applicable rate card.",
        },
        statusProvisioningApprovalRates: {
          id: "codex.rosalind.provisioning.provisional_rates",
          defaultMessage: "GPT-Rosalind pricing is still to be confirmed.",
        },
        statusProvisioningLegalAttestation: {
          id: "chatgpt.rosalind_access.tracking.approved.provisioning.legal.attestation.current_and_future_accuracy.description",
          defaultMessage:
            "I have reviewed this application with due inquiry and reasonable diligence; it is accurate and complete to the best of my knowledge; I am authorized to bind my organization and have all required internal approvals; and I will immediately notify OpenAI in writing if any information is or becomes inaccurate or incomplete. The GPT-Rosalind Terms are incorporated into our existing signed services agreement or, if none exists, the {servicesAgreement}.",
        },
        statusProvisioningServicesAgreementLink: {
          id: "chatgpt.rosalind_access.tracking.approved.provisioning.legal.services_agreement.link.label",
          defaultMessage: "OpenAI Services Agreement",
        },
        statusProvisioningApprovalConfirmation: {
          id: "chatgpt.rosalind_access.tracking.approved.provisioning.confirmation.provisioning.label",
          defaultMessage: "I confirm that GPT-Rosalind access should be provisioned for this organization.",
        },
        statusProvisioningNoSeparateChargeAcknowledgement: {
          id: "chatgpt.rosalind_access.tracking.approved.provisioning.pricing.no_separate_charge.acknowledgement.label",
          defaultMessage:
            "I understand that GPT-Rosalind does not currently have a separate charge and that my organization will be notified before any separate pricing takes effect.",
        },
        statusProvisioningAgreementPricingAcknowledgement: {
          id: "chatgpt.rosalind_access.tracking.approved.provisioning.pricing.agreement.acknowledgement.label",
          defaultMessage:
            "I acknowledge that GPT-Rosalind usage is subject to my organization\u2019s applicable pricing and billing terms.",
        },
        statusProvisioningApprovalFinalRatesConfirmation: {
          id: "codex.rosalind.provisioning.final_rates_consent",
          defaultMessage: "I accept the GPT-Rosalind rates shown above.",
        },
        statusProvisioningApprovalRatesConfirmation: {
          id: "codex.rosalind.provisioning.provisional_rates_consent",
          defaultMessage: "I acknowledge that final GPT-Rosalind pricing is still to be confirmed.",
        },
        statusProvisioningResearchTermsAgreement: {
          id: "chatgpt.rosalind_access.tracking.approved.provisioning.legal.attestation_and_agreements.label",
          defaultMessage:
            "I certify the statements above and agree to the {researchTerms} and the applicable {servicesAgreement}.",
        },
        statusProvisioningResearchTermsLink: {
          id: "chatgpt.rosalind_access.tracking.approved.provisioning.legal.terms.link.label",
          defaultMessage: "GPT-Rosalind Terms",
        },
        statusProvisioningApplicableServicesAgreementLink: {
          id: "chatgpt.rosalind_access.tracking.approved.provisioning.legal.applicable_services_agreement.link.label",
          defaultMessage: "Services Agreement",
        },
        statusProvisioningApprovalButton: {
          id: "chatgpt.rosalind_access.tracking.approved.provisioning.button.approve.label",
          defaultMessage: "Approve provisioning",
        },
        statusProvisioningApprovalUnavailable: {
          id: "chatgpt.rosalind_access.tracking.approved.provisioning.unavailable.description",
          defaultMessage:
            "Secure administrator approval is not available yet. Access cannot be granted until approval and provisioning are complete.",
        },
        statusProvisioningApprovalFailed: {
          id: "chatgpt.rosalind_access.tracking.approved.provisioning.error.submission_failed",
          defaultMessage: "We couldn\u2019t submit your approval. Please try again.",
        },
        statusProvisioningApplicationReviewUnavailable: {
          id: "chatgpt.rosalind_access.tracking.approved.provisioning.application_review.unavailable.error",
          defaultMessage: "We couldn\u2019t load the submitted application. Please try again.",
        },
        statusProvisioningApplicationReviewRetry: {
          id: "chatgpt.rosalind_access.tracking.approved.provisioning.application_review.retry.button",
          defaultMessage: "Try again",
        },
        statusProvisioningPricingLinks: {
          id: "chatgpt.rosalind_access.tracking.approved.provisioning.pricing.agreement.links.description",
          defaultMessage: "Review the {chatgptRateCard} and {apiPricing} for details.",
        },
        applicationDetailsVisualHeading: {
          id: "chatgpt.rosalind_access.review.summary.visual_heading",
          defaultMessage: "Application details",
        },
        resumeBusinessVerification: {
          id: "chatgpt.rosalind_access.verification.resume.button",
          defaultMessage: "Resume business verification",
        },
        resumingBusinessVerification: {
          id: "chatgpt.rosalind_access.verification.resume.pending.button",
          defaultMessage: "Opening business verification\u2026",
        },
        businessVerificationUnavailable: {
          id: "chatgpt.rosalind_access.verification.unavailable.error",
          defaultMessage: "Business verification is temporarily unavailable. Please try again.",
        },
        cancelApplication: {
          id: "chatgpt.rosalind_access.cancellation.action.button",
          defaultMessage: "Cancel application",
        },
        cancellationComplete: {
          id: "chatgpt.rosalind_access.cancellation.success.notice",
          defaultMessage: "Application canceled. You can submit a new application for this organization.",
        },
        applicationStatusUnavailable: {
          id: "chatgpt.rosalind_access.tracking.application.history.unavailable.error",
          defaultMessage: "We couldn\u2019t check your application status. Please try again.",
        },
        retryOrganizationLookup: {
          id: "chatgpt.rosalind_access.organization.selection.lookup_unavailable.retry_button",
          defaultMessage: "Retry loading organizations",
        },
        noAccessGranted: {
          id: "chatgpt.rosalind_access.confirmation.access.notice",
          defaultMessage: "Submission does not grant access.",
        },
        confirmationReferenceLabel: {
          id: "chatgpt.rosalind_access.confirmation.application_reference.heading",
          defaultMessage: "Application reference",
        },
        requestedAccess: {
          id: "chatgpt.rosalind_access.review.summary.requested_access.label",
          defaultMessage: "Requested access",
        },
        researchPurposeSummary: {
          id: "chatgpt.rosalind_access.review.summary.research_purpose.label",
          defaultMessage: "Research purpose",
        },
        summaryScope: {
          id: "chatgpt.rosalind_access.review.summary.research_scope.label",
          defaultMessage: "Research scope",
        },
        summaryPrimaryLocation: {
          id: "chatgpt.rosalind_access.review.summary.primary_location.label",
          defaultMessage: "Primary access location",
        },
        summaryAdditionalLocations: {
          id: "chatgpt.rosalind_access.review.summary.additional_locations.label",
          defaultMessage: "Additional countries or regions",
        },
        summarySafeguards: {
          id: "chatgpt.rosalind_access.review.summary.safeguards.label",
          defaultMessage: "Research safeguards",
        },
        safeguardsInPlace: {
          id: "chatgpt.rosalind_access.review.summary.safeguards_in_place.label",
          defaultMessage: "Safeguards in place",
        },
        otherSafeguardsSummary: {
          id: "chatgpt.rosalind_access.review.summary.other_safeguards.label",
          defaultMessage: "Other safeguards",
        },
        safeguardsConfirmed: {
          id: "chatgpt.rosalind_access.review.summary.safeguards.confirmed",
          defaultMessage: "Reasonable safeguards confirmed",
        },
        none: { id: "chatgpt.rosalind_access.review.summary.none.label", defaultMessage: "None" },
        additionalLocationsUnconfirmed: {
          id: "chatgpt.rosalind_access.review.summary.additional_locations.unconfirmed",
          defaultMessage: "Not yet confirmed \xb7 policy review required",
        },
        policyReviewRequired: {
          id: "chatgpt.rosalind_access.review.summary.policy_review_required.label",
          defaultMessage: "{locations} \xb7 policy review required",
        },
        externalApi: {
          id: "chatgpt.rosalind_access.research.products.option.external_api.label",
          defaultMessage: "API \xb7 external applications",
        },
        statusUpdatedLabel: {
          id: "chatgpt.rosalind_access.tracking.timeline.status_updated.label",
          defaultMessage: "Last updated",
        },
        pricingChatgptRateCardLink: {
          id: "chatgpt.rosalind_access.pricing.chatgpt_rate_card.link.label",
          defaultMessage: "ChatGPT rate card",
        },
        pricingApiLink: { id: "chatgpt.rosalind_access.pricing.api.link.label", defaultMessage: "API pricing page" },
        regulatedMaterials: {
          id: "chatgpt.rosalind_access.research.scope.option.regulated_materials.label",
          defaultMessage: "Pathogens, toxins, or regulated biological materials",
        },
        wetLab: {
          id: "chatgpt.rosalind_access.research.scope.option.wet_lab.label",
          defaultMessage: "Wet-lab research",
        },
      }),
      eE = "https://openai.com/policies/services-agreement/"
    function eL(e) {
      let a,
        i,
        n,
        r,
        o,
        l,
        c,
        d,
        u,
        f = (0, t.c)(46),
        {
          application: h,
          pending: _,
          refreshing: A,
          error: x,
          onApprove: b,
          onRetry: v,
          showApplicationSummary: y,
        } = e,
        I = void 0 === y || y,
        [P, S] = (0, p.useState)(!1),
        [R, T] = (0, p.useState)(!1),
        [j, N] = (0, p.useState)(!1),
        [C, O] = (0, p.useState)(!1),
        E = (0, p.useId)(),
        { provisioningPricing: L, approvalSummary: w, requestedResearchMode: M } = h
      f[0] !== h ? ((i = eC(h)), (f[0] = h), (f[1] = i)) : (i = f[1])
      let z = i,
        k = !0 === h.canApproveProvisioning,
        D =
          k &&
          !z &&
          null != L &&
          null != w &&
          null != M &&
          L.requestedResearchMode === M &&
          w.requestedResearchMode === M &&
          null != h.researchTermsUrl &&
          null != h.researchTermsVersion,
        q = D && P && R && j && (!0 !== h.requiresInternalApiAcknowledgement || C) && !_ && !A,
        U =
          L?.pricingStatus === "final" &&
          "rosalind-provisioning-agreement-pricing-v1" === L.pricingVersion &&
          L.separateCharge
      f[2] !== h
        ? ((a = h.provisioningPricing),
          (n =
            a?.separateCharge === !1
              ? eO.statusProvisioningNoSeparateChargeAcknowledgement
              : a?.pricingStatus === "final"
                ? "rosalind-provisioning-agreement-pricing-v1" === a.pricingVersion && a.separateCharge
                  ? eO.statusProvisioningAgreementPricingAcknowledgement
                  : eO.statusProvisioningApprovalFinalRatesConfirmation
                : eO.statusProvisioningApprovalRatesConfirmation),
          (f[2] = h),
          (f[3] = n))
        : (n = f[3])
      let H = n,
        V = `${E}-heading`,
        G = `${E}-heading`,
        B = z ? eO.statusProvisioningApprovalReceivedHeading : eO.statusProvisioningApprovalHeading
      return (
        f[4] !== B ? ((r = (0, s.jsx)(g.A, { ...B })), (f[4] = B), (f[5] = r)) : (r = f[5]),
        f[6] !== G || f[7] !== r
          ? ((o = (0, s.jsx)("h3", { className: "text-lg font-semibold", id: G, children: r })),
            (f[6] = G),
            (f[7] = r),
            (f[8] = o))
          : (o = f[8]),
        f[9] !== z
          ? ((l =
              z &&
              (0, s.jsx)("p", {
                role: "status",
                children: (0, s.jsx)(g.A, { ...eO.statusProvisioningApprovalReceivedDescription }),
              })),
            (f[9] = z),
            (f[10] = l))
          : (l = f[10]),
        f[11] !== k || f[12] !== z || f[13] !== A
          ? ((c =
              !z &&
              !k &&
              (0, s.jsxs)(s.Fragment, {
                children: [
                  (0, s.jsx)("p", {
                    className: "text-sm text-secondary",
                    children: (0, s.jsx)(g.A, { ...eO.statusProvisioningApprovalAdministratorRequired }),
                  }),
                  (0, s.jsx)(m.$, {
                    color: "primary",
                    size: "dialogAction",
                    type: "button",
                    disabled: !0,
                    loading: A,
                    children: (0, s.jsx)(g.A, { ...eO.statusProvisioningApprovalButton }),
                  }),
                ],
              })),
            (f[11] = k),
            (f[12] = z),
            (f[13] = A),
            (f[14] = c))
          : (c = f[14]),
        f[15] !== C ||
        f[16] !== R ||
        f[17] !== j ||
        f[18] !== U ||
        f[19] !== h.organizationId ||
        f[20] !== h.requiresInternalApiAcknowledgement ||
        f[21] !== h.researchTermsUrl ||
        f[22] !== h.researchTermsVersion ||
        f[23] !== k ||
        f[24] !== D ||
        f[25] !== P ||
        f[26] !== z ||
        f[27] !== x ||
        f[28] !== E ||
        f[29] !== b ||
        f[30] !== v ||
        f[31] !== _ ||
        f[32] !== L ||
        f[33] !== H ||
        f[34] !== q ||
        f[35] !== A ||
        f[36] !== M ||
        f[37] !== I ||
        f[38] !== w
          ? ((d =
              !z &&
              k &&
              (0, s.jsxs)(s.Fragment, {
                children: [
                  (0, s.jsx)("p", {
                    className: "text-sm text-secondary",
                    children: (0, s.jsx)(g.A, { ...eO.statusProvisioningApprovalDescription }),
                  }),
                  M &&
                    (0, s.jsx)("p", {
                      className: "text-sm font-medium",
                      children: (0, s.jsx)(ez, { pricing: L, agreementPricing: U }),
                    }),
                  U &&
                    (0, s.jsx)("p", {
                      className: "text-sm text-secondary",
                      children: (0, s.jsx)(g.A, {
                        ...eO.statusProvisioningPricingLinks,
                        values: {
                          chatgptRateCard: (0, s.jsx)(eN.G, {
                            href: "https://help.openai.com/en/articles/11481834-chatgpt-rate-card-business-enterpriseedu-credit-based-pricing",
                            initiator: "external_link",
                            appearance: "primary",
                            children: (0, s.jsx)(g.A, { ...eO.pricingChatgptRateCardLink }),
                          }),
                          apiPricing: (0, s.jsx)(eN.G, {
                            href: "https://developers.openai.com/api/docs/pricing?latest-pricing=standard",
                            initiator: "external_link",
                            appearance: "primary",
                            children: (0, s.jsx)(g.A, { ...eO.pricingApiLink }),
                          }),
                        },
                      }),
                    }),
                  w
                    ? I && (0, s.jsx)(ew, { summary: w })
                    : (0, s.jsxs)("div", {
                        role: "alert",
                        className: "flex flex-col items-start gap-3",
                        children: [
                          (0, s.jsx)("p", {
                            children: (0, s.jsx)(g.A, { ...eO.statusProvisioningApplicationReviewUnavailable }),
                          }),
                          (0, s.jsx)(m.$, {
                            color: "secondary",
                            size: "dialogAction",
                            type: "button",
                            onClick: v,
                            children: (0, s.jsx)(g.A, { ...eO.statusProvisioningApplicationReviewRetry }),
                          }),
                        ],
                      }),
                  (0, s.jsx)("p", {
                    className: "text-sm text-secondary",
                    children: (0, s.jsx)(g.A, {
                      ...eO.statusProvisioningLegalAttestation,
                      values: {
                        servicesAgreement: (0, s.jsx)(eN.G, {
                          href: eE,
                          appearance: "primary",
                          initiator: "external_link",
                          children: (0, s.jsx)(g.A, { ...eO.statusProvisioningServicesAgreementLink }),
                        }),
                      },
                    }),
                  }),
                  (0, s.jsxs)("div", {
                    className: "flex flex-col gap-4",
                    children: [
                      (0, s.jsx)(ex, {
                        id: `${E}-provisioning`,
                        checked: P,
                        disabled: _ || A || !D,
                        onChange: S,
                        title: (0, s.jsx)(g.A, { ...eO.statusProvisioningApprovalConfirmation }),
                      }),
                      (0, s.jsx)(ex, {
                        id: `${E}-pricing`,
                        checked: R,
                        disabled: _ || A || !D,
                        onChange: T,
                        title: (0, s.jsx)(g.A, { ...H }),
                      }),
                      (0, s.jsx)(ex, {
                        id: `${E}-terms`,
                        checked: j,
                        disabled: _ || A || !D,
                        onChange: N,
                        title: (0, s.jsx)(g.A, {
                          ...eO.statusProvisioningResearchTermsAgreement,
                          values: {
                            researchTerms: h.researchTermsUrl
                              ? (0, s.jsx)(eN.G, {
                                  href: h.researchTermsUrl,
                                  appearance: "primary",
                                  initiator: "external_link",
                                  children: (0, s.jsx)(g.A, { ...eO.statusProvisioningResearchTermsLink }),
                                })
                              : (0, s.jsx)(g.A, { ...eO.statusProvisioningResearchTermsLink }),
                            servicesAgreement: (0, s.jsx)(eN.G, {
                              href: eE,
                              appearance: "primary",
                              initiator: "external_link",
                              children: (0, s.jsx)(g.A, { ...eO.statusProvisioningApplicableServicesAgreementLink }),
                            }),
                          },
                        }),
                      }),
                      h.requiresInternalApiAcknowledgement &&
                        (0, s.jsx)(ex, {
                          id: `${E}-internal-api`,
                          checked: C,
                          disabled: _ || A || !D,
                          onChange: O,
                          title: (0, s.jsx)(g.A, {
                            id: "chatgpt.rosalind_access.tracking.approved.internal_api_only.confirmation",
                            defaultMessage:
                              "I acknowledge that API access is for internal organizational use only and must not be offered to external users",
                          }),
                        }),
                    ],
                  }),
                  (0, s.jsx)(m.$, {
                    color: "primary",
                    size: "dialogAction",
                    type: "button",
                    disabled: !q,
                    loading: _ || A,
                    onClick: () => {
                      q &&
                        L &&
                        M &&
                        h.researchTermsVersion &&
                        b({
                          organizationId: h.organizationId,
                          confirmedProvisioning: !0,
                          acceptedPricing: !0,
                          acceptedResearchTerms: !0,
                          pricingVersion: L.pricingVersion,
                          researchTermsVersion: h.researchTermsVersion,
                          requestedResearchMode: M,
                        })
                    },
                    children: (0, s.jsx)(g.A, { ...eO.statusProvisioningApprovalButton }),
                  }),
                  !D &&
                    (0, s.jsx)("p", {
                      role: "status",
                      className: "text-sm text-secondary",
                      children: (0, s.jsx)(g.A, { ...eO.statusProvisioningApprovalUnavailable }),
                    }),
                  x &&
                    (0, s.jsx)("p", {
                      role: "alert",
                      className: "text-sm text-danger",
                      children: (0, s.jsx)(g.A, { ...eO.statusProvisioningApprovalFailed }),
                    }),
                ],
              })),
            (f[15] = C),
            (f[16] = R),
            (f[17] = j),
            (f[18] = U),
            (f[19] = h.organizationId),
            (f[20] = h.requiresInternalApiAcknowledgement),
            (f[21] = h.researchTermsUrl),
            (f[22] = h.researchTermsVersion),
            (f[23] = k),
            (f[24] = D),
            (f[25] = P),
            (f[26] = z),
            (f[27] = x),
            (f[28] = E),
            (f[29] = b),
            (f[30] = v),
            (f[31] = _),
            (f[32] = L),
            (f[33] = H),
            (f[34] = q),
            (f[35] = A),
            (f[36] = M),
            (f[37] = I),
            (f[38] = w),
            (f[39] = d))
          : (d = f[39]),
        f[40] !== c || f[41] !== d || f[42] !== V || f[43] !== o || f[44] !== l
          ? ((u = (0, s.jsxs)("section", {
              className: "flex flex-col gap-4",
              "aria-labelledby": V,
              children: [o, l, c, d],
            })),
            (f[40] = c),
            (f[41] = d),
            (f[42] = V),
            (f[43] = o),
            (f[44] = l),
            (f[45] = u))
          : (u = f[45]),
        u
      )
    }
    function ew(e) {
      let a,
        i,
        n,
        r,
        o,
        l,
        c,
        d,
        u,
        p,
        f,
        m,
        h,
        _,
        A,
        b,
        v,
        y,
        I,
        P = (0, t.c)(51),
        { summary: S } = e,
        R = (0, Z.A)()
      if (P[0] !== R || P[1] !== S.products || P[2] !== S.researchPurpose || P[3] !== S.researchScopes) {
        let e = new Map([
            ["chatgpt-codex", z.chatgptCodex],
            ["internal-api", z.internalApi],
            ["external-api", eO.externalApi],
          ]),
          t = new Map([...e_.map(eM), ["regulated-materials", eO.regulatedMaterials], ["wet-lab", eO.wetLab]])
        ;((d = "flex flex-col gap-3"),
          P[13] === Symbol.for("react.memo_cache_sentinel")
            ? ((u = (0, s.jsx)("h4", {
                className: "text-base font-semibold",
                children: (0, s.jsx)(g.A, { ...eO.applicationDetailsVisualHeading }),
              })),
              (P[13] = u))
            : (u = P[13]),
          (o = "flex flex-col gap-4"))
        let p = S.products.map((a) => (e.has(a) ? R.formatMessage(e.get(a) ?? eO.externalApi) : a))
        ;(P[14] !== p
          ? ((l = (0, s.jsx)(ev, { label: eO.requestedAccess, children: (0, s.jsx)(x.dT, { value: p }) })),
            (P[14] = p),
            (P[15] = l))
          : (l = P[15]),
          P[16] !== S.researchPurpose
            ? ((c = (0, s.jsx)(ev, { label: eO.researchPurposeSummary, children: S.researchPurpose })),
              (P[16] = S.researchPurpose),
              (P[17] = c))
            : (c = P[17]),
          (i = ev),
          (r = eO.summaryScope),
          (a = x.dT),
          (n = S.researchScopes.map((e) => {
            let a = t.get(e)
            return a ? R.formatMessage(a) : e
          })),
          (P[0] = R),
          (P[1] = S.products),
          (P[2] = S.researchPurpose),
          (P[3] = S.researchScopes),
          (P[4] = a),
          (P[5] = i),
          (P[6] = n),
          (P[7] = r),
          (P[8] = o),
          (P[9] = l),
          (P[10] = c),
          (P[11] = d),
          (P[12] = u))
      } else
        ((a = P[4]), (i = P[5]), (n = P[6]), (r = P[7]), (o = P[8]), (l = P[9]), (c = P[10]), (d = P[11]), (u = P[12]))
      return (
        P[18] !== a || P[19] !== n
          ? ((p = (0, s.jsx)(a, { value: n })), (P[18] = a), (P[19] = n), (P[20] = p))
          : (p = P[20]),
        P[21] !== i || P[22] !== r || P[23] !== p
          ? ((f = (0, s.jsx)(i, { label: r, children: p })), (P[21] = i), (P[22] = r), (P[23] = p), (P[24] = f))
          : (f = P[24]),
        P[25] !== R || P[26] !== S.primaryCountry
          ? ((m = R.formatDisplayName(S.primaryCountry, { type: "region" }) ?? S.primaryCountry),
            (P[25] = R),
            (P[26] = S.primaryCountry),
            (P[27] = m))
          : (m = P[27]),
        P[28] !== m
          ? ((h = (0, s.jsx)(ev, { label: eO.summaryPrimaryLocation, children: m })), (P[28] = m), (P[29] = h))
          : (h = P[29]),
        P[30] !== S
          ? ((_ = (0, s.jsx)(ev, { label: eO.summaryAdditionalLocations, children: (0, s.jsx)(ek, { summary: S }) })),
            (P[30] = S),
            (P[31] = _))
          : (_ = P[31]),
        P[32] === Symbol.for("react.memo_cache_sentinel")
          ? ((A = (0, s.jsx)(ev, {
              label: eO.summarySafeguards,
              children: (0, s.jsx)(g.A, { ...eO.safeguardsConfirmed }),
            })),
            (P[32] = A))
          : (A = P[32]),
        P[33] !== R || P[34] !== S.selectedSafeguards
          ? ((b =
              S.selectedSafeguards.length > 0 &&
              (0, s.jsx)(ev, {
                label: eO.safeguardsInPlace,
                children: (0, s.jsx)(x.dT, {
                  value: S.selectedSafeguards.map((e) => {
                    let a = eA.find((a) => {
                      let { id: i } = a
                      return i === e
                    })
                    return a ? R.formatMessage(a.title) : e
                  }),
                }),
              })),
            (P[33] = R),
            (P[34] = S.selectedSafeguards),
            (P[35] = b))
          : (b = P[35]),
        P[36] !== S.otherSafeguardDetails
          ? ((v =
              S.otherSafeguardDetails &&
              (0, s.jsx)(ev, { label: eO.otherSafeguardsSummary, children: S.otherSafeguardDetails })),
            (P[36] = S.otherSafeguardDetails),
            (P[37] = v))
          : (v = P[37]),
        P[38] !== h ||
        P[39] !== _ ||
        P[40] !== b ||
        P[41] !== v ||
        P[42] !== o ||
        P[43] !== l ||
        P[44] !== c ||
        P[45] !== f
          ? ((y = (0, s.jsxs)("dl", { className: o, children: [l, c, f, h, _, A, b, v] })),
            (P[38] = h),
            (P[39] = _),
            (P[40] = b),
            (P[41] = v),
            (P[42] = o),
            (P[43] = l),
            (P[44] = c),
            (P[45] = f),
            (P[46] = y))
          : (y = P[46]),
        P[47] !== y || P[48] !== d || P[49] !== u
          ? ((I = (0, s.jsxs)("section", { className: d, children: [u, y] })),
            (P[47] = y),
            (P[48] = d),
            (P[49] = u),
            (P[50] = I))
          : (I = P[50]),
        I
      )
    }
    function eM(e) {
      let { id: a, title: i } = e
      return [a, i]
    }
    function ez(e) {
      let a,
        i = (0, t.c)(3),
        { pricing: n, agreementPricing: r } = e
      if (r) {
        let e
        return (
          i[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(g.A, { ...eO.statusProvisioningAgreementRates })), (i[0] = e))
            : (e = i[0]),
          e
        )
      }
      if (n?.separateCharge === !1) {
        let e
        return (
          i[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(g.A, { ...eO.statusProvisioningNoSeparateCharge })), (i[1] = e))
            : (e = i[1]),
          e
        )
      }
      return n?.pricingStatus === "final"
        ? n.rateDisplay
        : (i[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((a = (0, s.jsx)(g.A, { ...eO.statusProvisioningApprovalRates })), (i[2] = a))
            : (a = i[2]),
          a)
    }
    function ek(e) {
      let a,
        i,
        n = (0, t.c)(11),
        { summary: r } = e,
        o = (0, Z.A)()
      if ("no" === r.additionalLocations) {
        let e
        return (
          n[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(g.A, { ...eO.none })), (n[0] = e))
            : (e = n[0]),
          e
        )
      }
      if ("unsure" === r.additionalLocations) {
        let e
        return (
          n[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(g.A, { ...eO.additionalLocationsUnconfirmed })), (n[1] = e))
            : (e = n[1]),
          e
        )
      }
      if (n[2] !== o || n[3] !== r.additionalCountries) {
        let e, i
        ;(n[5] !== r.additionalCountries
          ? ((e = r.additionalCountries ?? []), (n[5] = r.additionalCountries), (n[6] = e))
          : (e = n[6]),
          n[7] !== o
            ? ((i = (e) => o.formatDisplayName(e, { type: "region" }) ?? e), (n[7] = o), (n[8] = i))
            : (i = n[8]),
          (a = o.formatList(e.map(i))),
          (n[2] = o),
          (n[3] = r.additionalCountries),
          (n[4] = a))
      } else a = n[4]
      return (
        n[9] !== a
          ? ((i = (0, s.jsx)(g.A, { ...eO.policyReviewRequired, values: { locations: a } })), (n[9] = a), (n[10] = i))
          : (i = n[10]),
        i
      )
    }
    var eD = i("UgNy")
    function eq(e) {
      let a,
        i,
        r,
        o,
        l,
        c,
        d,
        u,
        f,
        h,
        _,
        A,
        x = (0, t.c)(51),
        {
          application: b,
          identity: v,
          disabled: I,
          surface: R,
          onCanceled: T,
          onRefresh: j,
          onPendingChange: N,
          buttonLabel: C,
          buttonColor: O,
        } = e,
        E = void 0 === O ? "dangerOutline" : O,
        L = (0, n.Ul)(y.YV),
        [w, M] = (0, p.useState)(!1)
      ;(x[0] !== b || x[1] !== v
        ? ((a = () =>
            (async function (e, a) {
              let i = W(
                await S.Request.safeRequest("post", "/rosalind/access/applications/{application_reference}/cancel", {
                  parameters: { path: { application_reference: a.bioagentsApplicationReference } },
                  requestBody: { organizationId: a.organizationId },
                  additionalHeaders: { [P.zBc]: e.accountId },
                  expectedIdentity: e,
                  expectedErrorStatuses: [400, 401, 403, 404, 409, 422, 502, 503],
                  retry: !1,
                }),
                a,
              )
              if ("canceled" !== i.state || i.canCancel) throw Error("The cancellation was not confirmed")
              return i
            })(v, b)),
          (x[0] = b),
          (x[1] = v),
          (x[2] = a))
        : (a = x[2]),
        x[3] !== L || x[4] !== N || x[5] !== R
          ? ((i = () => {
              ;(N?.(!0),
                U(
                  L,
                  "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_CANCEL",
                  "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_STARTED",
                  R,
                ))
            }),
            (x[3] = L),
            (x[4] = N),
            (x[5] = R),
            (x[6] = i))
          : (i = x[6]),
        x[7] !== L || x[8] !== R
          ? ((r = () =>
              U(
                L,
                "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_CANCEL",
                "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_FAILED",
                R,
              )),
            (x[7] = L),
            (x[8] = R),
            (x[9] = r))
          : (r = x[9]),
        x[10] !== L || x[11] !== T || x[12] !== R
          ? ((o = (e) => {
              ;(U(
                L,
                "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_CANCEL",
                "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_SUCCEEDED",
                R,
              ),
                T?.(e),
                M(!1))
            }),
            (x[10] = L),
            (x[11] = T),
            (x[12] = R),
            (x[13] = o))
          : (o = x[13]),
        x[14] !== N || x[15] !== j
          ? ((l = () => {
              ;(N?.(!1), j())
            }),
            (x[14] = N),
            (x[15] = j),
            (x[16] = l))
          : (l = x[16]),
        x[17] !== a || x[18] !== i || x[19] !== r || x[20] !== o || x[21] !== l
          ? ((c = { mutationFn: a, retry: !1, onMutate: i, onError: r, onSuccess: o, onSettled: l }),
            (x[17] = a),
            (x[18] = i),
            (x[19] = r),
            (x[20] = o),
            (x[21] = l),
            (x[22] = c))
          : (c = x[22]))
      let z = (0, $.n)(c),
        k = I || z.isPending || z.isSuccess,
        D = (0, p.useRef)(!1)
      x[23] !== b.canCancel || x[24] !== k || x[25] !== z || x[26] !== L || x[27] !== R
        ? ((d = () => {
            !k &&
              b.canCancel &&
              (z.reset(),
              (D.current = !0),
              U(
                L,
                "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_CANCELLATION_CONFIRMATION",
                "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_STARTED",
                R,
              ),
              M(!0))
          }),
          (x[23] = b.canCancel),
          (x[24] = k),
          (x[25] = z),
          (x[26] = L),
          (x[27] = R),
          (x[28] = d))
        : (d = x[28])
      let q = d
      x[29] !== z.isPending || x[30] !== L || x[31] !== R
        ? ((u = () => {
            z.isPending ||
              (D.current &&
                ((D.current = !1),
                U(
                  L,
                  "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_CANCELLATION_CONFIRMATION",
                  "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_CANCELLED",
                  R,
                )),
              M(!1))
          }),
          (x[29] = z.isPending),
          (x[30] = L),
          (x[31] = R),
          (x[32] = u))
        : (u = x[32])
      let H = u
      return (
        x[33] !== b.canCancel || x[34] !== k || x[35] !== E || x[36] !== C || x[37] !== q
          ? ((f =
              (b.canCancel || null != C) &&
              (0, s.jsx)(m.$, {
                color: E,
                size: "dialogAction",
                type: "button",
                disabled: k || !b.canCancel,
                onClick: q,
                children: (0, s.jsx)(g.A, { ...(C ?? eO.cancelApplication) }),
              })),
            (x[33] = b.canCancel),
            (x[34] = k),
            (x[35] = E),
            (x[36] = C),
            (x[37] = q),
            (x[38] = f))
          : (f = x[38]),
        x[39] !== z.isSuccess
          ? ((h =
              z.isSuccess &&
              (0, s.jsx)("p", { role: "status", children: (0, s.jsx)(g.A, { ...eO.cancellationComplete }) })),
            (x[39] = z.isSuccess),
            (x[40] = h))
          : (h = x[40]),
        x[41] !== b.canCancel || x[42] !== k || x[43] !== z || x[44] !== H || x[45] !== w
          ? ((_ =
              w &&
              b.canCancel &&
              (0, s.jsx)(eD.v, {
                pending: z.isPending,
                failed: z.isError,
                disabled: k || !b.canCancel,
                onClose: H,
                onConfirm: () => z.mutate(),
              })),
            (x[41] = b.canCancel),
            (x[42] = k),
            (x[43] = z),
            (x[44] = H),
            (x[45] = w),
            (x[46] = _))
          : (_ = x[46]),
        x[47] !== f || x[48] !== h || x[49] !== _
          ? ((A = (0, s.jsxs)(s.Fragment, { children: [f, h, _] })), (x[47] = f), (x[48] = h), (x[49] = _), (x[50] = A))
          : (A = x[50]),
        A
      )
    }
    function eU(e) {
      let a,
        i,
        n,
        o = (0, t.c)(9),
        { organizationId: l, reapply: c } = e,
        [d] = (0, r.ok)()
      o[0] !== l || o[1] !== c || o[2] !== d
        ? ((a = new URLSearchParams(d)).set("organization_id", l),
          a.delete("organizationId"),
          c && (a.set("reapply", c), a.delete("view_canceled"), a.delete("workspace_handoff")),
          (o[0] = l),
          (o[1] = c),
          (o[2] = d),
          (o[3] = a))
        : (a = o[3])
      let u = `/rosalind/application?${a}`
      return (
        o[4] !== c
          ? ((i = c
              ? (0, s.jsx)(g.A, {
                  id: "chatgpt.rosalind_access.tracking.reapply.button",
                  defaultMessage: "Apply again",
                })
              : (0, s.jsx)(g.A, {
                  id: "chatgpt.rosalind_access.tracking.no_application.upgrade_access.button",
                  defaultMessage: "Apply for access",
                })),
            (o[4] = c),
            (o[5] = i))
          : (i = o[5]),
        o[6] !== u || o[7] !== i
          ? ((n = (0, s.jsx)(m.z, { to: u, color: "secondary", size: "dialogAction", children: i })),
            (o[6] = u),
            (o[7] = i),
            (o[8] = n))
          : (n = o[8]),
        n
      )
    }
    function eH(e) {
      var a
      let i,
        r,
        o,
        l,
        c,
        d,
        u,
        f,
        h,
        _,
        A,
        x,
        b,
        v,
        I,
        R,
        T,
        j,
        N,
        C,
        O,
        E,
        L,
        w,
        M,
        z,
        D,
        q = (0, t.c)(103),
        { surface: H, application: V, organization: G, identity: B, queryKey: F, refreshing: Z, onRefresh: X } = e,
        Q = void 0 === H ? "CHATGPT_WEB_ROSALIND_APPLICATION_SURFACE_STATUS" : H,
        J = (0, Y.jE)(),
        ee = (0, n.Ul)(y.YV),
        [ea, ei] = (0, p.useState)(!1)
      ;(q[0] !== V || q[1] !== B
        ? ((i = (e) =>
            (async function (e, a, i) {
              if (i.organizationId !== a.organizationId) throw Error("The approval belongs to another organization")
              let s = W(
                  await S.Request.safeRequest(
                    "post",
                    "/rosalind/access/applications/{application_reference}/approve-provisioning",
                    {
                      parameters: { path: { application_reference: a.bioagentsApplicationReference } },
                      requestBody: i,
                      additionalHeaders: { [P.zBc]: e.accountId },
                      expectedIdentity: e,
                      expectedErrorStatuses: [400, 401, 403, 404, 409, 422, 502, 503],
                      retry: !1,
                    },
                  ),
                  a,
                ),
                t = s.provisioningApproval
              if (
                "approved" !== s.state ||
                !1 !== s.canApproveProvisioning ||
                (null == s.customerAcceptedAt &&
                  (t?.acceptedResearchTerms !== !0 ||
                    t.pricingVersion !== i.pricingVersion ||
                    t.researchTermsVersion !== i.researchTermsVersion ||
                    t.requestedResearchMode !== i.requestedResearchMode)) ||
                (!0 === s.requiresInternalApiAcknowledgement && t?.acceptedInternalApiOnly !== !0)
              )
                throw Error("The provisioning approval was not confirmed")
              return s
            })(B, V, e)),
          (q[0] = V),
          (q[1] = B),
          (q[2] = i))
        : (i = q[2]),
        q[3] !== ee || q[4] !== Q
          ? ((r = () =>
              U(
                ee,
                "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_APPROVE_PROVISIONING",
                "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_STARTED",
                Q,
              )),
            (o = () =>
              U(
                ee,
                "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_APPROVE_PROVISIONING",
                "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_FAILED",
                Q,
              )),
            (q[3] = ee),
            (q[4] = Q),
            (q[5] = r),
            (q[6] = o))
          : ((r = q[5]), (o = q[6])),
        q[7] !== ee || q[8] !== J || q[9] !== F || q[10] !== Q
          ? ((l = (e) => {
              ;(U(
                ee,
                "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_APPROVE_PROVISIONING",
                "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_SUCCEEDED",
                Q,
              ),
                J.setQueryData(F, e))
            }),
            (q[7] = ee),
            (q[8] = J),
            (q[9] = F),
            (q[10] = Q),
            (q[11] = l))
          : (l = q[11]),
        q[12] !== X || q[13] !== i || q[14] !== r || q[15] !== o || q[16] !== l
          ? ((c = { mutationFn: i, retry: !1, onMutate: r, onError: o, onSuccess: l, onSettled: X }),
            (q[12] = X),
            (q[13] = i),
            (q[14] = r),
            (q[15] = o),
            (q[16] = l),
            (q[17] = c))
          : (c = q[17]))
      let es = (0, $.n)(c)
      q[18] !== V
        ? ((d =
            "action_required" === (a = V).state && "applicant" !== a.actionOwner
              ? { headline: eO.statusInProgressHeadline, description: eO.statusInProgressDescription }
              : {
                  submitted: { headline: eO.statusSubmittedHeadline, description: eO.statusSubmittedDescription },
                  in_progress: { headline: eO.statusInProgressHeadline, description: eO.statusInProgressDescription },
                  action_required: {
                    headline: eO.statusActionRequiredHeadline,
                    description: eO.statusActionRequiredDescription,
                  },
                  approved: { headline: eO.statusApprovedHeadline, description: eO.statusApprovedDescription },
                  access_granted: {
                    headline: eO.statusAccessGrantedHeadline,
                    description: eO.statusAccessGrantedDescription,
                  },
                  denied: { headline: eO.statusDeniedHeadline, description: eO.statusDeniedDescription },
                  revoked: { headline: eO.statusRevokedHeadline, description: eO.statusRevokedDescription },
                  canceled: { headline: eO.statusCanceledHeadline, description: eO.statusCanceledDescription },
                }[a.state]),
          (q[18] = V),
          (q[19] = d))
        : (d = q[19])
      let et = d
      q[20] !== V ? ((u = ej(V)), (q[20] = V), (q[21] = u)) : (u = q[21])
      let en = u,
        er = Z || ea || es.isPending
      ;(q[22] !== J || q[23] !== F
        ? ((f = (e) => {
            J.setQueryData(F, e)
          }),
          (q[22] = J),
          (q[23] = F),
          (q[24] = f))
        : (f = q[24]),
        q[25] !== V || q[26] !== B || q[27] !== X || q[28] !== Q || q[29] !== f
          ? ((h = { application: V, identity: B, surface: Q, onCanceled: f, onRefresh: X, onPendingChange: ei }),
            (q[25] = V),
            (q[26] = B),
            (q[27] = X),
            (q[28] = Q),
            (q[29] = f),
            (q[30] = h))
          : (h = q[30]))
      let eo = h,
        el = V.applicationSummary ?? V.approvalSummary
      if (
        (q[31] !== en || q[32] !== V.requiredAction || q[33] !== er || q[34] !== eo || q[35] !== G || q[36] !== Q
          ? ((_ =
              en &&
              (0, s.jsxs)("section", {
                className: "flex flex-col items-start gap-3",
                children: [
                  (0, s.jsx)("h3", { className: "text-lg font-semibold", children: (0, s.jsx)(g.A, { ...en.title }) }),
                  (0, s.jsx)("p", {
                    className: "text-sm text-secondary",
                    children: (0, s.jsx)(g.A, { ...en.description, values: en.descriptionValues }),
                  }),
                  en.buttonLabel &&
                    (en.href
                      ? "CHATGPT_WEB_ROSALIND_APPLICATION_SURFACE_FORM" !== Q &&
                        (0, s.jsx)(eU, { organizationId: G.id })
                      : (0, s.jsx)(eq, {
                          ...eo,
                          buttonLabel: en.buttonLabel,
                          buttonColor: "secondary",
                          disabled: er || "sign_enterprise_zdr_agreement" === V.requiredAction,
                        })),
                ],
              })),
            (q[31] = en),
            (q[32] = V.requiredAction),
            (q[33] = er),
            (q[34] = eo),
            (q[35] = G),
            (q[36] = Q),
            (q[37] = _))
          : (_ = q[37]),
        q[38] !== V || q[39] !== es || q[40] !== er || q[41] !== X)
      )
        ((A =
          "approved" === V.state &&
          (0, s.jsx)(
            eL,
            {
              application: V,
              showApplicationSummary: !1,
              pending: es.isPending,
              refreshing: er,
              error: es.isError,
              onApprove: (e) => es.mutate(e),
              onRetry: X,
            },
            JSON.stringify([
              V.bioagentsApplicationReference,
              V.canApproveProvisioning,
              V.requestedResearchMode,
              V.provisioningPricing,
              V.researchTermsVersion,
              V.researchTermsUrl,
              V.approvalSummary,
              V.requiresInternalApiAcknowledgement,
            ]),
          )),
          (q[38] = V),
          (q[39] = es),
          (q[40] = er),
          (q[41] = X),
          (q[42] = A))
      else A = q[42]
      ;(q[43] !== V.activeTier || q[44] !== V.bioagentsApplicationReference || q[45] !== V.state || q[46] !== el
        ? ((x =
            (null == el || ("access_granted" === V.state && V.activeTier)) &&
            (0, s.jsxs)("dl", {
              className: "flex flex-col gap-4",
              children: [
                null == el &&
                  (0, s.jsx)(ev, { label: eO.confirmationReferenceLabel, children: V.bioagentsApplicationReference }),
                "access_granted" === V.state &&
                  V.activeTier &&
                  (0, s.jsxs)("div", {
                    className: "flex flex-col gap-1 text-sm",
                    children: [
                      (0, s.jsx)("dt", {
                        className: "text-secondary",
                        children: (0, s.jsx)(g.A, {
                          id: "chatgpt.rosalind_access.tracking.current_tier.label",
                          defaultMessage: "Current tier",
                        }),
                      }),
                      (0, s.jsx)("dd", {
                        children:
                          "discovery" === V.activeTier
                            ? (0, s.jsx)(g.A, {
                                id: "chatgpt.rosalind_access.tracking.current_tier.discovery",
                                defaultMessage: "Rosalind Discovery",
                              })
                            : (0, s.jsx)(g.A, {
                                id: "chatgpt.rosalind_access.tracking.current_tier.research",
                                defaultMessage: "Rosalind Research",
                              }),
                      }),
                    ],
                  }),
              ],
            })),
          (q[43] = V.activeTier),
          (q[44] = V.bioagentsApplicationReference),
          (q[45] = V.state),
          (q[46] = el),
          (q[47] = x))
        : (x = q[47]),
        q[48] !== V.state
          ? ((b =
              ["submitted", "in_progress", "action_required", "approved"].includes(V.state) &&
              (0, s.jsxs)("p", {
                className: "flex items-center gap-2 text-xs text-secondary",
                children: [(0, s.jsx)(K.$Rp, {}), (0, s.jsx)(g.A, { ...k.noAccess })],
              })),
            (q[48] = V.state),
            (q[49] = b))
          : (b = q[49]),
        q[50] !== ee || q[51] !== X || q[52] !== Q
          ? ((v = () => {
              ;(U(
                ee,
                "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_RETRY_STATUS",
                "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_STARTED",
                Q,
              ),
                X())
            }),
            (q[50] = ee),
            (q[51] = X),
            (q[52] = Q),
            (q[53] = v))
          : (v = q[53]),
        q[54] === Symbol.for("react.memo_cache_sentinel")
          ? ((I = (0, s.jsx)(g.A, { ...k.refresh })), (R = (0, s.jsx)(K.Imh, {})), (q[54] = I), (q[55] = R))
          : ((I = q[54]), (R = q[55])),
        q[56] !== er || q[57] !== v
          ? ((T = (0, s.jsxs)(m.$, {
              color: "secondary",
              size: "dialogAction",
              type: "button",
              disabled: er,
              onClick: v,
              children: [I, R],
            })),
            (q[56] = er),
            (q[57] = v),
            (q[58] = T))
          : (T = q[58]),
        q[59] !== V.state || q[60] !== er || q[61] !== eo || q[62] !== Q
          ? ((j =
              ("CHATGPT_WEB_ROSALIND_APPLICATION_SURFACE_FORM" !== Q ||
                ["submitted", "in_progress", "action_required"].includes(V.state)) &&
              (0, s.jsx)(eq, { ...eo, disabled: er })),
            (q[59] = V.state),
            (q[60] = er),
            (q[61] = eo),
            (q[62] = Q),
            (q[63] = j))
          : (j = q[63]),
        q[64] !== V.bioagentsApplicationReference || q[65] !== V.state || q[66] !== G
          ? ((N =
              "canceled" === V.state &&
              (0, s.jsx)(eU, { organizationId: G.id, reapply: V.bioagentsApplicationReference })),
            (q[64] = V.bioagentsApplicationReference),
            (q[65] = V.state),
            (q[66] = G),
            (q[67] = N))
          : (N = q[67]),
        q[68] !== T || q[69] !== j || q[70] !== N
          ? ((C = (0, s.jsxs)("div", { className: "flex flex-wrap items-center gap-3", children: [T, j, N] })),
            (q[68] = T),
            (q[69] = j),
            (q[70] = N),
            (q[71] = C))
          : (C = q[71]),
        q[72] !== _ || q[73] !== A || q[74] !== x || q[75] !== b || q[76] !== C
          ? ((O = (0, s.jsxs)("div", { className: "flex w-full flex-col gap-4", children: [_, A, x, b, C] })),
            (q[72] = _),
            (q[73] = A),
            (q[74] = x),
            (q[75] = b),
            (q[76] = C),
            (q[77] = O))
          : (O = q[77]))
      let ec = O
      if (null != el) {
        let e, a
        return (
          q[78] !== V.state || q[79] !== et
            ? ((e =
                ["denied", "revoked", "canceled", "access_granted"].includes(V.state) &&
                (0, s.jsxs)("section", {
                  className: "flex flex-col gap-2",
                  children: [
                    (0, s.jsx)("h2", {
                      className: "text-lg font-semibold",
                      children: (0, s.jsx)(g.A, { ...et.headline }),
                    }),
                    (0, s.jsx)("p", {
                      className: "text-sm text-secondary",
                      children: (0, s.jsx)(g.A, { ...et.description }),
                    }),
                  ],
                })),
              (q[78] = V.state),
              (q[79] = et),
              (q[80] = e))
            : (e = q[80]),
          q[81] !== V || q[82] !== ec || q[83] !== G || q[84] !== el || q[85] !== e
            ? ((a = (0, s.jsx)(eS, {
                application: V,
                answers: el,
                organization: G,
                applicantName: V.applicantName,
                applicantEmail: V.applicantEmail,
                footer: ec,
                children: e,
              })),
              (q[81] = V),
              (q[82] = ec),
              (q[83] = G),
              (q[84] = el),
              (q[85] = e),
              (q[86] = a))
            : (a = q[86]),
          a
        )
      }
      return (
        q[87] !== G.name
          ? ((E = (0, s.jsx)("p", { className: "text-sm font-medium", children: G.name })),
            (q[87] = G.name),
            (q[88] = E))
          : (E = q[88]),
        q[89] !== et.headline
          ? ((L = (0, s.jsx)("h2", {
              className: "text-xl font-semibold",
              children: (0, s.jsx)(g.A, { ...et.headline }),
            })),
            (q[89] = et.headline),
            (q[90] = L))
          : (L = q[90]),
        q[91] !== et.description
          ? ((w = (0, s.jsx)("p", {
              className: "text-sm text-secondary",
              children: (0, s.jsx)(g.A, { ...et.description }),
            })),
            (q[91] = et.description),
            (q[92] = w))
          : (w = q[92]),
        q[93] !== E || q[94] !== L || q[95] !== w
          ? ((M = (0, s.jsxs)("header", { className: "flex flex-col gap-2", children: [E, L, w] })),
            (q[93] = E),
            (q[94] = L),
            (q[95] = w),
            (q[96] = M))
          : (M = q[96]),
        q[97] !== V ? ((z = (0, s.jsx)(eV, { application: V })), (q[97] = V), (q[98] = z)) : (z = q[98]),
        q[99] !== ec || q[100] !== M || q[101] !== z
          ? ((D = (0, s.jsxs)("article", { className: "flex flex-col gap-6", children: [M, z, ec] })),
            (q[99] = ec),
            (q[100] = M),
            (q[101] = z),
            (q[102] = D))
          : (D = q[102]),
        D
      )
    }
    function eV(e) {
      let a,
        i,
        n,
        r = (0, t.c)(9),
        { application: o } = e
      r[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((a = {
            submitted: 0,
            in_progress: 1,
            action_required: 1,
            approved: 2,
            access_granted: 3,
            denied: 2,
            revoked: 3,
            canceled: 0,
          }),
          (r[0] = a))
        : (a = r[0])
      let l = a[o.state],
        c = eO.decisionStage
      "denied" === o.state ? (c = eO.deniedStatus) : "approved" !== o.state || eC(o) || (c = eO.actionRequiredStatus)
      let d = "canceled" === o.state ? eO.canceledStatus : eO.submittedStatus,
        u =
          "action_required" === o.state && "applicant" === o.actionOwner
            ? eO.actionRequiredStatus
            : eO.statusInReviewBadge,
        p = "revoked" === o.state ? eO.accessRevokedStatus : eO.accessGrantedStatus
      r[1] !== c || r[2] !== d || r[3] !== u || r[4] !== p
        ? ((i = [d, u, c, p]), (r[1] = c), (r[2] = d), (r[3] = u), (r[4] = p), (r[5] = i))
        : (i = r[5])
      let f = i
      return (
        r[6] !== f || r[7] !== l
          ? ((n = (0, s.jsx)("ol", {
              className: "flex flex-wrap gap-4 text-sm select-none",
              children: f.map((e, a) =>
                (0, s.jsx)(
                  "li",
                  {
                    "aria-current": a === l ? "step" : void 0,
                    className: a === l ? "font-medium" : "text-secondary",
                    children: (0, s.jsx)(g.A, { ...e }),
                  },
                  e.id,
                ),
              ),
            })),
            (r[6] = f),
            (r[7] = l),
            (r[8] = n))
          : (n = r[8]),
        n
      )
    }
    var eG = i("zLIa")
    let eB = (0, x.YK)({
      heading: { id: "chatgpt.rosalind_access.upgrade.heading", defaultMessage: "Request Rosalind Research" },
      description: {
        id: "chatgpt.rosalind_access.upgrade.eligibility.description",
        defaultMessage: "The upgrade form will request more information for further review.",
      },
      label: {
        id: "chatgpt.rosalind_access.upgrade.details.label",
        defaultMessage: "Why do you need Rosalind Research?",
      },
      help: {
        id: "chatgpt.rosalind_access.upgrade.details.help_text",
        defaultMessage:
          "Describe your use case and include 1\u20132 example prompts or tasks. If you have used Rosalind Discovery, explain any limitations you encountered.",
      },
      accessUnchanged: {
        id: "chatgpt.rosalind_access.upgrade.privacy.help_text",
        defaultMessage: "This request does not change your current access or your privacy and data-retention choices.",
      },
      submitting: {
        id: "chatgpt.rosalind_access.upgrade.submit.pending_label",
        defaultMessage: "Submitting request\u2026",
      },
      submit: { id: "chatgpt.rosalind_access.upgrade.submit.label", defaultMessage: "Submit upgrade request" },
      pending: {
        id: "chatgpt.rosalind_access.upgrade.status.pending",
        defaultMessage: "Your Rosalind Research request is under review. You can continue using Rosalind Discovery.",
      },
      approved: {
        id: "chatgpt.rosalind_access.upgrade.status.approved",
        defaultMessage:
          "Your Rosalind Research request is approved and awaiting activation. Your current access is still Rosalind Discovery.",
      },
      declined: {
        id: "chatgpt.rosalind_access.upgrade.status.declined",
        defaultMessage:
          "Your Rosalind Research request was not approved. Your current access is still Rosalind Discovery.",
      },
      currentAccess: {
        id: "chatgpt.rosalind_access.customer.upgrade.current_access",
        defaultMessage: "Current access: Rosalind Discovery",
      },
      privacy: {
        id: "chatgpt.rosalind_access.research.purpose.privacy.help_text",
        defaultMessage:
          "Do not include patient data, personal information, personnel records, genomic sequences, laboratory protocols, or confidential materials.",
      },
      failed: {
        id: "chatgpt.rosalind_access.customer.upgrade.failed",
        defaultMessage: "We couldn\u2019t confirm your request. Refresh status or try submitting again.",
      },
    })
    function eW(e) {
      let a,
        i,
        n,
        r,
        o,
        l,
        c,
        d,
        u,
        f,
        h,
        _,
        A = (0, t.c)(32),
        { application: x, identity: b, queryKey: v, refreshing: y, onRefresh: R } = e,
        T = (0, p.useId)(),
        [j, N] = (0, p.useState)(""),
        C = (0, p.useRef)(null),
        O = (0, p.useRef)(!1),
        E = (0, Y.jE)()
      ;(A[0] !== x || A[1] !== b
        ? ((a = (e) => (
            null == C.current && (C.current = crypto.randomUUID()),
            (async function (e, a, i, s) {
              let t = W(
                await S.Request.safeRequest(
                  "post",
                  "/rosalind/access/applications/{application_reference}/research-upgrades",
                  {
                    parameters: {
                      path: { application_reference: a.bioagentsApplicationReference },
                      header: { "Idempotency-Key": s },
                    },
                    requestBody: { organizationId: a.organizationId, details: i },
                    additionalHeaders: { [P.zBc]: e.accountId, "Idempotency-Key": s },
                    expectedIdentity: e,
                    expectedErrorStatuses: [400, 401, 403, 404, 409, 422, 502, 503],
                    retry: !1,
                  },
                ),
                a,
              )
              if (null == t.researchUpgrade || "access_granted" !== t.state || "discovery" !== t.activeTier)
                throw Error("The Research upgrade request was not confirmed")
              return t
            })(b, x, e, C.current)
          )),
          (A[0] = x),
          (A[1] = b),
          (A[2] = a))
        : (a = A[2]),
        A[3] !== E || A[4] !== v
          ? ((i = (e) => {
              ;(E.setQueryData(v, e), N(""))
            }),
            (A[3] = E),
            (A[4] = v),
            (A[5] = i))
          : (i = A[5]),
        A[6] !== R
          ? ((n = () => {
              ;((O.current = !1), R())
            }),
            (A[6] = R),
            (A[7] = n))
          : (n = A[7]),
        A[8] !== a || A[9] !== i || A[10] !== n
          ? ((r = { mutationFn: a, retry: !1, onSuccess: i, onSettled: n, gcTime: 0 }),
            (A[8] = a),
            (A[9] = i),
            (A[10] = n),
            (A[11] = r))
          : (r = A[11]))
      let L = (0, $.n)(r),
        w = x.researchUpgrade ?? L.data?.researchUpgrade
      if ("access_granted" !== x.state || "discovery" !== x.activeTier || (!x.canRequestResearchUpgrade && null == w))
        return null
      A[12] !== j
        ? ((o = j.trim().length >= I.XO.researchPurpose.min && j.length <= I.XO.researchPurpose.max),
          (A[12] = j),
          (A[13] = o))
        : (o = A[13])
      let M = o,
        z = `${T}-heading`,
        k = `${T}-heading`
      return (
        A[14] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, s.jsx)(g.A, { ...eB.heading })), (A[14] = l))
          : (l = A[14]),
        A[15] !== k
          ? ((c = (0, s.jsx)("h3", { id: k, className: "text-lg font-semibold", children: l })),
            (A[15] = k),
            (A[16] = c))
          : (c = A[16]),
        A[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, s.jsx)("p", {
              className: "text-sm text-secondary",
              children: (0, s.jsx)(g.A, { ...eB.description }),
            })),
            (A[17] = d))
          : (d = A[17]),
        A[18] !== c
          ? ((u = (0, s.jsxs)("div", { className: "flex flex-col gap-2", children: [c, d] })), (A[18] = c), (A[19] = u))
          : (u = A[19]),
        A[20] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, s.jsx)("p", { className: "text-sm", children: (0, s.jsx)(g.A, { ...eB.currentAccess }) })),
            (A[20] = f))
          : (f = A[20]),
        A[21] !== j || A[22] !== T || A[23] !== L || A[24] !== y || A[25] !== w || A[26] !== M
          ? ((h = w
              ? (0, s.jsx)("p", {
                  role: "status",
                  className: "text-sm text-secondary",
                  children: (0, s.jsx)(g.A, { ...eB[w.status] }),
                })
              : (0, s.jsxs)("form", {
                  className: "flex flex-col items-start gap-4",
                  "aria-busy": L.isPending,
                  onSubmit: (e) => {
                    ;(e.preventDefault(), !M || y || O.current || null != w || ((O.current = !0), L.mutate(j.trim())))
                  },
                  children: [
                    (0, s.jsxs)("div", {
                      className: "flex w-full flex-col gap-2",
                      children: [
                        (0, s.jsx)("label", {
                          htmlFor: `${T}-details`,
                          className: "text-sm font-medium",
                          children: (0, s.jsx)(g.A, { ...eB.label }),
                        }),
                        (0, s.jsx)("p", {
                          id: `${T}-help`,
                          className: "text-sm text-secondary",
                          children: (0, s.jsx)(g.A, { ...eB.help }),
                        }),
                        (0, s.jsx)(eG.TM, {
                          id: `${T}-details`,
                          "aria-describedby": `${T}-help ${T}-privacy${L.isError ? ` ${T}-error` : ""}`,
                          maxLength: I.XO.researchPurpose.max,
                          minLength: I.XO.researchPurpose.min,
                          required: !0,
                          rows: 5,
                          readOnly: L.isPending,
                          value: j,
                          onChange: (e) => N(e.target.value),
                        }),
                        (0, s.jsx)("p", {
                          id: `${T}-privacy`,
                          className: "text-sm text-secondary",
                          children: (0, s.jsx)(g.A, { ...eB.privacy }),
                        }),
                        L.isError &&
                          (0, s.jsx)("p", {
                            id: `${T}-error`,
                            role: "alert",
                            className: "text-sm text-danger",
                            children: (0, s.jsx)(g.A, { ...eB.failed }),
                          }),
                      ],
                    }),
                    (0, s.jsx)("p", {
                      className: "text-sm text-secondary",
                      children: (0, s.jsx)(g.A, { ...eB.accessUnchanged }),
                    }),
                    (0, s.jsx)(m.$, {
                      type: "submit",
                      color: "primary",
                      size: "dialogAction",
                      disabled: !M || y || L.isPending,
                      loading: L.isPending,
                      children: (0, s.jsx)(g.A, { ...(L.isPending ? eB.submitting : eB.submit) }),
                    }),
                  ],
                })),
            (A[21] = j),
            (A[22] = T),
            (A[23] = L),
            (A[24] = y),
            (A[25] = w),
            (A[26] = M),
            (A[27] = h))
          : (h = A[27]),
        A[28] !== u || A[29] !== h || A[30] !== z
          ? ((_ = (0, s.jsxs)("section", {
              className: "flex flex-col gap-4",
              "aria-labelledby": z,
              children: [u, f, h],
            })),
            (A[28] = u),
            (A[29] = h),
            (A[30] = z),
            (A[31] = _))
          : (_ = A[31]),
        _
      )
    }
    function eF(e) {
      let a,
        i,
        s = (0, t.c)(4),
        { view: r } = e,
        o = (0, n.Ul)(y.YV),
        l = (0, p.useRef)(null)
      return (
        s[0] !== o || s[1] !== r
          ? ((a = () => {
              o !== y.Cg && l.current !== r && ((l.current = r), o.logProductEvent(q.Si, { view: r }))
            }),
            (i = [o, r]),
            (s[0] = o),
            (s[1] = r),
            (s[2] = a),
            (s[3] = i))
          : ((a = s[2]), (i = s[3])),
        (0, p.useEffect)(a, i),
        null
      )
    }
    var eY = i("SPnB")
    i("X1mr")
    var e$ = i("ReGc"),
      eK = i("WuIC")
    function eZ(e) {
      let a,
        i,
        r = (0, t.c)(9),
        { application: l } = e,
        c = (0, o.As)(),
        d = (0, n.Ul)(eY.o8),
        { data: u, isError: p, isPending: g } = (0, n._U)(f.sE, c.accountId),
        m = (0, n.Ul)(e$.a)
      if (d !== c.userId || p || g || null == u || ("approved" !== l.state && "access_granted" !== l.state)) return null
      if (r[0] !== l || r[1] !== u.account_ordering || r[2] !== u.accounts) {
        for (let e of ((a = []), u.account_ordering)) {
          let i = u.accounts[e]?.account
          null != i &&
            i.organization_id === l.organizationId &&
            null != i.account_id &&
            /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(i.account_id) &&
            "workspace" === i.structure &&
            !i.is_deactivated &&
            ["account-owner", "account-admin", "standard-user"].includes(i.account_user_role ?? "") &&
            "k12" !== i.plan_type &&
            (0, A.uz)(i.plan_type) &&
            a.push({
              workspaceId: i.account_id,
              workspaceName: i.name?.trim() || i.account_id,
              canConfigure: "account-owner" === i.account_user_role || "account-admin" === i.account_user_role,
            })
        }
        ;((r[0] = l), (r[1] = u.account_ordering), (r[2] = u.accounts), (r[3] = a))
      } else a = r[3]
      if (!a.some((e) => e.workspaceId === c.accountId)) return null
      let h = null
      if ((m?.data != null && (h = null != m.data.chatGptDesktopAuthOrigin), null == h)) return null
      let _ = "access_granted" === l.state,
        x = h ? "https://admin.api.openai.org" : "https://admin.openai.com"
      return (
        r[4] !== c.email || r[5] !== _ || r[6] !== x || r[7] !== a
          ? ((i = (0, s.jsx)(eX, { workspaces: a, accessGranted: _, portalOrigin: x, email: c.email })),
            (r[4] = c.email),
            (r[5] = _),
            (r[6] = x),
            (r[7] = a),
            (r[8] = i))
          : (i = r[8]),
        i
      )
    }
    function eX(e) {
      let a,
        i,
        n,
        r,
        o,
        l = (0, t.c)(15),
        { workspaces: c, accessGranted: d, portalOrigin: u, email: p } = e
      if (0 === c.length) return null
      if (
        (l[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, s.jsx)("h3", {
              className: "text-lg font-semibold",
              children: (0, s.jsx)(g.A, {
                id: "chatgpt.rosalind_access.tracking.workspace_model_settings.heading",
                defaultMessage: "Configure workspace model access",
              }),
            })),
            (l[0] = a))
          : (a = l[0]),
        l[1] !== d
          ? ((i = (0, s.jsx)("p", {
              className: "text-sm text-secondary",
              children: d
                ? (0, s.jsx)(g.A, {
                    id: "chatgpt.rosalind_access.tracking.workspace_model_settings.active.description",
                    defaultMessage:
                      "Your organization\u2019s GPT-Rosalind access is active. Workspace owners and admins can turn on GPT-Rosalind by configuring user access in Admin Console",
                  })
                : (0, s.jsx)(g.A, {
                    id: "chatgpt.rosalind_access.tracking.workspace_model_settings.acceptance_required.description",
                    defaultMessage:
                      "Activation can take a few minutes. Workspace owners and admins can turn on GPT-Rosalind by configuring user access in Admin Console",
                  }),
            })),
            (l[1] = d),
            (l[2] = i))
          : (i = l[2]),
        l[3] !== p || l[4] !== u || l[5] !== c)
      ) {
        let e
        ;(l[7] !== p || l[8] !== u
          ? ((e = (e) => {
              let a = new URL(`/workspace/${encodeURIComponent(e.workspaceId)}/models?tab=workspace`, u)
              return (
                a.searchParams.set("redirectfrom", "chatgpt"),
                p && a.searchParams.set("login_hint", p),
                (0, eK.m)(a),
                (0, s.jsx)(
                  eN.G,
                  {
                    href: a.href,
                    initiator: "external_link",
                    appearance: "button",
                    underline: "none",
                    children: (0, s.jsx)(g.A, {
                      id: "chatgpt.rosalind_access.tracking.workspace_model_settings.configure.button",
                      defaultMessage: "Configure {workspaceName}",
                      values: { workspaceName: e.workspaceName },
                    }),
                  },
                  e.workspaceId,
                )
              )
            }),
            (l[7] = p),
            (l[8] = u),
            (l[9] = e))
          : (e = l[9]),
          (n = c.filter(eQ).map(e)),
          (l[3] = p),
          (l[4] = u),
          (l[5] = c),
          (l[6] = n))
      } else n = l[6]
      return (
        l[10] !== n
          ? ((r = (0, s.jsx)("div", { className: "flex flex-wrap gap-2", children: n })), (l[10] = n), (l[11] = r))
          : (r = l[11]),
        l[12] !== i || l[13] !== r
          ? ((o = (0, s.jsxs)("section", { className: "flex flex-col items-start gap-3", children: [a, i, r] })),
            (l[12] = i),
            (l[13] = r),
            (l[14] = o))
          : (o = l[14]),
        o
      )
    }
    function eQ(e) {
      let { canConfigure: a } = e
      return a
    }
    let eJ = b.Ikc({
      bioagentsApplicationReference: b.YjP().regex(/^[0-9a-f]{64}$/),
      submittedAt: v.w$({ offset: !0 }),
      state: G.optional().catch(void 0),
    })
    function e0(e) {
      let a,
        i,
        n,
        r,
        o,
        l,
        c,
        d,
        p,
        f,
        m = (0, t.c)(56),
        {
          surface: h,
          identity: _,
          organization: A,
          target: b,
          canRequestResearchUpgrade: v,
          contextRefreshing: y,
          refreshContext: I,
        } = e
      m[0] !== _.accountId || m[1] !== _.userId || m[2] !== b.bioagentsApplicationReference || m[3] !== b.organizationId
        ? ((a = ["rosalind-customer-status", _.userId, _.accountId, b.organizationId, b.bioagentsApplicationReference]),
          (m[0] = _.accountId),
          (m[1] = _.userId),
          (m[2] = b.bioagentsApplicationReference),
          (m[3] = b.organizationId),
          (m[4] = a))
        : (a = m[4])
      let P = a
      ;(m[5] !== _ || m[6] !== b
        ? ((i = (e) => {
            let { signal: a } = e
            return F(_, b, a)
          }),
          (m[5] = _),
          (m[6] = b),
          (m[7] = i))
        : (i = m[7]),
        m[8] !== P || m[9] !== i
          ? ((n = { queryKey: P, queryFn: i, retry: !1, staleTime: 0, refetchOnWindowFocus: !0 }),
            (m[8] = P),
            (m[9] = i),
            (m[10] = n))
          : (n = m[10]))
      let { data: S, error: R, isPending: T, isError: j, isFetching: N, refetch: C } = (0, u.I)(n)
      if (T) {
        let e
        return (
          m[11] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, s.jsx)(e1, {})), (m[11] = e)) : (e = m[11]),
          e
        )
      }
      if (
        m[12] !== R ||
        m[13] !== b.bioagentsApplicationReference ||
        m[14] !== b.customerAcceptedAt ||
        m[15] !== b.state
      ) {
        r = Symbol.for("react.early_return_sentinel")
        e: {
          let e = M(R)
          if (e?.status === 403 && "application_details_restricted" === e.body.code) {
            let a,
              i,
              t = e.body.applicantEmail,
              n = eJ.safeParse(e.body),
              o =
                "string" == typeof t && "" !== t.trim()
                  ? (0, s.jsx)(g.A, {
                      id: "rosalind.application.contactSubmitter",
                      defaultMessage:
                        "{email} has already submitted an application for your organization. Please contact them for more details.",
                      values: { email: t },
                    })
                  : (0, s.jsx)(g.A, {
                      id: "rosalind.application.contactAdministrator",
                      defaultMessage:
                        "An application has already been submitted for your organization. Please contact your organization administrator for more details.",
                    })
            m[17] !== o ? ((a = (0, s.jsx)("p", { children: o })), (m[17] = o), (m[18] = a)) : (a = m[18])
            let l =
              n.success &&
              n.data.bioagentsApplicationReference === b.bioagentsApplicationReference &&
              (0, s.jsxs)("dl", {
                className: "flex flex-col gap-3 text-sm",
                children: [
                  n.data.state &&
                    (0, s.jsxs)("div", {
                      children: [
                        (0, s.jsx)("dt", {
                          className: "text-secondary",
                          children: (0, s.jsx)(g.A, {
                            id: "rosalind.application.memberStatus",
                            defaultMessage: "Application status",
                          }),
                        }),
                        (0, s.jsx)("dd", {
                          children:
                            "approved" === n.data.state && "approved" === b.state && null == b.customerAcceptedAt
                              ? (0, s.jsx)(g.A, {
                                  id: "rosalind.application.memberStatusPendingAdminApproval",
                                  defaultMessage: "Approved, pending admin approval",
                                })
                              : (0, s.jsx)(g.A, { ...D[n.data.state] }),
                        }),
                      ],
                    }),
                  (0, s.jsxs)("div", {
                    children: [
                      (0, s.jsx)("dt", {
                        className: "text-secondary",
                        children: (0, s.jsx)(g.A, {
                          id: "rosalind.application.memberApplicationId",
                          defaultMessage: "Application ID",
                        }),
                      }),
                      (0, s.jsx)("dd", {
                        className: "font-mono break-all select-text",
                        children: n.data.bioagentsApplicationReference,
                      }),
                    ],
                  }),
                  (0, s.jsxs)("div", {
                    children: [
                      (0, s.jsx)("dt", {
                        className: "text-secondary",
                        children: (0, s.jsx)(g.A, {
                          id: "rosalind.application.memberSubmittedAt",
                          defaultMessage: "Submitted",
                        }),
                      }),
                      (0, s.jsx)("dd", {
                        children: (0, s.jsx)("time", {
                          dateTime: n.data.submittedAt,
                          children: (0, s.jsx)(x.XU, {
                            value: n.data.submittedAt,
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                            hour: "numeric",
                            minute: "2-digit",
                            timeZoneName: "short",
                          }),
                        }),
                      }),
                    ],
                  }),
                ],
              })
            ;(m[19] !== a || m[20] !== l
              ? ((i = (0, s.jsxs)("div", { className: "flex flex-col gap-4", children: [a, l] })),
                (m[19] = a),
                (m[20] = l),
                (m[21] = i))
              : (i = m[21]),
              (r = i))
            break e
          }
        }
        ;((m[12] = R),
          (m[13] = b.bioagentsApplicationReference),
          (m[14] = b.customerAcceptedAt),
          (m[15] = b.state),
          (m[16] = r))
      } else r = m[16]
      if (r !== Symbol.for("react.early_return_sentinel")) return r
      if (j || null == S) {
        let e, a
        return (
          m[22] !== C ? ((e = () => void C()), (m[22] = C), (m[23] = e)) : (e = m[23]),
          m[24] !== h || m[25] !== e
            ? ((a = (0, s.jsx)(e2, { surface: h, onRetry: e })), (m[24] = h), (m[25] = e), (m[26] = a))
            : (a = m[26]),
          a
        )
      }
      m[27] === Symbol.for("react.memo_cache_sentinel")
        ? ((o = (0, s.jsx)(eF, { view: "CHATGPT_WEB_ROSALIND_APPLICATION_STATUS_VIEW_APPLICATION" })), (m[27] = o))
        : (o = m[27])
      let O = N || y
      return (
        m[28] !== C || m[29] !== I
          ? ((l = () => {
              ;(C(), I())
            }),
            (m[28] = C),
            (m[29] = I),
            (m[30] = l))
          : (l = m[30]),
        m[31] !== S || m[32] !== _ || m[33] !== A || m[34] !== P || m[35] !== h || m[36] !== O || m[37] !== l
          ? ((c = (0, s.jsx)(eH, {
              surface: h,
              application: S,
              organization: A,
              identity: _,
              queryKey: P,
              refreshing: O,
              onRefresh: l,
            })),
            (m[31] = S),
            (m[32] = _),
            (m[33] = A),
            (m[34] = P),
            (m[35] = h),
            (m[36] = O),
            (m[37] = l),
            (m[38] = c))
          : (c = m[38]),
        m[39] !== S
          ? ((d = ("approved" === S.state || "access_granted" === S.state) && (0, s.jsx)(eZ, { application: S })),
            (m[39] = S),
            (m[40] = d))
          : (d = m[40]),
        m[41] !== v ||
        m[42] !== y ||
        m[43] !== S ||
        m[44] !== _ ||
        m[45] !== N ||
        m[46] !== P ||
        m[47] !== C ||
        m[48] !== I ||
        m[49] !== b.bioagentsApplicationReference ||
        m[50] !== b.organizationId
          ? ((p =
              v &&
              (0, s.jsx)(
                eW,
                {
                  application: S,
                  identity: _,
                  queryKey: P,
                  refreshing: N || y,
                  onRefresh: () => {
                    ;(C(), I())
                  },
                },
                `${_.userId}:${_.accountId}:${b.organizationId}:${b.bioagentsApplicationReference}`,
              )),
            (m[41] = v),
            (m[42] = y),
            (m[43] = S),
            (m[44] = _),
            (m[45] = N),
            (m[46] = P),
            (m[47] = C),
            (m[48] = I),
            (m[49] = b.bioagentsApplicationReference),
            (m[50] = b.organizationId),
            (m[51] = p))
          : (p = m[51]),
        m[52] !== p || m[53] !== c || m[54] !== d
          ? ((f = (0, s.jsxs)(s.Fragment, { children: [o, c, d, p] })),
            (m[52] = p),
            (m[53] = c),
            (m[54] = d),
            (m[55] = f))
          : (f = m[55]),
        f
      )
    }
    function e1() {
      let e,
        a,
        i = (0, t.c)(2)
      return (
        i[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, s.jsx)(h.y, {})), (i[0] = e)) : (e = i[0]),
        i[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, s.jsxs)("div", {
              className: "flex min-h-40 items-center justify-center",
              role: "status",
              children: [
                e,
                (0, s.jsx)("span", {
                  className: "sr-only",
                  children: (0, s.jsx)(g.A, {
                    id: "chatgpt.rosalind_access.customer.status.loading",
                    defaultMessage: "Loading application status",
                  }),
                }),
              ],
            })),
            (i[1] = a))
          : (a = i[1]),
        a
      )
    }
    function e2(e) {
      let a,
        i,
        r,
        o,
        l,
        c = (0, t.c)(9),
        { surface: d, onRetry: u } = e,
        p = (0, n.Ul)(y.YV)
      return (
        c[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, s.jsx)(eF, { view: "CHATGPT_WEB_ROSALIND_APPLICATION_STATUS_VIEW_UNAVAILABLE" })), (c[0] = a))
          : (a = c[0]),
        c[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, s.jsx)("p", {
              role: "alert",
              children: (0, s.jsx)(g.A, { ...eO.applicationStatusUnavailable }),
            })),
            (c[1] = i))
          : (i = c[1]),
        c[2] !== p || c[3] !== u || c[4] !== d
          ? ((r = () => {
              ;(U(
                p,
                "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_RETRY_STATUS",
                "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_STARTED",
                d,
              ),
                u())
            }),
            (c[2] = p),
            (c[3] = u),
            (c[4] = d),
            (c[5] = r))
          : (r = c[5]),
        c[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, s.jsx)(g.A, { ...eO.retryOrganizationLookup })), (c[6] = o))
          : (o = c[6]),
        c[7] !== r
          ? ((l = (0, s.jsxs)("div", {
              className: "flex flex-col items-start gap-4",
              children: [
                a,
                i,
                (0, s.jsx)(m.$, { color: "secondary", size: "dialogAction", type: "button", onClick: r, children: o }),
              ],
            })),
            (c[7] = r),
            (c[8] = l))
          : (l = c[8]),
        l
      )
    }
    let e4 = {
      [-1]: "CHATGPT_WEB_ROSALIND_APPLICATION_STEP_PERSONA",
      0: "CHATGPT_WEB_ROSALIND_APPLICATION_STEP_ORGANIZATION",
      1: "CHATGPT_WEB_ROSALIND_APPLICATION_STEP_RESEARCH",
      2: "CHATGPT_WEB_ROSALIND_APPLICATION_STEP_LOCATIONS_AND_SAFEGUARDS",
      3: "CHATGPT_WEB_ROSALIND_APPLICATION_STEP_REVIEW",
    }
    function e3(e, a, i) {
      if (void 0 !== e4[a])
        try {
          e.logProductEvent(q.op, { ...i, step: e4[a], surface: "CHATGPT_WEB_ROSALIND_APPLICATION_SURFACE_FORM" })
        } catch {}
    }
    let e5 = {
      geoExemptionDetails: void 0,
      confirmInternalApiUseOnly: void 0,
      responsibleOfficialName: void 0,
      responsibleOfficialRole: void 0,
      responsibleOfficialEmail: void 0,
      organizationId: "CHATGPT_WEB_ROSALIND_APPLICATION_VALIDATION_FIELD_ORGANIZATION_ID",
      requestedEnhancedPrivacy: "CHATGPT_WEB_ROSALIND_APPLICATION_VALIDATION_FIELD_REQUESTED_RESEARCH_MODE",
      products: "CHATGPT_WEB_ROSALIND_APPLICATION_VALIDATION_FIELD_PRODUCTS",
      researchPurpose: "CHATGPT_WEB_ROSALIND_APPLICATION_VALIDATION_FIELD_RESEARCH_PURPOSE",
      researchScopes: "CHATGPT_WEB_ROSALIND_APPLICATION_VALIDATION_FIELD_RESEARCH_SCOPES",
      primaryCountry: "CHATGPT_WEB_ROSALIND_APPLICATION_VALIDATION_FIELD_PRIMARY_COUNTRY",
      additionalLocations: "CHATGPT_WEB_ROSALIND_APPLICATION_VALIDATION_FIELD_ADDITIONAL_LOCATIONS",
      additionalCountries: "CHATGPT_WEB_ROSALIND_APPLICATION_VALIDATION_FIELD_ADDITIONAL_COUNTRIES",
      confirmResearchSafeguards: "CHATGPT_WEB_ROSALIND_APPLICATION_VALIDATION_FIELD_CONFIRM_RESEARCH_SAFEGUARDS",
      selectedSafeguards: "CHATGPT_WEB_ROSALIND_APPLICATION_VALIDATION_FIELD_SELECTED_SAFEGUARDS",
      otherSafeguardDetails: "CHATGPT_WEB_ROSALIND_APPLICATION_VALIDATION_FIELD_OTHER_SAFEGUARD_DETAILS",
      acceptAddendum: "CHATGPT_WEB_ROSALIND_APPLICATION_VALIDATION_FIELD_ACCEPT_ADDENDUM",
      certifyAccuracy: "CHATGPT_WEB_ROSALIND_APPLICATION_VALIDATION_FIELD_CERTIFY_ACCURACY",
      certifyAuthority: "CHATGPT_WEB_ROSALIND_APPLICATION_VALIDATION_FIELD_CERTIFY_AUTHORITY",
    }
    function e6(e) {
      let a,
        i,
        s = (0, t.c)(4),
        { step: r } = e,
        o = (0, n.Ul)(y.YV),
        l = (0, p.useRef)(null)
      return (
        s[0] !== o || s[1] !== r
          ? ((a = () => {
              if (o !== y.Cg && l.current !== r && ((l.current = r), void 0 !== e4[r]))
                try {
                  o.logProductEvent(q.Oe, { step: e4[r] })
                } catch {}
            }),
            (i = [o, r]),
            (s[0] = o),
            (s[1] = r),
            (s[2] = a),
            (s[3] = i))
          : ((a = s[2]), (i = s[3])),
        (0, p.useEffect)(a, i),
        null
      )
    }
    function e7(e) {
      let a,
        i,
        s = (0, t.c)(11),
        {
          lookupFailed: r,
          displayedOrganizationCount: o,
          hasSelection: l,
          continueEnabled: c,
          createBusinessOrganizationShown: d,
          submissionEligibleCount: u,
          eligibilityUnknownCount: g,
          selectableOrganizationCount: f,
        } = e,
        m = (0, n.Ul)(y.YV),
        h = (0, p.useRef)(null)
      return (
        s[0] !== c ||
        s[1] !== d ||
        s[2] !== o ||
        s[3] !== g ||
        s[4] !== l ||
        s[5] !== m ||
        s[6] !== r ||
        s[7] !== f ||
        s[8] !== u
          ? ((a = () => {
              let e = {
                  lookupFailed: r,
                  displayedOrganizationCount: o,
                  hasSelection: l,
                  continueEnabled: c,
                  createBusinessOrganizationShown: d,
                  submissionEligibleCount: u,
                  eligibilityUnknownCount: g,
                  selectableOrganizationCount: f,
                },
                a = JSON.stringify(e)
              if (m !== y.Cg && h.current !== a) {
                h.current = a
                try {
                  m.logProductEvent(q.Hb, e)
                } catch {}
              }
            }),
            (i = [m, r, o, l, c, d, u, g, f]),
            (s[0] = c),
            (s[1] = d),
            (s[2] = o),
            (s[3] = g),
            (s[4] = l),
            (s[5] = m),
            (s[6] = r),
            (s[7] = f),
            (s[8] = u),
            (s[9] = a),
            (s[10] = i))
          : ((a = s[9]), (i = s[10])),
        (0, p.useEffect)(a, i),
        null
      )
    }
    var e8 = i("JyQW"),
      e9 = i("MM0V"),
      ae = i("psL3"),
      aa = i("GGiG"),
      ai = i("XcNx"),
      as = i("rY4A"),
      at = i("ojzF"),
      an = i("ZZgR")
    function ar(e) {
      let a,
        i,
        n,
        r,
        o,
        l = (0, t.c)(52),
        c = (0, Z.A)(),
        [d, u] = (0, p.useState)(""),
        [f, h] = (0, p.useState)(!1)
      if (l[0] !== c || l[1] !== e.organizationId || l[2] !== e.organizations || l[3] !== e.variant) {
        let s, t
        ;(l[8] !== e.organizationId
          ? ((s = (a) => a.id === e.organizationId), (l[8] = e.organizationId), (l[9] = s))
          : (s = l[9]),
          (n = e.organizations.find(s)),
          (a = "application" === e.variant),
          l[10] !== a || l[11] !== c
            ? ((t = a
                ? c.formatMessage({
                    id: "chatgpt.rosalind_access.organization.selection.menu_prompt",
                    defaultMessage: "Select an organization",
                  })
                : c.formatMessage(z.selectOrganization)),
              (l[10] = a),
              (l[11] = c),
              (l[12] = t))
            : (t = l[12]),
          (i = t),
          (r = n
            ? c.formatMessage(
                {
                  id: "chatgpt.rosalind_access.organization.context.current",
                  defaultMessage: "Current organization: {name}",
                },
                { name: n.name },
              )
            : void 0),
          (l[0] = c),
          (l[1] = e.organizationId),
          (l[2] = e.organizations),
          (l[3] = e.variant),
          (l[4] = a),
          (l[5] = i),
          (l[6] = n),
          (l[7] = r))
      } else ((a = l[4]), (i = l[5]), (n = l[6]), (r = l[7]))
      let _ = r
      if (
        l[13] !== a ||
        l[14] !== c.locale ||
        l[15] !== i ||
        l[16] !== f ||
        l[17] !== e ||
        l[18] !== d ||
        l[19] !== n ||
        l[20] !== _
      ) {
        let t, r, p, A, x, b, v, y
        l[22] !== c.locale || l[23] !== d
          ? ((t = (e) => `${e.name} ${e.id}`.toLocaleLowerCase(c.locale).includes(d.toLocaleLowerCase(c.locale))),
            (l[22] = c.locale),
            (l[23] = d),
            (l[24] = t))
          : (t = l[24])
        let I = e.organizations.filter(t),
          P = a ? "start" : void 0,
          S = a ? "w-80 max-w-[var(--radix-popover-content-available-width)]" : void 0
        l[25] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (e) => {
              ;(h(e), e || u(""))
            }),
            (l[25] = r))
          : (r = l[25])
        let R = a ? "max-w-full self-start" : void 0,
          T = a ? "field" : "secondary",
          j = a ? "large" : void 0,
          N = e.lookupPending || e.disabled
        ;(l[26] !== a || l[27] !== n || l[28] !== _
          ? ((p =
              a && n
                ? (0, s.jsxs)(s.Fragment, {
                    children: [
                      (0, s.jsx)(ac, { name: n.name }),
                      (0, s.jsx)("span", { className: "truncate", children: n.name }),
                    ],
                  })
                : (_ ?? (0, s.jsx)(g.A, { ...z.selectOrganization }))),
            (l[26] = a),
            (l[27] = n),
            (l[28] = _),
            (l[29] = p))
          : (p = l[29]),
          l[30] !== a
            ? ((A = a && (0, s.jsx)(K.Aq_, { "aria-hidden": "true" })), (l[30] = a), (l[31] = A))
            : (A = l[31]),
          l[32] !== _ || l[33] !== p || l[34] !== A || l[35] !== R || l[36] !== T || l[37] !== j || l[38] !== N
            ? ((x = (0, s.jsxs)(m.$, {
                className: R,
                "aria-label": _,
                color: T,
                radius: j,
                size: "dialogAction",
                type: "button",
                disabled: N,
                children: [p, A],
              })),
              (l[32] = _),
              (l[33] = p),
              (l[34] = A),
              (l[35] = R),
              (l[36] = T),
              (l[37] = j),
              (l[38] = N),
              (l[39] = x))
            : (x = l[39]),
          l[40] !== i || l[41] !== d
            ? ((b = (0, s.jsx)(an.G.Input, {
                name: "openai-organization-search",
                value: d,
                onValueChange: u,
                placeholder: i,
              })),
              (l[40] = i),
              (l[41] = d),
              (l[42] = b))
            : (b = l[42]),
          l[43] !== a || l[44] !== e
            ? ((v = (i) =>
                (0, s.jsx)(
                  an.G.Item,
                  {
                    value: i.id,
                    isActive: a && i.id === e.organizationId,
                    RightIcon: a && i.id === e.organizationId ? K.ALZ : void 0,
                    disabled: e.canSelectOrganization?.(i.id) === !1,
                    onSelect: () => {
                      e.disabled ||
                        e.lookupPending ||
                        e.canSelectOrganization?.(i.id) === !1 ||
                        (i.id !== e.organizationId && e.onSelectOrganization(i.id), h(!1), u(""))
                    },
                    children: a
                      ? (0, s.jsxs)("span", {
                          className: "flex min-w-0 items-center gap-2 py-1",
                          children: [
                            (0, s.jsx)(ac, { name: i.name }),
                            (0, s.jsxs)("span", {
                              className: "flex min-w-0 flex-col",
                              children: [
                                (0, s.jsx)("span", { className: "truncate", children: i.name }),
                                (0, s.jsxs)("span", {
                                  className: "flex items-center gap-2 truncate text-xs text-secondary",
                                  children: [
                                    e.chatgptWorkspaceOrganizationIds?.includes(i.id) &&
                                      (0, s.jsx)(X.E, {
                                        variant: "neutralCompact",
                                        children: (0, s.jsx)(g.A, {
                                          id: "chatgpt.rosalind_access.organization.selection.membership.chatgpt_codex.label",
                                          defaultMessage: "ChatGPT / Codex",
                                        }),
                                      }),
                                    i.hasDirectApiMembership &&
                                      (0, s.jsx)(X.E, {
                                        variant: "neutralCompact",
                                        children: (0, s.jsx)(g.A, {
                                          id: "chatgpt.rosalind_access.organization.selection.membership.api.label",
                                          defaultMessage: "API",
                                        }),
                                      }),
                                    (0, s.jsx)("span", { className: "truncate", children: i.id }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        })
                      : i.name,
                  },
                  i.id,
                )),
              (l[43] = a),
              (l[44] = e),
              (l[45] = v))
            : (v = l[45]))
        let C = (0, s.jsxs)(an.G.Root, {
          defaultValue: a ? e.organizationId : void 0,
          label: i,
          children: [b, (0, s.jsx)(an.G.List, { children: I.map(v) })],
        })
        l[46] !== f || l[47] !== x || l[48] !== C || l[49] !== P || l[50] !== S
          ? ((y = (0, s.jsx)(an.A, {
              align: P,
              contentClassName: S,
              open: f,
              onOpenChange: r,
              triggerButton: x,
              children: C,
            })),
            (l[46] = f),
            (l[47] = x),
            (l[48] = C),
            (l[49] = P),
            (l[50] = S),
            (l[51] = y))
          : (y = l[51])
        let O = y
        ;((o = (0, s.jsxs)(s.Fragment, {
          children: [
            e.analytics &&
              (0, s.jsx)(e7, {
                ...e.analytics,
                displayedOrganizationCount: f ? I.length : void 0,
                selectableOrganizationCount:
                  e.lookupPending || e.disabled ? 0 : I.filter((a) => e.canSelectOrganization?.(a.id) !== !1).length,
                submissionEligibleCount: I.filter(al).length,
                eligibilityUnknownCount: I.filter(ao).length,
                hasSelection: null != n,
              }),
            O,
          ],
        })),
          (l[13] = a),
          (l[14] = c.locale),
          (l[15] = i),
          (l[16] = f),
          (l[17] = e),
          (l[18] = d),
          (l[19] = n),
          (l[20] = _),
          (l[21] = o))
      } else o = l[21]
      return o
    }
    function ao(e) {
      return void 0 === e.submissionEligible
    }
    function al(e) {
      return !0 === e.submissionEligible
    }
    function ac(e) {
      let a,
        i,
        n = (0, t.c)(4),
        { name: r } = e
      n[0] !== r
        ? ((a = r.trim().split(/\s+/u).slice(0, 2).map(ad).join("").toLocaleUpperCase()), (n[0] = r), (n[1] = a))
        : (a = n[1])
      let o = a
      return (
        n[2] !== o
          ? ((i = (0, s.jsx)("span", {
              "aria-hidden": "true",
              className:
                "flex size-7 shrink-0 items-center justify-center rounded-md bg-primary-soft text-xs font-medium text-secondary",
              children: o,
            })),
            (n[2] = o),
            (n[3] = i))
          : (i = n[3]),
        i
      )
    }
    function ad(e) {
      return Array.from(e)[0]
    }
    var au = i("l1C2"),
      ap = i("WFY2")
    let ag = (0, x.YK)({
      notStarted: { id: "chatgpt.rosalind_access.persona.not_started", defaultMessage: "Not started" },
      statusCreated: { id: "chatgpt.rosalind_access.persona.status.incomplete.created", defaultMessage: "Incomplete" },
      statusStarted: { id: "chatgpt.rosalind_access.persona.status.incomplete.started", defaultMessage: "Incomplete" },
      statusPending: { id: "chatgpt.rosalind_access.persona.status.pending", defaultMessage: "Pending" },
      statusCompleted: {
        id: "chatgpt.rosalind_access.persona.status.details_submitted",
        defaultMessage: "Details submitted",
      },
      statusNeedsReview: { id: "chatgpt.rosalind_access.persona.status.needs_review", defaultMessage: "Needs review" },
      statusFailed: { id: "chatgpt.rosalind_access.persona.status.unsuccessful", defaultMessage: "Unsuccessful" },
      statusApproved: { id: "chatgpt.rosalind_access.persona.status.verified", defaultMessage: "Verified" },
      statusDeclined: { id: "chatgpt.rosalind_access.persona.status.declined", defaultMessage: "Declined" },
      statusExpired: {
        id: "chatgpt.rosalind_access.persona.status.session_expired",
        defaultMessage: "Session expired",
      },
    })
    function af(e) {
      let a,
        i,
        n,
        r = (0, t.c)(7),
        { status: o, submittedPill: l } = e,
        c = void 0 !== l && l && "completed" === o ? "infoPill" : "neutral"
      return (
        r[0] !== o
          ? ((a = (function (e) {
              if (null == e) return ag.notStarted
              switch (e) {
                case "created":
                  return ag.statusCreated
                case "started":
                  return ag.statusStarted
                case "pending":
                  return ag.statusPending
                case "completed":
                  return ag.statusCompleted
                case "needs_review":
                  return ag.statusNeedsReview
                case "failed":
                  return ag.statusFailed
                case "approved":
                  return ag.statusApproved
                case "declined":
                  return ag.statusDeclined
                case "expired":
                  return ag.statusExpired
              }
            })(o)),
            (r[0] = o),
            (r[1] = a))
          : (a = r[1]),
        r[2] !== a ? ((i = (0, s.jsx)(g.A, { ...a })), (r[2] = a), (r[3] = i)) : (i = r[3]),
        r[4] !== c || r[5] !== i
          ? ((n = (0, s.jsx)("span", {
              "aria-live": "polite",
              children: (0, s.jsx)(X.E, { variant: c, children: i }),
            })),
            (r[4] = c),
            (r[5] = i),
            (r[6] = n))
          : (n = r[6]),
        n
      )
    }
    let am = /^inq_[A-Za-z0-9]{16,64}$/,
      ah = /^env_[A-Za-z0-9]{16,64}$/,
      a_ = /^[A-Za-z0-9._~+/=-]{16,2048}$/,
      aA = {
        title: z.personaStep,
        heading: z.personaHeading,
        description: z.personaVisualDescription,
        visualHeading: z.personaVisualHeading,
        visualDescription: z.personaVisualDescription,
      },
      ax = new Set(["completed", "needs_review", "approved", "declined", "failed"]),
      ab = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
      av = (0, x.YK)({
        personaBrand: { id: "chatgpt.rosalind_access.persona.brand", defaultMessage: "Persona" },
        start: { id: "chatgpt.rosalind_access.persona.start_verification", defaultMessage: "Start verification" },
        starting: { id: "chatgpt.rosalind_access.persona.opening", defaultMessage: "Opening\u2026" },
        open: { id: "chatgpt.rosalind_access.persona.open", defaultMessage: "Verification open" },
        checking: { id: "chatgpt.rosalind_access.persona.checking", defaultMessage: "Checking status\u2026" },
        resume: { id: "chatgpt.rosalind_access.persona.resume", defaultMessage: "Resume verification" },
        reopen: { id: "chatgpt.rosalind_access.persona.reopen", defaultMessage: "Open Persona" },
        retry: { id: "chatgpt.rosalind_access.persona.retry", defaultMessage: "Try again" },
        checkAgain: { id: "chatgpt.rosalind_access.persona.check_again", defaultMessage: "Check again" },
        openError: {
          id: "chatgpt.rosalind_access.persona.error.open",
          defaultMessage: "Couldn\u2019t open verification.",
        },
        statusError: {
          id: "chatgpt.rosalind_access.persona.error.status",
          defaultMessage: "Couldn\u2019t check verification status.",
        },
        interrupted: {
          id: "chatgpt.rosalind_access.persona.error.interrupted",
          defaultMessage: "Verification was interrupted.",
        },
        needsReview: {
          id: "chatgpt.rosalind_access.persona.guidance.review",
          defaultMessage: "You can continue with your application.",
        },
        negativeResult: {
          id: "chatgpt.rosalind_access.persona.guidance.negative",
          defaultMessage: "You can continue, but OpenAI must review this result.",
        },
      })
    function ay(e) {
      let a,
        n,
        r,
        o,
        l,
        c,
        d,
        u,
        f,
        h,
        _,
        A,
        x,
        b,
        v,
        y,
        I,
        P = (0, t.c)(50),
        {
          organizationId: S,
          previousStatus: R,
          startPersona: T,
          checkPersona: j,
          onStatusChange: N,
          onActivityChange: C,
        } = e,
        O = (0, Z.A)(),
        E = (0, p.useRef)(null),
        L = (0, p.useRef)(null),
        w = (0, p.useRef)(0),
        [M, z] = (0, p.useState)(null),
        [k, D] = (0, p.useState)(null),
        [q, U] = (0, p.useState)(null)
      ;(P[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((a = () => () => {
            ;((w.current = w.current + 1), E.current?.destroy(), (E.current = null))
          }),
          (n = []),
          (P[0] = a),
          (P[1] = n))
        : ((a = P[0]), (n = P[1])),
        (0, p.useEffect)(a, n),
        P[2] !== S
          ? ((r = function () {
              if (L.current) return L.current
              let e = `rosalind-persona-attempt-id:${S}`,
                a = `${e}:payload-version`,
                i = sessionStorage.getItem(e),
                s = sessionStorage.getItem(a),
                t = null == s && (null == i || i.startsWith("v3:")),
                n = (t ? i?.slice(3) : i) ?? s ?? crypto.randomUUID()
              if (!ab.test(n) || (null != s && s !== n)) throw Error("invalid_attempt_binding")
              let r = null == s ? 1 : 2,
                o = { attemptId: n, payloadVersion: t ? 3 : r }
              return (null == i && sessionStorage.setItem(e, t ? `v3:${n}` : n), (L.current = o), o)
            }),
            (P[2] = S),
            (P[3] = r))
          : (r = P[3]))
      let H = r
      P[4] === Symbol.for("react.memo_cache_sentinel")
        ? ((o = function () {
            ;(E.current?.destroy(), (E.current = null))
          }),
          (P[4] = o))
        : (o = P[4])
      let V = o
      P[5] !== C
        ? ((l = function (e) {
            ;(D(e), C(null != e))
          }),
          (P[5] = C),
          (P[6] = l))
        : (l = P[6])
      let G = l
      P[7] === Symbol.for("react.memo_cache_sentinel")
        ? ((c = function (e, a) {
            ap.v.warning("rosalind.persona.failure", { safe: { stage: e, reason: a } })
          }),
          (P[7] = c))
        : (c = P[7])
      let B = c
      P[8] !== j || P[9] !== N || P[10] !== S || P[11] !== G
        ? ((d = async function (e, a) {
            let i = (w.current = w.current + 1)
            ;(G("refresh"), U(null))
            try {
              let s = await j({ organizationId: S, inquiryId: e, attemptId: a })
              if (i !== w.current) return
              let t = aI(s)
              if (!t || t.inquiryId !== e) {
                ;(G(null), U("status"), B("status", "invalid_provider_response"))
                return
              }
              ;(z(t), N(t.status, { inquiryId: e }), G(null))
            } catch {
              i === w.current && (G(null), U("status"), B("status", "request_failed"))
            }
          }),
          (P[8] = j),
          (P[9] = N),
          (P[10] = S),
          (P[11] = G),
          (P[12] = d))
        : (d = P[12])
      let W = d
      P[13] !== H || P[14] !== N || P[15] !== S || P[16] !== W || P[17] !== G || P[18] !== T
        ? ((u = async function () {
            let e = (w.current = w.current + 1)
            ;(V(), G("start"), U(null))
            try {
              let a = H(),
                s = await T({
                  organizationId: S,
                  attemptId: a.attemptId,
                  ...(1 === a.payloadVersion ? {} : { payloadVersion: a.payloadVersion }),
                })
              if (e !== w.current) return
              let t = aI(s)
              if (!t) {
                ;(G(null), U("open"), B("start", "invalid_provider_response"))
                return
              }
              ;(z(t), N(t.status, { inquiryId: t.inquiryId }))
              let n = !1,
                r = () => {
                  e === w.current && (V(), W(t.inquiryId, a.attemptId))
                },
                o = await (async function (e, a) {
                  let s = (await i.e(891564).then(() => i.t("Iv8T", 23))).default
                  if (!a()) return null
                  let t = new s.Client(e)
                  return a() ? t : (t.destroy(), null)
                })(
                  {
                    inquiryId: t.inquiryId,
                    environmentId: t.environmentId,
                    sessionToken: t.sessionToken,
                    onCancel: r,
                    onComplete: r,
                    onError: () => {
                      e === w.current && ((n = !0), V(), G(null), U("interrupted"), B("sdk", "sdk_error"))
                    },
                  },
                  () => e === w.current && !n,
                )
              if (!o) return
              ;((E.current = o), o.open(), G("open"))
            } catch {
              e === w.current && (G(null), U("open"), B("start", "request_failed"))
            }
          }),
          (P[13] = H),
          (P[14] = N),
          (P[15] = S),
          (P[16] = W),
          (P[17] = G),
          (P[18] = T),
          (P[19] = u))
        : (u = P[19])
      let F = u,
        Y = M?.status ?? R,
        $ = "completed" === Y || "needs_review" === Y || "approved" === Y,
        K = null
      "needs_review" === Y ? (K = av.needsReview) : ("declined" === Y || "failed" === Y) && (K = av.negativeResult)
      let X = "refresh" === k ? av.checking : av.starting,
        Q = av.start
      "status" === q ? (Q = av.checkAgain) : q ? (Q = av.retry) : M && (Q = av.resume)
      let J = av.openError
      return (
        "status" === q ? (J = av.statusError) : "interrupted" === q && (J = av.interrupted),
        P[20] !== O ? ((f = O.formatMessage(av.personaBrand)), (P[20] = O), (P[21] = f)) : (f = P[21]),
        P[22] !== f
          ? ((h = (0, s.jsx)(au.A, {
              className: "h-auto w-28 shrink-0 text-default select-none",
              role: "img",
              "aria-label": f,
            })),
            (P[22] = f),
            (P[23] = h))
          : (h = P[23]),
        P[24] !== Y
          ? ((_ = null != Y && (0, s.jsx)(af, { status: Y, submittedPill: !0 })), (P[24] = Y), (P[25] = _))
          : (_ = P[25]),
        P[26] !== Q ||
        P[27] !== k ||
        P[28] !== X ||
        P[29] !== $ ||
        P[30] !== q ||
        P[31] !== W ||
        P[32] !== M ||
        P[33] !== F
          ? ((A = k
              ? (0, s.jsx)("p", {
                  className: "text-sm text-secondary",
                  role: "status",
                  children: (0, s.jsx)(g.A, { ...("open" === k ? av.open : X) }),
                })
              : (!$ || q) &&
                (0, s.jsx)(m.$, {
                  color: "primary",
                  size: "pageAction",
                  type: "button",
                  onClick: () => {
                    "status" === q && M && L.current ? W(M.inquiryId, L.current.attemptId) : F()
                  },
                  children: (0, s.jsx)(g.A, { ...Q }),
                })),
            (P[26] = Q),
            (P[27] = k),
            (P[28] = X),
            (P[29] = $),
            (P[30] = q),
            (P[31] = W),
            (P[32] = M),
            (P[33] = F),
            (P[34] = A))
          : (A = P[34]),
        P[35] !== _ || P[36] !== A
          ? ((x = (0, s.jsxs)("div", { className: "flex flex-wrap items-center gap-2.5", children: [_, A] })),
            (P[35] = _),
            (P[36] = A),
            (P[37] = x))
          : (x = P[37]),
        P[38] !== h || P[39] !== x
          ? ((b = (0, s.jsxs)("div", {
              className:
                "flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-default bg-surface p-6",
              children: [h, x],
            })),
            (P[38] = h),
            (P[39] = x),
            (P[40] = b))
          : (b = P[40]),
        P[41] !== q || P[42] !== J
          ? ((v =
              q &&
              (0, s.jsx)("p", {
                className: "text-sm text-danger",
                role: "alert",
                children: (0, s.jsx)(g.A, { ...J }),
              })),
            (P[41] = q),
            (P[42] = J),
            (P[43] = v))
          : (v = P[43]),
        P[44] !== K
          ? ((y = K && (0, s.jsx)("p", { className: "text-sm text-secondary", children: (0, s.jsx)(g.A, { ...K }) })),
            (P[44] = K),
            (P[45] = y))
          : (y = P[45]),
        P[46] !== b || P[47] !== v || P[48] !== y
          ? ((I = (0, s.jsxs)("div", { className: "flex flex-col gap-3", children: [b, v, y] })),
            (P[46] = b),
            (P[47] = v),
            (P[48] = y),
            (P[49] = I))
          : (I = P[49]),
        I
      )
    }
    function aI(e) {
      return am.test(e.inquiryId) && ah.test(e.environmentId) && (!e.sessionToken || a_.test(e.sessionToken)) ? e : null
    }
    let aP = new Set([
      "126.com",
      "163.com",
      "aol.com",
      "fastmail.com",
      "gmail.com",
      "gmx.ch",
      "googlemail.com",
      "hotmail.co.uk",
      "hotmail.com",
      "hotmail.fr",
      "hotmail.it",
      "icloud.com",
      "interia.pl",
      "live.com",
      "mac.com",
      "mailbox.org",
      "me.com",
      "msn.com",
      "naver.com",
      "outlook.be",
      "outlook.com",
      "pm.me",
      "private.icloud.com",
      "privaterelay.appleid.com",
      "proton.me",
      "protonmail.com",
      "rocketmail.com",
      "tuta.io",
      "volny.cz",
      "web.de",
      "yahoo.com",
      "yahoo.fr",
      "ymail.com",
    ])
    function aS(e) {
      return (
        null != e &&
        !!e.includes("@") &&
        aP.has(
          e
            .slice(e.lastIndexOf("@") + 1)
            .trim()
            .toLowerCase(),
        )
      )
    }
    var aR = i("fUne"),
      aT = i("mUDD")
    function aj(e) {
      let a,
        i,
        n,
        r,
        o,
        l,
        c,
        d,
        u,
        f,
        h,
        _,
        A,
        x,
        b,
        v,
        y,
        I,
        P,
        S,
        R = (0, t.c)(49),
        { open: T, organizationName: j, organizationId: N, submitting: C, onClose: O, onConfirm: E } = e,
        L = (0, p.useId)(),
        w = !C
      ;(R[0] !== L ? ((a = { "aria-describedby": L }), (R[0] = L), (R[1] = a)) : (a = R[1]),
        R[2] !== O || R[3] !== C
          ? ((i = (e) => {
              e || C || O()
            }),
            (R[2] = O),
            (R[3] = C),
            (R[4] = i))
          : (i = R[4]),
        R[5] !== E
          ? ((n = (e) => {
              ;(e.preventDefault(), E())
            }),
            (R[5] = E),
            (R[6] = n))
          : (n = R[6]),
        R[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, s.jsx)(aT.OO, {
              children: (0, s.jsx)(aT.c7, {
                variant: "chatgptConfirmation",
                title: (0, s.jsx)(aR.L3, { children: (0, s.jsx)(g.A, { ...z.confirmOrganizationHeading }) }),
              }),
            })),
            (R[7] = r))
          : (r = R[7]),
        R[8] !== N || R[9] !== j
          ? ((o = (0, s.jsx)(g.A, {
              ...z.confirmOrganizationQuestion,
              values: { organizationName: j, organizationId: N },
            })),
            (R[8] = N),
            (R[9] = j),
            (R[10] = o))
          : (o = R[10]),
        R[11] !== L || R[12] !== o
          ? ((l = (0, s.jsx)("p", { id: L, className: "text-sm leading-5 text-secondary", children: o })),
            (R[11] = L),
            (R[12] = o),
            (R[13] = l))
          : (l = R[13]),
        R[14] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, s.jsx)("dt", {
              className: "text-secondary",
              children: (0, s.jsx)(g.A, { ...z.confirmOrganizationNameLabel }),
            })),
            (R[14] = c))
          : (c = R[14]),
        R[15] !== j
          ? ((d = (0, s.jsxs)("div", {
              className: "flex flex-col gap-1",
              children: [c, (0, s.jsx)("dd", { className: "break-words", children: j })],
            })),
            (R[15] = j),
            (R[16] = d))
          : (d = R[16]),
        R[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, s.jsx)("dt", {
              className: "text-secondary",
              children: (0, s.jsx)(g.A, { ...z.confirmOrganizationIdLabel }),
            })),
            (R[17] = u))
          : (u = R[17]),
        R[18] !== N
          ? ((f = (0, s.jsxs)("div", {
              className: "flex flex-col gap-1",
              children: [u, (0, s.jsx)("dd", { className: "break-all", children: N })],
            })),
            (R[18] = N),
            (R[19] = f))
          : (f = R[19]),
        R[20] !== f || R[21] !== d
          ? ((h = (0, s.jsxs)("dl", {
              className: "flex flex-col gap-3 rounded-xl border border-default p-4 text-sm leading-5 select-text",
              children: [d, f],
            })),
            (R[20] = f),
            (R[21] = d),
            (R[22] = h))
          : (h = R[22]),
        R[23] === Symbol.for("react.memo_cache_sentinel")
          ? ((_ = (0, s.jsx)("p", {
              className: "text-sm leading-5 text-secondary",
              children: (0, s.jsx)(g.A, {
                id: "chatgpt.rosalind_access.review.organization_confirmation.dialog.organization_workspace_or_tenant_administrator_approval.description",
                defaultMessage:
                  "Anyone in your organization can submit this application. If it is approved, an organization owner or administrator, an Enterprise Global Admin, or an eligible Business workspace owner or administrator must accept the GPT-Rosalind Terms, acknowledge the current pricing notice, and confirm provisioning before access can be granted.",
              }),
            })),
            (R[23] = _))
          : (_ = R[23]),
        R[24] !== h || R[25] !== l
          ? ((A = (0, s.jsxs)(aT.OO, { className: "gap-4", children: [l, h, _] })),
            (R[24] = h),
            (R[25] = l),
            (R[26] = A))
          : (A = R[26]),
        R[27] === Symbol.for("react.memo_cache_sentinel")
          ? ((x = (0, s.jsx)(g.A, { ...z.confirmOrganizationBack })), (R[27] = x))
          : (x = R[27]),
        R[28] !== O || R[29] !== C
          ? ((b = (0, s.jsx)(m.$, {
              color: "outlineGhost",
              size: "dialogAction",
              radius: "full",
              type: "button",
              disabled: C,
              onClick: O,
              children: x,
            })),
            (R[28] = O),
            (R[29] = C),
            (R[30] = b))
          : (b = R[30]))
      let M = C ? z.submitting : z.confirmOrganizationSubmit
      return (
        R[31] !== M ? ((v = (0, s.jsx)(g.A, { ...M })), (R[31] = M), (R[32] = v)) : (v = R[32]),
        R[33] !== C || R[34] !== v
          ? ((y = (0, s.jsx)(m.$, {
              color: "primary",
              size: "dialogAction",
              radius: "full",
              type: "submit",
              disabled: C,
              children: v,
            })),
            (R[33] = C),
            (R[34] = v),
            (R[35] = y))
          : (y = R[35]),
        R[36] !== b || R[37] !== y
          ? ((I = (0, s.jsx)(aT.OO, {
              children: (0, s.jsxs)(aT.Es, { variant: "chatgptConfirmation", children: [b, y] }),
            })),
            (R[36] = b),
            (R[37] = y),
            (R[38] = I))
          : (I = R[38]),
        R[39] !== A || R[40] !== I || R[41] !== n
          ? ((P = (0, s.jsxs)(aT.R4, { as: "form", variant: "chatgptConfirmation", onSubmit: n, children: [r, A, I] })),
            (R[39] = A),
            (R[40] = I),
            (R[41] = n),
            (R[42] = P))
          : (P = R[42]),
        R[43] !== T || R[44] !== w || R[45] !== a || R[46] !== P || R[47] !== i
          ? ((S = (0, s.jsx)(aR.lG, {
              open: T,
              size: "medium",
              variant: "chatgptConfirmation",
              showDialogClose: w,
              contentProps: a,
              onOpenChange: i,
              children: P,
            })),
            (R[43] = T),
            (R[44] = w),
            (R[45] = a),
            (R[46] = P),
            (R[47] = i),
            (R[48] = S))
          : (S = R[48]),
        S
      )
    }
    function aN(e) {
      let a,
        i,
        n,
        r,
        o,
        l,
        c,
        d,
        u,
        f,
        m = (0, t.c)(15),
        { capabilities: h } = e,
        _ = (0, p.useId)()
      if (!h?.discoveryApplications) return null
      let A = `${_}-title`,
        x = `${_}-title`
      return (
        m[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, s.jsx)(g.A, {
              id: "chatgpt.rosalind_access.tier.overview.heading",
              defaultMessage: "Rosalind model access",
            })),
            (m[0] = a))
          : (a = m[0]),
        m[1] !== x
          ? ((i = (0, s.jsx)("h2", { className: "text-base font-medium", id: x, children: a })), (m[1] = x), (m[2] = i))
          : (i = m[2]),
        m[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, s.jsx)("p", {
              className: "text-sm leading-relaxed text-secondary",
              children: (0, s.jsx)(g.A, {
                id: "chatgpt.rosalind_access.tier.overview.eligibility.description",
                defaultMessage:
                  "One application covers Rosalind Discovery and Rosalind Research. We review your application to determine which tier you are eligible for.",
              }),
            })),
            (m[3] = n))
          : (n = m[3]),
        m[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, s.jsx)("dt", {
              className: "text-base font-medium",
              children: (0, s.jsx)(g.A, {
                id: "chatgpt.rosalind_access.tier.overview.discovery.label",
                defaultMessage: "Rosalind Discovery",
              }),
            })),
            (m[4] = r))
          : (r = m[4]),
        m[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, s.jsxs)("div", {
              className: "grid content-start gap-1 rounded-xl border border-default p-4",
              children: [
                r,
                (0, s.jsx)("dd", {
                  className: "text-sm leading-relaxed text-secondary",
                  children: (0, s.jsx)(g.A, {
                    id: "chatgpt.rosalind_access.tier.overview.discovery.task_focus.description",
                    defaultMessage: "For everyday scientific tasks.",
                  }),
                }),
              ],
            })),
            (m[5] = o))
          : (o = m[5]),
        m[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, s.jsx)("dt", {
              className: "text-base font-medium",
              children: (0, s.jsx)(g.A, {
                id: "chatgpt.rosalind_access.tier.overview.research.label",
                defaultMessage: "Rosalind Research",
              }),
            })),
            (m[6] = l))
          : (l = m[6]),
        m[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, s.jsxs)("dl", {
              className: "my-3 grid gap-3 sm:grid-cols-2",
              children: [
                o,
                (0, s.jsxs)("div", {
                  className: "grid content-start gap-1 rounded-xl border border-default p-4",
                  children: [
                    l,
                    (0, s.jsx)("dd", {
                      className: "text-sm leading-relaxed text-secondary",
                      children: (0, s.jsx)(g.A, {
                        id: "chatgpt.rosalind_access.tier.overview.research.task_focus.description",
                        defaultMessage: "For complex scientific research requiring advanced reasoning.",
                      }),
                    }),
                  ],
                }),
              ],
            })),
            (m[7] = c))
          : (c = m[7]),
        m[8] !== h.researchUpgradeRequests
          ? ((d =
              h.researchUpgradeRequests &&
              (0, s.jsx)("p", {
                className: "text-sm leading-relaxed text-secondary",
                children: (0, s.jsx)(g.A, {
                  id: "chatgpt.rosalind_access.tier.overview.upgrade.help_text",
                  defaultMessage:
                    "If you're approved for Discovery but need Research, you can request an upgrade. The upgrade form will request more information for further review.",
                }),
              })),
            (m[8] = h.researchUpgradeRequests),
            (m[9] = d))
          : (d = m[9]),
        m[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, s.jsx)("p", {
              className: "text-sm leading-relaxed text-secondary",
              children: (0, s.jsx)(g.A, {
                id: "chatgpt.rosalind_access.tier.overview.privacy.help_text",
                defaultMessage: "Your privacy and data-retention choices are separate from your model access tier.",
              }),
            })),
            (m[10] = u))
          : (u = m[10]),
        m[11] !== A || m[12] !== d || m[13] !== i
          ? ((f = (0, s.jsxs)("section", {
              "aria-labelledby": A,
              className: "flex flex-col gap-3",
              children: [i, n, c, d, u],
            })),
            (m[11] = A),
            (m[12] = d),
            (m[13] = i),
            (m[14] = f))
          : (f = m[14]),
        f
      )
    }
    let aC = [
        { key: "certifyAccuracy", label: z.certifyAccuracy },
        { key: "certifyAuthority", label: z.certifyAuthority },
        { key: "confirmInternalApiUseOnly", label: z.confirmInternalApiUseOnly },
      ],
      aO = {
        organizationId: 0,
        responsibleOfficialName: 4,
        responsibleOfficialRole: 4,
        responsibleOfficialEmail: 4,
        products: 1,
        researchPurpose: 1,
        researchScopes: 1,
        primaryCountry: 2,
        additionalLocations: 2,
        additionalCountries: 2,
        selectedSafeguards: 2,
        otherSafeguardDetails: 2,
        confirmResearchSafeguards: 2,
        certifyAccuracy: 3,
        certifyAuthority: 3,
        confirmInternalApiUseOnly: 3,
      }
    function aE(e) {
      let a,
        i,
        r,
        o,
        l,
        c,
        d = (0, t.c)(28),
        u = (0, n.Ul)(y.YV),
        g = e.selectedOrganizationId,
        f = !0 === e.workEmailCheckEnabled && null == e.existingApplication
      d[0] !== e.applicantEmail || d[1] !== f
        ? ((a = f && aS(e.applicantEmail)), (d[0] = e.applicantEmail), (d[1] = f), (d[2] = a))
        : (a = d[2])
      let m = a,
        h = m ? null : e.createBusinessOrganizationAction,
        _ = !m || !e.contextAvailable || e.hasCanceledApplication
      if (d[3] !== e.organizations || d[4] !== g) {
        let a
        ;(d[6] !== g ? ((a = (e) => e.id === g), (d[6] = g), (d[7] = a)) : (a = d[7]),
          (i = e.organizations.find(a)),
          (d[3] = e.organizations),
          (d[4] = g),
          (d[5] = i))
      } else i = d[5]
      let A = i,
        [x, b] = (0, p.useState)(null)
      d[8] !== h || d[9] !== x || d[10] !== u || d[11] !== m || d[12] !== e || d[13] !== g || d[14] !== _
        ? ((r = (a) =>
            (0, s.jsxs)(s.Fragment, {
              children: [
                (0, s.jsx)(ar, {
                  variant: "application",
                  analytics: {
                    createBusinessOrganizationShown: null != h,
                    continueEnabled: a,
                    lookupFailed: e.lookupFailed ?? !1,
                  },
                  organizations: e.organizations,
                  chatgptWorkspaceOrganizationIds: e.chatgptWorkspaceOrganizationIds,
                  organizationId: g,
                  lookupPending: e.contextPending,
                  onSelectOrganization: (a) => {
                    a !== g &&
                      (e3(u, 0, {
                        action: "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_SELECT_ORGANIZATION",
                        result: "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_SUCCEEDED",
                      }),
                      b(null),
                      e.onSelectOrganization(a))
                  },
                }),
                h,
                _ && e.organizationActions?.(!m && x !== g),
              ],
            })),
          (d[8] = h),
          (d[9] = x),
          (d[10] = u),
          (d[11] = m),
          (d[12] = e),
          (d[13] = g),
          (d[14] = _),
          (d[15] = r))
        : (r = d[15])
      let v = r
      d[16] !== g
        ? ((o = (e) => {
            e.target instanceof HTMLElement && "openai-organization-search" !== e.target.getAttribute("name") && b(g)
          }),
          (d[16] = g),
          (d[17] = o))
        : (o = d[17])
      let I = `${g}:${e.existingApplication?.bioagentsApplicationReference ?? "new"}`
      return (
        d[18] !== m || d[19] !== e || d[20] !== v || d[21] !== A || d[22] !== f || d[23] !== I
          ? ((l = (0, s.jsx)(
              aL,
              { ...e, showWorkEmailCheck: f, needsWorkEmail: m, organization: A, renderOrganizationPicker: v },
              I,
            )),
            (d[18] = m),
            (d[19] = e),
            (d[20] = v),
            (d[21] = A),
            (d[22] = f),
            (d[23] = I),
            (d[24] = l))
          : (l = d[24]),
        d[25] !== o || d[26] !== l
          ? ((c = (0, s.jsx)("div", {
              className:
                "flex flex-col gap-6 rounded-2xl border border-default bg-surface p-4.5 text-sm text-default sm:p-6",
              onChangeCapture: o,
              children: l,
            })),
            (d[25] = o),
            (d[26] = l),
            (d[27] = c))
          : (c = d[27]),
        c
      )
    }
    function aL(e) {
      let a,
        i,
        r,
        o,
        l,
        c,
        d,
        u,
        f,
        h,
        _,
        A,
        b,
        v,
        P,
        S,
        R,
        T,
        j,
        N,
        C,
        O,
        E,
        L,
        w,
        M,
        k,
        D,
        U,
        H,
        V,
        G,
        B,
        W,
        F,
        Y,
        $,
        X,
        J,
        ee,
        ea,
        ei = (0, t.c)(220),
        en = (0, Z.A)()
      if (ei[0] !== en) {
        let e
        ;((e = new Intl.Collator(en.locale, { sensitivity: "base" })),
          (a = I.PO.map((e) => ({ value: e, label: en.formatDisplayName(e, { type: "region" }) ?? e })).sort((a, i) => {
            let s = ef.indexOf(a.value),
              t = ef.indexOf(i.value)
            return s >= 0 || t >= 0 ? (s < 0 ? 1 : t < 0 ? -1 : s - t) : e.compare(a.label, i.label)
          })),
          (ei[0] = en),
          (ei[1] = a))
      } else a = ei[1]
      let er = a,
        [el, eP] = (0, p.useState)(0),
        eS = 4 !== el || e.showResponsibleOfficial ? el : 2
      ;(ei[2] === Symbol.for("react.memo_cache_sentinel") ? ((i = []), (ei[2] = i)) : (i = ei[2]),
        ei[3] === Symbol.for("react.memo_cache_sentinel") ? ((r = []), (ei[3] = r)) : (r = ei[3]),
        ei[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = {
              products: i,
              researchPurpose: "",
              responsibleOfficialName: "",
              responsibleOfficialRole: "",
              responsibleOfficialEmail: "",
              researchScopes: r,
              primaryCountry: "",
              additionalLocations: null,
              additionalCountries: [],
              selectedSafeguards: [],
              otherSafeguardDetails: "",
              confirmResearchSafeguards: !1,
              certifyAccuracy: !1,
              certifyAuthority: !1,
              confirmInternalApiUseOnly: !1,
            }),
            (ei[4] = o))
          : (o = ei[4]))
      let [eR, eT] = (0, p.useState)(o),
        [ej, eN] = (0, p.useState)(null),
        [eC, eO] = (0, p.useState)(null),
        [eE, eL] = (0, p.useState)(!1),
        [ew, eM] = (0, p.useState)(!1),
        [ez, ek] = (0, p.useState)(null),
        [eD, eq] = (0, p.useState)(null),
        [eU, eH] = (0, p.useState)(null),
        [eV, eG] = (0, p.useState)(null),
        eB = (0, p.useRef)(null),
        eW = (0, p.useRef)(0)
      ;(ei[5] === Symbol.for("react.memo_cache_sentinel")
        ? ((l = () => () => {
            eW.current = eW.current + 1
          }),
          (c = []),
          (ei[5] = l),
          (ei[6] = c))
        : ((l = ei[5]), (c = ei[6])),
        (0, p.useEffect)(l, c),
        ei[7] !== ez ? ((d = null != ez && ax.has(ez)), (ei[7] = ez), (ei[8] = d)) : (d = ei[8]))
      let eF = d,
        eY = "enabled" === e.submissionAvailability,
        e$ =
          null == e.existingApplication &&
          e.contextAvailable &&
          !e.contextPending &&
          !e.workspaceHandoffRequired &&
          eY &&
          e.organization?.submissionEligible === !0,
        eK = e$ && !e.needsWorkEmail,
        eZ = e.capabilities?.discoveryApplications ? I.x9 : "gpt-rosalind-access-v2",
        eX = e.organization?.id ?? "",
        eQ = eU === eX,
        eJ = eR.products.includes("internal-api"),
        e0 = aC.filter((e) => {
          let { key: a } = e
          return "confirmInternalApiUseOnly" !== a || eJ
        }),
        e1 = {
          organizationId: e.organization?.id ?? "",
          products: eR.products,
          ...(e.showResponsibleOfficial
            ? {
                responsibleOfficialName: eR.responsibleOfficialName.trim(),
                responsibleOfficialEmail: eR.responsibleOfficialEmail.trim(),
                ...(eR.responsibleOfficialRole.trim()
                  ? { responsibleOfficialRole: eR.responsibleOfficialRole.trim() }
                  : {}),
              }
            : {}),
          researchPurpose: eR.researchPurpose.trim(),
          researchScopes: eR.researchScopes,
          primaryCountry: eR.primaryCountry,
          additionalLocations: eR.additionalLocations,
          ...("yes" === eR.additionalLocations ? { additionalCountries: eR.additionalCountries } : {}),
          selectedSafeguards: eR.selectedSafeguards,
          ...(eR.selectedSafeguards?.includes("other")
            ? { otherSafeguardDetails: eR.otherSafeguardDetails.trim() }
            : {}),
          confirmResearchSafeguards: eR.confirmResearchSafeguards,
          certifyAccuracy: eQ && eR.certifyAccuracy,
          certifyAuthority: eQ && eR.certifyAuthority,
          ...(eJ && eQ && eR.confirmInternalApiUseOnly ? { confirmInternalApiUseOnly: !0 } : {}),
        },
        e2 = { ...e1, requestedEnhancedPrivacy: !1 },
        e4 = e.capabilities?.discoveryApplications ? e2 : e1,
        e7 = JSON.stringify(e4),
        an = eD?.inquiryId,
        ar =
          eV &&
          e$ &&
          eV.organizationId === eX &&
          eV.formSchemaVersion === eZ &&
          eV.payload === e7 &&
          eV.personaInquiryId === an
            ? eV
            : null,
        ao = (0, I.mA)(
          3 === eS
            ? e2
            : {
                ...e2,
                confirmResearchSafeguards: 2 !== eS || eR.confirmResearchSafeguards,
                certifyAccuracy: !0,
                certifyAuthority: !0,
              },
        ),
        al = {}
      for (let e of ao)
        aO[e.field] !== eS ||
          al[e.field] ||
          (al[e.field] = (function (e, a) {
            if (
              "TOO_BIG" === e.issue &&
              ("researchPurpose" === e.field ||
                "otherSafeguardDetails" === e.field ||
                "responsibleOfficialName" === e.field ||
                "responsibleOfficialRole" === e.field ||
                "responsibleOfficialEmail" === e.field)
            )
              return a.formatMessage(
                {
                  id: "chatgpt.rosalind_access.validation.text_length",
                  defaultMessage: "Use no more than {maximum} characters.",
                },
                { maximum: I.XO[e.field].max },
              )
            if ("researchPurpose" === e.field) return a.formatMessage(ec.s, { minimum: I.XO.researchPurpose.minWords })
            if ("TOO_BIG" === e.issue && "additionalCountries" === e.field)
              return a.formatMessage(
                {
                  id: "chatgpt.rosalind_access.validation.additional_locations_limit",
                  defaultMessage: "Select no more than {maximum} additional countries or regions.",
                },
                { maximum: I.XO.additionalCountries.max },
              )
            if ("INVALID_VALUE" === e.issue && "researchScopes" === e.field)
              return a.formatMessage({
                id: "chatgpt.rosalind_access.validation.scope_exclusive",
                defaultMessage:
                  "Select the applicable research categories, or select \u201CNone of the above\u201D on its own.",
              })
            let i = ep[e.field]
            return i
              ? a.formatMessage(i)
              : a.formatMessage({
                  id: "chatgpt.rosalind_access.validation.valid_selection",
                  defaultMessage: "Choose a valid option.",
                })
          })(e, en))
      if (-1 === eS && !eF)
        if ("pending" === ez) {
          let e
          ;(ei[9] !== en ? ((e = en.formatMessage(z.personaPending)), (ei[9] = en), (ei[10] = e)) : (e = ei[10]),
            (al.persona = e))
        } else if ("expired" === ez) {
          let e
          ;(ei[11] !== en ? ((e = en.formatMessage(z.personaExpired)), (ei[11] = en), (ei[12] = e)) : (e = ei[12]),
            (al.persona = e))
        } else {
          let e
          ;(ei[13] !== en ? ((e = en.formatMessage(z.personaRequired)), (ei[13] = en), (ei[14] = e)) : (e = ei[14]),
            (al.persona = e))
        }
      let ac = ej === eS ? al : {}
      ei[15] !== e.showResponsibleOfficial
        ? ((u = e.showResponsibleOfficial ? [0, -1, 1, 4, 2, 3] : [0, -1, 1, 2, 3]),
          (ei[15] = e.showResponsibleOfficial),
          (ei[16] = u))
        : (u = ei[16])
      let ad = u,
        au = -1 === eS ? aA : em[eS],
        ap = eE || ew,
        ag = (0, n.Ul)(y.YV)
      ei[17] !== ao || ei[18] !== ag || ei[19] !== eS
        ? ((f = function (e, a, i, s) {
            e3(ag, eS, {
              action: e,
              result: a,
              failureReason: i,
              submissionAttemptId: s,
              validationDetails:
                "CHATGPT_WEB_ROSALIND_APPLICATION_FAILURE_REASON_VALIDATION" === i
                  ? ("CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_ADVANCE" === e
                      ? ao.filter((e) => aO[e.field] === eS)
                      : ao
                    ).flatMap(({ field: e, issue: a }) => {
                      let i = e5[e]
                      return void 0 === i
                        ? []
                        : [{ field: i, issue: q.Ur[`CHATGPT_WEB_ROSALIND_APPLICATION_VALIDATION_ISSUE_${a}`] }]
                    })
                  : void 0,
            })
          }),
          (ei[17] = ao),
          (ei[18] = ag),
          (ei[19] = eS),
          (ei[20] = f))
        : (f = ei[20])
      let af = f
      ei[21] !== eS
        ? ((h = function (e) {
            e !== eS &&
              (eP(e),
              eN(null),
              eO(null),
              requestAnimationFrame(() => {
                let a = document.getElementById(`rosalind-step-heading-${e}`)
                ;(a?.focus({ preventScroll: !0 }),
                  a?.closest("main")?.parentElement?.scrollTo({ top: 0, behavior: "instant" }))
              }))
          }),
          (ei[21] = eS),
          (ei[22] = h))
        : (h = ei[22])
      let am = h
      ei[23] !== eQ || ei[24] !== eX
        ? ((_ = function (e, a) {
            let i = aC.some((a) => a.key === e)
            ;(eT((s) => ({
              ...s,
              ...(!i || !eQ ? { certifyAccuracy: !1, certifyAuthority: !1, confirmInternalApiUseOnly: !1 } : {}),
              [e]: a,
            })),
              eH(i ? eX : null),
              eO(null))
          }),
          (ei[23] = eQ),
          (ei[24] = eX),
          (ei[25] = _))
        : (_ = ei[25])
      let ah = _,
        a_ = function () {
          if (ap || (0 === eS && e.needsWorkEmail)) return
          if (!e$) {
            ;(af(
              "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_ADVANCE",
              "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_BLOCKED",
              "CHATGPT_WEB_ROSALIND_APPLICATION_FAILURE_REASON_UNAVAILABLE",
            ),
              eO(z.organizationEligibilityUnavailable))
            return
          }
          if (Object.keys(al).length) {
            ;(af(
              "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_ADVANCE",
              "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_BLOCKED",
              "CHATGPT_WEB_ROSALIND_APPLICATION_FAILURE_REASON_VALIDATION",
            ),
              eN(eS),
              eg(eS))
            return
          }
          let a = ad[Math.min(ad.indexOf(eS) + 1, ad.length - 1)]
          ;(af(
            "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_ADVANCE",
            "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_SUCCEEDED",
          ),
            am(a))
        }
      ei[26] !== e4 ||
      ei[27] !== e7 ||
      ei[28] !== ap ||
      ei[29] !== e$ ||
      ei[30] !== am ||
      ei[31] !== eZ ||
      ei[32] !== ao ||
      ei[33] !== eF ||
      ei[34] !== eD ||
      ei[35] !== eX ||
      ei[36] !== e.organization?.name ||
      ei[37] !== af
        ? ((A = function () {
            if (!ap) {
              if (!e$) {
                ;(af(
                  "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_SUBMISSION_CONFIRMATION",
                  "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_BLOCKED",
                  "CHATGPT_WEB_ROSALIND_APPLICATION_FAILURE_REASON_UNAVAILABLE",
                ),
                  eO(z.submissionUnavailable))
                return
              }
              if (ao.length > 0 || !aH(e4, eZ) || !eF || !eD) {
                let e = ao.find(aq),
                  a = e ? (aO[e.field] ?? 3) : 3
                ;(eF || (a = -1),
                  af(
                    "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_SUBMISSION_CONFIRMATION",
                    "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_BLOCKED",
                    "CHATGPT_WEB_ROSALIND_APPLICATION_FAILURE_REASON_VALIDATION",
                  ),
                  am(a),
                  eN(a),
                  eg(a))
                return
              }
              ;(af(
                "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_SUBMISSION_CONFIRMATION",
                "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_STARTED",
              ),
                eG({
                  body: e4,
                  payload: e7,
                  organizationId: eX,
                  formSchemaVersion: eZ,
                  organizationName: e.organization?.name ?? "",
                  personaInquiryId: eD.inquiryId,
                }))
            }
          }),
          (ei[26] = e4),
          (ei[27] = e7),
          (ei[28] = ap),
          (ei[29] = e$),
          (ei[30] = am),
          (ei[31] = eZ),
          (ei[32] = ao),
          (ei[33] = eF),
          (ei[34] = eD),
          (ei[35] = eX),
          (ei[36] = e.organization?.name),
          (ei[37] = af),
          (ei[38] = A))
        : (A = ei[38])
      let ab = A
      ei[39] !== ar ||
      ei[40] !== e4 ||
      ei[41] !== e$ ||
      ei[42] !== eZ ||
      ei[43] !== ao ||
      ei[44] !== eF ||
      ei[45] !== eD ||
      ei[46] !== e ||
      ei[47] !== af ||
      ei[48] !== eE
        ? ((b = async function () {
            if (eE || !ar) return
            if (!e$ || ao.length > 0 || !aH(e4, eZ) || !eF || !eD) {
              ;(eG(null),
                af(
                  "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_SUBMIT",
                  "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_BLOCKED",
                  "CHATGPT_WEB_ROSALIND_APPLICATION_FAILURE_REASON_UNAVAILABLE",
                ),
                eO(z.submissionUnavailable))
              return
            }
            af(
              "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_SUBMISSION_CONFIRMATION",
              "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_SUCCEEDED",
            )
            try {
              ;(eB.current?.payload !== ar.payload || eB.current.formSchemaVersion !== ar.formSchemaVersion) &&
                (eB.current = {
                  key: crypto.randomUUID(),
                  correlationId: (function () {
                    try {
                      return crypto.randomUUID()
                    } catch {
                      return
                    }
                  })(),
                  payload: ar.payload,
                  formSchemaVersion: ar.formSchemaVersion,
                })
            } catch {
              ;(eG(null),
                af(
                  "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_SUBMIT",
                  "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_BLOCKED",
                  "CHATGPT_WEB_ROSALIND_APPLICATION_FAILURE_REASON_SECURE_SUBMISSION_UNAVAILABLE",
                ),
                eO(z.secureSubmissionFailed))
              return
            }
            let a = eB.current
            if (!a) return
            let i = (eW.current = eW.current + 1)
            ;(af(
              "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_SUBMIT",
              "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_STARTED",
              void 0,
              a.correlationId,
            ),
              eL(!0),
              eO(null),
              eG(null),
              await (async () => {
                try {
                  let s = await e.submitApplication({
                    body: ar.body,
                    headers: {
                      "Idempotency-Key": a.key,
                      "X-Rosalind-Form-Schema-Version": a.formSchemaVersion,
                      "X-Rosalind-Persona-Inquiry-Id": ar.personaInquiryId,
                    },
                  })
                  if (i !== eW.current) return
                  if (!s.submitted) {
                    ;(af(
                      "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_SUBMIT",
                      "application_conflict" === s.code
                        ? "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_BLOCKED"
                        : "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_FAILED",
                      (function (e) {
                        switch (e) {
                          case "application_conflict":
                            return "CHATGPT_WEB_ROSALIND_APPLICATION_FAILURE_REASON_APPLICATION_CONFLICT"
                          case "application_history_limit":
                            return "CHATGPT_WEB_ROSALIND_APPLICATION_FAILURE_REASON_APPLICATION_HISTORY_LIMIT"
                          case "application_unprocessable":
                            return "CHATGPT_WEB_ROSALIND_APPLICATION_FAILURE_REASON_APPLICATION_UNPROCESSABLE"
                          case "idempotency_conflict":
                            return "CHATGPT_WEB_ROSALIND_APPLICATION_FAILURE_REASON_IDEMPOTENCY_CONFLICT"
                          case "organization_unavailable":
                          case "submission_policy_changed":
                            return "CHATGPT_WEB_ROSALIND_APPLICATION_FAILURE_REASON_ORGANIZATION_UNAVAILABLE"
                          case "submissions_disabled":
                            return "CHATGPT_WEB_ROSALIND_APPLICATION_FAILURE_REASON_UNAVAILABLE"
                          case "invalid_backend_response":
                            return "CHATGPT_WEB_ROSALIND_APPLICATION_FAILURE_REASON_INVALID_RESPONSE"
                          case "backend_unavailable":
                          case "invalid_application":
                          case "invalid_idempotency_key":
                            return "CHATGPT_WEB_ROSALIND_APPLICATION_FAILURE_REASON_REQUEST_FAILED"
                        }
                      })(s.code),
                      a.correlationId,
                    ),
                      "idempotency_conflict" === s.code && (eB.current = null),
                      "organization_unavailable" === s.code || "submission_policy_changed" === s.code
                        ? eO(z.organizationUnavailable)
                        : "application_unprocessable" === s.code
                          ? eO(z.applicationUnprocessable)
                          : "application_history_limit" === s.code
                            ? eO(z.applicationHistoryLimit)
                            : eO(z.submissionFailed))
                    return
                  }
                  s.organizationId === ar.body.organizationId && /^[0-9a-f]{64}$/.test(s.bioagentsApplicationReference)
                    ? ((eB.current = null),
                      af(
                        "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_SUBMIT",
                        "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_SUCCEEDED",
                        void 0,
                        a.correlationId,
                      ),
                      e.onApplicationSubmitted(s, ar.body))
                    : (af(
                        "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_SUBMIT",
                        "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_UNCONFIRMED",
                        "CHATGPT_WEB_ROSALIND_APPLICATION_FAILURE_REASON_INVALID_RESPONSE",
                        a.correlationId,
                      ),
                      eO(z.submissionUnconfirmed))
                } catch {
                  i === eW.current &&
                    (af(
                      "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_SUBMIT",
                      "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_UNCONFIRMED",
                      "CHATGPT_WEB_ROSALIND_APPLICATION_FAILURE_REASON_REQUEST_FAILED",
                      a.correlationId,
                    ),
                    eO(z.submissionUnconfirmed))
                }
              })().finally(() => {
                i === eW.current && eL(!1)
              }))
          }),
          (ei[39] = ar),
          (ei[40] = e4),
          (ei[41] = e$),
          (ei[42] = eZ),
          (ei[43] = ao),
          (ei[44] = eF),
          (ei[45] = eD),
          (ei[46] = e),
          (ei[47] = af),
          (ei[48] = eE),
          (ei[49] = b))
        : (b = ei[49])
      let av = b,
        aI = z.organizationEligibilityUnavailable
      e.organizations.length
        ? e.contextAvailable
          ? eY
            ? e.organization?.submissionEligible === !1 && (aI = z.organizationNotEligible)
            : (aI = z.submissionUnavailable)
          : (aI = z.organizationEligibilityUnavailable)
        : (aI = z.noOrganizations)
      let aP = ad[Math.max(ad.indexOf(eS) - 1, 0)],
        aS = 3 === eS ? z.submit : z.next
      ;(eE && (aS = z.submitting),
        ei[50] !== eS ? ((v = (0, s.jsx)(e6, { step: eS })), (ei[50] = eS), (ei[51] = v)) : (v = ei[51]))
      let aR = String(eS)
      ;(ei[52] !== en ? ((P = en.formatMessage(z.applicationProgress)), (ei[52] = en), (ei[53] = P)) : (P = ei[53]),
        ei[54] !== ap || ei[55] !== ad || ei[56] !== eS
          ? ((S = ad.map((e, a) => {
              let i
              return (
                (i = 4 === e ? z.responsibleOfficial : -1 === e ? aA.title : em[e].title),
                { id: String(e), label: (0, s.jsx)(g.A, { ...i }), disabled: ap || a > ad.indexOf(eS) }
              )
            })),
            (ei[54] = ap),
            (ei[55] = ad),
            (ei[56] = eS),
            (ei[57] = S))
          : (S = ei[57]),
        ei[58] !== am ? ((R = (e) => am(Number(e))), (ei[58] = am), (ei[59] = R)) : (R = ei[59]),
        ei[60] !== aR || ei[61] !== P || ei[62] !== S || ei[63] !== R
          ? ((T = (0, s.jsx)(aa.K, { currentStep: aR, ariaLabel: P, steps: S, onStepSelect: R })),
            (ei[60] = aR),
            (ei[61] = P),
            (ei[62] = S),
            (ei[63] = R),
            (ei[64] = T))
          : (T = ei[64]),
        ei[65] !== v || ei[66] !== T
          ? ((j = (0, s.jsxs)(s.Fragment, { children: [v, T] })), (ei[65] = v), (ei[66] = T), (ei[67] = j))
          : (j = ei[67]))
      let aT = j
      if (0 === eS) {
        let a,
          i,
          t,
          n,
          r,
          o,
          l,
          c,
          d,
          u,
          p,
          f,
          h,
          _,
          A =
            "unsupported-workspace" !== e.submissionAvailability &&
            !e$ &&
            !e.contextPending &&
            null == e.existingApplication
        return (
          ei[68] !== eS ? ((a = (0, s.jsx)(e6, { step: eS })), (ei[68] = eS), (ei[69] = a)) : (a = ei[69]),
          ei[70] === Symbol.for("react.memo_cache_sentinel")
            ? ((i = (0, s.jsx)("h2", {
                id: "rosalind-step-heading-0",
                tabIndex: -1,
                className: "text-sm leading-5 text-secondary",
                children: (0, s.jsx)(g.A, {
                  id: "rosalind.customerApplication.currentOrganization",
                  defaultMessage: "Current organization:",
                }),
              })),
              (ei[70] = i))
            : (i = ei[70]),
          ei[71] !== eK || ei[72] !== e.renderOrganizationPicker
            ? ((t = e.renderOrganizationPicker(eK)), (ei[71] = eK), (ei[72] = e.renderOrganizationPicker), (ei[73] = t))
            : (t = ei[73]),
          ei[74] !== e.applicantEmail ||
          ei[75] !== e.embedded ||
          ei[76] !== e.needsWorkEmail ||
          ei[77] !== e.showWorkEmailCheck
            ? ((n =
                e.showWorkEmailCheck &&
                e.applicantEmail &&
                (0, s.jsxs)("div", {
                  className: "flex min-w-0 flex-col items-start gap-1.5",
                  children: [
                    (0, s.jsx)("p", {
                      className: "break-words select-text",
                      children: (0, s.jsx)(g.A, {
                        id: "rosalind.customerApplication.signedInEmail",
                        defaultMessage: "Signed in as {email}",
                        values: { email: (0, s.jsx)("bdi", { children: e.applicantEmail }, "email") },
                      }),
                    }),
                    e.needsWorkEmail
                      ? (0, s.jsx)(e9.l, {
                          variant: "errorNotice",
                          role: "note",
                          content: (0, s.jsx)("p", {
                            className: "text-danger-surface",
                            children: (0, s.jsx)(g.A, {
                              id: "rosalind.customerApplication.personalEmail",
                              defaultMessage:
                                "You\u2019re signed in with a personal email. {hasAccountMenu, select, true {Open the account menu in the top right and switch to a work or institutional email whose domain matches your organization\u2019s website.} other {Open this application in a browser and sign in with a work or institutional email whose domain matches your organization\u2019s website.}}",
                              values: { hasAccountMenu: !e.embedded && (0, ai.x)({ browser: !0 }) },
                            }),
                          }),
                        })
                      : (0, s.jsx)("p", {
                          className: "text-sm leading-5 text-secondary",
                          children: (0, s.jsx)(g.A, {
                            id: "rosalind.customerApplication.workEmail",
                            defaultMessage:
                              "Use a work or institutional email whose domain matches your organization\u2019s website. We\u2019ll send a code to this address during verification.",
                          }),
                        }),
                  ],
                })),
              (ei[74] = e.applicantEmail),
              (ei[75] = e.embedded),
              (ei[76] = e.needsWorkEmail),
              (ei[77] = e.showWorkEmailCheck),
              (ei[78] = n))
            : (n = ei[78]),
          ei[79] !== t || ei[80] !== n
            ? ((r = (0, s.jsxs)("section", {
                className: "flex min-w-0 flex-col gap-3 border-b border-default pb-6",
                children: [i, t, n],
              })),
              (ei[79] = t),
              (ei[80] = n),
              (ei[81] = r))
            : (r = ei[81]),
          ei[82] !== e.showWorkEmailCheck
            ? ((o =
                e.showWorkEmailCheck &&
                (0, s.jsx)("p", {
                  className: "text-base leading-relaxed text-secondary",
                  children: (0, s.jsx)(g.A, {
                    id: "rosalind.customerApplication.organizationEligibility",
                    defaultMessage:
                      "Apply for access to <model>GPT-Rosalind</model> on behalf of your company or institution. Select its eligible ChatGPT workspace (such as Business or Enterprise) or its API organization. We don\u2019t accept applications for personal use.",
                    values: { model: aU },
                  }),
                })),
              (ei[82] = e.showWorkEmailCheck),
              (ei[83] = o))
            : (o = ei[83]),
          ei[84] !== e.existingApplication || ei[85] !== e.showWorkEmailCheck
            ? ((l =
                !e.existingApplication &&
                (0, s.jsxs)("div", {
                  className: "flex flex-col gap-6",
                  children: [
                    !e.showWorkEmailCheck &&
                      (0, s.jsx)("p", {
                        className: "text-base leading-relaxed text-secondary",
                        children: (0, s.jsx)(g.A, {
                          id: "rosalind.customerApplication.introduction",
                          defaultMessage:
                            "Apply for expanded access to <model>GPT-Rosalind</model> for scientific research in ChatGPT, Codex, or the API.",
                          values: { model: aU },
                        }),
                      }),
                    (0, s.jsxs)("section", {
                      className: "flex flex-col gap-2",
                      children: [
                        (0, s.jsx)("h3", {
                          className: "font-medium",
                          children: (0, s.jsx)(g.A, {
                            id: "rosalind.labEntrypoint.approvalHeading",
                            defaultMessage: "Once you\u2019re approved",
                          }),
                        }),
                        (0, s.jsx)("p", {
                          className: "leading-relaxed text-secondary",
                          children: (0, s.jsx)(g.A, {
                            id: "rosalind.customerApplication.approvalDescription",
                            defaultMessage:
                              "An organization owner or administrator activates access, then assigns it to individuals up to your organization\u2019s seat limit.",
                          }),
                        }),
                      ],
                    }),
                    (0, s.jsxs)("section", {
                      className: "flex flex-col gap-3 rounded-xl bg-secondary-soft p-5",
                      children: [
                        (0, s.jsx)("h3", {
                          className: "font-medium",
                          children: (0, s.jsx)(g.A, {
                            id: "rosalind.labEntrypoint.requirementsHeading",
                            defaultMessage: "What you\u2019ll need",
                          }),
                        }),
                        (0, s.jsxs)("ul", {
                          className: "flex list-disc flex-col gap-2.5 ps-4.5 text-secondary",
                          children: [
                            (0, s.jsx)("li", {
                              children: (0, s.jsx)(g.A, {
                                id: "rosalind.customerApplication.identityRequirements",
                                defaultMessage: "Identity and business details",
                              }),
                            }),
                            (0, s.jsx)("li", {
                              children: (0, s.jsx)(g.A, {
                                id: "rosalind.labEntrypoint.researchPlans",
                                defaultMessage: "Research plans and intended use",
                              }),
                            }),
                            (0, s.jsx)("li", {
                              children: (0, s.jsx)(g.A, {
                                id: "rosalind.labEntrypoint.safeguards",
                                defaultMessage: "Access locations and research safeguards",
                              }),
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                })),
              (ei[84] = e.existingApplication),
              (ei[85] = e.showWorkEmailCheck),
              (ei[86] = l))
            : (l = ei[86]),
          ei[87] !== e.contextPending
            ? ((c =
                e.contextPending &&
                (0, s.jsx)("p", {
                  className: "text-xs leading-4.5 text-secondary select-text",
                  role: "status",
                  children: (0, s.jsx)(g.A, { ...z.organizationsLoading }),
                })),
              (ei[87] = e.contextPending),
              (ei[88] = c))
            : (c = ei[88]),
          ei[89] !== e.needsWorkEmail || ei[90] !== e.workspaceHandoffRequired || ei[91] !== A || ei[92] !== aI
            ? ((d =
                A &&
                !e.needsWorkEmail &&
                (0, s.jsx)("p", {
                  className: "text-xs leading-4.5 text-secondary select-text",
                  role: "alert",
                  children: e.workspaceHandoffRequired
                    ? (0, s.jsx)(g.A, {
                        id: "codex.rosalind.workspaceRecovery.required",
                        defaultMessage: "Open this organization\u2019s workspace to continue",
                      })
                    : (0, s.jsx)(g.A, { ...aI }),
                })),
              (ei[89] = e.needsWorkEmail),
              (ei[90] = e.workspaceHandoffRequired),
              (ei[91] = A),
              (ei[92] = aI),
              (ei[93] = d))
            : (d = ei[93]),
          ei[94] !== e.contextAvailable ||
          ei[95] !== e.needsWorkEmail ||
          ei[96] !== e.onRetryContext ||
          ei[97] !== A ||
          ei[98] !== eY
            ? ((u =
                A &&
                (!e.contextAvailable || (!e.needsWorkEmail && eY)) &&
                (0, s.jsx)(m.$, {
                  color: "secondary",
                  size: "dialogAction",
                  type: "button",
                  onClick: e.onRetryContext,
                  children: (0, s.jsx)(g.A, { ...z.retryOrganizationLookup }),
                })),
              (ei[94] = e.contextAvailable),
              (ei[95] = e.needsWorkEmail),
              (ei[96] = e.onRetryContext),
              (ei[97] = A),
              (ei[98] = eY),
              (ei[99] = u))
            : (u = ei[99]),
          ei[100] !== eC
            ? ((p =
                eC &&
                (0, s.jsx)("p", {
                  className: "text-sm text-danger",
                  role: "alert",
                  children: (0, s.jsx)(g.A, { ...eC }),
                })),
              (ei[100] = eC),
              (ei[101] = p))
            : (p = ei[101]),
          ei[102] !== eK ||
          ei[103] !== a_ ||
          ei[104] !== e.canceledApplicationUrl ||
          ei[105] !== e.existingApplication ||
          ei[106] !== e.existingApplicationStatus ||
          ei[107] !== e.onRetryContext ||
          ei[108] !== e.workspaceHandoffRequired
            ? ((f = e.existingApplication
                ? (e.existingApplicationStatus ??
                  (!e.workspaceHandoffRequired &&
                    (0, s.jsx)(m.$, {
                      color: "secondary",
                      size: "dialogAction",
                      type: "button",
                      onClick: e.onRetryContext,
                      children: (0, s.jsx)(g.A, { ...z.retryOrganizationLookup }),
                    })))
                : (0, s.jsxs)("div", {
                    className: "flex flex-wrap items-center gap-3",
                    children: [
                      (0, s.jsxs)(m.$, {
                        color: "primary",
                        size: "dialogAction",
                        type: "button",
                        disabled: !eK,
                        onClick: a_,
                        children: [
                          (0, s.jsx)(g.A, {
                            id: "rosalind.labEntrypoint.continueApplication",
                            defaultMessage: "Continue application",
                          }),
                          (0, s.jsx)(K.Imh, {}),
                        ],
                      }),
                      e.canceledApplicationUrl &&
                        (0, s.jsx)(m.z, {
                          to: e.canceledApplicationUrl,
                          color: "secondary",
                          size: "dialogAction",
                          children: (0, s.jsx)(g.A, {
                            id: "chatgpt.rosalind_access.customer.view_canceled_application",
                            defaultMessage: "View canceled application",
                          }),
                        }),
                    ],
                  })),
              (ei[102] = eK),
              (ei[103] = a_),
              (ei[104] = e.canceledApplicationUrl),
              (ei[105] = e.existingApplication),
              (ei[106] = e.existingApplicationStatus),
              (ei[107] = e.onRetryContext),
              (ei[108] = e.workspaceHandoffRequired),
              (ei[109] = f))
            : (f = ei[109]),
          ei[110] !== c || ei[111] !== d || ei[112] !== u || ei[113] !== p || ei[114] !== f
            ? ((h = (0, s.jsxs)("div", { className: "flex min-w-0 flex-col gap-6", children: [c, d, u, p, f] })),
              (ei[110] = c),
              (ei[111] = d),
              (ei[112] = u),
              (ei[113] = p),
              (ei[114] = f),
              (ei[115] = h))
            : (h = ei[115]),
          ei[116] !== a || ei[117] !== r || ei[118] !== o || ei[119] !== l || ei[120] !== h
            ? ((_ = (0, s.jsxs)(s.Fragment, { children: [a, r, o, l, h] })),
              (ei[116] = a),
              (ei[117] = r),
              (ei[118] = o),
              (ei[119] = l),
              (ei[120] = h),
              (ei[121] = _))
            : (_ = ei[121]),
          _
        )
      }
      let aE = 4 === eS
      ;(ei[122] !== a_ || ei[123] !== ab || ei[124] !== eS
        ? ((N = (e) => {
            ;(e.preventDefault(), 3 === eS ? ab() : a_())
          }),
          (ei[122] = a_),
          (ei[123] = ab),
          (ei[124] = eS),
          (ei[125] = N))
        : (N = ei[125]),
        ei[126] !== eR ||
        ei[127] !== e$ ||
        ei[128] !== ap ||
        ei[129] !== au ||
        ei[130] !== ah ||
        ei[131] !== ac ||
        ei[132] !== eS
          ? ((C =
              4 === eS
                ? (0, s.jsxs)(s.Fragment, {
                    children: [
                      (0, s.jsx)("h2", {
                        className: "sr-only",
                        id: `rosalind-step-heading-${eS}`,
                        tabIndex: -1,
                        children: (0, s.jsx)(g.A, { ...z.responsibleOfficial }),
                      }),
                      (0, s.jsx)(eI, { answers: eR, fieldErrors: ac, disabled: !e$ || ap, onChange: ah }),
                    ],
                  })
                : (0, s.jsxs)("div", {
                    className: "flex flex-col gap-1",
                    children: [
                      (0, s.jsxs)("h2", {
                        className: "text-heading-sm leading-6 font-medium select-none",
                        id: `rosalind-step-heading-${eS}`,
                        tabIndex: -1,
                        children: [
                          (0, s.jsx)("span", { className: "sr-only", children: (0, s.jsx)(g.A, { ...au.heading }) }),
                          (0, s.jsx)("span", {
                            "aria-hidden": "true",
                            children: (0, s.jsx)(g.A, { ...au.visualHeading }),
                          }),
                        ],
                      }),
                      (0, s.jsx)("p", {
                        className: "text-sm text-secondary",
                        children: (0, s.jsx)(g.A, { ...au.visualDescription }),
                      }),
                    ],
                  })),
            (ei[126] = eR),
            (ei[127] = e$),
            (ei[128] = ap),
            (ei[129] = au),
            (ei[130] = ah),
            (ei[131] = ac),
            (ei[132] = eS),
            (ei[133] = C))
          : (C = ei[133]),
        ei[134] !== ac ||
        ei[135] !== ez ||
        ei[136] !== e.checkPersona ||
        ei[137] !== e.organization ||
        ei[138] !== e.startPersona ||
        ei[139] !== eS
          ? ((O =
              -1 === eS &&
              e.organization &&
              (0, s.jsxs)("section", {
                className: "flex flex-col gap-3",
                "data-validation-field": "persona",
                children: [
                  (0, s.jsx)(
                    ay,
                    {
                      organizationId: e.organization.id,
                      previousStatus: ez,
                      startPersona: e.startPersona,
                      checkPersona: e.checkPersona,
                      onStatusChange: (e, a) => {
                        ;(ek(e), eq(a))
                      },
                      onActivityChange: eM,
                    },
                    e.organization.id,
                  ),
                  (0, s.jsx)(eb, { field: "persona", error: ac.persona }),
                ],
              })),
            (ei[134] = ac),
            (ei[135] = ez),
            (ei[136] = e.checkPersona),
            (ei[137] = e.organization),
            (ei[138] = e.startPersona),
            (ei[139] = eS),
            (ei[140] = O))
          : (O = ei[140]),
        ei[141] !== eR ||
        ei[142] !== ap ||
        ei[143] !== ah ||
        ei[144] !== ac ||
        ei[145] !== e.capabilities ||
        ei[146] !== e.hasWorkspace ||
        ei[147] !== eS
          ? ((E =
              1 === eS &&
              (0, s.jsxs)(s.Fragment, {
                children: [
                  (0, s.jsx)(aN, { capabilities: e.capabilities }),
                  (0, s.jsxs)("fieldset", {
                    className: "flex min-w-0 flex-col gap-3",
                    disabled: ap,
                    "data-validation-field": "products",
                    ...eu("products", ac.products),
                    children: [
                      (0, s.jsx)("legend", {
                        className: "text-sm leading-5 font-medium select-none",
                        children: (0, s.jsx)(g.A, { ...z.requestedAccessVisualHeading }),
                      }),
                      (0, s.jsx)("p", {
                        className: "text-sm leading-5 text-secondary select-text",
                        children: (0, s.jsx)(g.A, { ...z.requestedAccessVisualDescription }),
                      }),
                      (0, s.jsx)("div", {
                        className: "flex flex-col gap-2.5",
                        children: eh.map((a) =>
                          (0, s.jsx)(
                            e8.m,
                            {
                              content:
                                "chatgpt-codex" !== a.id || e.hasWorkspace
                                  ? null
                                  : (0, s.jsx)(g.A, {
                                      id: "rosalind.application.workspaceRequiredTooltip",
                                      defaultMessage: "You must be signed into an account with a ChatGPT workspace",
                                    }),
                              children: (0, s.jsx)(e8.m.TriggerDecorator, {
                                focusable: "chatgpt-codex" === a.id && !e.hasWorkspace,
                                unstyled: !0,
                                children: (0, s.jsxs)("label", {
                                  htmlFor: `product-${a.id}`,
                                  className:
                                    "group relative grid min-h-18 cursor-interaction grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-0.5 rounded-xl border border-default p-3 select-none data-[disabled=true]:cursor-not-allowed data-[disabled=true]:bg-secondary-soft data-[disabled=true]:text-disabled data-[state=selected]:border-text",
                                  "data-disabled": "chatgpt-codex" === a.id && !e.hasWorkspace,
                                  "data-state": eR.products.includes(a.id) ? "selected" : "unselected",
                                  children: [
                                    (0, s.jsx)("span", {
                                      className:
                                        "row-span-2 flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary-soft",
                                      children: (0, s.jsx)(a.Icon, {}),
                                    }),
                                    (0, s.jsxs)("span", {
                                      className: "text-sm font-medium",
                                      children: [
                                        (0, s.jsx)("span", {
                                          className: "sr-only",
                                          children: (0, s.jsx)(g.A, { ...a.title }),
                                        }),
                                        (0, s.jsx)("span", {
                                          "aria-hidden": "true",
                                          children: (0, s.jsx)(g.A, { ...a.visualTitle }),
                                        }),
                                      ],
                                    }),
                                    (0, s.jsx)("span", {
                                      className:
                                        "col-start-2 text-xs leading-5 text-secondary select-text group-data-[disabled=true]:text-disabled",
                                      children: (0, s.jsx)(g.A, { ...a.description }),
                                    }),
                                    (0, s.jsx)(et.S, {
                                      id: `product-${a.id}`,
                                      name: `product-${a.id}`,
                                      className: "col-start-3 row-span-2 row-start-1",
                                      checked: eR.products.includes(a.id),
                                      disabled: ap || ("chatgpt-codex" === a.id && !e.hasWorkspace),
                                      onCheckedChange: (e) =>
                                        ah(
                                          "products",
                                          e ? [...eR.products, a.id] : eR.products.filter((e) => e !== a.id),
                                        ),
                                      size: "sm",
                                      variant: "choice",
                                    }),
                                  ],
                                }),
                              }),
                            },
                            a.id,
                          ),
                        ),
                      }),
                      (0, s.jsx)(eb, { field: "products", error: ac.products }),
                    ],
                  }),
                  (0, s.jsx)(ey, {
                    capabilities: e.capabilities,
                    researchPurpose: eR.researchPurpose,
                    researchScopes: eR.researchScopes,
                    fieldErrors: ac,
                    disabled: ap,
                    setResearchPurpose: (e) => ah("researchPurpose", e),
                    toggleResearchScope: (e, a) => {
                      let i = eR.researchScopes.filter((a) => a !== e)
                      ;(a &&
                        (i =
                          "none" === e ? ["none"] : [...eR.researchScopes.filter((a) => "none" !== a && a !== e), e]),
                        ah("researchScopes", i))
                    },
                  }),
                ],
              })),
            (ei[141] = eR),
            (ei[142] = ap),
            (ei[143] = ah),
            (ei[144] = ac),
            (ei[145] = e.capabilities),
            (ei[146] = e.hasWorkspace),
            (ei[147] = eS),
            (ei[148] = E))
          : (E = ei[148]),
        ei[149] !== eR ||
        ei[150] !== ap ||
        ei[151] !== er ||
        ei[152] !== ah ||
        ei[153] !== ac ||
        ei[154] !== en ||
        ei[155] !== eS
          ? ((L =
              2 === eS &&
              (0, s.jsxs)(s.Fragment, {
                children: [
                  (0, s.jsxs)("div", {
                    className: "flex flex-col gap-2",
                    "data-validation-field": "primaryCountry",
                    children: [
                      (0, s.jsxs)("label", {
                        id: "primary-country-label",
                        className: "text-sm leading-5 font-medium select-none",
                        htmlFor: "primary-country",
                        children: [
                          (0, s.jsx)("span", {
                            className: "sr-only",
                            children: (0, s.jsx)(g.A, { ...z.primaryCountry }),
                          }),
                          (0, s.jsx)("span", {
                            "aria-hidden": !0,
                            children: (0, s.jsx)(g.A, { ...z.primaryCountryVisualHeading }),
                          }),
                        ],
                      }),
                      (0, s.jsx)("p", {
                        id: "primary-country-help",
                        className: "text-sm leading-5 text-secondary select-text",
                        children: (0, s.jsx)(g.A, { ...z.primaryCountryVisualDescription }),
                      }),
                      (0, s.jsx)(as.x, {
                        id: "primary-country",
                        describedBy: `primary-country-help${ac.primaryCountry ? ` ${ed("primaryCountry")}` : ""}`,
                        options: er,
                        placeholder: (0, s.jsx)(g.A, { ...z.countryPlaceholder }),
                        searchLabel: en.formatMessage(z.additionalCountriesSearch),
                        noResults: (0, s.jsx)(g.A, { ...z.additionalCountriesNoResults }),
                        value: eR.primaryCountry,
                        disabled: ap,
                        invalid: !!ac.primaryCountry || void 0,
                        onChange: (e) => {
                          ;(ah("primaryCountry", e),
                            eT((a) => ({ ...a, additionalCountries: a.additionalCountries.filter((a) => a !== e) })))
                        },
                      }),
                      (0, s.jsx)(eb, { field: "primaryCountry", error: ac.primaryCountry }),
                    ],
                  }),
                  (0, s.jsxs)("fieldset", {
                    className: "flex min-w-0 flex-col gap-4",
                    disabled: ap,
                    "data-validation-field": "additionalLocations",
                    ...eu("additionalLocations", ac.additionalLocations),
                    children: [
                      (0, s.jsx)(eo.I3, {
                        id: "additional-locations-label",
                        as: "legend",
                        children: (0, s.jsx)(g.A, { ...z.additionalLocationsVisualHeading }),
                      }),
                      (0, s.jsx)("div", {
                        className: "pb-2",
                        children: (0, s.jsx)(ae.e, {
                          className: "flex-wrap gap-2",
                          "aria-labelledby": "additional-locations-label",
                          joined: !1,
                          role: "group",
                          children: ["no", "yes", "unsure"].map((e) =>
                            (0, s.jsx)(
                              m.$,
                              {
                                id: `additional-locations-${e}`,
                                "aria-pressed": eR.additionalLocations === e,
                                color: eR.additionalLocations === e ? "tinted" : "outlineSubtle",
                                radius: "full",
                                size: "cardAction",
                                type: "button",
                                onClick: () => {
                                  ;(ah("additionalLocations", e), "yes" !== e && eT(aD))
                                },
                                children: (0, s.jsx)(g.A, {
                                  ...{ yes: z.additionalYes, no: z.additionalNo, unsure: z.additionalUnsure }[e],
                                }),
                              },
                              e,
                            ),
                          ),
                        }),
                      }),
                      (0, s.jsx)(eb, { field: "additionalLocations", error: ac.additionalLocations }),
                    ],
                  }),
                  "yes" === eR.additionalLocations &&
                    (0, s.jsxs)("div", {
                      className: "flex flex-col gap-2",
                      "data-validation-field": "additionalCountries",
                      children: [
                        (0, s.jsx)("label", {
                          id: "additional-countries-label",
                          className: "text-sm leading-5 font-medium select-none",
                          htmlFor: "additional-countries",
                          children: (0, s.jsx)(g.A, { ...z.additionalCountries }),
                        }),
                        (0, s.jsx)(as.x, {
                          id: "additional-countries",
                          multiple: !0,
                          value: eR.additionalCountries,
                          options: er
                            .filter((e) => e.value !== eR.primaryCountry)
                            .map((e) => ({
                              ...e,
                              disabled:
                                eR.additionalCountries.length >= I.XO.additionalCountries.max &&
                                !eR.additionalCountries.includes(e.value),
                            })),
                          placeholder: (0, s.jsx)(g.A, { ...z.additionalCountriesPlaceholder }),
                          searchLabel: en.formatMessage(z.additionalCountriesSearch),
                          noResults: (0, s.jsx)(g.A, { ...z.additionalCountriesNoResults }),
                          disabled: ap,
                          invalid: !!ac.additionalCountries || void 0,
                          describedBy: ac.additionalCountries ? ed("additionalCountries") : void 0,
                          onChange: (e) => {
                            ;(e.length < eR.additionalCountries.length || e.length <= I.XO.additionalCountries.max) &&
                              ah("additionalCountries", e)
                          },
                        }),
                        (0, s.jsx)(eb, { field: "additionalCountries", error: ac.additionalCountries }),
                      ],
                    }),
                  (0, s.jsxs)("fieldset", {
                    className: "flex min-w-0 flex-col gap-3",
                    disabled: ap,
                    "data-validation-field": "selectedSafeguards",
                    children: [
                      (0, s.jsxs)("legend", {
                        className: "flex items-baseline gap-2 text-sm leading-5 font-medium select-none",
                        children: [
                          (0, s.jsx)(g.A, { ...z.safeguardsVisualHeading }),
                          (0, s.jsx)("span", {
                            className: "font-normal text-tertiary",
                            children: (0, s.jsx)(g.A, { ...z.safeguardsOptionalLabel }),
                          }),
                        ],
                      }),
                      (0, s.jsx)("p", {
                        className: "text-sm leading-5 text-secondary select-text",
                        children: (0, s.jsx)(g.A, { ...z.safeguardsVisualDescription }),
                      }),
                      (0, s.jsx)("div", {
                        className: "grid gap-3 sm:grid-cols-2",
                        children: eA.map((e) =>
                          (0, s.jsx)(
                            ex,
                            {
                              id: `safeguard-${e.id}`,
                              checked: eR.selectedSafeguards?.includes(e.id) ?? !1,
                              onChange: (a) => {
                                ;(ah(
                                  "selectedSafeguards",
                                  a
                                    ? [...(eR.selectedSafeguards ?? []), e.id]
                                    : eR.selectedSafeguards?.filter((a) => a !== e.id),
                                ),
                                  "other" !== e.id || a || eT(ak))
                              },
                              title: (0, s.jsxs)(s.Fragment, {
                                children: [
                                  (0, s.jsx)("span", {
                                    className: "sr-only",
                                    children: (0, s.jsx)(g.A, { ...e.title }),
                                  }),
                                  (0, s.jsx)("span", {
                                    "aria-hidden": !0,
                                    children: (0, s.jsx)(g.A, { ...e.visualTitle }),
                                  }),
                                ],
                              }),
                            },
                            e.id,
                          ),
                        ),
                      }),
                    ],
                  }),
                  eR.selectedSafeguards?.includes("other") &&
                    (0, s.jsxs)("div", {
                      className: "flex flex-col gap-2",
                      "data-validation-field": "otherSafeguardDetails",
                      children: [
                        (0, s.jsx)("label", {
                          className: "text-sm leading-5 font-medium select-none",
                          htmlFor: "other-safeguard-details",
                          children: (0, s.jsx)(g.A, { ...z.otherSafeguards }),
                        }),
                        (0, s.jsx)(es, {
                          id: "other-safeguard-details",
                          name: "other-safeguard-details",
                          variant: "outline",
                          size: "2xl",
                          resize: "vertical",
                          maxHeight: "none",
                          value: eR.otherSafeguardDetails,
                          onChange: (e) => ah("otherSafeguardDetails", e.target.value),
                          maxLength: I.XO.otherSafeguardDetails.max,
                          disabled: ap,
                          ...eu("otherSafeguardDetails", ac.otherSafeguardDetails),
                        }),
                        (0, s.jsx)(eb, { field: "otherSafeguardDetails", error: ac.otherSafeguardDetails }),
                      ],
                    }),
                  (0, s.jsxs)("div", {
                    className: "flex flex-col gap-2 rounded-xl bg-secondary-soft p-4",
                    "data-validation-field": "confirmResearchSafeguards",
                    children: [
                      (0, s.jsx)(ex, {
                        id: "confirm-research-safeguards",
                        checked: eR.confirmResearchSafeguards,
                        onChange: (e) => ah("confirmResearchSafeguards", e),
                        invalid: !!ac.confirmResearchSafeguards,
                        describedBy: ac.confirmResearchSafeguards
                          ? "application-error-confirmResearchSafeguards"
                          : void 0,
                        title: (0, s.jsx)(g.A, { ...z.safeguardsConfirmation }),
                      }),
                      (0, s.jsx)(eb, { field: "confirmResearchSafeguards", error: ac.confirmResearchSafeguards }),
                    ],
                  }),
                ],
              })),
            (ei[149] = eR),
            (ei[150] = ap),
            (ei[151] = er),
            (ei[152] = ah),
            (ei[153] = ac),
            (ei[154] = en),
            (ei[155] = eS),
            (ei[156] = L))
          : (L = ei[156]))
      let aL =
        3 === eS &&
        (0, s.jsxs)(s.Fragment, {
          children: [
            (0, s.jsxs)("div", {
              className: "flex flex-col gap-4",
              children: [
                (0, s.jsx)(Q.e, {
                  title: (0, s.jsx)(g.A, { ...z.summaryOrganization }),
                  disabled: ap,
                  onEdit: () => am(0),
                  children: (0, s.jsx)(ev, { label: z.summaryOrganization, children: e.organization?.name }),
                }),
                (0, s.jsxs)(Q.e, {
                  title: (0, s.jsx)(g.A, { id: "rosalind.review.research", defaultMessage: "Research" }),
                  disabled: ap,
                  onEdit: () => am(1),
                  children: [
                    (0, s.jsx)(ev, {
                      label: z.researchPurposeSummary,
                      children: (0, s.jsx)("span", { className: "whitespace-pre-wrap", children: eR.researchPurpose }),
                    }),
                    (0, s.jsx)(ev, {
                      label: z.summaryScope,
                      children: (0, s.jsx)(x.dT, {
                        type: "unit",
                        value: e_.filter((e) => eR.researchScopes.includes(e.id)).map(az),
                      }),
                    }),
                    (0, s.jsx)(ev, {
                      label: z.requestedAccess,
                      children: (0, s.jsx)(x.dT, {
                        type: "unit",
                        value: eh.filter((e) => eR.products.includes(e.id)).map(aM),
                      }),
                    }),
                  ],
                }),
                e.showResponsibleOfficial &&
                  (0, s.jsxs)(Q.e, {
                    title: (0, s.jsx)(g.A, { ...z.responsibleOfficial }),
                    disabled: ap,
                    onEdit: () => am(4),
                    children: [
                      (0, s.jsx)(ev, { label: z.responsibleOfficialName, children: e1.responsibleOfficialName }),
                      (0, s.jsx)(ev, { label: z.responsibleOfficialEmail, children: e1.responsibleOfficialEmail }),
                      e1.responsibleOfficialRole &&
                        (0, s.jsx)(ev, { label: z.responsibleOfficialRole, children: e1.responsibleOfficialRole }),
                    ],
                  }),
                (0, s.jsxs)(Q.e, {
                  title: (0, s.jsx)(g.A, { ...z.locationsStep }),
                  disabled: ap,
                  onEdit: () => am(2),
                  children: [
                    (0, s.jsx)(ev, {
                      label: z.summaryPrimaryLocation,
                      children: en.formatDisplayName(eR.primaryCountry, { type: "region" }) ?? eR.primaryCountry,
                    }),
                    (0, s.jsx)(ev, {
                      label: z.summaryAdditionalLocations,
                      children:
                        "yes" === eR.additionalLocations
                          ? en.formatList(
                              eR.additionalCountries.map((e) => en.formatDisplayName(e, { type: "region" }) ?? e),
                              { type: "unit" },
                            )
                          : (0, s.jsx)(g.A, {
                              ...("no" === eR.additionalLocations ? z.additionalNo : z.additionalUnsure),
                            }),
                    }),
                    (0, s.jsx)(ev, {
                      label: z.safeguardsVisualLabel,
                      children: eR.selectedSafeguards?.length
                        ? (0, s.jsxs)("div", {
                            className: "flex min-w-0 flex-col gap-2",
                            children: [
                              (0, s.jsx)("ul", {
                                className: "flex min-w-0 flex-col gap-1",
                                children: at.Rs.filter((e) => eR.selectedSafeguards?.includes(e.value)).map(aw),
                              }),
                              eR.selectedSafeguards.includes("other") &&
                                "" !== eR.otherSafeguardDetails.trim() &&
                                (0, s.jsx)("p", {
                                  className: "whitespace-pre-wrap",
                                  children: eR.otherSafeguardDetails,
                                }),
                            ],
                          })
                        : (0, s.jsx)(g.A, { id: "rosalind.review.notSpecified", defaultMessage: "Not specified" }),
                    }),
                  ],
                }),
              ],
            }),
            (0, s.jsxs)("fieldset", {
              className: "flex flex-col gap-3",
              disabled: ap,
              children: [
                (0, s.jsx)(eo.I3, { as: "legend", children: (0, s.jsx)(g.A, { ...z.termsVisualHeading }) }),
                e0.map((e) => {
                  let { key: a, label: i } = e
                  return (0, s.jsxs)(
                    "div",
                    {
                      className: "flex flex-col gap-2",
                      "data-validation-field": a,
                      children: [
                        (0, s.jsx)(ex, {
                          id: a,
                          checked: eQ && eR[a],
                          onChange: (e) => ah(a, e),
                          invalid: !!ac[a],
                          describedBy: ac[a] ? `application-error-${a}` : void 0,
                          title: (0, s.jsx)(g.A, { ...i }),
                        }),
                        (0, s.jsx)(eb, { field: a, error: ac[a] }),
                      ],
                    },
                    a,
                  )
                }),
              ],
            }),
          ],
        })
      ;(ei[157] !== eC
        ? ((w =
            eC &&
            (0, s.jsx)("p", { className: "text-sm text-danger", role: "alert", children: (0, s.jsx)(g.A, { ...eC }) })),
          (ei[157] = eC),
          (ei[158] = w))
        : (w = ei[158]),
        ei[159] !== e$ ||
        ei[160] !== e.contextAvailable ||
        ei[161] !== e.contextPending ||
        ei[162] !== e.onRetryContext ||
        ei[163] !== e.workspaceHandoffRequired ||
        ei[164] !== aI
          ? ((M =
              !e$ &&
              !e.contextPending &&
              !e.workspaceHandoffRequired &&
              (0, s.jsxs)("div", {
                className: "flex flex-col gap-2",
                children: [
                  (0, s.jsx)("p", {
                    className: "text-sm text-secondary",
                    role: "alert",
                    children: (0, s.jsx)(g.A, { ...aI }),
                  }),
                  !e.contextAvailable &&
                    (0, s.jsx)(m.$, {
                      color: "secondary",
                      size: "dialogAction",
                      type: "button",
                      onClick: e.onRetryContext,
                      children: (0, s.jsx)(g.A, { ...z.retryOrganizationLookup }),
                    }),
                ],
              })),
            (ei[159] = e$),
            (ei[160] = e.contextAvailable),
            (ei[161] = e.contextPending),
            (ei[162] = e.onRetryContext),
            (ei[163] = e.workspaceHandoffRequired),
            (ei[164] = aI),
            (ei[165] = M))
          : (M = ei[165]),
        ei[166] !== aP || ei[167] !== am
          ? ((k = () => am(aP)), (ei[166] = aP), (ei[167] = am), (ei[168] = k))
          : (k = ei[168]),
        ei[169] === Symbol.for("react.memo_cache_sentinel")
          ? ((D = (0, s.jsx)(K.tOb, {})), (U = (0, s.jsx)(g.A, { ...z.back })), (ei[169] = D), (ei[170] = U))
          : ((D = ei[169]), (U = ei[170])),
        ei[171] !== ap || ei[172] !== k
          ? ((H = (0, s.jsxs)(m.$, {
              color: "outline",
              size: "dialogAction",
              type: "button",
              disabled: ap,
              onClick: k,
              children: [D, U],
            })),
            (ei[171] = ap),
            (ei[172] = k),
            (ei[173] = H))
          : (H = ei[173]))
      let aV = !e$ || Object.keys(al).length > 0
      ;(ei[174] !== aS ? ((V = (0, s.jsx)(g.A, { ...aS })), (ei[174] = aS), (ei[175] = V)) : (V = ei[175]),
        ei[176] !== eS || ei[177] !== eE
          ? ((G = 3 !== eS && !eE && (0, s.jsx)(K.Imh, {})), (ei[176] = eS), (ei[177] = eE), (ei[178] = G))
          : (G = ei[178]),
        ei[179] !== ap || ei[180] !== aV || ei[181] !== V || ei[182] !== G
          ? ((B = (0, s.jsxs)(m.$, {
              color: "primary",
              size: "dialogAction",
              type: "submit",
              disabled: ap,
              "aria-disabled": aV,
              children: [V, G],
            })),
            (ei[179] = ap),
            (ei[180] = aV),
            (ei[181] = V),
            (ei[182] = G),
            (ei[183] = B))
          : (B = ei[183]),
        ei[184] !== H || ei[185] !== B
          ? ((W = (0, s.jsxs)("div", {
              className: "flex flex-wrap items-center justify-between gap-3",
              children: [H, B],
            })),
            (ei[184] = H),
            (ei[185] = B),
            (ei[186] = W))
          : (W = ei[186]),
        ei[187] !== eS
          ? ((F =
              3 === eS &&
              (0, s.jsxs)("div", {
                className: "mt-1 flex items-start justify-end gap-2 text-end text-secondary",
                children: [
                  (0, s.jsx)(K.$Rp, {}),
                  (0, s.jsx)(eo.Rr, { children: (0, s.jsx)(g.A, { ...z.reviewStartsVisual }) }),
                ],
              })),
            (ei[187] = eS),
            (ei[188] = F))
          : (F = ei[188]),
        ei[189] !== W || ei[190] !== F
          ? ((Y = (0, s.jsxs)("div", {
              className: "mt-1 flex flex-col gap-4 border-t border-default pt-5",
              children: [W, F],
            })),
            (ei[189] = W),
            (ei[190] = F),
            (ei[191] = Y))
          : (Y = ei[191]),
        ei[192] !== aT ||
        ei[193] !== eS ||
        ei[194] !== aE ||
        ei[195] !== N ||
        ei[196] !== C ||
        ei[197] !== O ||
        ei[198] !== E ||
        ei[199] !== L ||
        ei[200] !== aL ||
        ei[201] !== w ||
        ei[202] !== M ||
        ei[203] !== Y
          ? (($ = (0, s.jsxs)("form", {
              className: "flex min-w-0 flex-col gap-6",
              "data-step": eS,
              noValidate: aE,
              onSubmit: N,
              children: [aT, C, O, E, L, aL, w, M, Y],
            })),
            (ei[192] = aT),
            (ei[193] = eS),
            (ei[194] = aE),
            (ei[195] = N),
            (ei[196] = C),
            (ei[197] = O),
            (ei[198] = E),
            (ei[199] = L),
            (ei[200] = aL),
            (ei[201] = w),
            (ei[202] = M),
            (ei[203] = Y),
            (ei[204] = $))
          : ($ = ei[204]))
      let aG = null != ar,
        aB = ar?.organizationName ?? "",
        aW = ar?.body.organizationId ?? ""
      return (
        ei[205] !== ar || ei[206] !== af
          ? ((X = () => {
              ;(ar &&
                af(
                  "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_SUBMISSION_CONFIRMATION",
                  "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_CANCELLED",
                ),
                eG(null))
            }),
            (ei[205] = ar),
            (ei[206] = af),
            (ei[207] = X))
          : (X = ei[207]),
        ei[208] !== av ? ((J = () => void av()), (ei[208] = av), (ei[209] = J)) : (J = ei[209]),
        ei[210] !== eE || ei[211] !== aG || ei[212] !== aB || ei[213] !== aW || ei[214] !== X || ei[215] !== J
          ? ((ee = (0, s.jsx)(aj, {
              open: aG,
              organizationName: aB,
              organizationId: aW,
              submitting: eE,
              onClose: X,
              onConfirm: J,
            })),
            (ei[210] = eE),
            (ei[211] = aG),
            (ei[212] = aB),
            (ei[213] = aW),
            (ei[214] = X),
            (ei[215] = J),
            (ei[216] = ee))
          : (ee = ei[216]),
        ei[217] !== $ || ei[218] !== ee
          ? ((ea = (0, s.jsxs)(s.Fragment, { children: [$, ee] })), (ei[217] = $), (ei[218] = ee), (ei[219] = ea))
          : (ea = ei[219]),
        ea
      )
    }
    function aw(e) {
      return (0, s.jsx)("li", { children: e.label }, e.value)
    }
    function aM(e) {
      return (0, s.jsx)(g.A, { ...e.visualTitle }, e.id)
    }
    function az(e) {
      return (0, s.jsx)(g.A, { ...e.title }, e.id)
    }
    function ak(e) {
      return { ...e, otherSafeguardDetails: "" }
    }
    function aD(e) {
      return { ...e, additionalCountries: [] }
    }
    function aq(e) {
      return void 0 !== aO[e.field]
    }
    function aU(e) {
      return (0, s.jsx)(
        eN.G,
        {
          appearance: "primary",
          href: "https://openai.com/rosalind/",
          initiator: "external_link",
          underline: "always",
          children: e,
        },
        "model",
      )
    }
    function aH(e, a) {
      return "gpt-rosalind-access-v2" === a ? (0, I.Ug)(e) : (0, I.R5)(e)
    }
    function aV(e) {
      let a,
        i,
        n,
        r,
        o,
        l,
        c,
        d,
        p,
        f,
        h,
        _,
        A,
        x,
        b,
        v,
        y = (0, t.c)(48),
        {
          application: I,
          answers: P,
          applicantName: S,
          applicantEmail: R,
          organization: T,
          identity: j,
          onRefreshContext: N,
          onCanceled: C,
        } = e
      ;(y[0] !== I.bioagentsApplicationReference ||
      y[1] !== I.organizationId ||
      y[2] !== j.accountId ||
      y[3] !== j.userId
        ? ((a = [
            "rosalind-submission-receipt",
            j.userId,
            j.accountId,
            I.organizationId,
            I.bioagentsApplicationReference,
          ]),
          (y[0] = I.bioagentsApplicationReference),
          (y[1] = I.organizationId),
          (y[2] = j.accountId),
          (y[3] = j.userId),
          (y[4] = a))
        : (a = y[4]),
        y[5] !== I || y[6] !== j
          ? ((i = (e) => {
              let { signal: a } = e
              return F(j, I, a)
            }),
            (y[5] = I),
            (y[6] = j),
            (y[7] = i))
          : (i = y[7]),
        y[8] !== a || y[9] !== i
          ? ((n = { queryKey: a, queryFn: i, retry: !1, staleTime: 3e4 }), (y[8] = a), (y[9] = i), (y[10] = n))
          : (n = y[10]))
      let { data: O, refetch: E } = (0, u.I)(n)
      y[11] !== I || y[12] !== O
        ? ((r = O ?? { ...I, canResumeVerification: !0 === I.canResumeVerification }),
          (y[11] = I),
          (y[12] = O),
          (y[13] = r))
        : (r = y[13])
      let L = r,
        w = L.state
      y[14] !== L ? ((o = ej(L)), (y[14] = L), (y[15] = o)) : (o = y[15])
      let M = o
      return (
        y[16] !== w
          ? ((l =
              "access_granted" !== w &&
              (0, s.jsxs)("p", {
                className: "flex items-center gap-2 text-xs text-secondary",
                children: [(0, s.jsx)(K.$Rp, {}), (0, s.jsx)(g.A, { ...k.noAccess })],
              })),
            (y[16] = w),
            (y[17] = l))
          : (l = y[17]),
        y[18] !== N || y[19] !== E
          ? ((c = () => {
              ;(E(), N())
            }),
            (y[18] = N),
            (y[19] = E),
            (y[20] = c))
          : (c = y[20]),
        y[21] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, s.jsx)(g.A, { ...k.refresh })), (p = (0, s.jsx)(K.Imh, {})), (y[21] = d), (y[22] = p))
          : ((d = y[21]), (p = y[22])),
        y[23] !== c
          ? ((f = (0, s.jsxs)(m.$, { onClick: c, color: "secondary", size: "dialogAction", children: [d, p] })),
            (y[23] = c),
            (y[24] = f))
          : (f = y[24]),
        y[25] !== E
          ? ((h = () => {
              E()
            }),
            (y[25] = E),
            (y[26] = h))
          : (h = y[26]),
        y[27] !== L || y[28] !== j || y[29] !== C || y[30] !== h
          ? ((_ = (0, s.jsx)(eq, {
              application: L,
              identity: j,
              disabled: !1,
              surface: "CHATGPT_WEB_ROSALIND_APPLICATION_SURFACE_FORM",
              onCanceled: C,
              onRefresh: h,
            })),
            (y[27] = L),
            (y[28] = j),
            (y[29] = C),
            (y[30] = h),
            (y[31] = _))
          : (_ = y[31]),
        y[32] !== f || y[33] !== _
          ? ((A = (0, s.jsxs)("div", { className: "flex flex-wrap items-center gap-3", children: [f, _] })),
            (y[32] = f),
            (y[33] = _),
            (y[34] = A))
          : (A = y[34]),
        y[35] !== A || y[36] !== l
          ? ((x = (0, s.jsxs)(s.Fragment, { children: [l, A] })), (y[35] = A), (y[36] = l), (y[37] = x))
          : (x = y[37]),
        y[38] !== M
          ? ((b =
              M &&
              (0, s.jsxs)("aside", {
                className: "flex flex-col gap-2 rounded-xl border border-default p-4",
                children: [
                  (0, s.jsx)("h2", { className: "text-sm font-semibold", children: (0, s.jsx)(g.A, { ...M.title }) }),
                  (0, s.jsx)("p", {
                    className: "text-sm text-secondary",
                    children: (0, s.jsx)(g.A, { ...M.description, values: M.descriptionValues }),
                  }),
                ],
              })),
            (y[38] = M),
            (y[39] = b))
          : (b = y[39]),
        y[40] !== P || y[41] !== R || y[42] !== S || y[43] !== L || y[44] !== T || y[45] !== x || y[46] !== b
          ? ((v = (0, s.jsx)(eS, {
              application: L,
              answers: P,
              applicantName: S,
              applicantEmail: R,
              organization: T,
              headingRef: aG,
              footer: x,
              children: b,
            })),
            (y[40] = P),
            (y[41] = R),
            (y[42] = S),
            (y[43] = L),
            (y[44] = T),
            (y[45] = x),
            (y[46] = b),
            (y[47] = v))
          : (v = y[47]),
        v
      )
    }
    function aG(e) {
      ;(e?.focus({ preventScroll: !0 }), e?.closest("main")?.parentElement?.scrollTo({ top: 0, behavior: "instant" }))
    }
    ;(i("OWtl"), i("iPqE"), i("hZax"))
    var aB = i("LjYy")
    function aW() {
      let e,
        a,
        i,
        n = (0, t.c)(13),
        r = (0, o.As)()
      if (r.isLoading) {
        let e
        return (
          n[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, s.jsx)(aX, {})), (n[0] = e)) : (e = n[0]),
          e
        )
      }
      if ("chatgpt" !== r.authMethod || null == r.accountId || null == r.userId) {
        let e
        return (
          n[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(aQ, {
                children: (0, s.jsx)(g.A, {
                  id: "chatgpt.rosalind_access.customer.authentication_required",
                  defaultMessage: "Sign in with your ChatGPT account to apply for GPT-Rosalind access.",
                }),
              })),
              (n[1] = e))
            : (e = n[1]),
          e
        )
      }
      n[2] !== r.accountId || n[3] !== r.userId
        ? ((e = { accountId: r.accountId, userId: r.userId }), (n[2] = r.accountId), (n[3] = r.userId), (n[4] = e))
        : (e = n[4])
      let l = e,
        c = `${l.userId}:${l.accountId}`
      n[5] !== r.email || n[6] !== r.nameAtLogin
        ? ((a = r.nameAtLogin?.trim() || r.email || null), (n[5] = r.email), (n[6] = r.nameAtLogin), (n[7] = a))
        : (a = n[7])
      let d = r.email ?? null
      return (
        n[8] !== l || n[9] !== c || n[10] !== a || n[11] !== d
          ? ((i = (0, s.jsx)(aF, { identity: l, applicantName: a, applicantEmail: d }, c)),
            (n[8] = l),
            (n[9] = c),
            (n[10] = a),
            (n[11] = d),
            (n[12] = i))
          : (i = n[12]),
        i
      )
    }
    function aF(e) {
      let a,
        i,
        o,
        l,
        h,
        x,
        b,
        v,
        y,
        I,
        R,
        T,
        j,
        C,
        O,
        E,
        z,
        k,
        D,
        q,
        U,
        H,
        V = (0, t.c)(107),
        { identity: G, applicantName: B, applicantEmail: W } = e,
        [F, Y] = (0, r.ok)(),
        $ = (0, n._U)(c.JW, "3175816697"),
        K = F.get("organization_id") ?? F.get("organizationId") ?? void 0,
        [Z, X] = (0, p.useState)(null),
        { data: Q, isLoading: J } = (0, n._U)(f.sE, G.accountId),
        ee =
          null == Q
            ? void 0
            : Object.values(Q.accounts).find((e) => {
                let { account: a } = e
                return a.account_id === G.accountId
              })?.account,
        ea = ee?.organization_id,
        ei = new Map()
      if (null != Q)
        for (let { account: e } of Object.values(Q.accounts))
          "workspace" === e.structure &&
            !e.is_deactivated &&
            e.organization_id &&
            (0, A.V$)(e.plan_type) &&
            d.includes(e.plan_type ?? "") &&
            ei.set(e.organization_id, e.name || e.organization_id)
      ;(V[0] !== G.accountId || V[1] !== G.userId
        ? ((a = ["rosalind-customer-application-discovery", G.userId, G.accountId]),
          (V[0] = G.accountId),
          (V[1] = G.userId),
          (V[2] = a))
        : (a = V[2]),
        V[3] !== G
          ? ((i = (e) => {
              let { signal: a } = e
              return L(G, { signal: a })
            }),
            (V[3] = G),
            (V[4] = i))
          : (i = V[4]),
        V[5] !== a || V[6] !== i
          ? ((o = { queryKey: a, queryFn: i, retry: !1, staleTime: 0, refetchOnWindowFocus: !0 }),
            (V[5] = a),
            (V[6] = i),
            (V[7] = o))
          : (o = V[7]))
      let es = (0, u.I)(o),
        et = new Set([...(es.data?.applications ?? []), ...(es.data?.latestCanceledApplications ?? [])].map(aZ)),
        [en] = 1 === et.size ? et : []
      V[8] !== es.data?.organizations
        ? ((l = es.data?.organizations ?? []), (V[8] = es.data?.organizations), (V[9] = l))
        : (l = V[9])
      let er = [...l]
      for (let [e, a] of ei) er.some((a) => a.id === e) || er.push({ id: e, name: a, submissionEligible: !1 })
      let eo =
          er.find((e) => {
            let { id: a } = e
            return a === ea
          }) ??
          er.find((e) => {
            let { id: a } = e
            return a === en
          }) ??
          er.find(aK) ??
          er[0],
        el = K ?? eo?.id ?? ""
      null == Q ||
        ((H = Object.values(Q.accounts).filter(
          ({ account: e }) =>
            e.organization_id === el &&
            null != e.account_id &&
            /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(e.account_id) &&
            "personal" !== e.structure &&
            !e.is_deactivated &&
            ("account-owner" === e.account_user_role ||
              "account-admin" === e.account_user_role ||
              "standard-user" === e.account_user_role) &&
            e.plan_type !== aB.x.K12 &&
            ((0, A.Hw)(e.plan_type) || (0, A.uz)(e.plan_type)),
        )),
        (H.find((e) => e.can_access_with_session) ?? H[0])?.account.account_id)
      let ec = (0, u.I)({
        queryKey: ["rosalind-customer-application-context", G.userId, G.accountId, el],
        queryFn: (e) => {
          let { signal: a } = e
          return L(G, { organizationId: el, signal: a })
        },
        enabled: "" !== el,
        retry: !1,
        staleTime: 0,
        refetchOnWindowFocus: !0,
      })
      if (es.isPending || J || ("" !== el && ec.isPending)) {
        let e
        return (
          V[10] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, s.jsx)(aX, {})), (V[10] = e)) : (e = V[10]),
          e
        )
      }
      if (null == es.data) {
        let e, a, i, t, n
        return (
          V[11] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(e7, { lookupFailed: !0, createBusinessOrganizationShown: !1 })), (V[11] = e))
            : (e = V[11]),
          V[12] === Symbol.for("react.memo_cache_sentinel")
            ? ((a = (0, s.jsx)("p", {
                role: "alert",
                children: (0, s.jsx)(g.A, {
                  id: "chatgpt.rosalind_access.customer.context_failed",
                  defaultMessage: "We couldn\u2019t load your GPT-Rosalind application.",
                }),
              })),
              (V[12] = a))
            : (a = V[12]),
          V[13] !== es ? ((i = () => void es.refetch()), (V[13] = es), (V[14] = i)) : (i = V[14]),
          V[15] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, s.jsx)(g.A, {
                id: "chatgpt.rosalind_access.customer.context_retry",
                defaultMessage: "Try again",
              })),
              (V[15] = t))
            : (t = V[15]),
          V[16] !== i
            ? ((n = (0, s.jsxs)(aQ, {
                children: [
                  e,
                  a,
                  (0, s.jsx)(m.$, {
                    color: "secondary",
                    size: "dialogAction",
                    type: "button",
                    onClick: i,
                    children: t,
                  }),
                ],
              })),
              (V[16] = i),
              (V[17] = n))
            : (n = V[17]),
          n
        )
      }
      let ed = ec.data?.organizations.find((e) => {
          let { id: a } = e
          return a === el
        }),
        eu = er.map((e) => (e.id === ed?.id ? ed : e))
      null == ed ||
        eu.some((e) => {
          let { id: a } = e
          return a === ed.id
        }) ||
        eu.push(ed)
      let ep = "" !== el && ec.data?.applicationHistoryKnownOrganizationIds.includes(el) === !0,
        eg = ep ? ec.data : es.data,
        ef = eg?.applications.find((e) => {
          let { organizationId: a } = e
          return a === el
        }),
        em = eg?.latestCanceledApplications.find((e) => {
          let { organizationId: a } = e
          return a === el
        }),
        eh = F.get("view_canceled"),
        e_ = ef ?? (em?.bioagentsApplicationReference === eh ? em : void 0),
        eA = "disabled"
      null == e_ && ei.has(el) ? (eA = "unsupported-workspace") : ec.data?.submissionEnabled && (eA = "enabled")
      let ex = null != ed && ep && !ec.isError && !0
      if (ex && null != em && null == e_) {
        let e = new URLSearchParams(F)
        ;(e.set("organization_id", el),
          e.set("view_canceled", em.bioagentsApplicationReference),
          e.delete("organizationId"),
          e.delete("reapply"),
          e.delete("workspace_handoff"),
          (h = `/rosalind/application?${e}`))
      }
      let eb = null != e_ && ex
      V[18] !== es || V[19] !== ec
        ? ((x = function () {
            ;(ec.refetch(), es.refetch())
          }),
          (V[18] = es),
          (V[19] = ec),
          (V[20] = x))
        : (x = V[20])
      let ev = x,
        ey = Z?.application.organizationId === el ? Z : null
      if (
        null != ey &&
        null == ef &&
        em?.bioagentsApplicationReference !== ey.application.bioagentsApplicationReference
      ) {
        let e, a, i
        return (
          V[21] !== ed || V[22] !== el
            ? ((e = ed ?? { id: el, name: el }), (V[21] = ed), (V[22] = el), (V[23] = e))
            : (e = V[23]),
          V[24] !== ev || V[25] !== X
            ? ((a = () => {
                ;(X(null), ev())
              }),
              (V[24] = ev),
              (V[25] = X),
              (V[26] = a))
            : (a = V[26]),
          V[27] !== W ||
          V[28] !== B ||
          V[29] !== ey.answers ||
          V[30] !== ey.application ||
          V[31] !== G ||
          V[32] !== ev ||
          V[33] !== e ||
          V[34] !== a
            ? ((i = (0, s.jsx)(
                aV,
                {
                  application: ey.application,
                  answers: ey.answers,
                  applicantName: B,
                  applicantEmail: W,
                  organization: e,
                  identity: G,
                  onRefreshContext: ev,
                  onCanceled: a,
                },
                ey.application.bioagentsApplicationReference,
              )),
              (V[27] = W),
              (V[28] = B),
              (V[29] = ey.answers),
              (V[30] = ey.application),
              (V[31] = G),
              (V[32] = ev),
              (V[33] = e),
              (V[34] = a),
              (V[35] = i))
            : (i = V[35]),
          i
        )
      }
      V[36] !== F ? ((b = F.get("workspace_handoff")), (V[36] = F), (V[37] = b)) : (b = V[37])
      let eI = "true" === b
      V[38] !== es.isFetching ||
      V[39] !== e_ ||
      V[40] !== G ||
      V[41] !== ev ||
      V[42] !== ec.data ||
      V[43] !== ec.isFetching ||
      V[44] !== ed ||
      V[45] !== eb
        ? ((v = eb
            ? (0, s.jsx)(
                e0,
                {
                  identity: G,
                  organization: ed,
                  target: e_,
                  surface: "CHATGPT_WEB_ROSALIND_APPLICATION_SURFACE_FORM",
                  canRequestResearchUpgrade:
                    ec.data?.capabilities?.applicationSchemaVersion === "gpt-rosalind-access-v3" &&
                    !0 === ec.data.capabilities.researchUpgradeRequests,
                  contextRefreshing: es.isFetching || ec.isFetching,
                  refreshContext: ev,
                },
                e_.bioagentsApplicationReference,
              )
            : null),
          (V[38] = es.isFetching),
          (V[39] = e_),
          (V[40] = G),
          (V[41] = ev),
          (V[42] = ec.data),
          (V[43] = ec.isFetching),
          (V[44] = ed),
          (V[45] = eb),
          (V[46] = v))
        : (v = V[46])
      let eP = v
      ;(V[47] !== eb ? ((y = !eb && (0, s.jsx)(_.Z, {})), (V[47] = eb), (V[48] = y)) : (y = V[48]),
        V[49] !== F ? ((I = F.get("embedded")), (V[49] = F), (V[50] = I)) : (I = V[50]))
      let eS = "codex" === I
      ;(V[51] !== Q
        ? ((R = null == Q ? [] : Object.values(Q.accounts).flatMap(a$)), (V[51] = Q), (V[52] = R))
        : (R = V[52]),
        V[53] !== es || V[54] !== G || V[55] !== eu
          ? ((T = null), (V[53] = es), (V[54] = G), (V[55] = eu), (V[56] = T))
          : (T = V[56]))
      let eR = es.isError || ec.isError,
        eT = ee?.structure === "workspace" && !ee.is_deactivated && ea === el && (0, A.R2)(ee.plan_type),
        ej = "" === el || ep,
        eN = null != em
      V[57] !== eI || V[58] !== G || V[59] !== el || V[60] !== eb || V[61] !== eP
        ? ((j = eP), (V[57] = eI), (V[58] = G), (V[59] = el), (V[60] = eb), (V[61] = eP), (V[62] = j))
        : (j = V[62])
      let eC = ec.data?.capabilities
      return (
        V[63] !== Y || V[64] !== X
          ? ((C = (e) => {
              ;(X(null),
                Y(
                  (a) => {
                    let i = new URLSearchParams(a)
                    return (
                      i.set("organization_id", e),
                      i.delete("organizationId"),
                      i.delete("reapply"),
                      i.delete("view_canceled"),
                      i.set("workspace_handoff", "true"),
                      i
                    )
                  },
                  { replace: !0 },
                ))
            }),
            (V[63] = Y),
            (V[64] = X),
            (V[65] = C))
          : (C = V[65]),
        V[66] !== es || V[67] !== ec || V[68] !== el
          ? ((O = () => {
              ;(es.refetch(), "" !== el && ec.refetch())
            }),
            (V[66] = es),
            (V[67] = ec),
            (V[68] = el),
            (V[69] = O))
          : (O = V[69]),
        V[70] !== ev || V[71] !== X
          ? ((E = (e, a) => {
              ;(X({ application: e, answers: a }), ev())
            }),
            (V[70] = ev),
            (V[71] = X),
            (V[72] = E))
          : (E = V[72]),
        V[73] !== G
          ? ((z = (e) =>
              (async function (e, a) {
                try {
                  var i, s
                  let t,
                    n = await S.Request.safeRequest("post", "/rosalind/access/applications", {
                      parameters: { header: a.headers },
                      additionalHeaders: { [P.zBc]: e.accountId, ...a.headers },
                      expectedIdentity: e,
                      expectedErrorStatuses: [400, 401, 403, 404, 409, 422, 502, 503],
                      requestBody: a.body,
                      retry: !1,
                      signal: void 0,
                    }),
                    r = N.safeParse(n)
                  if (
                    !r.success ||
                    r.data.organizationId !== a.body.organizationId ||
                    ((i = r.data),
                    (s = a.body),
                    (t =
                      "requestedEnhancedPrivacy" in s
                        ? s.requestedEnhancedPrivacy
                          ? "research_zdr"
                          : "research_non_zdr"
                        : (s.requestedResearchMode ?? "research_non_zdr")),
                    (void 0 !== i.requestedResearchMode && i.requestedResearchMode !== t) ||
                      (void 0 === i.personaInquiryId) != (void 0 === i.personaEnvironmentId))
                  )
                    throw Error("Invalid Rosalind application response")
                  return { submitted: !0, ...r.data }
                } catch (i) {
                  let e = (function (e, a) {
                    let i = M(e)
                    if (null == i) return null
                    let { body: s, status: t } = i
                    if (409 === t && "already_submitted" === s.code) {
                      let e = N.safeParse(s)
                      return e.success && e.data.organizationId === a
                        ? {
                            submitted: !1,
                            code: "application_conflict",
                            organizationId: a,
                            state: e.data.state,
                            bioagentsApplicationReference: e.data.bioagentsApplicationReference,
                            canCancel: e.data.canCancel,
                            canResumeVerification: e.data.canResumeVerification,
                            requestedResearchMode: e.data.requestedResearchMode,
                            kybStatus: e.data.kybStatus,
                          }
                        : { submitted: !1, code: "invalid_backend_response" }
                    }
                    switch (s.code) {
                      case "application_history_limit":
                      case "application_unprocessable":
                      case "backend_unavailable":
                      case "idempotency_conflict":
                      case "invalid_application":
                      case "invalid_idempotency_key":
                      case "organization_unavailable":
                      case "submissions_disabled":
                        return { submitted: !1, code: s.code }
                      case "fresh_persona_required":
                      case "suitability_admission_conflict":
                        return { submitted: !1, code: "application_unprocessable" }
                      case "persona_verification_unavailable":
                        return { submitted: !1, code: "backend_unavailable" }
                      default:
                        if (422 === t) return { submitted: !1, code: "invalid_application" }
                        if (403 === t) return { submitted: !1, code: "organization_unavailable" }
                        if (t >= 500) return { submitted: !1, code: "backend_unavailable" }
                        return { submitted: !1, code: "invalid_backend_response" }
                    }
                  })(i, a.body.organizationId)
                  if (null != e) return e
                  throw i
                }
              })(G, e)),
            (k = (e) =>
              (async function (e, a) {
                return w(
                  S.Request.safeRequest("post", "/rosalind/access/persona/start", {
                    additionalHeaders: { [P.zBc]: e.accountId },
                    expectedIdentity: e,
                    expectedErrorStatuses: [400, 401, 403, 404, 422, 502, 503],
                    requestBody: a,
                    retry: !1,
                    signal: void 0,
                  }),
                )
              })(G, e)),
            (D = (e) =>
              (async function (e, a) {
                return w(
                  S.Request.safeRequest("post", "/rosalind/access/persona/status", {
                    additionalHeaders: { [P.zBc]: e.accountId },
                    expectedIdentity: e,
                    expectedErrorStatuses: [400, 401, 403, 404, 422, 502, 503],
                    requestBody: a,
                    retry: !1,
                    signal: void 0,
                  }),
                )
              })(G, e)),
            (V[73] = G),
            (V[74] = z),
            (V[75] = k),
            (V[76] = D))
          : ((z = V[74]), (k = V[75]), (D = V[76])),
        V[77] !== aE ||
        V[78] !== W ||
        V[79] !== h ||
        V[80] !== e_ ||
        V[81] !== eu ||
        !1 !== V[82] ||
        V[83] !== el ||
        V[84] !== eA ||
        V[85] !== eS ||
        V[86] !== R ||
        V[87] !== T ||
        V[88] !== aY ||
        !0 !== V[89] ||
        V[90] !== eR ||
        V[91] !== eT ||
        V[92] !== ej ||
        V[93] !== eN ||
        V[94] !== j ||
        V[95] !== eC ||
        V[96] !== C ||
        V[97] !== O ||
        V[98] !== E ||
        V[99] !== z ||
        V[100] !== k ||
        V[101] !== D ||
        V[102] !== $
          ? ((q = (0, s.jsx)(aE, {
              applicantEmail: W,
              embedded: eS,
              workEmailCheckEnabled: $,
              chatgptWorkspaceOrganizationIds: R,
              createBusinessOrganizationAction: T,
              organizationActions: aY,
              workspaceHandoffRequired: !1,
              hasWorkspace: !0,
              lookupFailed: eR,
              organizations: eu,
              selectedOrganizationId: el,
              showResponsibleOfficial: eT,
              contextAvailable: ej,
              canceledApplicationUrl: h,
              hasCanceledApplication: eN,
              existingApplication: e_,
              existingApplicationStatus: j,
              organizationSource: "verified",
              submissionAvailability: eA,
              capabilities: eC,
              onSelectOrganization: C,
              onRetryContext: O,
              onApplicationSubmitted: E,
              submitApplication: z,
              startPersona: k,
              checkPersona: D,
            })),
            (V[77] = aE),
            (V[78] = W),
            (V[79] = h),
            (V[80] = e_),
            (V[81] = eu),
            (V[82] = !1),
            (V[83] = el),
            (V[84] = eA),
            (V[85] = eS),
            (V[86] = R),
            (V[87] = T),
            (V[88] = aY),
            (V[89] = !0),
            (V[90] = eR),
            (V[91] = eT),
            (V[92] = ej),
            (V[93] = eN),
            (V[94] = j),
            (V[95] = eC),
            (V[96] = C),
            (V[97] = O),
            (V[98] = E),
            (V[99] = z),
            (V[100] = k),
            (V[101] = D),
            (V[102] = $),
            (V[103] = q))
          : (q = V[103]),
        V[104] !== y || V[105] !== q
          ? ((U = (0, s.jsxs)("section", { className: "flex flex-col gap-8 text-sm text-default", children: [y, q] })),
            (V[104] = y),
            (V[105] = q),
            (V[106] = U))
          : (U = V[106]),
        U
      )
    }
    function aY(e) {
      return null
    }
    function a$(e) {
      let { account: a } = e
      return null == a.organization_id || "personal" === a.structure || a.is_deactivated ? [] : [a.organization_id]
    }
    function aK(e) {
      let { submissionEligible: a } = e
      return !0 === a
    }
    function aZ(e) {
      let { organizationId: a } = e
      return a
    }
    function aX() {
      let e,
        a,
        i = (0, t.c)(2)
      return (
        i[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, s.jsx)(h.y, {})), (i[0] = e)) : (e = i[0]),
        i[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, s.jsxs)("div", {
              className: "flex min-h-40 items-center justify-center",
              role: "status",
              children: [
                e,
                (0, s.jsx)("span", {
                  className: "sr-only",
                  children: (0, s.jsx)(g.A, {
                    id: "chatgpt.rosalind_access.customer.loading",
                    defaultMessage: "Loading GPT-Rosalind application",
                  }),
                }),
              ],
            })),
            (i[1] = a))
          : (a = i[1]),
        a
      )
    }
    function aQ(e) {
      let a,
        i = (0, t.c)(2),
        { children: n } = e
      return (
        i[0] !== n
          ? ((a = (0, s.jsx)("div", { className: "flex flex-col items-start gap-4", children: n })),
            (i[0] = n),
            (i[1] = a))
          : (a = i[1]),
        a
      )
    }
    function aJ() {
      let e,
        a,
        i,
        d = (0, t.c)(6),
        [u] = (0, r.ok)(),
        { email: p } = (0, o.As)(),
        g = (0, n._U)(c.JW, "3175816697") && aS(p) ? "/rosalind/application" : void 0
      d[0] !== u ? ((e = u.get("embedded")), (d[0] = u), (d[1] = e)) : (e = d[1])
      let f = "codex" === e
      return (
        d[2] === Symbol.for("react.memo_cache_sentinel") ? ((a = (0, s.jsx)(aW, {})), (d[2] = a)) : (a = d[2]),
        d[3] !== g || d[4] !== f
          ? ((i = (0, s.jsx)(l.x, { accountSwitchReturnTo: g, embedded: f, children: a })),
            (d[3] = g),
            (d[4] = f),
            (d[5] = i))
          : (i = d[5]),
        i
      )
    }
  },
}
//# sourceMappingURL=418269.b5c67ca02a.js.map
