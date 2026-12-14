export const __rspack_esm_ids = [186224]
export const __webpack_modules__ = {
  cQed(e, t, s) {
    s.d(t, { VD: () => m, az: () => h, N5: () => u, hX: () => o, $Z: () => p, sl: () => l, ul: () => a })
    let n = new Set(["resource.invoke", "offline_access"])
    function a(e) {
      return !n.has(e)
    }
    let i = {
        id: "signInWithChatGPTConsent.resourcePermission.identity",
        defaultMessage: "Identity",
        description:
          "Label for identity permissions requested or granted by a third-party app. Covers the openid, profile, and email OAuth scopes.",
      },
      r = {
        id: "signInWithChatGPTConsent.resourcePermission.chatgptAllowance",
        defaultMessage: "ChatGPT plan",
        description:
          "Label explaining that a third-party app can consume the user's ChatGPT plan allowance for API requests.",
      },
      o = {
        openid: i,
        profile: i,
        email: i,
        "resource.invoke": {
          id: "signInWithChatGPTConsent.resourcePermission.resourceInvoke",
          defaultMessage: "Resource actions",
          description: "Label for permission to invoke an OAuth resource, requested or granted by a third-party app.",
        },
        "chatgpt.plugins.invoke": {
          id: "signInWithChatGPTConsent.resourcePermission.chatgptPlugins",
          defaultMessage: "Connected apps",
          description:
            "Label for permission to invoke the user's connected ChatGPT apps, requested or granted by a third-party app.",
        },
        "chatpass.enable.request": r,
        "chatgpt.tokens.use.obo": r,
        "chatpass.enable.request.direct": r,
        "chatgpt.tokens.use.direct": r,
        "ads.admin.all.read": {
          id: "signInWithChatGPTConsent.resourcePermission.adsRead",
          defaultMessage: "View ad account data",
          description:
            "Permission label for viewing ad account data, requested or granted by a third-party app. Used in developer registration, user consent and settings, and granted-access emails; does not imply write access.",
        },
        "ads.admin.all.write": {
          id: "signInWithChatGPTConsent.resourcePermission.adsWrite",
          defaultMessage: "Manage ad account data",
          description:
            "Permission label for changing ad account data, requested or granted by a third-party app. Used in developer registration, user consent and settings, and granted-access emails.",
        },
        offline_access: {
          id: "signInWithChatGPTConsent.resourcePermission.offlineAccess",
          defaultMessage: "Stay connected to your ChatGPT account",
          description: "Label for offline access requested or granted by a third-party app.",
        },
      }
    function l(e) {
      return o[e]
    }
    let c = {
        id: "signInWithChatGPTConsent.resourcePermission.identity.description",
        defaultMessage: "Basic information including your name, email, and profile picture.",
        description:
          "Description beneath the shared identity permission title in SIWC consent and linked-app settings. The openid, profile, and email scopes share this one description.",
      },
      d = {
        id: "oauthConsentChoices.planLimits",
        defaultMessage: "Allow {appName} to consume usage from your ChatGPT Plan's limits.",
        description:
          "Description beneath the ChatPass permission title in SIWC consent and linked-app settings. {appName} is the requesting third-party app display name, such as Acme. The app's usage counts toward the user's ChatGPT plan limits.",
      },
      u = {
        openid: c,
        profile: c,
        email: c,
        "resource.invoke": void 0,
        "chatgpt.plugins.invoke": {
          id: "signInWithChatGPTConsent.resourcePermission.chatgptPlugins.description",
          defaultMessage:
            "{appName} will be able to use apps you\u2019ve connected to ChatGPT to work on your requests.",
          description:
            "Description beneath the connected-app permission title in SIWC consent and linked-app settings. {appName} is the requesting third-party app display name, such as Acme; ChatGPT is a product name.",
        },
        "chatpass.enable.request": d,
        "chatgpt.tokens.use.obo": d,
        "chatpass.enable.request.direct": d,
        "chatgpt.tokens.use.direct": d,
        "ads.admin.all.read": {
          id: "signInWithChatGPTConsent.adsReadDescription",
          defaultMessage: "Read information in your Ads accounts.",
          description: "Explains the required permission to read Ads Manager data",
        },
        "ads.admin.all.write": {
          id: "signInWithChatGPTConsent.adsWriteDescription",
          defaultMessage: "Make changes in your Ads accounts.",
          description: "Explains the required permission to modify Ads Manager data",
        },
        offline_access: {
          id: "signInWithChatGPTConsent.adsOfflineDescription",
          defaultMessage: "Keep this connection active when you\u2019re not using the app.",
          description:
            "Description beneath the offline-access permission title in SIWC consent and linked-app settings. Explains that the app can keep the connection active without requiring repeated sign-in.",
        },
      }
    function p(e) {
      return u[e]
    }
    let g = u["chatpass.enable.request"],
      h = {
        openid: {
          id: "signInWithChatGPTConsent.identityDescription",
          defaultMessage: "Confirm your identity to sign in.",
          description: "Explains the OpenID permission without implying profile or email access",
        },
        profile: {
          id: "signInWithChatGPTConsent.profileDescription",
          defaultMessage: "View your basic profile information.",
          description: "Explains the OAuth profile permission",
        },
        email: {
          id: "signInWithChatGPTConsent.emailDescription",
          defaultMessage: "View your email address.",
          description: "Explains the OAuth email permission",
        },
        "resource.invoke": {
          id: "signInWithChatGPTConsent.resourceInvokeDescription",
          defaultMessage: "Use the requested service on your behalf.",
          description: "Explains permission to invoke the requested OAuth resource",
        },
        "chatpass.enable.request": g,
        "chatgpt.tokens.use.obo": g,
        "chatpass.enable.request.direct": g,
        "chatgpt.tokens.use.direct": g,
        "ads.admin.all.read": u["ads.admin.all.read"],
        "ads.admin.all.write": u["ads.admin.all.write"],
        offline_access: u.offline_access,
      },
      m = {
        signInTitle: {
          id: "signInWithChatGPTConsent.unformattedTitle.generic",
          defaultMessage: "Sign in to {originatorDisplayName} with ChatGPT",
          description:
            "Title for the the third party app selection page. originatorDisplayName is the display name of the 3rd party app that the user is signing in to with their ChatGPT account.",
        },
        preparingSignIn: {
          id: "sitesConnectorConsent.preparingSignIn",
          defaultMessage: "Preparing sign-in\u2026",
          description: "Status before the Site's connector eligibility is known",
        },
        signInUnavailable: {
          id: "sitesConnectorConsent.signInUnavailable",
          defaultMessage: "We couldn\u2019t load the permissions for this sign-in. Refresh this page to try again.",
          description: "Sign-in cannot continue without valid protected permission disclosures",
        },
        signInFailed: {
          id: "sitesConnectorConsent.signInFailed",
          defaultMessage: "We couldn\u2019t complete sign-in. Please try again.",
          description: "An unsuccessful identity-only Site sign-in can be retried explicitly",
        },
        title: {
          id: "sitesConnectorConsent.title",
          defaultMessage: "Connect ChatGPT and {appName}",
          description: "Title of the Site connector consent page",
        },
        allow: {
          id: "sitesConnectorConsent.allowThisSiteApps",
          defaultMessage: "Allow this site to use connected apps",
          description: "Connector-level consent heading; this site is the requesting site named in the page title",
        },
        description: {
          id: "sitesConnectorConsent.siteAppsDescription",
          defaultMessage:
            "{appName} can read information or take actions on your behalf in apps you\u2019ve connected to ChatGPT.",
          description: "Explains the Site's access to selected connected apps",
        },
        readOnlyDescription: {
          id: "sitesConnectorConsent.readOnlyDescription",
          defaultMessage: "{appName} can read information in apps you\u2019ve connected to ChatGPT.",
          description: "Disclosure when the Site requests only read access to connected apps",
        },
        read: {
          id: "sitesConnectorConsent.read",
          defaultMessage: "Read data from {connectorName}",
          description: "Read-only permission granted for a selected connector",
        },
        readWrite: {
          id: "sitesConnectorConsent.readWrite",
          defaultMessage: "Read and write data in {connectorName}",
          description:
            "Permission disclosure on the Site connector consent page. Allowing this connected app lets the site read and modify data on the user's behalf. The connectorName placeholder is the connected app's name.",
        },
        readAccess: {
          id: "sitesConnectorConsent.readAccess",
          defaultMessage: "Read",
          description: "Permission menu choice allowing a site to read a connected app",
        },
        writeAccess: {
          id: "sitesConnectorConsent.writeAccess",
          defaultMessage: "Write",
          description: "Short write-access label; the menu explains whether this includes read access",
        },
        readWriteAccess: {
          id: "sitesConnectorConsent.readWriteAccess",
          defaultMessage: "Read and write",
          description: "Permission menu choice allowing a site to read and change a connected app",
        },
        offAccess: {
          id: "sitesConnectorConsent.offAccess",
          defaultMessage: "Off",
          description: "Permission menu choice withholding access to a connected app",
        },
        readAccessDescription: {
          id: "sitesConnectorConsent.siteReadAccessDescription",
          defaultMessage: "This site can view information from this app.",
          description: "Explanation below the read-only permission menu option; this site is named in the page title",
        },
        readWriteAccessDescription: {
          id: "sitesConnectorConsent.siteReadWriteAccessDescription",
          defaultMessage: "This site can view information and take actions in this app on your behalf.",
          description:
            "Explanation below the read and write permission menu option; this site is named in the page title",
        },
        writeAccessDescription: {
          id: "sitesConnectorConsent.siteWriteAccessDescription",
          defaultMessage: "This site can take actions in this app on your behalf.",
          description:
            "Explanation below an existing write-only permission option; this site is named in the page title",
        },
        offAccessDescription: {
          id: "sitesConnectorConsent.siteOffAccessDescription",
          defaultMessage: "This site can\u2019t access this app.",
          description: "Explanation below the option to disable a connected app; this site is named in the page title",
        },
        manage: {
          id: "sitesConnectorConsent.manage",
          defaultMessage: "Manage",
          description: "Expand the connected app list to review and change permissions",
        },
        installed: {
          id: "sitesConnectorConsent.installed",
          defaultMessage: "Installed",
          description: "Heading above apps already connected to ChatGPT",
        },
        recommended: {
          id: "sitesConnectorConsent.recommended",
          defaultMessage: "Recommended",
          description: "Heading above requested apps that are not connected to ChatGPT",
        },
        unavailableApps: {
          id: "sitesConnectorConsent.unavailableApps",
          defaultMessage: "Unavailable",
          description: "Heading above requested apps that cannot be used for this sign-in",
        },
        manageMoreApps: {
          id: "sitesConnectorConsent.manageMoreApps",
          defaultMessage: "Manage {count} more apps",
          description: "Accessible label for the compact app icon grid that expands the installed apps",
        },
        connectedAppsDescription: {
          id: "sitesConnectorConsent.thisSiteConnectedAppsDescription",
          defaultMessage:
            "This site will be able to use apps you\u2019ve connected to ChatGPT to work on your requests.",
          description: "Explains why the site named in the page title requests access to connected apps",
        },
        expandedDescription: {
          id: "sitesConnectorConsent.expandedDescription",
          defaultMessage:
            "{appName} can read information and take actions in apps you\u2019ve connected to ChatGPT, based on the access you choose below.",
          description: "Disclosure above the expanded per-app consent controls",
        },
        defaultAccessDescription: {
          id: "sitesConnectorConsent.siteDefaultAccessDescription",
          defaultMessage: "Default access requested by this site.",
          description: "Screen reader explanation of the requested-access badge; this site is named in the page title",
        },
        defaultAccess: {
          id: "sitesConnectorConsent.defaultAccess",
          defaultMessage: "Default",
          description: "Badge marking the access requested by the site, independent of the current selection",
        },
        manageApp: {
          id: "sitesConnectorConsent.manageApp",
          defaultMessage: "Manage {connectorName} access",
          description: "Accessible name of a connected app icon that expands the permissions list",
        },
        access: {
          id: "sitesConnectorConsent.access",
          defaultMessage: "Access for {connectorName}",
          description: "Accessible label for the connected app permission dropdown",
        },
        viewConnectorActions: {
          id: "sitesConnectorConsent.viewConnectorActions",
          defaultMessage: "View actions for {connectorName}, {accountName}",
          description: "Accessible label for the connected account text that expands its current actions",
        },
        readActions: {
          id: "sitesConnectorConsent.readActions",
          defaultMessage: "Read actions",
          description: "Heading above the current read actions for a connected app",
        },
        writeActions: {
          id: "sitesConnectorConsent.writeActions",
          defaultMessage: "Write actions",
          description: "Heading above the current write actions for a connected app",
        },
        futureActions: {
          id: "sitesConnectorConsent.futureActions",
          defaultMessage: "Your choices apply to current and future actions of each type.",
          description: "Explain that read and write consent covers each capability, including future eligible actions",
        },
        account: {
          id: "sitesConnectorConsent.account",
          defaultMessage: "Account for {connectorName}",
          description: "Label for the connector's provider account selector",
        },
        chooseAccount: {
          id: "sitesConnectorConsent.chooseAccount",
          defaultMessage: "Choose an account",
          description: "Requires an explicit provider account choice before allowing a connector",
        },
        unavailable: {
          id: "sitesConnectorConsent.unavailable",
          defaultMessage: "This connected app is not available for this sign-in.",
          description: "Explains why a connector cannot be selected",
        },
        installLink: {
          id: "sitesConnectorConsent.installInWorkspace",
          defaultMessage: "Install {connectorName} in {workspaceName}",
          description: "Tooltip and accessible label for the connector installation action",
        },
        install: {
          id: "sitesConnectorConsent.install",
          defaultMessage: "Install",
          description: "Visible action to install a connected app in ChatGPT",
        },
        selectedWorkspace: {
          id: "sitesConnectorConsent.selectedWorkspace",
          defaultMessage: "your selected workspace",
          description: "Fallback when the selected workspace has no display name",
        },
        installRequired: {
          id: "sitesConnectorConsent.installRequired",
          defaultMessage: "Install a connected app to enable access",
          description: "Explains the disabled main switch when apps need installation",
        },
        refresh: {
          id: "sitesConnectorConsent.refresh",
          defaultMessage: "Refresh connected apps",
          description: "Reload the current connector eligibility after installation",
        },
        loading: {
          id: "sitesConnectorConsent.loading",
          defaultMessage: "Loading connected apps\u2026",
          description: "Status while reading or refreshing connector eligibility",
        },
        requestId: {
          id: "sitesConnectorConsent.requestId",
          defaultMessage: "Request ID: {requestId}",
          description: "Request identifier for troubleshooting a failed Site consent request",
        },
        failed: {
          id: "sitesConnectorConsent.failed",
          defaultMessage: "We couldn't load your connected apps. Refresh this page, or continue without this feature.",
          description: "A failed catalog read does not imply that the user has no connectors",
        },
        continue: {
          id: "sitesConnectorConsent.continueLabel",
          defaultMessage: "Continue",
          description: "Complete sign-in with the reviewed connector choices",
        },
        without: {
          id: "sitesConnectorConsent.without",
          defaultMessage: "Continue without connector access",
          description: "Complete this sign-in without issuing connector credentials",
        },
        trust: {
          id: "sitesConnectorConsent.connectionManagement",
          defaultMessage: "You can manage this connection anytime in ChatGPT settings.",
          description: "Settings guidance below connector consent",
        },
        sessionOnly: {
          id: "sitesConnectorConsent.sessionOnlyAccess",
          defaultMessage:
            "This signs you in without connector access for this session. It does not change this site\u2019s saved connector access on your other devices.",
          description: "Declining connectors is session-local, not an app-wide revocation",
        },
        sharedApproval: {
          id: "sitesConnectorConsent.sharedAccess",
          defaultMessage:
            "These changes apply to this site\u2019s connector access across your browsers and devices. Changes take effect shortly. Your connected accounts stay connected to ChatGPT.",
          description:
            "Explain that editing the app's saved approval affects existing sessions without disconnecting provider accounts",
        },
        cancel: {
          id: "sitesConnectorConsent.cancel",
          defaultMessage: "Cancel",
          description: "Cancel this Site sign-in without changing connector access",
        },
      },
      f = {
        organizationTitle: {
          id: "siwc.enterprise_funded_api_usage.organizationTitle",
          defaultMessage: "Choose your API organization",
          description: "Heading for choosing the API organization that will fund a partner application.",
        },
        cancel: {
          id: "siwc.enterprise_funded_api_usage.cancel",
          defaultMessage: "Cancel",
          description: "Button cancelling the current API funding authorization request.",
        },
        changeOrganization: {
          id: "siwc.enterprise_funded_api_usage.changeOrganization",
          defaultMessage: "Change organization",
          description: "Button returning to the API organization picker before funding approval.",
        },
        organizationLabel: {
          id: "siwc.enterprise_funded_api_usage.organizationLabel",
          defaultMessage: "Organization",
          description: "Short label below the selected API organization's name on the paying project picker.",
        },
        projectLabel: {
          id: "siwc.enterprise_funded_api_usage.projectLabel",
          defaultMessage: "Project",
          description: "Short type label below the name of each API project on the funding picker.",
        },
        useAnotherOrganization: {
          id: "siwc.enterprise_funded_api_usage.useAnotherOrganization",
          defaultMessage: "Use another organization",
          description: "Button below the list of paying projects that returns to the API organization picker.",
        },
        changeProject: {
          id: "siwc.enterprise_funded_api_usage.changeProject",
          defaultMessage: "Change project",
          description: "Button returning to the API project picker before funding approval.",
        },
        loadMore: {
          id: "siwc.enterprise_funded_api_usage.loadMore",
          defaultMessage: "Load more projects",
          description: "Button loading another page of API projects visible to the approving account.",
        },
        loadMoreOrganizations: {
          id: "siwc.enterprise_funded_api_usage.loadMoreOrganizations",
          defaultMessage: "Load more organizations",
          description:
            "Button loading the next page of API organizations in the funding consent picker. Existing choices remain visible.",
        },
        retry: {
          id: "siwc.enterprise_funded_api_usage.retry",
          defaultMessage: "Try again",
          description:
            "Button retrying a failed read of available API organizations or projects. It does not resubmit approval.",
        },
        loading: {
          id: "siwc.enterprise_funded_api_usage.loading",
          defaultMessage: "Loading available choices\u2026",
          description: "Status announcement while API funding organizations or projects are loading.",
        },
        loadFailed: {
          id: "siwc.enterprise_funded_api_usage.loadFailed",
          defaultMessage: "We couldn\u2019t load the available choices. Try again.",
          description: "Error after an API organization or project lookup fails; the user can retry the read.",
        },
        submissionFailed: {
          id: "siwc.enterprise_funded_api_usage.submissionFailedRetryable",
          defaultMessage: "We couldn\u2019t finish this request. Try again or cancel.",
          description:
            "Recovery guidance after an uncertain API funding approval or cancellation; approval is not automatically replayed.",
        },
        noOrganizations: {
          id: "siwc.enterprise_funded_api_usage.noOrganizations",
          defaultMessage: "No API organizations are available for this account.",
          description: "Empty state on the API funding organization picker.",
        },
        noProjects: {
          id: "siwc.enterprise_funded_api_usage.noProjects",
          defaultMessage: "No projects are available in this organization.",
          description:
            "Empty state on the API funding project picker after both user and group project sources are exhausted.",
        },
      }
    ;(({ ...f }), { ...f })
  },
  BrP7(e, t, s) {
    s.d(t, { t: () => k })
    var n = s("alUj"),
      a = s("niyd"),
      i = s("s3Uq"),
      r = s("on57"),
      o = s("HgnK"),
      l = s("nucZ"),
      c = s("AApV"),
      d = s("UxN3"),
      u = s("L8Yo"),
      p = s("Fx3v"),
      g = s("hZax"),
      h = s("v2mk"),
      m = s("ygO2")
    let f = {
      medium: { icon: "size-9", caption: "w-9" },
      large: { icon: "size-10", caption: "w-10" },
      xl: { icon: "size-12", caption: "w-12" },
    }
    function y(e) {
      let t,
        s,
        i,
        o,
        l,
        c,
        d,
        u,
        p,
        g,
        h,
        y,
        x = (0, a.c)(26)
      x[0] !== e
        ? (({ children: t, icon: s, size: o, surface: l, labelVisibility: c, ...i } = e),
          (x[0] = e),
          (x[1] = t),
          (x[2] = s),
          (x[3] = i),
          (x[4] = o),
          (x[5] = l),
          (x[6] = c))
        : ((t = x[1]), (s = x[2]), (i = x[3]), (o = x[4]), (l = x[5]), (c = x[6]))
      let v = void 0 === l ? "elevated" : l,
        b = void 0 === c ? "visible" : c,
        _ = "large" === o && "visible" === b && "pb-1.5"
      x[7] !== _ ? ((d = (0, r.A)("group/labeled-icon flex-col gap-1.5", _)), (x[7] = _), (x[8] = d)) : (d = x[8])
      let j = "elevated" === v ? "border shadow-xs" : "border-hairline",
        A = f[o]
      ;(x[9] !== j || x[10] !== A.icon
        ? ((u = (0, r.A)(
            "flex items-center justify-center rounded-full border-default bg-surface text-default group-not-aria-selected/labeled-icon:group-not-disabled/labeled-icon:group-not-aria-disabled/labeled-icon:group-hover/labeled-icon:bg-secondary-ghost-hover group-focus-visible/labeled-icon:ring-2 group-focus-visible/labeled-icon:ring-ring group-aria-selected/labeled-icon:border-transparent group-aria-selected/labeled-icon:bg-accent-solid group-aria-selected/labeled-icon:text-accent-solid",
            j,
            A.icon,
          )),
          (x[9] = j),
          (x[10] = A.icon),
          (x[11] = u))
        : (u = x[11]),
        x[12] !== s || x[13] !== u
          ? ((p = (0, n.jsx)("span", { className: u, children: s })), (x[12] = s), (x[13] = u), (x[14] = p))
          : (p = x[14]))
      let w = "hidden" === b ? "sr-only" : "text-center text-sm leading-4 whitespace-normal",
        k = "visible" === b && f[o].caption
      return (
        x[15] !== k || x[16] !== w ? ((g = (0, r.A)(w, k)), (x[15] = k), (x[16] = w), (x[17] = g)) : (g = x[17]),
        x[18] !== t || x[19] !== g
          ? ((h = (0, n.jsx)("span", { className: g, children: t })), (x[18] = t), (x[19] = g), (x[20] = h))
          : (h = x[20]),
        x[21] !== i || x[22] !== h || x[23] !== d || x[24] !== p
          ? ((y = (0, n.jsxs)(m.$, {
              ...i,
              className: d,
              color: "ghostTertiary",
              size: "inline",
              focusRing: "none",
              children: [p, h],
            })),
            (x[21] = i),
            (x[22] = h),
            (x[23] = d),
            (x[24] = p),
            (x[25] = y))
          : (y = x[25]),
        y
      )
    }
    let x = "flex min-w-0 gap-1.5 rounded-md py-1 font-medium",
      v = {
        closeButtonClassName: "flex h-7 w-5 items-center justify-center",
        itemClassName: "shrink-0",
        listClassName: "flex min-w-0 items-center gap-0.5",
        segmentedEdges: !1,
        selectedClassName: "bg-surface-secondary text-default",
        selectionIndicator: null,
        tabButtonClassName: `${x} px-2`,
        unselectedTextClassName: "text-secondary",
        unselectedClassName: "hover:bg-surface-secondary",
      },
      b = "flex min-w-0 gap-1.5 rounded-full ring-inset",
      _ = {
        ...v,
        listClassName: "-ms-3 flex min-w-0 items-center gap-1",
        selectedClassName: "bg-text/5 text-default",
        tabButtonClassName: `${b} min-h-9 px-3 leading-5 font-normal`,
        unselectedClassName: "hover:bg-secondary-ghost-hover",
      },
      j = {
        ...v,
        listClassName: "flex min-w-0 items-center",
        selectedClassName: "bg-secondary-ghost-hover text-default font-medium",
        tabButtonClassName: "flex min-w-0 rounded-full px-4 py-2.25 leading-5 ring-inset",
        unselectedClassName: "font-normal hover:bg-secondary-ghost-hover hover:text-default",
      },
      A = {
        ...v,
        listClassName: "flex min-w-0 items-center gap-1",
        selectedClassName: "bg-secondary-ghost-hover text-default",
        tabButtonClassName: "flex h-9 min-w-0 rounded-full border border-transparent py-0 font-medium ring-inset",
        unselectedClassName: "hover:bg-background-secondary-ghost-hover/50 hover:text-default",
      },
      w = {
        text: {
          ...v,
          listClassName: "flex min-w-0 items-center justify-center gap-5",
          tabButtonClassName: "flex min-h-9 min-w-0 items-center font-medium",
          selectedClassName: "text-default font-semibold",
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "hover:text-default",
        },
        segmented: {
          closeButtonClassName: "px-1",
          itemClassName: "flex-1",
          listClassName: "border-default flex items-center rounded-lg border",
          segmentedEdges: !0,
          selectedClassName: "bg-text-emphasis/25 text-default",
          selectionIndicator: null,
          tabButtonClassName: "relative flex-1 rounded-none px-4 py-1.5 font-medium",
          unselectedTextClassName: "text-secondary",
          unselectedClassName: "hover:bg-text-emphasis/5",
        },
        toolbar: v,
        settings: { ...v, tabButtonClassName: `${x} button-toolbar` },
        search: {
          ...v,
          textSizeClassName: "text-base",
          listClassName: "flex min-w-0 items-center gap-px",
          selectedClassName: "bg-secondary-ghost-hover text-default",
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
          tabButtonClassName:
            "flex h-8 min-w-0 gap-1.5 rounded-[calc(var(--radius-2xl)-var(--spacing)-1px)] px-3 font-medium",
        },
        inset: {
          ...v,
          listClassName:
            "inline-flex min-w-0 max-w-full items-center gap-0.5 rounded-[10px] bg-surface-secondary/92 p-0.5",
        },
        page: {
          ...v,
          listClassName: "-ms-2 flex min-w-0 items-center gap-2",
          tabButtonClassName: `${v.tabButtonClassName} ring-inset`,
        },
        pill: {
          ...v,
          listClassName: "flex min-w-0 items-center gap-1",
          selectedClassName: "bg-text/5 text-default ring-1 ring-border-strong",
          tabButtonClassName:
            "flex min-w-0 gap-1.5 rounded-full border border-transparent px-4 py-2 font-medium ring-inset",
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
        },
        choice: { ...v, listClassName: "flex min-w-0 flex-wrap items-center gap-2" },
        filter: _,
        searchFilter: {
          ..._,
          tabButtonClassName: `${b} min-h-9 px-3 leading-[18px] font-normal tracking-[-0.08px]`,
          textSizeClassName: "text-[13px]",
        },
        globalSearchFilter: { ...A, tabButtonClassName: `${A.tabButtonClassName} px-4` },
        sectionFilter: {
          ..._,
          listClassName: "flex max-w-full min-w-0 flex-wrap items-center gap-2",
          tabButtonClassName: `${b} min-h-9 px-4 py-2 font-medium @lg:min-h-9.5 @lg:py-2.25`,
          textSizeClassName: "text-[0.9375rem]/5 @lg:text-[0.875rem]/5",
        },
        compactFilter: {
          ..._,
          listClassName: "flex min-w-0 items-center gap-1",
          tabButtonClassName: `${b} min-h-8 px-3 py-1.5 font-medium`,
          textSizeClassName: "text-[0.875rem]/5",
        },
        editor: {
          ...v,
          listClassName: "-ms-3 flex min-w-0 items-center gap-1 md:ms-0 md:gap-0",
          selectedClassName: "bg-text/5 text-default",
          tabButtonClassName:
            "flex min-h-9 min-w-0 gap-1.5 rounded-full px-3 leading-5 font-normal ring-inset md:min-h-9.5 md:px-4",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
        },
        browse: A,
        directory: {
          ...v,
          listClassName: "flex min-w-0 max-w-full items-center gap-0 p-px",
          selectedClassName: "bg-secondary-ghost-hover text-default",
          tabButtonClassName:
            "flex h-9 min-w-0 rounded-full border border-transparent px-4 py-0 text-sm leading-5 font-medium ring-inset",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
        },
        segmentedPill: j,
        segmentedPillMuted: {
          ...j,
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "font-normal hover:bg-secondary-ghost-hover hover:text-default dark:text-text/50",
        },
        compactSegmentedPill: {
          ...j,
          listClassName: "flex min-w-0 items-center gap-1 px-0.5",
          tabButtonClassName: "flex h-8 min-w-0 rounded-full px-3 leading-5 ring-inset",
          textSizeClassName: "text-base",
          unselectedClassName: "font-medium hover:bg-secondary-ghost-hover hover:text-default",
          unselectedTextClassName: "text-tertiary",
        },
        profile: {
          ...v,
          itemClassName: "flex-1",
          listClassName: "flex min-w-0 items-center",
          selectedClassName: "bg-secondary-ghost-hover text-default",
          tabButtonClassName:
            "flex h-9 w-full min-w-0 justify-center rounded-full border border-transparent px-3 py-0 font-medium",
          unselectedClassName: "hover:text-default",
        },
        icon: { ...v, listClassName: "flex max-w-full min-w-0 flex-wrap items-start justify-center gap-x-8 gap-y-2" },
        underline: {
          closeButtonClassName: "px-1",
          itemClassName: "shrink-0 pb-2",
          listClassName: "border-default flex min-w-0 items-start gap-8 border-b",
          segmentedEdges: !1,
          selectedClassName: "text-default",
          selectionIndicator: "underline",
          tabButtonClassName: "flex min-w-0 gap-1.5 font-medium",
          unselectedTextClassName: "text-secondary",
          unselectedClassName: "hover:text-default",
        },
      }
    function k(e) {
      let t,
        s,
        o,
        l = (0, a.c)(45),
        {
          tabs: f,
          selectedKey: x,
          onSelect: v,
          onTabClick: b,
          onTabHover: _,
          onTabLeave: j,
          className: A,
          fill: k,
          scrollable: I,
          tabListRef: P,
          variant: N,
          ariaLabel: S,
          ariaLabelledBy: G,
          activationMode: E,
          animateSelection: T,
          dividerBefore: R,
        } = e,
        D = void 0 !== k && k,
        O = void 0 !== I && I,
        L = void 0 === N ? "segmented" : N,
        q = void 0 === E ? "automatic" : E,
        U = void 0 !== T && T,
        F = (0, c.useId)(),
        z = w[L]
      l[0] !== L ? ((t = (0, h.E)(L, "inset", "choice")), (l[0] = L), (l[1] = t)) : (t = l[1])
      let K = t,
        B = (0, g.Zj)(!K && "icon" !== L && "text-secondary" === z.unselectedTextClassName && "2200939124")
      l[2] !== U || l[3] !== L
        ? ((s = U && (0, h.E)(L, "segmentedPill", "segmentedPillMuted")), (l[2] = U), (l[3] = L), (l[4] = s))
        : (s = l[4])
      let W = s,
        H = W ? "text-default font-medium" : z.selectedClassName
      if (
        l[5] !== q ||
        l[6] !== W ||
        l[7] !== S ||
        l[8] !== G ||
        l[9] !== A ||
        l[10] !== R ||
        l[11] !== D ||
        l[12] !== v ||
        l[13] !== b ||
        l[14] !== _ ||
        l[15] !== j ||
        l[16] !== z.closeButtonClassName ||
        l[17] !== z.itemClassName ||
        l[18] !== z.listClassName ||
        l[19] !== z.segmentedEdges ||
        l[20] !== z.selectionIndicator ||
        l[21] !== z.tabButtonClassName ||
        l[22] !== z.textSizeClassName ||
        l[23] !== z.unselectedClassName ||
        l[24] !== z.unselectedTextClassName ||
        l[25] !== O ||
        l[26] !== H ||
        l[27] !== x ||
        l[28] !== F ||
        l[29] !== P ||
        l[30] !== f ||
        l[31] !== B ||
        l[32] !== K ||
        l[33] !== L
      ) {
        let e,
          t,
          s = (0, r.A)(B ? "text-tertiary" : z.unselectedTextClassName, z.unselectedClassName),
          a = K ? m.$ : "button"
        ;(l[35] !== A || l[36] !== D || l[37] !== z.listClassName || l[38] !== O
          ? ((e = (0, r.A)(z.listClassName, { "w-full": D, "hide-scrollbar overflow-x-auto overflow-y-hidden": O }, A)),
            (l[35] = A),
            (l[36] = D),
            (l[37] = z.listClassName),
            (l[38] = O),
            (l[39] = e))
          : (e = l[39]),
          l[40] !== q || l[41] !== v || l[42] !== O || l[43] !== f
            ? ((t = (e) => {
                let t
                if ((0, p.r)(e) || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return
                let s = Array.from(e.currentTarget.querySelectorAll('[role="tab"]')),
                  n = s.findIndex((t) => t === e.target)
                if (n < 0 || 0 === s.length) return
                ;(e.preventDefault(), e.stopPropagation())
                let a = "rtl" === getComputedStyle(e.currentTarget).direction
                ;((t =
                  "Home" === e.key
                    ? 0
                    : "End" === e.key
                      ? s.length - 1
                      : (n + (e.key === (a ? "ArrowLeft" : "ArrowRight") ? 1 : -1) + s.length) % s.length),
                  s[t]?.focus(),
                  O && s[t]?.scrollIntoView({ block: "nearest", inline: "nearest" }))
                let i = f[t]
                null != i && "automatic" === q && v(i.key, e.timeStamp)
              }),
              (l[40] = q),
              (l[41] = v),
              (l[42] = O),
              (l[43] = f),
              (l[44] = t))
            : (t = l[44]),
          (o = (0, n.jsx)("div", {
            ref: P,
            role: "tablist",
            tabIndex: -1,
            "aria-label": S,
            "aria-labelledby": G,
            className: e,
            onWheel: O ? C : void 0,
            onKeyDown: t,
            children: f.map((e, t) => {
              let o,
                l,
                c = e.key === x,
                p = c ? H : s,
                g = 0 === t,
                h = t === f.length - 1,
                m = {
                  id: null == e.panelId ? void 0 : `${e.panelId}-tab`,
                  type: "button",
                  role: "tab",
                  "aria-controls": e.panelId,
                  "aria-label": e.ariaLabel,
                  "aria-selected": c,
                  tabIndex: c || (null == x && g) ? 0 : -1,
                  onPointerEnter: null == _ ? void 0 : () => _(e.key),
                  onPointerLeave: j,
                  onClick: (t) => {
                    ;((c && "manual" !== q) || v(e.key, t.timeStamp), b?.(e.key))
                  },
                }
              return (
                "inset" === L
                  ? ((o = c ? "segmentedInsetSelected" : "ghost"), (l = "compact"))
                  : "choice" === L && ((o = c ? "choiceSelected" : "outlineGhost"), (l = "dialogAction")),
                (0, n.jsxs)(
                  "div",
                  {
                    className: (0, r.A)("relative flex min-w-0 items-center", z.itemClassName, {
                      "flex-1": D,
                      "group/tab": null != e.onClose,
                    }),
                    children: [
                      g || e.key !== R
                        ? null
                        : (0, n.jsx)("span", { "aria-hidden": !0, className: "mx-2 h-4 w-px shrink-0 bg-border" }),
                      "icon" === L
                        ? (0, n.jsx)(y, { ...m, icon: e.icon, size: "large", children: e.name })
                        : (0, n.jsxs)(a, {
                            ...m,
                            className: (0, r.A)(
                              { "min-w-0 flex-1 justify-center": D, "relative isolate": W },
                              !K && [
                                "cursor-interaction items-center select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0",
                                z.textSizeClassName ?? "text-sm",
                                z.tabButtonClassName,
                                "browse" === L && (e.iconOnly && !D ? "w-9 justify-center" : "px-4"),
                                O && "ring-inset",
                                z.segmentedEdges && g && "rounded-l-md",
                                z.segmentedEdges && h && "rounded-r-md",
                                "browse" === L && e.highlighted
                                  ? ["bg-yellow/15 text-yellow light:text-default", c && "ring-1 ring-border-strong"]
                                  : p,
                              ],
                            ),
                            color: o,
                            radius: "choice" === L ? "full" : void 0,
                            size: l,
                            children: [
                              W && c ? (0, n.jsx)(M, { layoutId: F }) : null,
                              null != e.icon
                                ? (0, n.jsx)("span", {
                                    "aria-hidden": "true",
                                    className: "icon-xs flex shrink-0 items-center justify-center",
                                    children: e.icon,
                                  })
                                : null,
                              e.iconOnly || D
                                ? (0, n.jsx)("span", {
                                    className: e.iconOnly ? "sr-only" : "truncate",
                                    children: e.name,
                                  })
                                : e.name,
                            ],
                          }),
                      "underline" === z.selectionIndicator && c
                        ? (0, n.jsx)("div", { className: "absolute inset-x-0 bottom-[-1px] h-px bg-neutral-solid" })
                        : null,
                      null != e.onClose
                        ? (0, n.jsx)("button", {
                            type: "button",
                            "aria-label": e.closeLabel,
                            className: (0, r.A)(
                              "cursor-interaction text-tertiary hover:text-default",
                              z.closeButtonClassName,
                            ),
                            onClick: e.onClose,
                            children: (0, n.jsx)(d.bF, {
                              "aria-hidden": !1,
                              asset16: i.Q,
                              legacyIcon: u.A,
                              legacyClassName: "icon-2xs",
                            }),
                          })
                        : null,
                      z.segmentedEdges && !h
                        ? (0, n.jsx)("div", { className: "h-full w-px self-stretch bg-border" })
                        : null,
                    ],
                  },
                  e.key,
                )
              )
            }),
          })),
          (l[5] = q),
          (l[6] = W),
          (l[7] = S),
          (l[8] = G),
          (l[9] = A),
          (l[10] = R),
          (l[11] = D),
          (l[12] = v),
          (l[13] = b),
          (l[14] = _),
          (l[15] = j),
          (l[16] = z.closeButtonClassName),
          (l[17] = z.itemClassName),
          (l[18] = z.listClassName),
          (l[19] = z.segmentedEdges),
          (l[20] = z.selectionIndicator),
          (l[21] = z.tabButtonClassName),
          (l[22] = z.textSizeClassName),
          (l[23] = z.unselectedClassName),
          (l[24] = z.unselectedTextClassName),
          (l[25] = O),
          (l[26] = H),
          (l[27] = x),
          (l[28] = F),
          (l[29] = P),
          (l[30] = f),
          (l[31] = B),
          (l[32] = K),
          (l[33] = L),
          (l[34] = o))
      } else o = l[34]
      return o
    }
    function C(e) {
      let t = e.deltaX || e.deltaY
      0 !== t && (e.currentTarget.scrollLeft = e.currentTarget.scrollLeft + t)
    }
    function M(e) {
      let t,
        s,
        i = (0, a.c)(5),
        { layoutId: r } = e,
        c = 0.25 * !(0, o.I)()
      return (
        i[0] !== c ? ((t = { type: "spring", duration: c, bounce: 0 }), (i[0] = c), (i[1] = t)) : (t = i[1]),
        i[2] !== r || i[3] !== t
          ? ((s = (0, n.jsx)(l.P.span, {
              "aria-hidden": !0,
              layoutId: r,
              initial: !1,
              className: "absolute inset-0 -z-10 rounded-full bg-secondary-ghost-hover",
              transition: t,
            })),
            (i[2] = r),
            (i[3] = t),
            (i[4] = s))
          : (s = i[4]),
        s
      )
    }
  },
  WXto(e, t, s) {
    var n = s("niyd"),
      a = s("fo2r"),
      i = s("AApV"),
      r = s("h6fL"),
      o = s("YitN"),
      l = s("Kwur"),
      c = s("OAko"),
      d = s("laUo"),
      u = s("smwl"),
      p = s("jdiu"),
      g = s("eFxf"),
      h = s("OWtl"),
      m = s("hZax"),
      f = s("UR81"),
      y = s("LjYy")
    let x = "3909937021",
      v = "1014047933",
      b = (0, a.vU)(h.u, (e) => ({
        queryKey: ["usage-limits-page-configs", e],
        queryFn: ({ signal: e }) => l.Request.safeGet("/pageConfigs/usage_limits", { signal: e }),
        staleTime: 3e4,
      })),
      _ = (0, a.vU)(h.u, ({ accountId: e, userId: t }) => ({
        queryKey: ["student-codex-credit-enrollment", e, t],
        queryFn: ({ signal: e }) =>
          l.Request.safePost("/students/refresh_enrollment_status", {
            requestBody: { campaign_id: "student_codex_credits" },
            signal: e,
          }),
        staleTime: 6e4,
        retry: !1,
      }))
    function j({ authMethod: e, plan: t, statsigClient: s }) {
      let n = "chatgpt" === e && k(t) && null != s && (0, g.fV)(s, t)
      return { hasPlanCreditAccess: "chatgpt" === e && ((0, d.IH)(t) || n), isFreeOrGoCreditPurchaseEnabled: n }
    }
    function A({ identityReady: e, isStatsigLoading: t, isCurrentPersonalAccount: s, hasPlanCreditAccess: n }) {
      return !1
    }
    function w({
      authMethod: e,
      hasCreditBalance: t = !1,
      hasEnabledAutoReload: s = !1,
      isPersonalAccount: n = !1,
      plan: a,
      isFreeOrGoCreditPurchaseEnabled: i = !1,
      hasStudentCreditAccess: r = !1,
      isEnterpriseUsageSettingsEnabled: o = !1,
      isConsumerUsageAnalyticsEnabled: l = !1,
      isBusinessUsageDashboardEnabled: c = !1,
      canPurchaseBusinessCredits: u = !1,
      isBusinessWorkspaceOwner: p = !1,
    }) {
      let g = "chatgpt" === e,
        h = g && k(a) && i,
        m = g && ((0, d.IH)(a) || h || (n && r)),
        y = k(a),
        x = (0, f.uz)(a),
        v = m || (g && (0, f.Hw)(a) && (u || p)) || (g && ((y && t) || (n && s)))
      return {
        canManageCreditSettings: m,
        canViewCreditSettings: v,
        isUsageSettingsVisible:
          v || (g && y) || (g && (y || (0, f.Hw)(a)) && l) || (g && (0, f.Hw)(a) && c) || (g && x && o),
      }
    }
    function k(e) {
      return e === y.x.FREE || e === y.x.GO
    }
    s.d(
      t,
      {},
      {
        AH: function (e, t) {
          let s,
            l,
            d,
            g,
            h,
            y,
            C,
            M,
            I = (0, n.c)(27),
            { accountId: P, userId: N, authMethod: S, isLoading: G } = (0, r.As)(),
            E = (0, a.Ul)(null),
            T = "chatgpt" === S,
            R = (0, m.AS)(),
            D = (0, m.Zj)(x),
            O = (0, m.DR)(x),
            L = (0, m.XR)(),
            { data: q, isLoading: U, hasEverErrored: F } = (0, c.YL)(),
            { data: z, isLoading: K } = (0, o.Us)(),
            B =
              T &&
              q?.id === P &&
              q?.structure === "workspace" &&
              "account-owner" === q.account_user_role &&
              (0, f.Hw)(q.plan_type),
            W = T && !L && (0, p.b0)({ accountId: P, currentAccount: q, statsigClient: R }),
            H = q?.plan_type ?? (!U || F ? z?.plan : void 0)
          I[0] !== T || I[1] !== H ? ((s = T && (0, f.Hw)(H)), (I[0] = T), (I[1] = H), (I[2] = s)) : (s = I[2])
          let Q = s,
            $ = (0, m.Zj)(!!Q && v),
            Y = (0, m.DR)(Q ? v : x)
          I[3] !== H ? ((l = k(H)), (I[3] = H), (I[4] = l)) : (l = I[4])
          let Z = l
          I[5] !== H ? ((d = (0, f.uz)(H)), (I[5] = H), (I[6] = d)) : (d = I[6])
          let X = d,
            { hasPlanCreditAccess: V, isFreeOrGoCreditPurchaseEnabled: J } = j({
              authMethod: S,
              plan: H,
              statsigClient: L ? null : R,
            }),
            ee = q?.structure === "personal" && q.id === P
          !1 !== I[7] ? ((g = { enabled: !1 }), (I[7] = !1), (I[8] = g)) : (g = I[8])
          let { data: et, isLoading: es } = (0, a._U)(b, P ?? null, g),
            en = A({
              identityReady: T && !G && null != N,
              isStatsigLoading: L,
              isCurrentPersonalAccount: ee,
              hasPlanCreditAccess: V,
            }),
            ea = en && "usage" === t,
            ei = P ?? null,
            er = N ?? null
          I[9] !== ei || I[10] !== er
            ? ((h = { accountId: ei, userId: er }), (I[9] = ei), (I[10] = er), (I[11] = h))
            : (h = I[11])
          let { data: eo, isPending: el } = (0, a._U)(_, h, { enabled: ea }),
            ec = en && eo?.metadata?.enrollment_step === "enrolled",
            ed = V || ec,
            eu = T && ee && !ed
          I[12] !== eu ? ((y = { enabled: eu }), (I[12] = eu), (I[13] = y)) : (y = I[13])
          let { data: ep, isLoading: eg } = (0, u.q7)(y),
            [eh, em] = (0, i.useState)(null),
            ef = eu && ep?.isEnabled === !0,
            ey = "usage" === t && eu && (ef || eh === P) ? P : null
          eh !== ey && em(ey)
          let ex = ef || null != ey,
            ev = T && X && D,
            eb = T && !L && !("isNoop" in R),
            e_ = Q && !L && $,
            ej = T && U && !F,
            eA = T && Z && L,
            ew = T && X && (L || O)
          I[14] !== T || I[15] !== Z || I[16] !== L || I[17] !== H
            ? ((C = T && (Z || (0, f.Hw)(H)) && L), (I[14] = T), (I[15] = Z), (I[16] = L), (I[17] = H), (I[18] = C))
            : (C = I[18])
          let ek = C,
            eC = Q && (L || Y),
            eM = w({
              authMethod: S,
              hasCreditBalance: void 0 !== e && e,
              hasEnabledAutoReload: ex,
              isPersonalAccount: ee,
              plan: H,
              isFreeOrGoCreditPurchaseEnabled: J,
              hasStudentCreditAccess: ec,
              isEnterpriseUsageSettingsEnabled: ev,
              isConsumerUsageAnalyticsEnabled: eb,
              isBusinessUsageDashboardEnabled: e_,
              canPurchaseBusinessCredits: W,
              isBusinessWorkspaceOwner: B,
            }),
            eI = !0 === E || eM.isUsageSettingsVisible || !1,
            eP = ex ? ep : void 0,
            eN = G || (T && K) || ej || eA || ew || ek || eC || (ea && el) || (eu && eg && !eI)
          return (
            I[19] !== W || I[20] !== B || I[21] !== eI || I[22] !== H || I[23] !== eP || I[24] !== eN || I[25] !== eM
              ? ((M = {
                  autoReloadSettings: eP,
                  ...eM,
                  canPurchaseBusinessCredits: W,
                  isBusinessWorkspaceOwner: B,
                  isUsageSettingsVisible: eI,
                  isUsageSettingsAccessLoading: eN,
                  plan: H,
                }),
                (I[19] = W),
                (I[20] = B),
                (I[21] = eI),
                (I[22] = H),
                (I[23] = eP),
                (I[24] = eN),
                (I[25] = eM),
                (I[26] = M))
              : (M = I[26]),
            M
          )
        },
        E2: A,
        M7: k,
        MQ: j,
        fQ: _,
        jJ: w,
        t$: b,
      },
    )
  },
  toKG(e, t, s) {
    s.d(
      t,
      {},
      {
        N: function (e) {
          return new URL("/codex/desktop-session", e?.trim() || "https://chatgpt.com").toString()
        },
      },
    )
  },
  O4JV(e, t, s) {
    var n = s("alUj"),
      a = s("niyd"),
      i = s("c2QW"),
      r = s("V6y6"),
      o = s("Qj3r"),
      l = s("wBBm"),
      c = s("fo2r"),
      d = s("AApV"),
      u = s("VsZQ"),
      p = s("Uokk"),
      g = s("To5n"),
      h = s("SPnB"),
      m = s("QdUF"),
      f = s("bX1J"),
      y = s("h6fL")
    ;(s("Kwur"), s("X1mr"))
    var x = s("ygO2"),
      v = s("fUne"),
      b = s("mUDD"),
      _ = s("Ot7V"),
      j = s("Bbed"),
      A = s("SGsN"),
      w = s("OWtl"),
      k = s("b8kl"),
      C = s("NOPk"),
      M = s("Lhm2"),
      I = s("jEww"),
      P = s("jBHQ"),
      N = (s("VDGE"), s("ZL1D")),
      S = s("Sg0s"),
      G = (s("Y8yr"), s("ncJQ")),
      E = s("BAhu"),
      T = s("F9GV")
    function R(e) {
      let t,
        s,
        j,
        P,
        R,
        O,
        L,
        q,
        U,
        F,
        z,
        K,
        B,
        W,
        H,
        Q = (0, a.c)(83),
        { auth: $, returnRoute: Y, onDialogCloseAutoFocus: Z, children: X } = e,
        V = (0, c.gh)(w.u),
        J = (0, u.A)(),
        ee = (0, g.Zp)(),
        et = (0, g.zy)(),
        es = (0, y.KD)(),
        en = (0, r.jE)(),
        ea = (0, c.Ul)(h.o8),
        ei = "/settings/account" === Y,
        er = (ei ? (ea ?? $.userId) : ea) ?? null,
        eo = !ei
      Q[0] !== $.accountId || Q[1] !== $.email || Q[2] !== $.userId || Q[3] !== er || Q[4] !== eo
        ? ((t = {
            accountId: $.accountId,
            userId: $.userId,
            requestUserId: er,
            authEmail: $.email,
            refreshOnExpiry: eo,
          }),
          (Q[0] = $.accountId),
          (Q[1] = $.email),
          (Q[2] = $.userId),
          (Q[3] = er),
          (Q[4] = eo),
          (Q[5] = t))
        : (t = Q[5])
      let { user: el, email: ec, eligibility: ed, canAdd: eu } = (0, c._U)(G.DM, t),
        ep = ed?.eligible === !0,
        eg = null != $.userId && null != $.accountId ? { userId: $.userId, accountId: $.accountId } : void 0,
        eh = ["chatgpt-email-reauth", $.userId, $.accountId, Y],
        { data: em } = (0, o.I)({
          queryKey: eh,
          queryFn: async (e) => {
            let { signal: t } = e
            return null
          },
          enabled: null != eg && !1,
          staleTime: 1 / 0,
          gcTime: 0,
          retry: !1,
          refetchOnWindowFocus: !1,
        }),
        [ef, ey] = (0, d.useState)(null),
        [ex, ev] = (0, d.useState)(!1),
        [eb, e_] = (0, d.useState)(!1)
      Q[6] !== $.accountId || Q[7] !== $.userId || Q[8] !== et.state
        ? ((s = (0, k.x9)(et.state, "securityAddEmailIntent", $.accountId, $.userId)),
          (Q[6] = $.accountId),
          (Q[7] = $.userId),
          (Q[8] = et.state),
          (Q[9] = s))
        : (s = Q[9])
      let ej = s,
        eA = null != eg && (0, k.Kn)(et.state, eg.accountId, eg.userId) && !!el && !ec && ed?.eligible === !0
      Q[10] !== eA || Q[11] !== ef || Q[12] !== ed || Q[13] !== em
        ? ((j = ef ?? em ?? (eA ? { operation: "add", socialUser: "social_password" === ed.eligibility_type } : null)),
          (Q[10] = eA),
          (Q[11] = ef),
          (Q[12] = ed),
          (Q[13] = em),
          (Q[14] = j))
        : (j = Q[14])
      let ew = j
      Q[15] !== J
        ? ((P = J.formatMessage({
            id: "settings.chatGpt.email.reauthError",
            defaultMessage: "Could not verify your identity. Please try again",
          })),
          (Q[15] = J),
          (Q[16] = P))
        : (P = Q[16])
      let ek = P
      Q[17] !== eg || Q[18] !== ek || Q[19] !== Y || Q[20] !== el?.email || Q[21] !== el?.phone_number
        ? ((R = function (e) {
            if (null == eg) throw Error(ek)
            return { ...eg, intent: e, returnRoute: Y, loginHint: el?.email ?? el?.phone_number ?? void 0 }
          }),
          (Q[17] = eg),
          (Q[18] = ek),
          (Q[19] = Y),
          (Q[20] = el?.email),
          (Q[21] = el?.phone_number),
          (Q[22] = R))
        : (R = Q[22])
      let eC = R
      ;(Q[23] !== ep || Q[24] !== ed || Q[25] !== ec || Q[26] !== ey || Q[27] !== ev || Q[28] !== el
        ? ((O = async () => {
            if (!ep || null == el) return
            let e = ec ? "change" : "add"
            "change" === e && "social" === ed.eligibility_type
              ? ev(!0)
              : ey({ operation: e, socialUser: "social_password" === ed.eligibility_type })
          }),
          (Q[23] = ep),
          (Q[24] = ed),
          (Q[25] = ec),
          (Q[26] = ey),
          (Q[27] = ev),
          (Q[28] = el),
          (Q[29] = O))
        : (O = Q[29]),
        Q[30] !== ek || Q[31] !== V
          ? ((L = () => V.get(A.Id).danger(ek, { errorAnalytics: { toastId: "settings.chatGpt.email.reauthError" } })),
            (Q[30] = ek),
            (Q[31] = V),
            (Q[32] = L))
          : (L = Q[32]),
        Q[33] !== O || Q[34] !== L
          ? ((q = { mutationFn: O, onError: L }), (Q[33] = O), (Q[34] = L), (Q[35] = q))
          : (q = Q[35]))
      let { isPending: eM, mutate: eI } = (0, l.n)(q),
        eP = function () {
          ;(ey(null),
            en.cancelQueries({ queryKey: eh, exact: !0 }),
            en.setQueryData(eh, null),
            (0, k.Kn)(et.state, $.accountId, $.userId) &&
              ee(
                { pathname: et.pathname, search: et.search, hash: et.hash },
                { replace: !0, state: (0, k.lX)(et.state) },
              ))
        }
      Q[36] !== ew?.operation ||
      Q[37] !== $.accountId ||
      Q[38] !== $.userId ||
      Q[39] !== eP ||
      Q[40] !== eg ||
      Q[41] !== J ||
      Q[42] !== en ||
      Q[43] !== ek ||
      Q[44] !== ej ||
      Q[45] !== V ||
      Q[46] !== es
        ? ((U = async function (e) {
            let t = J.formatMessage({ id: "settings.chatGpt.email.verified", defaultMessage: "Email confirmed" })
            if (ew?.operation === "add") {
              if (!(await (0, S.W)({ accountId: $.accountId, email: e, queryClient: en, userId: $.userId })))
                throw Error(ek)
              if (null == eg || !(0, E.kZ)(eg)) return
              ;(eP(), V.get(A.Id).success(t), (0, N.gM)(V, ej))
              return
            }
            if (null == eg || !(0, E.kZ)(eg)) return
            ;(V.get(A.Id).success(t), (0, T.d)(e))
            let s = (0, C.TV)({
                logoutCaller: "email_change",
                reasonV2: i.Hf.ACCESS_LOGOUT_REASON_V2_INTENTIONAL_SYSTEM_FORCED_EMAIL_CHANGED,
                preLogoutUserId: $.userId,
              }),
              n = (0, M.lb)("email_change", "account_change", s, { accountId: $.accountId ?? void 0 }),
              a = await (0, I.t)(
                () => (0, f.v)(es),
                void 0,
                { reason: "add_email_otp_verification", source: "settings.add-email-otp-modal" },
                s,
              )
            a.ok
              ? window.location.replace(a.url)
              : ((0, C.LX)(s),
                window.location.replace((0, M.W3)((0, m.getBrowserAuthPageUrl)("logout").toString(), n, s)))
          }),
          (Q[36] = ew?.operation),
          (Q[37] = $.accountId),
          (Q[38] = $.userId),
          (Q[39] = eP),
          (Q[40] = eg),
          (Q[41] = J),
          (Q[42] = en),
          (Q[43] = ek),
          (Q[44] = ej),
          (Q[45] = V),
          (Q[46] = es),
          (Q[47] = U))
        : (U = Q[47])
      let eN = U,
        eS = eM || !1
      return (
        null !== Q[48] || Q[49] !== ep || Q[50] !== eI || Q[51] !== e_
          ? ((F = () => {
              ep && e_(!0)
            }),
            (Q[48] = null),
            (Q[49] = ep),
            (Q[50] = eI),
            (Q[51] = e_),
            (Q[52] = F))
          : (F = Q[52]),
        Q[53] !== eu || Q[54] !== ep || Q[55] !== X || Q[56] !== ec || Q[57] !== eS || Q[58] !== F
          ? ((z = X({ email: ec, canEdit: ep, canAdd: eu, isOpening: eS, open: F })),
            (Q[53] = eu),
            (Q[54] = ep),
            (Q[55] = X),
            (Q[56] = ec),
            (Q[57] = eS),
            (Q[58] = F),
            (Q[59] = z))
          : (z = Q[59]),
        Q[60] !== eb || Q[61] !== Z || Q[62] !== e_
          ? ((K =
              eb &&
              (0, n.jsx)(v.lG, {
                open: !0,
                onOpenChange: e_,
                contentProps: { onCloseAutoFocus: Z },
                children: (0, n.jsxs)(b.R4, {
                  as: "form",
                  onSubmit: (e) => {
                    ;(e.preventDefault(),
                      (0, _.Rh)({
                        href: "https://chatgpt.com/#settings/Account",
                        initiator: "open_in_browser_bridge",
                        openTarget: "external-browser",
                      }),
                      e_(!1))
                  },
                  children: [
                    (0, n.jsx)(b.OO, {
                      children: (0, n.jsx)(b.c7, {
                        title: (0, n.jsx)(v.L3, {
                          className: "select-none",
                          children: (0, n.jsx)(p.A, {
                            id: "settings.chatGpt.email.continueTitle",
                            defaultMessage: "Manage email in ChatGPT",
                          }),
                        }),
                      }),
                    }),
                    (0, n.jsx)(b.OO, {
                      spacing: "large",
                      children: (0, n.jsx)(v.rr, {
                        children: (0, n.jsx)(p.A, {
                          id: "settings.chatGpt.email.continueDescription",
                          defaultMessage: "Continue in ChatGPT to verify your identity and update your email address",
                        }),
                      }),
                    }),
                    (0, n.jsx)(b.OO, {
                      spacing: "large",
                      children: (0, n.jsxs)(b.Es, {
                        children: [
                          (0, n.jsx)(x.$, {
                            color: "secondary",
                            onClick: () => e_(!1),
                            children: (0, n.jsx)(p.A, {
                              id: "settings.chatGpt.email.cancel",
                              defaultMessage: "Cancel",
                            }),
                          }),
                          (0, n.jsx)(x.$, {
                            autoFocus: !0,
                            color: "primary",
                            type: "submit",
                            children: (0, n.jsx)(p.A, {
                              id: "settings.chatGpt.email.continue",
                              defaultMessage: "Continue",
                            }),
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              })),
            (Q[60] = eb),
            (Q[61] = Z),
            (Q[62] = e_),
            (Q[63] = K))
          : (K = Q[63]),
        Q[64] !== ew ||
        null !== Q[65] ||
        Q[66] !== eP ||
        Q[67] !== eN ||
        Q[68] !== eg ||
        Q[69] !== Z ||
        Q[70] !== ek ||
        Q[71] !== eC
          ? ((B = null),
            (Q[64] = ew),
            (Q[65] = null),
            (Q[66] = eP),
            (Q[67] = eN),
            (Q[68] = eg),
            (Q[69] = Z),
            (Q[70] = ek),
            (Q[71] = eC),
            (Q[72] = B))
          : (B = Q[72]),
        Q[73] !== ee || Q[74] !== ex || Q[75] !== Z || Q[76] !== ev
          ? ((W = ex
              ? (0, n.jsx)(v.lG, {
                  open: !0,
                  onOpenChange: (e) => !e && ev(!1),
                  contentProps: { onCloseAutoFocus: Z },
                  children: (0, n.jsxs)(b.R4, {
                    children: [
                      (0, n.jsx)(b.OO, {
                        children: (0, n.jsx)(b.c7, {
                          title: (0, n.jsx)(v.L3, {
                            className: "select-none",
                            children: (0, n.jsx)(p.A, {
                              id: "settings.chatGpt.email.passwordRequired",
                              defaultMessage: "Add a password first",
                            }),
                          }),
                        }),
                      }),
                      (0, n.jsx)(b.OO, {
                        spacing: "large",
                        children: (0, n.jsx)(v.rr, { children: (0, n.jsx)(D, {}) }),
                      }),
                      (0, n.jsx)(b.OO, {
                        spacing: "large",
                        children: (0, n.jsxs)(b.Es, {
                          children: [
                            (0, n.jsx)(x.$, {
                              color: "secondary",
                              onClick: () => ev(!1),
                              children: (0, n.jsx)(p.A, {
                                id: "settings.chatGpt.email.notNow",
                                defaultMessage: "Not now",
                              }),
                            }),
                            (0, n.jsx)(x.$, {
                              color: "primary",
                              onClick: () => {
                                ;(ev(!1), ee("/settings/security"))
                              },
                              children: (0, n.jsx)(p.A, {
                                id: "settings.chatGpt.email.goToSecurity",
                                defaultMessage: "Go to Security",
                              }),
                            }),
                          ],
                        }),
                      }),
                    ],
                  }),
                })
              : null),
            (Q[73] = ee),
            (Q[74] = ex),
            (Q[75] = Z),
            (Q[76] = ev),
            (Q[77] = W))
          : (W = Q[77]),
        Q[78] !== z || Q[79] !== K || Q[80] !== B || Q[81] !== W
          ? ((H = (0, n.jsxs)(n.Fragment, { children: [z, K, B, W] })),
            (Q[78] = z),
            (Q[79] = K),
            (Q[80] = B),
            (Q[81] = W),
            (Q[82] = H))
          : (H = Q[82]),
        H
      )
    }
    function D() {
      let e,
        t = (0, a.c)(2),
        s = (0, c._U)(P.P, "3325635058")
      return (
        t[0] !== s
          ? ((e = s
              ? (0, n.jsx)(p.A, {
                  id: "settings.chatGpt.email.passwordRequiredRedesignDescription",
                  defaultMessage:
                    "You used Google, Microsoft, or Apple to create your account. To change your email, add a password in Settings \u2192 Security.",
                })
              : (0, n.jsx)(p.A, {
                  id: "settings.chatGpt.email.passwordRequiredDescription",
                  defaultMessage:
                    "Your account was created with Google, Microsoft, or Apple. To change your email, first add a password in Settings \u2192 Security \u2192 Password \u2192 Add",
                })),
            (t[0] = s),
            (t[1] = e))
          : (e = t[1]),
        e
      )
    }
    ;((0, j._)(async () => (await s.e(277907).then(() => s("PkPC"))).EmailDialog),
      s.d(
        t,
        {},
        {
          O: function (e) {
            let t,
              s = (0, a.c)(6),
              { returnRoute: i, onDialogCloseAutoFocus: r, children: o } = e,
              l = void 0 === i ? "/settings/account" : i,
              c = (0, y.As)(),
              d = `${c.userId}:${c.accountId}:${l}`
            return (
              s[0] !== c || s[1] !== o || s[2] !== r || s[3] !== l || s[4] !== d
                ? ((t = (0, n.jsx)(R, { auth: c, returnRoute: l, onDialogCloseAutoFocus: r, children: o }, d)),
                  (s[0] = c),
                  (s[1] = o),
                  (s[2] = r),
                  (s[3] = l),
                  (s[4] = d),
                  (s[5] = t))
                : (t = s[5]),
              t
            )
          },
        },
      ))
  },
  ncJQ(e, t, s) {
    var n = s("zoXj"),
      a = s("fo2r"),
      i = s("SPnB"),
      r = s("tvcH"),
      o = s("Kwur"),
      l = s("g2p6"),
      c = s("OWtl"),
      d = s("jBHQ"),
      u = s("FBm3")
    let p = (0, a.vU)(c.u, ({ accountId: e, userId: t, refreshOnExpiry: s }) => ({
        ...(function (e, t, s = !0) {
          return (0, n.j)({
            queryKey: ["change-email-eligibility", e, t],
            queryFn: ({ signal: s }) =>
              o.Request.safeGet("/accounts/change_email/eligibility", { ...(0, u.cQ)(t ?? "", e), signal: s }),
            enabled: s && null != e && null != t,
            staleTime: 3e5,
          })
        })(t, e),
        refetchOnMount: !0,
        refetchInterval:
          !!s &&
          (({ state: e }) => {
            let t = e.dataUpdatedAt + 3e5 - Date.now()
            return t > 0 ? t : 3e5
          }),
      })),
      g = (0, a.un)(c.u, ({ get: e }) => {
        let t = e(l.Sk),
          s = e(i.PO)
        return null == t || null == s.userId || s.authLoading || s.authenticatedAccountId !== t
          ? null
          : { accountId: t, userId: s.userId, requestUserId: s.authenticatedUserId ?? null, authEmail: s.email ?? null }
      }),
      h = (0, a.un)(c.u, ({ get: e }) => {
        let t = e(g)
        null != t && !t.authEmail && e(d.P, "3325635058") && e(r.km, { accountId: t.accountId, userId: t.userId })
      }),
      m = (0, a.i1)(
        c.u,
        (
          { accountId: e, userId: t, requestUserId: s, authEmail: n, search: a = !1, refreshOnExpiry: i = a },
          { get: o },
        ) => {
          let l = { accountId: e, userId: t },
            c = a ? o(r.km, l, { enabled: !1 }) : o(r.km, l),
            d = c.data,
            u = d?.email ?? n,
            g = c.isSuccess && !u,
            h =
              !a || (g && null != s)
                ? o(
                    p,
                    { accountId: e, userId: s, refreshOnExpiry: i && g },
                    { enabled: null != d && null != s && null != e },
                  )
                : void 0
          return {
            user: d,
            email: u,
            eligibility: h?.data,
            canAdd: g && h?.isSuccess === !0 && !h.isStale && !h.isFetching && !0 === h.data.eligible,
          }
        },
      )
    s.d(t, {}, { DM: m, o6: h, wJ: g })
  },
  I16w(e, t, s) {
    s.d(t, { ChatGptSecuritySettings: () => sz })
    var n = s("alUj"),
      a = s("niyd"),
      i = s("UNil"),
      r = s("V6y6"),
      o = s("Qj3r"),
      l = s("wBBm"),
      c = s("aIId"),
      d = s("fo2r"),
      u = s("AApV"),
      p = s("Uokk"),
      g = s("H5Qk"),
      h = s("To5n"),
      m = s("SPnB"),
      f = s("QdUF"),
      y = s("gBBO"),
      x = s("h6fL"),
      v = s("YJm0"),
      b = s("g2p6"),
      _ = s("OAko"),
      j = s("HOLv"),
      A = s("bVeK"),
      w = s("Bbed"),
      k = s("RNul"),
      C = s("jxU8"),
      M = s("pO0d"),
      I = s("BSnr"),
      P = s("b8kl"),
      N = s("QyE3"),
      S = s("ZEx5"),
      G = s("hZax"),
      E = s("rvFo"),
      T = s("Kwur"),
      R = s("CtUD"),
      D = s("gyrn"),
      O = s("QmkR"),
      L = s("OWtl"),
      q = s("eShZ"),
      U = s("ygO2"),
      F = s("ZtSy"),
      z = s("ReGc"),
      K = s("toKG"),
      B = s("AWNZ"),
      W = s("U4Xt"),
      H = s("LLN1")
    function Q(e) {
      let t,
        s,
        i,
        r,
        o,
        l = (0, a.c)(22),
        {
          status: c,
          isError: d,
          onRetryStatus: u,
          onCreate: g,
          onChange: h,
          onKeepRemaining: m,
          onReset: f,
          isRequestingReset: y,
          resetReauthError: x,
          resetActionError: v,
          nativeResetAccountCheck: b,
          onCancelNativeReset: _,
        } = e,
        j = c?.pin_reset_status === "in_progress",
        A = c?.pin_reset_id
      l[0] !== x
        ? ((t = x
            ? (0, n.jsx)("p", {
                role: "alert",
                className: "mt-3 text-sm text-danger",
                children: (0, n.jsx)(p.A, {
                  id: "settings.chatGpt.security.accountPin.reauthFailed",
                  defaultMessage: "Couldn\u2019t verify your account to reset this PIN. Please try again.",
                }),
              })
            : null),
          (l[0] = x),
          (l[1] = t))
        : (t = l[1])
      let w = t
      l[2] !== A ||
      l[3] !== j ||
      l[4] !== d ||
      l[5] !== y ||
      l[6] !== h ||
      l[7] !== g ||
      l[8] !== m ||
      l[9] !== f ||
      l[10] !== u ||
      l[11] !== c
        ? ((s =
            null == c || d
              ? (0, n.jsx)(H.mK, { isError: d, onRetry: u })
              : (0, n.jsxs)(S.t, {
                  children: [
                    j &&
                      (0, n.jsx)("p", {
                        role: "status",
                        className: "p-3 text-sm",
                        children: (0, n.jsx)(p.A, {
                          id: "settings.chatGpt.security.accountPin.resetInProgress",
                          defaultMessage:
                            "Deleting your locked chats. You can leave this page and return to create a new PIN when deletion is complete.",
                        }),
                      }),
                    !j &&
                      !c.has_pin &&
                      (0, n.jsx)(B.ic, {
                        label: (0, n.jsx)(p.A, { ...W.L.createPinLabel }),
                        description: (0, n.jsx)(p.A, { ...W.L.createPinDescription }),
                        control: (e) =>
                          (0, n.jsx)(U.$, {
                            ...e,
                            size: "toolbar",
                            color: "secondary",
                            onClick: g,
                            children: (0, n.jsx)(p.A, { ...W.L.createPinButton }),
                          }),
                      }),
                    "failed" === c.pin_reset_status &&
                      (0, n.jsxs)("div", {
                        className: "flex flex-col gap-3 p-3",
                        children: [
                          (0, n.jsx)("p", {
                            role: "alert",
                            className: "text-sm",
                            children:
                              null != A
                                ? (0, n.jsx)(p.A, {
                                    id: "settings.chatGpt.security.accountPin.resetRecovery",
                                    defaultMessage:
                                      "We couldn\u2019t finish deleting your locked chats. Use your original PIN to keep what\u2019s left. Deleted chats and files can\u2019t be restored.",
                                  })
                                : (0, n.jsx)(p.A, {
                                    id: "settings.chatGpt.security.accountPin.resetIncomplete",
                                    defaultMessage:
                                      "We couldn\u2019t delete all your locked chats. Reset your PIN again to finish deleting them.",
                                  }),
                          }),
                          (0, n.jsxs)("div", {
                            className: "flex flex-wrap gap-2",
                            children: [
                              null != A &&
                                (0, n.jsx)(U.$, {
                                  color: "secondary",
                                  disabled: y,
                                  onClick: () => m(A),
                                  children: (0, n.jsx)(p.A, {
                                    id: "settings.chatGpt.security.accountPin.keepRemaining",
                                    defaultMessage: "Keep remaining chats",
                                  }),
                                }),
                              (0, n.jsx)(U.$, {
                                color: "danger",
                                loading: y,
                                disabled: y,
                                onClick: f,
                                children: (0, n.jsx)(p.A, {
                                  id: "settings.chatGpt.security.accountPin.retryDeletion",
                                  defaultMessage: "Retry deletion",
                                }),
                              }),
                            ],
                          }),
                        ],
                      }),
                    null == c.pin_reset_status &&
                      c.has_pin &&
                      (0, n.jsxs)(n.Fragment, {
                        children: [
                          (0, n.jsx)(B.ic, {
                            description: (0, n.jsx)(p.A, {
                              id: "settings.security.changePin.help",
                              defaultMessage: "Choose a new PIN for your locked chats",
                            }),
                            label: (0, n.jsx)(p.A, { ...W.L.changePinLabel }),
                            control: (e) =>
                              (0, n.jsx)(U.$, {
                                ...e,
                                size: "toolbar",
                                color: "secondary",
                                onClick: h,
                                children: (0, n.jsx)(p.A, { ...W.L.changePinButton }),
                              }),
                          }),
                          (0, n.jsx)(B.ic, {
                            label: (0, n.jsx)(p.A, { ...W.L.resetPinLabel }),
                            description: (0, n.jsx)(p.A, { ...W.L.resetPinDescription }),
                            control: (e) =>
                              (0, n.jsx)(U.$, {
                                ...e,
                                size: "toolbar",
                                color: "danger",
                                disabled: y,
                                loading: y,
                                onClick: f,
                                children: (0, n.jsx)(p.A, { ...W.L.resetPinButton }),
                              }),
                          }),
                        ],
                      }),
                  ],
                })),
          (l[2] = A),
          (l[3] = j),
          (l[4] = d),
          (l[5] = y),
          (l[6] = h),
          (l[7] = g),
          (l[8] = m),
          (l[9] = f),
          (l[10] = u),
          (l[11] = c),
          (l[12] = s))
        : (s = l[12])
      let k = v ? null : w
      return (
        l[13] !== b || l[14] !== _
          ? ((i = b
              ? (0, n.jsxs)("div", {
                  className: "mt-4 flex flex-col items-start gap-3 text-sm text-secondary",
                  children: [
                    (0, n.jsx)("p", {
                      children: (0, n.jsx)(p.A, {
                        id: "settings.chatGpt.security.accountPin.nativeResetAccountCheck",
                        defaultMessage:
                          "Before resetting, check that the selected ChatGPT account in your browser is the account whose locked chats you want to delete. The browser may be signed in to a different account.",
                      }),
                    }),
                    (0, n.jsxs)("div", {
                      className: "flex gap-2",
                      children: [
                        (0, n.jsx)($, {}),
                        (0, n.jsx)(U.$, {
                          size: "toolbar",
                          color: "ghost",
                          onClick: _,
                          children: (0, n.jsx)(p.A, {
                            id: "settings.chatGpt.security.accountPin.cancelBrowserReset",
                            defaultMessage: "Cancel",
                          }),
                        }),
                      ],
                    }),
                  ],
                })
              : null),
            (l[13] = b),
            (l[14] = _),
            (l[15] = i))
          : (i = l[15]),
        l[16] !== i ? ((r = (0, n.jsx)(n.Fragment, { children: i })), (l[16] = i), (l[17] = r)) : (r = l[17]),
        l[18] !== s || l[19] !== k || l[20] !== r
          ? ((o = (0, n.jsxs)(n.Fragment, { children: [s, k, r, null] })),
            (l[18] = s),
            (l[19] = k),
            (l[20] = r),
            (l[21] = o))
          : (o = l[21]),
        o
      )
    }
    function $() {
      let e,
        t,
        s,
        i = (0, a.c)(5),
        { data: r } = (0, d.Ul)(z.a)
      return null == r
        ? null
        : (i[0] !== r.chatGptDesktopAuthOrigin
            ? ((e = new URL("/settings/security?view=account-pin", (0, K.N)(r.chatGptDesktopAuthOrigin)).toString()),
              (i[0] = r.chatGptDesktopAuthOrigin),
              (i[1] = e))
            : (e = i[1]),
          i[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, n.jsx)(p.A, {
                id: "settings.chatGpt.security.accountPin.openBrowser",
                defaultMessage: "Open Account PIN in browser",
              })),
              (i[2] = t))
            : (t = i[2]),
          i[3] !== e
            ? ((s = (0, n.jsx)(F.G, { initiator: "open_in_browser_bridge", href: e, children: t })),
              (i[3] = e),
              (i[4] = s))
            : (s = i[4]),
          s)
    }
    var Y = s("yz3f"),
      Z = s("i7nV"),
      X = s("KG2G")
    let V = /^[0-9]{4}$/,
      J = new WeakMap()
    function ee(e) {
      return "invalid_pin" === e.errorCode || "pin_locked" === e.errorCode
    }
    function et(e) {
      let t,
        i,
        l,
        c,
        g,
        f,
        y,
        v,
        b,
        _,
        j,
        A,
        w,
        k,
        C,
        M,
        I,
        P,
        N,
        S,
        G,
        U,
        F,
        z,
        K,
        B,
        $,
        et,
        ea,
        ei,
        er,
        eo,
        el,
        ec,
        ed,
        eu,
        ep,
        eg = (0, a.c)(167),
        { accountId: eh, onBack: em } = e,
        ef = (0, d.gh)(L.u),
        ey = (0, x.As)().userId,
        [ex, ev] = (0, h.ok)(),
        eb = ex.get(X.Aj),
        e_ = (0, r.jE)()
      eg[0] !== eh ? ((t = (0, Z.v)(eh)), (eg[0] = eh), (eg[1] = t)) : (t = eg[1])
      let ej = t,
        eA = ej.queryKey
      eg[2] !== ej
        ? ((i = {
            ...ej,
            staleTime: E.D.ONE_MINUTE,
            refetchOnWindowFocus: "always",
            refetchOnMount: "always",
            refetchInterval: en,
            retry: !1,
          }),
          (eg[2] = ej),
          (eg[3] = i))
        : (i = eg[3])
      let { data: ew, isError: ek, refetch: eC } = (0, o.I)(i)
      eg[4] !== eh || eg[5] !== e_
        ? ((l = function () {
            return J.get(e_)?.get(eh) ?? 0
          }),
          (eg[4] = eh),
          (eg[5] = e_),
          (eg[6] = l))
        : (l = eg[6])
      let eM = l
      eg[7] !== eh || eg[8] !== e_ || eg[9] !== ef
        ? ((c = function () {
            ef.get(m.chatGptAuthenticatedAccountId$) === eh && (0, D.L7)(ef)
            let e = J.get(e_) ?? new Map()
            ;(e.set(eh, (e.get(eh) ?? 0) + 1), J.set(e_, e))
          }),
          (eg[7] = eh),
          (eg[8] = e_),
          (eg[9] = ef),
          (eg[10] = c))
        : (c = eg[10])
      let eI = c,
        [eP, eN] = (0, u.useState)(null),
        [eS, eG] = (0, u.useState)(null),
        [eE, eT] = (0, u.useState)(null),
        [eR, eD] = (0, u.useState)(""),
        [eO, eL] = (0, u.useState)(""),
        [eq, eU] = (0, u.useState)(""),
        [eF, ez] = (0, u.useState)(null),
        [eK, eB] = (0, u.useState)(null),
        [eW, eH] = (0, u.useState)(!1),
        [eQ, e$] = (0, u.useState)(!1),
        [eY, eZ] = (0, u.useState)(!1),
        eX = (0, u.useRef)(null),
        eV = eh + ":" + (ey ?? ""),
        eJ = (0, u.useRef)(eV),
        e0 = (0, u.useRef)(0),
        e1 = (0, u.useRef)(null)
      ;(eg[11] !== eV
        ? ((g = () => (
            (eJ.current = eV),
            () => {
              ;((eJ.current = null), (e0.current = e0.current + 1), (e1.current = null))
            }
          )),
          (f = [eV]),
          (eg[11] = eV),
          (eg[12] = g),
          (eg[13] = f))
        : ((g = eg[12]), (f = eg[13])),
        (0, u.useEffect)(g, f),
        eg[14] === Symbol.for("react.memo_cache_sentinel")
          ? ((y = function (e) {
              return eJ.current === e.identity && e0.current === e.generation
            }),
            (eg[14] = y))
          : (y = eg[14]))
      let e2 = y
      eg[15] !== eV
        ? ((v = function (e) {
            if (null != e1.current && e2(e1.current)) return null
            let t = { kind: e, identity: eV, generation: e0.current }
            return ((e1.current = t), eG(t), t)
          }),
          (eg[15] = eV),
          (eg[16] = v))
        : (v = eg[16])
      let e3 = v
      eg[17] === Symbol.for("react.memo_cache_sentinel")
        ? ((b = function (e) {
            e1.current === e && ((e1.current = null), e2(e) && eG(null))
          }),
          (eg[17] = b))
        : (b = eg[17])
      let e4 = b
      eg[18] !== eb || eg[19] !== ev
        ? ((_ = function () {
            ;((e0.current = e0.current + 1),
              (e1.current = null),
              null != eX.current && (eX.current.promise = null),
              eN(null),
              eT(null),
              eG(null),
              eD(""),
              eL(""),
              eU(""),
              eB(null),
              eH(!1),
              e$(!1),
              ez(null),
              eZ(!1),
              null != eb && ev((e) => (0, X.bZ)(e, eb), { replace: !0 }))
          }),
          (eg[18] = eb),
          (eg[19] = ev),
          (eg[20] = _))
        : (_ = eg[20])
      let e5 = _
      eg[21] !== e5
        ? ((j = () => {
            new URLSearchParams(window.location.search).has(X.Aj) || e5()
          }),
          (eg[21] = e5),
          (eg[22] = j))
        : (j = eg[22])
      let e6 = (0, u.useEffectEvent)(j)
      ;(eg[23] !== eb || eg[24] !== e6 ? ((A = () => {}), (eg[23] = eb), (eg[24] = e6), (eg[25] = A)) : (A = eg[25]),
        eg[26] !== eb || eg[27] !== eV ? ((w = [eb, eV]), (eg[26] = eb), (eg[27] = eV), (eg[28] = w)) : (w = eg[28]),
        (0, u.useEffect)(A, w),
        eg[29] !== eC || eg[30] !== ef
          ? ((k = function (e) {
              eD("")
              let t = e instanceof q.FetchError ? e.errorCode : null
              "invalid_pin" === t || "pin_locked" === t
                ? ((0, R.J)(ef, "invalid_pin" === t ? "WRONG_PIN" : "LOCKOUT"),
                  ez("invalid_pin" === t ? "incorrect" : "locked"),
                  eC())
                : ((0, R.J)(ef, "FAILURE"), ez("failed"))
            }),
            (eg[29] = eC),
            (eg[30] = ef),
            (eg[31] = k))
          : (k = eg[31]))
      let e7 = k
      eg[32] !== e_ || eg[33] !== eA
        ? ((C = function (e, t) {
            ;(e_.setQueryData(eA, (s) => (t?.has_pin === e ? t : null == s ? { has_pin: e } : { ...s, has_pin: e })),
              e_.invalidateQueries({ queryKey: eA }))
          }),
          (eg[32] = e_),
          (eg[33] = eA),
          (eg[34] = C))
        : (C = eg[34])
      let e8 = C
      eg[35] !== eh ||
      eg[36] !== e5 ||
      eg[37] !== e_ ||
      eg[38] !== eI ||
      eg[39] !== e8 ||
      eg[40] !== ef ||
      eg[41] !== e3 ||
      eg[42] !== eA ||
      eg[43] !== eP
        ? ((M = async function (e, t) {
            let s = e3("create")
            if (null != s) {
              try {
                let n = await T.Request.safePost("/locked_chats/unlock", {
                  additionalHeaders: { "ChatGPT-Account-ID": eh },
                  requestBody: { pin: e, pin_confirmation: t },
                })
                ;("create-confirm" === eP && (0, R.J)(ef, "SETUP_SUCCEEDED"),
                  eI(),
                  e2(s) ? (e5(), e8(!0, n)) : e_.invalidateQueries({ queryKey: eA }))
              } catch {
                e2(s) && ((0, R.J)(ef, "FAILURE"), eU(""), ez("failed"))
              }
              e4(s)
            }
          }),
          (eg[35] = eh),
          (eg[36] = e5),
          (eg[37] = e_),
          (eg[38] = eI),
          (eg[39] = e8),
          (eg[40] = ef),
          (eg[41] = e3),
          (eg[42] = eA),
          (eg[43] = eP),
          (eg[44] = M))
        : (M = eg[44])
      let e9 = M
      eg[45] !== eh || eg[46] !== e7 || eg[47] !== e3
        ? ((I = async function (e) {
            let t = e3("verify")
            if (null != t) {
              try {
                ;(await T.Request.safePost("/locked_chats/unlock", {
                  additionalHeaders: { "ChatGPT-Account-ID": eh },
                  requestBody: { pin: e },
                  isExpectedError: ee,
                }),
                  e2(t) && (ez(null), eN("change-new")))
              } catch (e) {
                e2(t) && e7(e)
              }
              e4(t)
            }
          }),
          (eg[45] = eh),
          (eg[46] = e7),
          (eg[47] = e3),
          (eg[48] = I))
        : (I = eg[48])
      let te = I
      eg[49] !== eh ||
      eg[50] !== e5 ||
      eg[51] !== e7 ||
      eg[52] !== e_ ||
      eg[53] !== eI ||
      eg[54] !== e8 ||
      eg[55] !== ef.query ||
      eg[56] !== e3 ||
      eg[57] !== eA
        ? ((P = async function (e, t) {
            let s = e3("verify")
            if (null != s) {
              try {
                let n = await T.Request.safePost("/locked_chats/pin/reset/cancel", {
                  additionalHeaders: { "ChatGPT-Account-ID": eh },
                  requestBody: { pin: e, reset_id: t },
                  isExpectedError: es,
                })
                ;(eI(), e2(s) ? (e5(), e8(!0, n)) : e_.invalidateQueries({ queryKey: eA }))
              } catch (e) {
                if (
                  (e2(s) && (e instanceof q.FetchError && "pin_reset_changed" === e.errorCode ? e5() : e7(e)),
                  e instanceof q.FetchError && ee(e))
                )
                  return void e4(s)
                e_.invalidateQueries({ queryKey: eA })
              }
              ;(ef.query.invalidate(O.Sr), ef.query.invalidate(O.TV), e4(s))
            }
          }),
          (eg[49] = eh),
          (eg[50] = e5),
          (eg[51] = e7),
          (eg[52] = e_),
          (eg[53] = eI),
          (eg[54] = e8),
          (eg[55] = ef.query),
          (eg[56] = e3),
          (eg[57] = eA),
          (eg[58] = P))
        : (P = eg[58])
      let tt = P
      eg[59] !== eh ||
      eg[60] !== e5 ||
      eg[61] !== e7 ||
      eg[62] !== e_ ||
      eg[63] !== eI ||
      eg[64] !== e8 ||
      eg[65] !== ef ||
      eg[66] !== e3 ||
      eg[67] !== eA
        ? ((N = async function (e, t) {
            let s = e3("change")
            if (null != s) {
              try {
                let n = await T.Request.safePost("/locked_chats/pin/change", {
                  additionalHeaders: { "ChatGPT-Account-ID": eh },
                  requestBody: { current_pin: e, new_pin: t },
                  isExpectedError: ee,
                })
                ;((0, R.J)(ef, "CHANGE_PIN_SUCCEEDED"),
                  eI(),
                  e2(s) ? (e5(), e8(!0, n)) : e_.invalidateQueries({ queryKey: eA }))
              } catch (e) {
                e2(s) && (eL(""), eU(""), eN("change-current"), e7(e))
              }
              e4(s)
            }
          }),
          (eg[59] = eh),
          (eg[60] = e5),
          (eg[61] = e7),
          (eg[62] = e_),
          (eg[63] = eI),
          (eg[64] = e8),
          (eg[65] = ef),
          (eg[66] = e3),
          (eg[67] = eA),
          (eg[68] = N))
        : (N = eg[68])
      let ts = N
      eg[69] !== eh || eg[70] !== e3 || eg[71] !== ey
        ? ((S = async function () {
            if (null == ey) return void eH(!0)
            let e = e3("challenge")
            if (null != e) {
              try {
                let { reauth_challenge: t } = await T.Request.safePost("/locked_chats/pin/reset/challenge", {
                  additionalHeaders: { "ChatGPT-Account-ID": eh },
                })
                if (e2(e)) {
                  let { beginAccountPinResetReauth: n } = await (async function () {
                    return s.e(616432).then(() => s("HarU"))
                  })()
                  e2(e) &&
                    !(await n({ accountId: eh, userId: ey, challenge: t, isCurrent: () => e2(e) })) &&
                    e2(e) &&
                    eH(!0)
                }
              } catch {
                e2(e) && eH(!0)
              }
              e4(e)
            }
          }),
          (eg[69] = eh),
          (eg[70] = e3),
          (eg[71] = ey),
          (eg[72] = S))
        : (S = eg[72])
      let tn = S
      eg[73] !== eh ||
      eg[74] !== e5 ||
      eg[75] !== eM ||
      eg[76] !== e_ ||
      eg[77] !== eI ||
      eg[78] !== e8 ||
      eg[79] !== ef ||
      eg[80] !== e3 ||
      eg[81] !== eA
        ? ((G = async function (e) {
            let t = e3("reset")
            if (null == t) return
            let s = eM()
            try {
              let n,
                a = await T.Request.safePost("/locked_chats/pin/reset", {
                  additionalHeaders: {
                    "ChatGPT-Account-ID": eh,
                    "x-openai-locked-chats-pin-reset-challenge": e,
                    Prefer: "respond-async",
                  },
                }).catch(async (e) => {
                  if (
                    e instanceof q.FetchError &&
                    e.status >= 400 &&
                    e.status < 500 &&
                    "pin_reset_in_progress" !== e.errorCode
                  )
                    throw e
                  let t = await T.Request.safeGet("/locked_chats/status", {
                    additionalHeaders: { "ChatGPT-Account-ID": eh },
                  })
                  if (!t.has_pin || "in_progress" === t.pin_reset_status) return t
                  throw e
                })
              ;((0, R.J)(ef, "RESET_SUCCEEDED"), null != a.project_id && (0, O.tA)(ef, eh, a.project_id))
              let i = eM() === s
              if (!i) {
                let e = eM()
                try {
                  let t = await T.Request.safeGet("/locked_chats/status", {
                    additionalHeaders: { "ChatGPT-Account-ID": eh },
                  })
                  eM() === e && (n = t)
                } catch {}
              }
              let r = n ?? a,
                o = i || n?.has_pin === !1 || n?.pin_reset_status === "in_progress"
              ;(o
                ? (eI(), e8(r.has_pin, r))
                : (null != n && e_.setQueryData(eA, n), e_.invalidateQueries({ queryKey: eA })),
                e2(t) && (e5(), o && !r.has_pin && eN("reset-new")))
            } catch {
              e2(t) && ((0, R.J)(ef, "FAILURE"), eB(null), e$(!0))
            }
            e4(t)
          }),
          (eg[73] = eh),
          (eg[74] = e5),
          (eg[75] = eM),
          (eg[76] = e_),
          (eg[77] = eI),
          (eg[78] = e8),
          (eg[79] = ef),
          (eg[80] = e3),
          (eg[81] = eA),
          (eg[82] = G))
        : (G = eg[82])
      let ta = G
      ;(eg[83] !== eh || eg[84] !== eb || eg[85] !== eV || eg[86] !== ev || eg[87] !== ey
        ? ((U = () => {}),
          (F = [eh, eb, eV, ev, ey]),
          (eg[83] = eh),
          (eg[84] = eb),
          (eg[85] = eV),
          (eg[86] = ev),
          (eg[87] = ey),
          (eg[88] = U),
          (eg[89] = F))
        : ((U = eg[88]), (F = eg[89])),
        (0, u.useEffect)(U, F))
      let ti = eS?.identity === eV ? eS.kind : null,
        tr = null != ti && "challenge" !== ti,
        to = ew?.pin_lockout_retry_after_seconds ?? 0,
        tl = to > 0 || "locked" === eF,
        tc = "change-current" === eP || "unlock" === eP,
        td = "create" === eP || "change-new" === eP || "reset-new" === eP,
        tu = "create-confirm" === eP || "change-confirm" === eP || "reset-confirm" === eP
      ;(eg[90] !== eq || eg[91] !== tu || eg[92] !== eR || eg[93] !== tc || eg[94] !== eO
        ? ((z = eO),
          tc ? (z = eR) : tu && (z = eq),
          (eg[90] = eq),
          (eg[91] = tu),
          (eg[92] = eR),
          (eg[93] = tc),
          (eg[94] = eO),
          (eg[95] = z))
        : (z = eg[95]),
        eg[96] !== ts ||
        eg[97] !== tu ||
        eg[98] !== e9 ||
        eg[99] !== eR ||
        eg[100] !== tc ||
        eg[101] !== td ||
        eg[102] !== eE ||
        eg[103] !== z ||
        eg[104] !== tr ||
        eg[105] !== tt ||
        eg[106] !== tl ||
        eg[107] !== eO ||
        eg[108] !== eP ||
        eg[109] !== te
          ? ((K = function (e) {
              let t = void 0 === e ? z : e
              if (!tr && (!tl || !tc)) {
                if (!V.test(t)) return void ez("invalid")
                ;(ez(null),
                  "unlock" === eP && null != eE
                    ? tt(t, eE)
                    : "change-current" === eP
                      ? te(t)
                      : td
                        ? (eL(t),
                          eU(""),
                          "create" === eP
                            ? eN("create-confirm")
                            : "change-new" === eP
                              ? eN("change-confirm")
                              : eN("reset-confirm"))
                        : tu &&
                          (t !== eO ? (eU(""), ez("mismatch")) : "change-confirm" === eP ? ts(eR, eO) : e9(eO, t)))
              }
            }),
            (eg[96] = ts),
            (eg[97] = tu),
            (eg[98] = e9),
            (eg[99] = eR),
            (eg[100] = tc),
            (eg[101] = td),
            (eg[102] = eE),
            (eg[103] = z),
            (eg[104] = tr),
            (eg[105] = tt),
            (eg[106] = tl),
            (eg[107] = eO),
            (eg[108] = eP),
            (eg[109] = te),
            (eg[110] = K))
          : (K = eg[110]))
      let tp = K
      ;(eg[111] === Symbol.for("react.memo_cache_sentinel")
        ? ((B = (0, n.jsx)(p.A, { ...W.L.title })),
          ($ = (0, n.jsx)(p.A, {
            id: "settingsModal.accountPin.description",
            defaultMessage: "Use your account PIN to protect your locked chats across devices.",
          })),
          (eg[111] = B),
          (eg[112] = $))
        : ((B = eg[111]), ($ = eg[112])),
        eg[113] !== e5 || eg[114] !== em
          ? ((et = () => {
              ;(e5(), em())
            }),
            (eg[113] = e5),
            (eg[114] = em),
            (eg[115] = et))
          : (et = eg[115]),
        eg[116] !== eC ? ((ea = () => void eC()), (eg[116] = eC), (eg[117] = ea)) : (ea = eg[117]),
        eg[118] !== e5 || eg[119] !== ef
          ? ((ei = () => {
              ;((0, R.J)(ef, "FEATURE_ENTRY"), (0, R.J)(ef, "SETUP_STARTED"), e5(), eN("create"))
            }),
            (er = () => {
              ;((0, R.J)(ef, "FEATURE_ENTRY"), (0, R.J)(ef, "CHANGE_PIN_STARTED"), e5(), eN("change-current"))
            }),
            (eg[118] = e5),
            (eg[119] = ef),
            (eg[120] = ei),
            (eg[121] = er))
          : ((ei = eg[120]), (er = eg[121])),
        eg[122] !== e5
          ? ((eo = (e) => {
              ;(e5(), eT(e), eN("unlock"))
            }),
            (eg[122] = e5),
            (eg[123] = eo))
          : (eo = eg[123]),
        eg[124] !== e5 || eg[125] !== tn || eg[126] !== ef
          ? ((el = () => {
              ;((0, R.J)(ef, "FEATURE_ENTRY"), (0, R.J)(ef, "RESET_STARTED"), e5(), eZ(!0))
            }),
            (eg[124] = e5),
            (eg[125] = tn),
            (eg[126] = ef),
            (eg[127] = el))
          : (el = eg[127]))
      let tg = "challenge" === ti,
        th = "reset-warning" === eP && (null != eK || eQ)
      eg[128] !== ti || eg[129] !== tn || eg[130] !== eQ || eg[131] !== eK || eg[132] !== ta
        ? ((ec = () => {
            "reset" !== ti && "challenge" !== ti && (null != eK ? ta(eK) : eQ && (eH(!1), tn()))
          }),
          (eg[128] = ti),
          (eg[129] = tn),
          (eg[130] = eQ),
          (eg[131] = eK),
          (eg[132] = ta),
          (eg[133] = ec))
        : (ec = eg[133])
      let tm = "reset" === ti || "challenge" === ti
      return (
        eg[134] !== e5 ||
        eg[135] !== ek ||
        eg[136] !== eY ||
        eg[137] !== eQ ||
        eg[138] !== eW ||
        eg[139] !== ew ||
        eg[140] !== ea ||
        eg[141] !== ei ||
        eg[142] !== er ||
        eg[143] !== eo ||
        eg[144] !== el ||
        eg[145] !== tg ||
        eg[146] !== th ||
        eg[147] !== ec ||
        eg[148] !== tm
          ? ((ed = (0, n.jsx)(Q, {
              status: ew,
              isError: ek,
              onRetryStatus: ea,
              onCreate: ei,
              onChange: er,
              onKeepRemaining: eo,
              onReset: el,
              isRequestingReset: tg,
              resetReauthError: eW,
              resetActionError: eQ,
              nativeResetAccountCheck: eY,
              onCancelNativeReset: e5,
              showResetWarning: th,
              onConfirmReset: ec,
              onCancelReset: e5,
              isResetPending: tm,
            })),
            (eg[134] = e5),
            (eg[135] = ek),
            (eg[136] = eY),
            (eg[137] = eQ),
            (eg[138] = eW),
            (eg[139] = ew),
            (eg[140] = ea),
            (eg[141] = ei),
            (eg[142] = er),
            (eg[143] = eo),
            (eg[144] = el),
            (eg[145] = tg),
            (eg[146] = th),
            (eg[147] = ec),
            (eg[148] = tm),
            (eg[149] = ed))
          : (ed = eg[149]),
        eg[150] !== e5 ||
        eg[151] !== eq ||
        eg[152] !== eR ||
        eg[153] !== eF ||
        eg[154] !== tr ||
        eg[155] !== to ||
        eg[156] !== eO ||
        eg[157] !== eC ||
        eg[158] !== ef ||
        eg[159] !== eV ||
        eg[160] !== eP ||
        eg[161] !== tp
          ? ((eu =
              null != eP
                ? (0, n.jsx)(Y.d, {
                    step: eP,
                    currentPin: eR,
                    nextPin: eO,
                    confirmation: eq,
                    error: eF,
                    lockedFor: to,
                    isPending: tr,
                    onCurrentPinChange: eD,
                    onNextPinChange: eL,
                    onConfirmationChange: eU,
                    onClearError: () => ez(null),
                    onLockoutExpired: () => {
                      let e = { identity: eV, generation: e0.current }
                      eC().then((t) => {
                        let { data: s, isError: n } = t
                        e2(e) && (n ? ez("failed") : (s?.pin_lockout_retry_after_seconds ?? 0) <= 0 && ez(null))
                      })
                    },
                    onSubmit: tp,
                    onClose: () => {
                      ;((0, R.J)(ef, "CANCELLED"), e5())
                    },
                  })
                : null),
            (eg[150] = e5),
            (eg[151] = eq),
            (eg[152] = eR),
            (eg[153] = eF),
            (eg[154] = tr),
            (eg[155] = to),
            (eg[156] = eO),
            (eg[157] = eC),
            (eg[158] = ef),
            (eg[159] = eV),
            (eg[160] = eP),
            (eg[161] = tp),
            (eg[162] = eu))
          : (eu = eg[162]),
        eg[163] !== et || eg[164] !== ed || eg[165] !== eu
          ? ((ep = (0, n.jsxs)(H.kU, { title: B, subtitle: $, onBack: et, children: [ed, eu] })),
            (eg[163] = et),
            (eg[164] = ed),
            (eg[165] = eu),
            (eg[166] = ep))
          : (ep = eg[166]),
        ep
      )
    }
    function es(e) {
      return ee(e) || "pin_reset_changed" === e.errorCode
    }
    function en(e) {
      return e.state.data?.pin_reset_status === "in_progress" && 5e3
    }
    var ea = s("h5qp")
    function ei(e) {
      let t,
        s,
        r = (0, a.c)(6),
        { accountId: o, onOpen: l, showStatus: c } = e
      return (
        r[0] !== o || r[1] !== c
          ? ((t = (0, n.jsx)(n.Fragment, {
              children: c
                ? (0, n.jsxs)(n.Fragment, {
                    children: [
                      (0, n.jsx)(er, { accountId: o }),
                      (0, n.jsx)(j.I, { asset: i.R, className: "text-secondary" }),
                    ],
                  })
                : (0, n.jsx)(A.uM3, {}),
            })),
            (r[0] = o),
            (r[1] = c),
            (r[2] = t))
          : (t = r[2]),
        r[3] !== l || r[4] !== t
          ? ((s = (0, n.jsx)(M.kk, { edgeRounding: "surface", entry: ea.B4.accountPin, onClick: l, trailing: t })),
            (r[3] = l),
            (r[4] = t),
            (r[5] = s))
          : (s = r[5]),
        s
      )
    }
    function er(e) {
      let t,
        s,
        i = (0, a.c)(3),
        { accountId: r } = e
      i[0] !== r ? ((t = (0, Z.v)(r)), (i[0] = r), (i[1] = t)) : (t = i[1])
      let { data: l, isSuccess: c } = (0, o.I)(t)
      return c && !0 === l.has_pin && null == l.pin_reset_status
        ? (i[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((s = (0, n.jsx)("span", {
                className: "text-xs leading-4 font-normal text-secondary",
                children: (0, n.jsx)(p.A, { id: "settingsModal.accountPin.overview.status.on", defaultMessage: "On" }),
              })),
              (i[2] = s))
            : (s = i[2]),
          s)
        : null
    }
    var eo = s("hRWV"),
      el = s("TjgH"),
      ec = s("aQvR"),
      ed = s("VWTw"),
      eu = s("FBm3"),
      ep = s("N1y6"),
      eg = s("SGsN"),
      eh = s("F0xz"),
      em = s("vw1R")
    let ef = (0, g.YK)({
        updateFailed: {
          id: "settingsModal.lockdownModeUpdateFailed",
          defaultMessage: "We couldn't update lockdown mode. Try again.",
        },
        enabled: { id: "settingsModal.lockdownModeEnabledToast", defaultMessage: "Lockdown mode turned on" },
        disabled: { id: "settingsModal.lockdownModeDisabledToast", defaultMessage: "Lockdown mode turned off" },
      }),
      ey = (0, w._)(async () => (await s.e(376586).then(() => s("SdCT"))).LockdownConfirmation),
      ex = (0, d.un)(
        L.u,
        ({ get: e }) => {
          let t = e(m.m0),
            s = e(b.Sk),
            n = e(m.chatGptAuthenticatedUserId$)
          return "allowed" === t.status &&
            "plan" in t &&
            !(0, em.o)(e(m.PO).plan) &&
            s === t.accountId &&
            s === e(m.chatGptAuthenticatedAccountId$) &&
            null != n
            ? { accountId: s, userId: n }
            : null
        },
        { isEqual: y.s },
      ),
      ev = (0, d.un)(
        L.u,
        ({ get: e }) => {
          let { data: t, isLoading: s } = e(b.s6)
          return { isLoading: s, lockdownModeEnabled: t?.lockdownModeEnabled === !0 }
        },
        { isEqual: (e, t) => e.isLoading === t.isLoading && e.lockdownModeEnabled === t.lockdownModeEnabled },
      )
    function eb(e) {
      let t,
        s = (0, a.c)(3),
        { accountId: i } = e,
        r = (0, d.Ul)(ex)
      return (
        s[0] !== r || s[1] !== i
          ? ((t = r?.accountId === i ? (0, n.jsx)(e_, { account: r }, JSON.stringify(r)) : null),
            (s[0] = r),
            (s[1] = i),
            (s[2] = t))
          : (t = s[2]),
        t
      )
    }
    function e_(e) {
      let t,
        s,
        i,
        r,
        o,
        c,
        g,
        h,
        m,
        f,
        x,
        v,
        _,
        j,
        A = (0, a.c)(39),
        { account: w } = e,
        k = (0, d.gh)(L.u),
        { isLoading: C, lockdownModeEnabled: M } = (0, d.Ul)(ev),
        [I, P] = (0, u.useState)(!1),
        N = (0, u.useRef)(null)
      if (
        (A[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = () => () => {
              N.current?.abort()
            }),
            (s = []),
            (A[0] = t),
            (A[1] = s))
          : ((t = A[0]), (s = A[1])),
        (0, u.useEffect)(t, s),
        A[2] !== w.accountId)
      ) {
        var S
        ;((i = {
          mutationKey: ["chatgpt-security-mode", (S = w.accountId)],
          scope: { id: `chatgpt-security-mode:${S}` },
        }),
          (A[2] = w.accountId),
          (A[3] = i))
      } else i = A[3]
      let G = i
      A[4] !== G.mutationKey
        ? ((r = { exact: !0, mutationKey: G.mutationKey }), (A[4] = G.mutationKey), (A[5] = r))
        : (r = A[5])
      let E = (0, ep.l)(r) > 0
      A[6] !== w.accountId ? ((o = (0, eu.dI)(w.accountId)), (A[6] = w.accountId), (A[7] = o)) : (o = A[7])
      let R = o.protection.queryKey
      A[8] !== w || A[9] !== R || A[10] !== k
        ? ((c = () => {
            let e = k.get(ex),
              t = k.queryClient.getQueryState(R)
            return (0, y.s)(e, w) && t?.status === "success" && t.data?.aas_eligible === !0
          }),
          (A[8] = w),
          (A[9] = R),
          (A[10] = k),
          (A[11] = c))
        : (c = A[11])
      let D = c
      ;(A[12] !== w || A[13] !== D || A[14] !== k
        ? ((g = async (e) => {
            let { controller: t, enabled: s } = e
            if (t.signal.aborted) return
            let a = k.query.snapshot(b.s6)
            if ((await a.cancel(), t.signal.aborted)) return
            let i = a.getData()?.lockdownModeEnabled
            if (!D()) return
            s && a.setData(eC)
            let r = () => {
              ;(s &&
                a.setData((e) => (null != i && e?.lockdownModeEnabled === !0 ? { ...e, lockdownModeEnabled: i } : e)),
                a.invalidate({ refetchType: "none" }))
            }
            t.signal.addEventListener("abort", r, { once: !0 })
            let o = await T.Request.safePatch("/settings/account_user_setting", {
              additionalHeaders: { "ChatGPT-Account-ID": w.accountId },
              parameters: { query: { feature: "lockdown_mode_enabled", value: s } },
              signal: t.signal,
            }).then(ek, ew)
            if ((t.signal.removeEventListener("abort", r), o || r(), t.signal.aborted)) {
              ;(0, y.s)(k.get(ex), w) && (await a.invalidate({ refetchType: "all" }))
              return
            }
            if (!o) {
              if ((await a.invalidate({ refetchType: "all" }), t.signal.aborted)) return
              k.get(eg.Id).danger((0, n.jsx)(p.A, { ...ef.updateFailed }), {
                errorAnalytics: { toastId: "settings.mutationFn.updateFailed" },
              })
              return
            }
            ;(s || a.setData(eA),
              await a.invalidate(),
              t.signal.aborted ||
                k.get(eg.Id).success(s ? (0, n.jsx)(p.A, { ...ef.enabled }) : (0, n.jsx)(p.A, { ...ef.disabled })))
          }),
          (A[12] = w),
          (A[13] = D),
          (A[14] = k),
          (A[15] = g))
        : (g = A[15]),
        A[16] !== G || A[17] !== g
          ? ((h = { ...G, mutationFn: g }), (A[16] = G), (A[17] = g), (A[18] = h))
          : (h = A[18]))
      let O = (0, l.n)(h)
      A[19] !== w || A[20] !== D || A[21] !== G.mutationKey || A[22] !== k || A[23] !== O
        ? ((m = (e) => {
            if (null != N.current || k.queryClient.isMutating({ exact: !0, mutationKey: G.mutationKey }) > 0 || !D())
              return
            let t = new AbortController()
            N.current = t
            let s = k.watch((e) => {
              ;(0, y.s)(e.get(ex), w) || t.abort()
            })
            P(!1)
            let n = () => {
              ;(s(), (N.current = null))
            }
            O.mutateAsync({ controller: t, enabled: e }).then(n, n)
          }),
          (A[19] = w),
          (A[20] = D),
          (A[21] = G.mutationKey),
          (A[22] = k),
          (A[23] = O),
          (A[24] = m))
        : (m = A[24])
      let q = m
      return (
        A[25] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, n.jsx)(p.A, { id: "settingsModal.lockdownMode", defaultMessage: "Lockdown mode" })), (A[25] = f))
          : (f = A[25]),
        A[26] === Symbol.for("react.memo_cache_sentinel")
          ? ((x = (0, n.jsx)(p.A, {
              id: "settingsModal.lockdownModeDescription",
              defaultMessage:
                "Helps protect sensitive data from prompt-injection attacks by limiting features that can connect to the web or external services. <link>Learn more</link>",
              values: { link: ej },
            })),
            (A[26] = x))
          : (x = A[26]),
        A[27] !== C || A[28] !== M || A[29] !== q || A[30] !== E
          ? ((v = (0, n.jsx)(B.ic, {
              id: "lockdown-mode",
              label: f,
              description: x,
              control: (e) =>
                (0, n.jsx)(eh.l, {
                  ...e,
                  checked: M,
                  disabled: C || E,
                  onChange: (e) => {
                    e ? P(!0) : q(!1)
                  },
                }),
            })),
            (A[27] = C),
            (A[28] = M),
            (A[29] = q),
            (A[30] = E),
            (A[31] = v))
          : (v = A[31]),
        A[32] !== I || A[33] !== q || A[34] !== E
          ? ((_ = I ? (0, n.jsx)(ey, { isPending: E, onConfirm: () => q(!0), onClose: () => P(!1) }) : null),
            (A[32] = I),
            (A[33] = q),
            (A[34] = E),
            (A[35] = _))
          : (_ = A[35]),
        A[36] !== v || A[37] !== _
          ? ((j = (0, n.jsxs)(n.Fragment, { children: [v, _] })), (A[36] = v), (A[37] = _), (A[38] = j))
          : (j = A[38]),
        j
      )
    }
    function ej(e) {
      return (0, n.jsx)(F.G, {
        appearance: "secondary",
        initiator: "open_in_browser_bridge",
        href: "https://help.openai.com/en/articles/20001061-lockdown-mode",
        children: e,
      })
    }
    function eA(e) {
      return null == e ? e : { ...e, lockdownModeEnabled: !1 }
    }
    function ew() {
      return !1
    }
    function ek() {
      return !0
    }
    function eC(e) {
      return null == e ? e : { ...e, lockdownModeEnabled: !0 }
    }
    var eM = s("h4GZ")
    function eI(e) {
      let t,
        s,
        i,
        r,
        o,
        l = (0, a.c)(12),
        { onClose: c, onRetry: d } = e
      l[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, n.jsx)(p.A, { id: "settings.chatGpt.security.closeError", defaultMessage: "Close" })), (l[0] = t))
        : (t = l[0])
      let u = t
      ;(l[1] === Symbol.for("react.memo_cache_sentinel")
        ? ((s = (0, n.jsx)(p.A, {
            id: "settings.chatGpt.security.reauthError",
            defaultMessage: "Couldn\u2019t verify your identity",
          })),
          (l[1] = s))
        : (s = l[1]),
        l[2] !== d
          ? ((i =
              null == d
                ? u
                : (0, n.jsx)(p.A, {
                    id: "settings.chatGpt.security.reauthError.tryAgain",
                    defaultMessage: "Try again",
                  })),
            (l[2] = d),
            (l[3] = i))
          : (i = l[3]))
      let g = null == d,
        h = d ?? c
      return (
        l[4] !== d
          ? ((r =
              null == d
                ? (0, n.jsx)(p.A, {
                    id: "settings.chatGpt.security.reauthError.description",
                    defaultMessage: "Close this message and try again",
                  })
                : (0, n.jsx)(p.A, {
                    id: "settings.chatGpt.security.reauthError.retryDescription",
                    defaultMessage: "Try again to continue verification",
                  })),
            (l[4] = d),
            (l[5] = r))
          : (r = l[5]),
        l[6] !== c || l[7] !== i || l[8] !== g || l[9] !== h || l[10] !== r
          ? ((o = (0, n.jsx)(H.i$, {
              title: s,
              confirmLabel: i,
              cancelLabel: u,
              confirmColor: "primary",
              informational: g,
              isPending: !1,
              onConfirm: h,
              onClose: c,
              children: r,
            })),
            (l[6] = c),
            (l[7] = i),
            (l[8] = g),
            (l[9] = h),
            (l[10] = r),
            (l[11] = o))
          : (o = l[11]),
        o
      )
    }
    function eP(e) {
      let t,
        s,
        i,
        r,
        l,
        c,
        d = (0, a.c)(13),
        { accountId: u, onManage: g, overviewRedesignEnabled: h } = e
      d[0] !== u ? ((t = (0, eu.dI)(u)), (d[0] = u), (d[1] = t)) : (t = d[1])
      let { data: m, isSuccess: f } = (0, o.I)(t.protection)
      if (!f || !m.advanced_protection_mode_enabled) return null
      d[2] === Symbol.for("react.memo_cache_sentinel")
        ? ((s = (0, n.jsx)(j.I, { className: "shrink-0 text-info", asset: eo.p })), (d[2] = s))
        : (s = d[2])
      let y = s,
        x = h ? "overviewRecommendation" : "recommendation",
        v = h ? y : void 0
      ;(d[3] === Symbol.for("react.memo_cache_sentinel")
        ? ((i = (0, n.jsx)(p.A, {
            id: "settings.chatGpt.security.advancedProtection.banner.enabled",
            defaultMessage: "Advanced account security enabled",
          })),
          (d[3] = i))
        : (i = d[3]),
        d[4] !== g
          ? ((r = (0, n.jsx)(p.A, {
              id: "settings.chatGpt.security.advancedProtection.banner.description",
              defaultMessage:
                "Helps keep your account safe by requiring stronger sign-in methods. <manage>Manage</manage>",
              values: {
                manage: (e) =>
                  (0, n.jsx)("button", {
                    className: "cursor-interaction border-0 bg-transparent p-0 text-link-primary hover:underline",
                    type: "button",
                    onClick: g,
                    children: e,
                  }),
              },
            })),
            (d[4] = g),
            (d[5] = r))
          : (r = d[5]))
      let b = h ? void 0 : y
      return (
        d[6] !== v || d[7] !== r || d[8] !== b
          ? ((l = (0, n.jsx)(B.ic, {
              variant: "recommendation",
              icon: v,
              label: i,
              description: r,
              control: b,
              controlSizing: "content",
            })),
            (d[6] = v),
            (d[7] = r),
            (d[8] = b),
            (d[9] = l))
          : (l = d[9]),
        d[10] !== x || d[11] !== l
          ? ((c = (0, n.jsx)(S.t, { className: "select-none", variant: x, children: l })),
            (d[10] = x),
            (d[11] = l),
            (d[12] = c))
          : (c = d[12]),
        c
      )
    }
    function eN(e) {
      let t,
        s,
        r,
        l,
        c,
        d,
        u,
        g,
        h,
        m,
        f,
        y,
        x,
        v = (0, a.c)(48),
        { accountId: b, additionalProtection: w, onOpenAdvancedProtection: k } = e,
        { data: C } = (0, _.oV)(),
        P = C?.accounts?.find((e) => {
          let { id: t } = e
          return t === b
        })
      v[0] !== b ? ((t = (0, eu.dI)(b)), (v[0] = b), (v[1] = t)) : (t = v[1])
      let { data: N } = (0, o.I)(t.cyber)
      v[2] !== b ? ((s = (0, eu.dI)(b)), (v[2] = b), (v[3] = s)) : (s = v[3])
      let { data: G, isSuccess: E } = (0, o.I)(s.protection),
        T = G?.advanced_protection_mode_enabled === !0
      v[4] !== E || v[5] !== G ? ((r = (0, ed.dA)(G, E)), (v[4] = E), (v[5] = G), (v[6] = r)) : (r = v[6])
      let R = r,
        D = (0, ed.p2)(N?.tac1_enabled === !0, P?.plan_type)
      if (!w && !R && !D) return null
      v[7] === Symbol.for("react.memo_cache_sentinel")
        ? ((l = (0, n.jsx)(p.A, {
            id: "settings.chatGpt.security.advancedProtection.enroll",
            defaultMessage: "Enroll",
          })),
          (v[7] = l))
        : (l = v[7])
      let O = l
      v[8] !== w
        ? ((c = w
            ? (0, n.jsx)(p.A, {
                id: "settings.chatGpt.security.advancedProtection.overview.description",
                defaultMessage: "Use stronger login protections to help prevent unauthorized access to your account",
              })
            : null),
          (v[8] = w),
          (v[9] = c))
        : (c = v[9])
      let L = c,
        q = w ? "select-none has-[.additional-protection-rows:empty]:hidden" : "select-none"
      v[10] !== w
        ? ((d = w
            ? (0, n.jsx)(I.X.Header, {
                title: (0, n.jsx)("h2", {
                  children: (0, n.jsx)(p.A, {
                    id: "settings.chatGpt.security.additionalProtection.title",
                    defaultMessage: "Additional protection",
                  }),
                }),
                size: "overview",
                subtitle: (0, n.jsx)(p.A, {
                  id: "settings.chatGpt.security.additionalProtection.description",
                  defaultMessage: "Manage additional security settings for your account and data",
                }),
              })
            : (0, n.jsx)(I.X.Header, {
                title: (0, n.jsx)(p.A, {
                  id: "settings.chatGpt.security.advancedSecurity",
                  defaultMessage: "Advanced security",
                }),
              })),
          (v[10] = w),
          (v[11] = d))
        : (d = v[11])
      let U = w ? "overview" : void 0,
        z = w ? "additional-protection-rows" : void 0,
        K = w?.accountPin
      ;(v[12] !== w || v[13] !== T || v[14] !== k || v[15] !== L || v[16] !== R
        ? ((u =
            R && T
              ? (0, n.jsx)(M.kk, {
                  edgeRounding: "surface",
                  entry: ed.Z9.advanced,
                  description:
                    L ??
                    (0, n.jsx)(p.A, {
                      id: "settings.chatGpt.security.advancedProtection.enabled",
                      defaultMessage: "Advanced account security is enabled",
                    }),
                  onClick: k,
                  trailing: (0, n.jsx)(n.Fragment, {
                    children: w
                      ? (0, n.jsxs)(n.Fragment, {
                          children: [
                            (0, n.jsx)("span", {
                              className: "text-xs leading-4 font-normal text-default",
                              children: (0, n.jsx)(p.A, {
                                id: "settings.chatGpt.security.advancedProtection.overview.status.enabled",
                                defaultMessage: "Enabled",
                              }),
                            }),
                            (0, n.jsx)(j.I, { asset: i.R, className: "text-secondary" }),
                          ],
                        })
                      : (0, n.jsxs)(n.Fragment, {
                          children: [
                            (0, n.jsx)(p.A, {
                              id: "settings.chatGpt.security.advancedProtection.manageNative",
                              defaultMessage: "Manage",
                            }),
                            (0, n.jsx)(A.uM3, {}),
                          ],
                        }),
                  }),
                })
              : null),
          (v[12] = w),
          (v[13] = T),
          (v[14] = k),
          (v[15] = L),
          (v[16] = R),
          (v[17] = u))
        : (u = v[17]),
        v[18] !== w || v[19] !== T || v[20] !== L || v[21] !== R
          ? ((g =
              R && !T && w
                ? (0, n.jsx)(F.G, {
                    id: ed.Z9.advanced.id,
                    "data-settings-search-entry": ed.Z9.advanced.id,
                    className:
                      "block w-full cursor-interaction hover:bg-secondary-ghost-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring",
                    initiator: "open_in_browser_bridge",
                    href: "/advanced-account-security",
                    appearance: "inherit",
                    underline: "none",
                    children: (0, n.jsx)(M.GC, {
                      entry: ed.Z9.advanced,
                      anchored: !1,
                      description: L,
                      control: (0, n.jsxs)(n.Fragment, {
                        children: [
                          (0, n.jsx)("span", { className: "sr-only", children: O }),
                          (0, n.jsx)(j.I, { asset: i.R, className: "text-secondary" }),
                        ],
                      }),
                      controlSizing: "content",
                    }),
                  })
                : null),
            (v[18] = w),
            (v[19] = T),
            (v[20] = L),
            (v[21] = R),
            (v[22] = g))
          : (g = v[22]),
        v[23] !== w || v[24] !== T || v[25] !== R
          ? ((h =
              !R || T || w
                ? null
                : (0, n.jsx)(M.GC, {
                    entry: ed.Z9.advanced,
                    control: (0, n.jsx)(F.G, {
                      initiator: "open_in_browser_bridge",
                      href: "/advanced-account-security",
                      children: (0, n.jsxs)("span", {
                        className: "flex shrink-0 items-center gap-2",
                        children: [O, (0, n.jsx)(A.uM3, {})],
                      }),
                    }),
                  })),
            (v[23] = w),
            (v[24] = T),
            (v[25] = R),
            (v[26] = h))
          : (h = v[26]),
        v[27] !== b || v[28] !== E || v[29] !== G
          ? ((m = E && !0 === G.aas_eligible ? (0, n.jsx)(eb, { accountId: b }) : null),
            (v[27] = b),
            (v[28] = E),
            (v[29] = G),
            (v[30] = m))
          : (m = v[30]),
        v[31] !== D
          ? ((f = D
              ? (0, n.jsx)(F.G, {
                  className:
                    "block w-full cursor-interaction hover:bg-secondary-ghost-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring",
                  initiator: "open_in_browser_bridge",
                  href: "https://chatgpt.com/cyber",
                  children: (0, n.jsx)(M.GC, {
                    entry: ed.Z9.cyber,
                    control: (0, n.jsx)(ec.g, { size: 16, href: "https://chatgpt.com/cyber" }),
                    controlSizing: "content",
                  }),
                })
              : null),
            (v[31] = D),
            (v[32] = f))
          : (f = v[32]))
      let B = w?.biometric,
        W = w?.deviceCode
      return (
        v[33] !== z ||
        v[34] !== K ||
        v[35] !== u ||
        v[36] !== g ||
        v[37] !== h ||
        v[38] !== m ||
        v[39] !== f ||
        v[40] !== B ||
        v[41] !== W ||
        v[42] !== U
          ? ((y = (0, n.jsx)(I.X.Content, {
              children: (0, n.jsxs)(S.t, { variant: U, className: z, children: [K, u, g, h, m, f, B, W] }),
            })),
            (v[33] = z),
            (v[34] = K),
            (v[35] = u),
            (v[36] = g),
            (v[37] = h),
            (v[38] = m),
            (v[39] = f),
            (v[40] = B),
            (v[41] = W),
            (v[42] = U),
            (v[43] = y))
          : (y = v[43]),
        v[44] !== y || v[45] !== q || v[46] !== d
          ? ((x = (0, n.jsxs)(I.X, { className: q, children: [d, y] })),
            (v[44] = y),
            (v[45] = q),
            (v[46] = d),
            (v[47] = x))
          : (x = v[47]),
        x
      )
    }
    function eS(e) {
      let t,
        s,
        i,
        c,
        d,
        g,
        h,
        m,
        y,
        x,
        v,
        b,
        _,
        j,
        w,
        k,
        C,
        I,
        P,
        N,
        G,
        E,
        R,
        D,
        O = (0, a.c)(70),
        {
          accountId: L,
          disableConfirmationRequested: z,
          onBack: K,
          onClearDisableConfirmation: W,
          onRequestDisableConfirmation: Q,
        } = e,
        $ = (0, r.jE)(),
        Y = (0, u.useRef)(null),
        Z = (0, u.useRef)(!1)
      O[0] !== L ? ((t = (0, eu.dI)(L)), (O[0] = L), (O[1] = t)) : (t = O[1])
      let { data: X, isError: V, refetch: J } = (0, o.I)(t.protection)
      ;(O[2] === Symbol.for("react.memo_cache_sentinel")
        ? ((s = () => (
            (Z.current = !0),
            () => {
              ;((Z.current = !1), Y.current?.abort())
            }
          )),
          (i = []),
          (O[2] = s),
          (O[3] = i))
        : ((s = O[2]), (i = O[3])),
        (0, u.useEffect)(s, i),
        O[4] !== L ? ((c = (e) => (0, eM.nc)(L, e)), (O[4] = L), (O[5] = c)) : (c = O[5]),
        O[6] !== Q
          ? ((d = (e) => {
              Z.current && ("ready" === e ? Q() : "object" == typeof e && window.location.assign(e.redirectUrl))
            }),
            (O[6] = Q),
            (O[7] = d))
          : (d = O[7]),
        O[8] !== c || O[9] !== d
          ? ((g = { mutationFn: c, onSuccess: d }), (O[8] = c), (O[9] = d), (O[10] = g))
          : (g = O[10]))
      let ee = (0, l.n)(g)
      ;(O[11] !== L ? ((h = () => (0, eM.a9)(L)), (O[11] = L), (O[12] = h)) : (h = O[12]),
        O[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (e) => {
              Z.current && "object" == typeof e && window.location.assign(e.redirectUrl)
            }),
            (O[13] = m))
          : (m = O[13]),
        O[14] !== h ? ((y = { mutationFn: h, onSuccess: m }), (O[14] = h), (O[15] = y)) : (y = O[15]))
      let et = (0, l.n)(y)
      ;(O[16] !== L
        ? ((x = async () => {
            let e = await (0, f.loadBrowserChatGptAuth)()
            if (!Z.current) return "cancelled"
            if (e?.accountId !== L || !(0, eM.m)(e.accessToken)) return "reauth_required"
            let t = new AbortController()
            Y.current = t
            try {
              return (
                await T.Request.safePost("/accounts/security_settings/advanced_protection_mode/disable", {
                  additionalHeaders: { "ChatGPT-Account-ID": L },
                  signal: t.signal,
                }),
                t.signal.aborted ? "cancelled" : "disabled"
              )
            } catch (e) {
              if (t.signal.aborted) return "cancelled"
              throw e
            }
          }),
          (O[16] = L),
          (O[17] = x))
        : (x = O[17]),
        O[18] !== L || O[19] !== K || O[20] !== ee || O[21] !== $
          ? ((v = (e) => {
              if (!Z.current) return
              if ("reauth_required" === e) return void ee.mutate(!0)
              if ("disabled" !== e || Y.current?.signal.aborted === !0) return
              let t = (0, eu.dI)(L)
              ;(Promise.all([
                $.invalidateQueries({ queryKey: t.protection.queryKey, refetchType: "all" }),
                $.invalidateQueries({ queryKey: t.mfa.queryKey, refetchType: "all" }),
                $.invalidateQueries({ queryKey: t.addPassword.queryKey, refetchType: "all" }),
                $.invalidateQueries({ queryKey: t.changePassword.queryKey, refetchType: "all" }),
              ]),
                (Y.current = null),
                K())
            }),
            (O[18] = L),
            (O[19] = K),
            (O[20] = ee),
            (O[21] = $),
            (O[22] = v))
          : (v = O[22]))
      let es = (0, l.n)({
          mutationFn: x,
          onSuccess: v,
          onError: (e) => {
            !Z.current ||
              (Y.current?.signal.aborted !== !0 &&
                ((Y.current = null),
                e instanceof q.FetchError &&
                  (401 === e.status || "reauth_required" === e.errorCode) &&
                  (es.reset(), ee.mutate(!0))))
          },
        }),
        en = ee.isPending || et.isPending || es.isPending,
        ea = ee.isError || "failed" === ee.data || et.isError || "failed" === et.data,
        ei = X?.advanced_protection_mode_enabled === !0,
        er = null != X && !V
      return (
        O[23] === Symbol.for("react.memo_cache_sentinel")
          ? ((b = (0, n.jsx)(p.A, {
              id: "settings.chatGpt.security.advancedProtection.title",
              defaultMessage: "Advanced account security",
            })),
            (O[23] = b))
          : (b = O[23]),
        O[24] !== ei
          ? ((_ = ei
              ? (0, n.jsxs)(el.E, {
                  className: "select-none",
                  variant: "neutral",
                  children: [
                    (0, n.jsx)(A._ah, { className: "text-info" }),
                    (0, n.jsx)(p.A, {
                      id: "settings.chatGpt.security.advancedProtection.enabledBadge",
                      defaultMessage: "Enabled",
                    }),
                  ],
                })
              : null),
            (O[24] = ei),
            (O[25] = _))
          : (_ = O[25]),
        O[26] !== _
          ? ((j = (0, n.jsxs)("span", {
              className: "flex flex-wrap items-start justify-between gap-4",
              children: [b, _],
            })),
            (O[26] = _),
            (O[27] = j))
          : (j = O[27]),
        O[28] === Symbol.for("react.memo_cache_sentinel")
          ? ((w = (0, n.jsx)("p", {
              children: (0, n.jsx)(p.A, {
                id: "settings.chatGpt.security.advancedProtection.detailDescription",
                defaultMessage:
                  "Advanced account security helps keep your account safe by requiring stronger sign-in methods like passkeys or hardware security keys",
              }),
            })),
            (O[28] = w))
          : (w = O[28]),
        O[29] !== er || O[30] !== ei
          ? ((k =
              er && ei
                ? (0, n.jsxs)("div", {
                    children: [
                      (0, n.jsx)(p.A, {
                        id: "settings.chatGpt.security.advancedProtection.includedDescription",
                        defaultMessage: "The following protections are included with advanced account security:",
                      }),
                      (0, n.jsxs)("ul", {
                        className: "list-disc ps-5",
                        children: [
                          (0, n.jsx)("li", {
                            children: (0, n.jsx)(p.A, {
                              id: "settings.chatGpt.security.advancedProtection.included.disableEmailSmsCodes",
                              defaultMessage: "Disable email and SMS sign-in codes",
                            }),
                          }),
                          (0, n.jsx)("li", {
                            children: (0, n.jsx)(p.A, {
                              id: "settings.chatGpt.security.advancedProtection.included.disablePasswordSignIn",
                              defaultMessage: "Disable password sign-in",
                            }),
                          }),
                          (0, n.jsx)("li", {
                            children: (0, n.jsx)(p.A, {
                              id: "settings.chatGpt.security.advancedProtection.included.disableEmailRecovery",
                              defaultMessage: "Disable email account recovery",
                            }),
                          }),
                          (0, n.jsx)("li", {
                            children: (0, n.jsx)(p.A, {
                              id: "settings.chatGpt.security.advancedProtection.included.disableModelTraining",
                              defaultMessage: "Disable model training",
                            }),
                          }),
                          (0, n.jsx)("li", {
                            children: (0, n.jsx)(p.A, {
                              id: "settings.chatGpt.security.advancedProtection.included.enableEmailLoginAlerts",
                              defaultMessage: "Enable email alerts for login attempts",
                            }),
                          }),
                          (0, n.jsx)("li", {
                            children: (0, n.jsx)(p.A, {
                              id: "settings.chatGpt.security.advancedProtection.included.enableShorterSessions",
                              defaultMessage: "Enable shorter active sessions",
                            }),
                          }),
                        ],
                      }),
                    ],
                  })
                : null),
            (O[29] = er),
            (O[30] = ei),
            (O[31] = k))
          : (k = O[31]),
        O[32] !== k
          ? ((C = (0, n.jsxs)("div", {
              className: "flex flex-col gap-5 text-sm leading-6 text-wrap select-none",
              children: [w, k],
            })),
            (O[32] = k),
            (O[33] = C))
          : (C = O[33]),
        O[34] !== er || O[35] !== V || O[36] !== J
          ? ((I = er ? null : (0, n.jsx)(H.mK, { isError: V, onRetry: () => void J() })),
            (O[34] = er),
            (O[35] = V),
            (O[36] = J),
            (O[37] = I))
          : (I = O[37]),
        O[38] !== er || O[39] !== ei || O[40] !== X
          ? ((P =
              er && !ei
                ? (0, n.jsx)(S.t, {
                    children: (0, n.jsx)(B.ic, {
                      label: (0, n.jsx)(p.A, {
                        id: "settings.chatGpt.security.advancedProtection.notEnrolled",
                        defaultMessage: "Advanced account security isn\u2019t enabled",
                      }),
                      description: (0, n.jsx)(p.A, { ...ed.Z9.advanced.description }),
                      control:
                        !0 === X.aas_eligible
                          ? (0, n.jsx)(F.G, {
                              initiator: "open_in_browser_bridge",
                              href: "/advanced-account-security",
                              children: (0, n.jsxs)("span", {
                                className: "flex shrink-0 items-center gap-2",
                                children: [
                                  (0, n.jsx)(p.A, {
                                    id: "settings.chatGpt.security.advancedProtection.enroll",
                                    defaultMessage: "Enroll",
                                  }),
                                  (0, n.jsx)(A.uM3, {}),
                                ],
                              }),
                            })
                          : null,
                    }),
                  })
                : null),
            (O[38] = er),
            (O[39] = ei),
            (O[40] = X),
            (O[41] = P))
          : (P = O[41]),
        O[42] !== es || O[43] !== er || O[44] !== ei || O[45] !== en || O[46] !== ee || O[47] !== et
          ? ((N =
              er && ei
                ? (0, n.jsxs)(S.t, {
                    children: [
                      (0, n.jsx)(M.GC, {
                        entry: ed.Z9.recoveryKeys,
                        controlSizing: "content",
                        control: (0, n.jsx)(U.$, {
                          color: "secondary",
                          size: "toolbar",
                          disabled: en,
                          onClick: () => et.mutate(),
                          children: (0, n.jsx)(p.A, {
                            id: "settings.chatGpt.security.advancedProtection.recoveryKeys.replace",
                            defaultMessage: "Replace recovery keys",
                          }),
                        }),
                      }),
                      (0, n.jsx)(M.GC, {
                        entry: ed.Z9.disable,
                        controlSizing: "content",
                        control: (0, n.jsx)(U.$, {
                          color: "danger",
                          size: "toolbar",
                          disabled: en,
                          onClick: () => {
                            ;(es.reset(), ee.mutate(!1))
                          },
                          children: (0, n.jsx)(p.A, {
                            id: "settings.chatGpt.security.advancedProtection.disable.button",
                            defaultMessage: "Disable",
                          }),
                        }),
                      }),
                    ],
                  })
                : null),
            (O[42] = es),
            (O[43] = er),
            (O[44] = ei),
            (O[45] = en),
            (O[46] = ee),
            (O[47] = et),
            (O[48] = N))
          : (N = O[48]),
        O[49] !== K || O[50] !== j || O[51] !== C || O[52] !== I || O[53] !== P || O[54] !== N
          ? ((G = (0, n.jsxs)(H.kU, { onBack: K, title: j, subtitle: C, children: [I, P, N] })),
            (O[49] = K),
            (O[50] = j),
            (O[51] = C),
            (O[52] = I),
            (O[53] = P),
            (O[54] = N),
            (O[55] = G))
          : (G = O[55]),
        O[56] !== es || O[57] !== z || O[58] !== ei || O[59] !== W || O[60] !== ee.isPending
          ? ((E =
              z && ei
                ? (0, n.jsx)(H.i$, {
                    title: (0, n.jsx)(p.A, {
                      id: "settings.chatGpt.security.advancedProtection.disable.confirmation.title",
                      defaultMessage: "Disable advanced account security?",
                    }),
                    confirmLabel: (0, n.jsx)(p.A, {
                      id: "settings.chatGpt.security.advancedProtection.disable.button",
                      defaultMessage: "Disable",
                    }),
                    onConfirm: () => es.mutate(),
                    onClose: W,
                    isPending: es.isPending || ee.isPending,
                    isError: es.isError,
                    errorMessage:
                      es.error instanceof q.FetchError && "sensitive_action_cooldown" === es.error.errorCode
                        ? (es.error.diagnosticError?.message ?? es.error.message)
                        : void 0,
                    children: (0, n.jsx)(p.A, {
                      id: "settings.chatGpt.security.advancedProtection.disable.confirmation.description",
                      defaultMessage:
                        "Disabling advanced account security will restore standard sign-in and account recovery methods, remove recovery keys, and stop requiring your passkeys or security keys at sign-in",
                    }),
                  })
                : null),
            (O[56] = es),
            (O[57] = z),
            (O[58] = ei),
            (O[59] = W),
            (O[60] = ee.isPending),
            (O[61] = E))
          : (E = O[61]),
        O[62] !== ee || O[63] !== ea || O[64] !== et
          ? ((R = ea
              ? (0, n.jsx)(eI, {
                  onClose: () => {
                    ;(ee.reset(), et.reset())
                  },
                })
              : null),
            (O[62] = ee),
            (O[63] = ea),
            (O[64] = et),
            (O[65] = R))
          : (R = O[65]),
        O[66] !== G || O[67] !== E || O[68] !== R
          ? ((D = (0, n.jsxs)(n.Fragment, { children: [G, E, R] })), (O[66] = G), (O[67] = E), (O[68] = R), (O[69] = D))
          : (D = O[69]),
        D
      )
    }
    var eG = s("JyQW"),
      eE = s("UseN"),
      eT = s("lXpK"),
      eR = s("sE2i"),
      eD = s("qkuX"),
      eO = s("l3ys"),
      eL = s("nZjQ"),
      eq = s("CcN4"),
      eU = s("o3kj"),
      eF = s("NBU0"),
      ez = s("Er0r"),
      eK = s("GIZ9"),
      eB = s("KUdL"),
      eW = s.n(eB),
      eH = s("VsZQ"),
      eQ = s("X1mr"),
      e$ = s("MrQ5"),
      eY = s("mp9y"),
      eZ = s("c0c0"),
      eX = s("ZL1D"),
      eV = s("fZLW")
    function eJ(e) {
      let t,
        s,
        i,
        r,
        l,
        c,
        d,
        g,
        h,
        m,
        f,
        y = (0, a.c)(47),
        {
          accountId: x,
          activeTrustedDeviceCount: v,
          pending: b,
          showLoading: _,
          overviewRedesignEnabled: A,
          onAction: w,
          onOpenAdvancedProtection: k,
        } = e,
        C = void 0 !== A && A,
        P = (0, u.useId)(),
        [N, G] = (0, u.useState)(null)
      y[0] !== x ? ((t = (0, eu.dI)(x)), (y[0] = x), (y[1] = t)) : (t = y[1])
      let { data: E, isError: T, refetch: R } = (0, o.I)(t.mfa)
      y[2] !== x ? ((s = (0, eu.dI)(x)), (y[2] = x), (y[3] = s)) : (s = y[3])
      let { data: D, isSuccess: O, isError: L, refetch: q } = (0, o.I)(s.protection),
        U = D?.advanced_protection_mode_enabled === !0,
        F = C ? !O || D?.advanced_protection_mode_enabled !== !1 : null == D || U
      if (void 0 === E || T) {
        let e, t
        return void 0 === _ || _ || T
          ? (y[4] !== R ? ((e = () => void R()), (y[4] = R), (y[5] = e)) : (e = y[5]),
            y[6] !== T || y[7] !== e
              ? ((t = (0, n.jsx)(H.mK, { isError: T, onRetry: e })), (y[6] = T), (y[7] = e), (y[8] = t))
              : (t = y[8]),
            t)
          : null
      }
      let z = E.factors.sms[0]?.metadata,
        K = z?.verified_channels?.[0] ?? "sms",
        W = z?.phone_number
      y[9] !== v ||
      y[10] !== F ||
      y[11] !== U ||
      y[12] !== E ||
      y[13] !== C ||
      y[14] !== b ||
      y[15] !== K ||
      y[16] !== W
        ? ((r = (function ({
            mfa: e,
            overviewRedesignEnabled: t,
            disabledByAdvancedProtection: s,
            activeTrustedDeviceCount: a,
            smsChannel: i,
            smsPhoneNumber: r,
          }) {
            let o = {
              totp: { icon: t ? eK.Y : eq.J, description: (0, n.jsx)(p.A, { ...eZ.fZ.totp.description }) },
              push_auth: {
                icon: t ? eE.E : ez.f,
                description: (0, n.jsxs)("span", {
                  className: "flex flex-col gap-1",
                  children: [
                    (0, n.jsx)(p.A, {
                      id: "settings.chatGpt.security.mfa.pushDescription",
                      defaultMessage: "Approve log-ins with a push sent to your trusted device",
                    }),
                    null != e.factors.push_auth && 0 === a
                      ? (0, n.jsxs)(n.Fragment, {
                          children: [
                            " ",
                            (0, n.jsxs)("span", {
                              className: "inline-flex items-center gap-1.5 text-warning select-none",
                              role: "status",
                              children: [
                                (0, n.jsx)(j.I, { asset: eO.m }),
                                (0, n.jsx)(p.A, {
                                  id: "settings.chatGpt.security.mfa.pushNoTrustedDevices",
                                  defaultMessage:
                                    "No active trusted devices \u2014 we\u2019ll email you a code instead",
                                }),
                              ],
                            }),
                          ],
                        })
                      : null,
                  ],
                }),
              },
              sms: {
                icon: t ? eD.u : eT._,
                description:
                  null != e.factors.sms[0]
                    ? (0, n.jsxs)(n.Fragment, {
                        children: [
                          (0, n.jsx)(e1, { channel: i }),
                          !t && r
                            ? (0, n.jsx)("div", {
                                className: "select-text",
                                children: (0, n.jsx)("bdi", { dir: "ltr", children: r }),
                              })
                            : null,
                        ],
                      })
                    : (0, n.jsx)(p.A, { ...eZ.a0.sms.description }),
              },
            }
            return (0, eZ._J)(e, t, s).map((e) => ({ ...e, ...o[e.factor] }))
          })({
            mfa: E,
            overviewRedesignEnabled: C,
            disabledByAdvancedProtection: U,
            activeTrustedDeviceCount: v,
            smsChannel: K,
            smsPhoneNumber: W,
          })),
          (i = F || b),
          (l = !F && 0 === E.factors.passkeys.length && 1 === r.filter(e0).length),
          (y[9] = v),
          (y[10] = F),
          (y[11] = U),
          (y[12] = E),
          (y[13] = C),
          (y[14] = b),
          (y[15] = K),
          (y[16] = W),
          (y[17] = i),
          (y[18] = r),
          (y[19] = l))
        : ((i = y[17]), (r = y[18]), (l = y[19]))
      let Q = l,
        $ = C ? "overview" : void 0
      ;(y[20] === Symbol.for("react.memo_cache_sentinel")
        ? ((c = (0, n.jsx)(M.Ct, { title: eZ.fZ.group.title })), (y[20] = c))
        : (c = y[20]),
        y[21] !== $
          ? ((d = (0, n.jsx)(M.ek, { entry: eZ.fZ.group, children: (0, n.jsx)(I.X.Header, { size: $, title: c }) })),
            (y[21] = $),
            (y[22] = d))
          : (d = y[22]))
      let Y = C ? "gap-3" : "gap-4"
      return (
        y[23] !== C || y[24] !== Q
          ? ((g = Q
              ? (0, n.jsx)(S.t, {
                  variant: C ? "overview" : "boxed",
                  children: (0, n.jsx)("div", {
                    className: "bg-primary-soft-alpha select-none",
                    children: (0, n.jsx)(B.ic, {
                      label: (0, n.jsx)(p.A, {
                        id: "settings.chatGpt.security.mfa.addAnother",
                        defaultMessage: "Add another method to prevent lockouts",
                      }),
                      control: (0, n.jsx)(j.I, { asset: eU.m }),
                    }),
                  }),
                })
              : null),
            (y[23] = C),
            (y[24] = Q),
            (y[25] = g))
          : (g = y[25]),
        y[26] !== i ||
        y[27] !== U ||
        y[28] !== N ||
        y[29] !== r ||
        y[30] !== w ||
        y[31] !== k ||
        y[32] !== C ||
        y[33] !== L ||
        y[34] !== O ||
        y[35] !== q ||
        y[36] !== P ||
        y[37] !== K ||
        y[38] !== W
          ? ((h = C
              ? (0, n.jsx)(e2, {
                  methods: r,
                  disabled: i,
                  protectionSucceeded: O,
                  protectionFailed: L,
                  disabledByAdvancedProtection: U,
                  onRetryProtection: () => void q(),
                  smsChannel: K,
                  smsPhoneNumber: W,
                  setupDescriptionId: P,
                  onAction: w,
                })
              : (0, n.jsx)(e6, {
                  methods: r,
                  disabled: i,
                  showProtectionTooltip: U,
                  explainedFactor: N,
                  setExplainedFactor: G,
                  onAction: w,
                  onOpenAdvancedProtection: k,
                })),
            (y[26] = i),
            (y[27] = U),
            (y[28] = N),
            (y[29] = r),
            (y[30] = w),
            (y[31] = k),
            (y[32] = C),
            (y[33] = L),
            (y[34] = O),
            (y[35] = q),
            (y[36] = P),
            (y[37] = K),
            (y[38] = W),
            (y[39] = h))
          : (h = y[39]),
        y[40] !== g || y[41] !== h || y[42] !== Y
          ? ((m = (0, n.jsxs)(I.X.Content, { className: Y, children: [g, h] })),
            (y[40] = g),
            (y[41] = h),
            (y[42] = Y),
            (y[43] = m))
          : (m = y[43]),
        y[44] !== m || y[45] !== d
          ? ((f = (0, n.jsxs)(I.X, { children: [d, m] })), (y[44] = m), (y[45] = d), (y[46] = f))
          : (f = y[46]),
        f
      )
    }
    function e0(e) {
      let { id: t } = e
      return void 0 !== t
    }
    function e1(e) {
      let t,
        s = (0, a.c)(3),
        { channel: n } = e,
        i = (0, eH.A)()
      if (s[0] !== n || s[1] !== i) {
        let e = i
          .formatMessage(
            {
              id: "settings.chatGpt.security.mfa.smsEnabledDescription",
              defaultMessage: "Get 6-digit verification codes by {channel, select, whatsapp {WhatsApp} other {text}}",
            },
            { channel: n },
          )
          .trimEnd()
        ;((t = /\p{Sentence_Terminal}$/u.test(e) ? e : `${e}.`), (s[0] = n), (s[1] = i), (s[2] = t))
      } else t = s[2]
      return t
    }
    function e2(e) {
      let t,
        s,
        i,
        r,
        o,
        l = (0, a.c)(26),
        {
          methods: c,
          disabled: d,
          protectionSucceeded: u,
          protectionFailed: g,
          disabledByAdvancedProtection: h,
          onRetryProtection: m,
          smsChannel: f,
          smsPhoneNumber: y,
          setupDescriptionId: x,
          onAction: v,
        } = e
      if (
        l[0] !== d ||
        l[1] !== h ||
        l[2] !== c ||
        l[3] !== v ||
        l[4] !== m ||
        l[5] !== g ||
        l[6] !== u ||
        l[7] !== x ||
        l[8] !== f ||
        l[9] !== y
      ) {
        let e = eW()(c.filter(e5), e4),
          a = c.filter(e3)
        ;(l[14] !== m || l[15] !== g || l[16] !== u
          ? ((t = u ? null : (0, n.jsx)(H.mK, { isError: g, onRetry: m })),
            (l[14] = m),
            (l[15] = g),
            (l[16] = u),
            (l[17] = t))
          : (t = l[17]),
          l[18] !== h || l[19] !== u
            ? ((s =
                u && h
                  ? (0, n.jsx)(S.t, {
                      variant: "overview",
                      children: (0, n.jsx)(M.iu, {
                        label: (0, n.jsx)(p.A, {
                          id: "settings.chatGpt.security.mfa.overview.advancedProtection.unavailable",
                          defaultMessage: "Not available with Advanced Account Security",
                        }),
                        icon: (0, n.jsx)(j.I, { className: "text-default", asset: eF.T }),
                      }),
                    })
                  : null),
              (l[18] = h),
              (l[19] = u),
              (l[20] = s))
            : (s = l[20]),
          (i =
            e.length > 0
              ? (0, n.jsx)(S.t, {
                  variant: "overview",
                  children: e.map((e) => {
                    let { factor: t, icon: s, entry: a, description: i } = e
                    return (0, n.jsx)(
                      M.GC,
                      {
                        entry: a,
                        description: i,
                        icon: (0, n.jsx)(j.I, { asset: s }),
                        controlSizing: "content",
                        control: (s) =>
                          "push_auth" === t
                            ? e8(e, d, v, s)
                            : (0, n.jsx)(
                                e9,
                                {
                                  factor: t,
                                  factorId: e.id,
                                  smsChannel: f,
                                  smsPhoneNumber: y,
                                  disabled: d,
                                  descriptionId: s["aria-describedby"],
                                  onAction: v,
                                },
                                e.id,
                              ),
                      },
                      t,
                    )
                  }),
                })
              : null),
          (r =
            !h && a.length > 0
              ? (0, n.jsxs)("div", {
                  className: "flex flex-wrap gap-2",
                  children: [
                    a.map((e) => {
                      let { factor: t, entry: s } = e
                      return (0, n.jsx)(
                        M.ek,
                        {
                          entry: s,
                          children: (0, n.jsxs)(U.$, {
                            color: "outlineGhost",
                            size: "actionSm",
                            className: "font-[400]!",
                            disabled: d,
                            "aria-describedby": `${x}-${t}`,
                            onClick: () => v({ action: "enable", factor: t }),
                            children: [
                              (0, n.jsx)(j.I, { asset: "totp" === t ? ez.f : eR.R }),
                              (0, n.jsx)(M.Ct, { title: s.title }),
                            ],
                          }),
                        },
                        t,
                      )
                    }),
                    a.map((e) => {
                      let { factor: t, description: s } = e
                      return (0, n.jsx)(
                        "div",
                        { className: "sr-only", id: `${x}-${t}`, children: s },
                        t + "-description",
                      )
                    }),
                  ],
                })
              : null),
          (l[0] = d),
          (l[1] = h),
          (l[2] = c),
          (l[3] = v),
          (l[4] = m),
          (l[5] = g),
          (l[6] = u),
          (l[7] = x),
          (l[8] = f),
          (l[9] = y),
          (l[10] = t),
          (l[11] = s),
          (l[12] = i),
          (l[13] = r))
      } else ((t = l[10]), (s = l[11]), (i = l[12]), (r = l[13]))
      return (
        l[21] !== t || l[22] !== s || l[23] !== i || l[24] !== r
          ? ((o = (0, n.jsxs)(n.Fragment, { children: [t, s, i, r] })),
            (l[21] = t),
            (l[22] = s),
            (l[23] = i),
            (l[24] = r),
            (l[25] = o))
          : (o = l[25]),
        o
      )
    }
    function e3(e) {
      let { id: t, factor: s } = e
      return void 0 === t && "push_auth" !== s
    }
    function e4(e) {
      let { factor: t } = e
      return ["sms", "totp", "push_auth"].indexOf(t)
    }
    function e5(e) {
      return "push_auth" === e.factor || void 0 !== e.id
    }
    function e6(e) {
      let t,
        s,
        i = (0, a.c)(17),
        {
          methods: r,
          disabled: o,
          showProtectionTooltip: l,
          explainedFactor: c,
          setExplainedFactor: d,
          onAction: u,
          onOpenAdvancedProtection: g,
        } = e
      if (i[0] !== o || i[1] !== c || i[2] !== r || i[3] !== u || i[4] !== g || i[5] !== d || i[6] !== l) {
        let e
        ;(i[8] !== o || i[9] !== c || i[10] !== u || i[11] !== g || i[12] !== d || i[13] !== l
          ? ((e = (e) => {
              let { factor: t, entry: s, description: a } = e
              return (0, n.jsx)(
                M.GC,
                {
                  entry: s,
                  description: a,
                  control: (s) => {
                    let a = e8(e, o, u, s, l ? () => d(t) : void 0)
                    return l
                      ? (0, n.jsx)(eG.m, {
                          interactive: !0,
                          open: c === t,
                          onOpenChange: (e) => {
                            d((s) => (e ? t : s === t ? null : s))
                          },
                          onClick: e7,
                          content: (0, n.jsx)(p.A, {
                            id: "settings.chatGpt.security.mfa.disabledByAdvancedProtection",
                            defaultMessage:
                              "This setting is disabled because you have Advanced Account Security enabled. <manageLink>Manage Advanced Account Security</manageLink>",
                            values: {
                              manageLink: (e) =>
                                (0, n.jsx)(U.$, {
                                  className: "inline-flex max-w-full underline underline-offset-2",
                                  color: "ghostMuted",
                                  size: "inline",
                                  onClick: g,
                                  children: (0, n.jsx)("span", {
                                    className: "min-w-0 text-start break-words whitespace-normal",
                                    children: e,
                                  }),
                                }),
                            },
                          }),
                          children: a,
                        })
                      : a
                  },
                },
                t,
              )
            }),
            (i[8] = o),
            (i[9] = c),
            (i[10] = u),
            (i[11] = g),
            (i[12] = d),
            (i[13] = l),
            (i[14] = e))
          : (e = i[14]),
          (t = r.map(e)),
          (i[0] = o),
          (i[1] = c),
          (i[2] = r),
          (i[3] = u),
          (i[4] = g),
          (i[5] = d),
          (i[6] = l),
          (i[7] = t))
      } else t = i[7]
      return (
        i[15] !== t
          ? ((s = (0, n.jsx)(S.t, { variant: "default", children: t })), (i[15] = t), (i[16] = s))
          : (s = i[16]),
        s
      )
    }
    function e7(e) {
      return e.preventDefault()
    }
    function e8(e, t, s, a, i) {
      let { factor: r, id: o } = e
      return (0, n.jsx)(eh.l, {
        ...a,
        checked: void 0 !== o,
        disabled: t,
        focusableWhenDisabled: null != i,
        onClick: i,
        onChange: (e) => {
          e ? s({ action: "enable", factor: r }) : null != o && s({ action: "disable", factor: r, factorId: o })
        },
      })
    }
    function e9(e) {
      let t,
        s,
        i,
        r,
        o,
        l,
        c,
        d,
        g,
        h,
        m,
        f,
        y,
        x = (0, a.c)(50),
        { factor: v, factorId: b, smsChannel: _, smsPhoneNumber: A, disabled: w, descriptionId: k, onAction: C } = e,
        M = (0, eH.A)(),
        I = (0, u.useId)(),
        P = "sms" === v && "whatsapp" === _ ? "whatsapp" : v
      if (x[0] !== v || x[1] !== A || x[2] !== I) {
        let e = A?.trim()
          .replace(/^\+\d{1,3}$/, "")
          .match(/\d{2}$/)?.[0]
        if (((t = null), "sms" === v && null != e)) {
          let s,
            a,
            i,
            r,
            o = `\u{2022}\u{2022}\u{2022}\u{2022} ${e}`
          x[4] !== o
            ? ((s = (0, n.jsx)("bdi", { dir: "ltr", "aria-hidden": "true", children: o })), (x[4] = o), (x[5] = s))
            : (s = x[5])
          let l = { lastTwoDigits: e.split("").join(" ") }
          ;(x[6] !== l
            ? ((a = (0, n.jsx)(p.A, {
                id: "settings.chatGpt.security.mfa.overview.phoneSuffix.description",
                defaultMessage: "The phone number ends in {lastTwoDigits}.",
                values: l,
              })),
              (x[6] = l),
              (x[7] = a))
            : (a = x[7]),
            x[8] !== a || x[9] !== I
              ? ((i = (0, n.jsx)("span", { id: I, hidden: !0, children: a })), (x[8] = a), (x[9] = I), (x[10] = i))
              : (i = x[10]),
            x[11] !== s || x[12] !== i
              ? ((r = (0, n.jsxs)(n.Fragment, { children: [s, i] })), (x[11] = s), (x[12] = i), (x[13] = r))
              : (r = x[13]),
            (t = r))
        }
        ;((x[0] = v), (x[1] = A), (x[2] = I), (x[3] = t))
      } else t = x[3]
      x[14] !== v || x[15] !== t
        ? ((s =
            "totp" === v
              ? (0, n.jsx)(p.A, {
                  id: "settings.chatGpt.security.mfa.overview.authenticatorEnabled",
                  defaultMessage: "On",
                })
              : t),
          (x[14] = v),
          (x[15] = t),
          (x[16] = s))
        : (s = x[16])
      let N = s,
        S = null == N ? void 0 : I
      x[17] !== k || x[18] !== S ? ((i = [k, S].filter(Boolean)), (x[17] = k), (x[18] = S), (x[19] = i)) : (i = x[19])
      let G = i.join(" ")
      x[20] !== t || x[21] !== N || x[22] !== I
        ? ((r =
            null == N
              ? null
              : (0, n.jsx)("span", {
                  id: null == t ? I : void 0,
                  className: "text-xs leading-4 font-normal text-secondary select-text",
                  children: N,
                })),
          (x[20] = t),
          (x[21] = N),
          (x[22] = I),
          (x[23] = r))
        : (r = x[23])
      let E = G || void 0
      return (
        x[24] !== M || x[25] !== P
          ? ((o = M.formatMessage(
              {
                id: "settings.chatGpt.security.mfa.overview.actions",
                defaultMessage:
                  "{method, select, totp {Authenticator app actions} sms {SMS verification actions} whatsapp {WhatsApp verification actions} other {MFA method actions}}",
              },
              { method: P },
            )),
            (x[24] = M),
            (x[25] = P),
            (x[26] = o))
          : (o = x[26]),
        x[27] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, n.jsx)(j.I, { className: "text-secondary", asset: eL.U })), (x[27] = l))
          : (l = x[27]),
        x[28] !== E || x[29] !== o
          ? ((c = (0, n.jsx)(U.$, {
              color: "ghost",
              size: "iconCircle",
              "aria-describedby": E,
              "aria-label": o,
              children: l,
            })),
            (x[28] = E),
            (x[29] = o),
            (x[30] = c))
          : (c = x[30]),
        x[31] !== M || x[32] !== P
          ? ((d = M.formatMessage(
              {
                id: "settings.chatGpt.security.mfa.overview.remove.label",
                defaultMessage:
                  "{method, select, totp {Remove authenticator app} sms {Remove SMS verification} whatsapp {Remove WhatsApp verification} other {Remove MFA method}}",
              },
              { method: P },
            )),
            (x[31] = M),
            (x[32] = P),
            (x[33] = d))
          : (d = x[33]),
        x[34] !== v || x[35] !== b || x[36] !== C
          ? ((g = () => C({ action: "disable", factor: v, factorId: b })),
            (x[34] = v),
            (x[35] = b),
            (x[36] = C),
            (x[37] = g))
          : (g = x[37]),
        x[38] === Symbol.for("react.memo_cache_sentinel")
          ? ((h = (0, n.jsx)(p.A, { id: "settings.chatGpt.security.mfa.overview.remove", defaultMessage: "Remove" })),
            (x[38] = h))
          : (h = x[38]),
        x[39] !== w || x[40] !== g || x[41] !== d
          ? ((m = (0, n.jsx)(e$.ms.Item, { tone: "danger", disabled: w, "aria-label": d, onSelect: g, children: h })),
            (x[39] = w),
            (x[40] = g),
            (x[41] = d),
            (x[42] = m))
          : (m = x[42]),
        x[43] !== w || x[44] !== m || x[45] !== c
          ? ((f = (0, n.jsx)(e$.Ab, { align: "end", disabled: w, triggerButton: c, children: m })),
            (x[43] = w),
            (x[44] = m),
            (x[45] = c),
            (x[46] = f))
          : (f = x[46]),
        x[47] !== f || x[48] !== r
          ? ((y = (0, n.jsxs)(n.Fragment, { children: [r, f] })), (x[47] = f), (x[48] = r), (x[49] = y))
          : (y = x[49]),
        y
      )
    }
    function te(e) {
      let t,
        s,
        i = (0, a.c)(24),
        { accountId: r, action: l, onClose: c } = e,
        d = (0, x.As)()
      i[0] !== r ? ((t = (0, eu.dI)(r)), (i[0] = r), (i[1] = t)) : (t = i[1])
      let { data: u } = (0, o.I)(t.mfa)
      if ("disable" === l.action) {
        let e,
          t,
          s,
          a,
          o,
          d,
          p = u?.factors.passkeys
        if ("push_auth" === l.factor) {
          let e
          ;(i[2] !== u
            ? ((e = u?.factors.push_auth == null ? void 0 : [u.factors.push_auth]), (i[2] = u), (i[3] = e))
            : (e = i[3]),
            (p = e))
        } else "passkey" !== l.factor && (p = u?.factors[l.factor])
        if (i[4] !== r || i[5] !== l || i[6] !== p) {
          o = Symbol.for("react.early_return_sentinel")
          e: {
            let n = p?.find((e) => {
              let { id: t } = e
              return t === l.factorId
            })
            if (null == n) {
              o = null
              break e
            }
            ;((e = eY.J),
              (t = r),
              (s = l),
              (a =
                "passkey" === l.factor
                  ? n.metadata?.factor_name?.trim() || n.metadata?.authenticator_name?.trim()
                  : void 0))
          }
          ;((i[4] = r), (i[5] = l), (i[6] = p), (i[7] = e), (i[8] = t), (i[9] = s), (i[10] = a), (i[11] = o))
        } else ((e = i[7]), (t = i[8]), (s = i[9]), (a = i[10]), (o = i[11]))
        return o !== Symbol.for("react.early_return_sentinel")
          ? o
          : (i[12] !== e || i[13] !== c || i[14] !== t || i[15] !== s || i[16] !== a
              ? ((d = (0, n.jsx)(e, { accountId: t, action: s, passkeyName: a, onClose: c })),
                (i[12] = e),
                (i[13] = c),
                (i[14] = t),
                (i[15] = s),
                (i[16] = a),
                (i[17] = d))
              : (d = i[17]),
            d)
      }
      return (
        i[18] !== r || i[19] !== l.actionAttemptId || i[20] !== l.factor || i[21] !== d || i[22] !== c
          ? ((s =
              "passkey" === l.factor
                ? (0, n.jsx)(tt, { accountId: r, actionAttemptId: l.actionAttemptId })
                : (0, n.jsx)(
                    eY.M,
                    { accountId: r, factor: l.factor, email: d.email ?? "", onClose: c },
                    `${r}:${l.factor}`,
                  )),
            (i[18] = r),
            (i[19] = l.actionAttemptId),
            (i[20] = l.factor),
            (i[21] = d),
            (i[22] = c),
            (i[23] = s))
          : (s = i[23]),
        s
      )
    }
    function tt(e) {
      let t,
        s,
        i,
        r,
        l,
        c = (0, a.c)(13),
        { accountId: p, actionAttemptId: g } = e,
        h = (0, d.gh)(L.u)
      c[0] !== p
        ? ((t = {
            queryKey: ["chatgpt-security", p, "passkey-enrollment-token"],
            queryFn: (e) => {
              let { signal: t } = e
              return eu.IN.safePost("/accounts/mfa/user/request_mfa_token_in_house", {
                additionalHeaders: { "ChatGPT-Account-ID": p },
                signal: t,
              })
            },
            staleTime: 1 / 0,
            gcTime: 0,
            retry: !1,
            refetchOnWindowFocus: !1,
            refetchOnReconnect: !1,
          }),
          (c[0] = p),
          (c[1] = t))
        : (t = c[1])
      let { data: m, isError: f, refetch: y } = (0, o.I)(t),
        x = m?.state_token,
        v = m?.mfa_request_id
      return (
        c[2] !== g || c[3] !== v || c[4] !== h || c[5] !== x
          ? ((s = () => {
              if (null == x) return
              let e = new URL("/passkey-enroll", (0, eQ.WF)().auth.loginWebUrl)
              ;(e.searchParams.set("origin_app_name", "ChatGPT"), e.searchParams.set("mfa_token", x))
              let t = (0, eV.Z)()
              ;("string" == typeof t && e.searchParams.set("redirect_path", `${t}?view=passkeys`),
                (0, eX.fY)(h, g, v),
                window.location.assign(e.toString()))
            }),
            (i = [g, v, h, x]),
            (c[2] = g),
            (c[3] = v),
            (c[4] = h),
            (c[5] = x),
            (c[6] = s),
            (c[7] = i))
          : ((s = c[6]), (i = c[7])),
        (0, u.useEffect)(s, i),
        c[8] !== y ? ((r = () => void y()), (c[8] = y), (c[9] = r)) : (r = c[9]),
        c[10] !== f || c[11] !== r
          ? ((l = (0, n.jsx)(H.mK, { isError: f, onRetry: r })), (c[10] = f), (c[11] = r), (c[12] = l))
          : (l = c[12]),
        l
      )
    }
    var ts = s("pQJN")
    let tn = (0, g.YK)({
        legacy: {
          id: "settings.chatGpt.security.apps.enforceCsp.description",
          defaultMessage:
            "When enabled, custom apps without a declared CSP get the same restricted default CSP they would in production instead of unrestricted network access. <link>Learn more</link>",
        },
        overview: {
          id: "settings.chatGpt.security.apps.enforceCsp.overview.description",
          defaultMessage:
            "Apply the default production content security policy (CSP) to developer apps that haven\u2019t declared one, restricting their network access. <link>Learn more</link>",
        },
      }),
      ta = {
        link: (e) =>
          (0, n.jsx)(
            F.G,
            {
              appearance: "secondary",
              initiator: "open_in_browser_bridge",
              href: "https://developers.openai.com/apps-sdk/build/mcp-server#content-security-policy-csp",
              children: e,
            },
            "learn-more",
          ),
      }
    function ti(e) {
      let t,
        s,
        i,
        r,
        o,
        c,
        u,
        g,
        h,
        m = (0, a.c)(33),
        { accountId: f, overviewRedesignEnabled: y, renderAdditionalProtection: x } = e,
        v = void 0 !== y && y,
        _ = (0, d.gh)(L.u),
        j = (0, d._U)(ts.qc, f),
        { data: A } = (0, d.Ul)(b.s6)
      m[0] !== v ? ((t = (0, ts.RS)(v)), (m[0] = v), (m[1] = t)) : (t = m[1])
      let w = t
      m[2] !== f || m[3] !== _
        ? ((s = async (e, t) => {
            ;(await T.Request.safePatch("/settings/account_user_setting", {
              additionalHeaders: { "ChatGPT-Account-ID": f },
              parameters: { query: { feature: e, value: t } },
            }),
              await _.query.snapshot(b.s6).invalidate())
          }),
          (m[2] = f),
          (m[3] = _),
          (m[4] = s))
        : (s = m[4])
      let k = s
      m[5] !== k
        ? ((i = {
            mutationFn: (e) => {
              let { feature: t, value: s } = e
              return k(t, s)
            },
          }),
          (m[5] = k),
          (m[6] = i))
        : (i = m[6])
      let C = (0, l.n)(i)
      m[7] !== C.isError
        ? ((r = C.isError
            ? (0, n.jsx)("p", {
                role: "alert",
                className: "text-sm text-danger",
                children: (0, n.jsx)(p.A, {
                  id: "settings.chatGpt.security.updateError",
                  defaultMessage: "Could not update security settings",
                }),
              })
            : null),
          (m[7] = C.isError),
          (m[8] = r))
        : (r = m[8])
      let P = r,
        N = null != x && j.deviceCode && C.variables?.feature === "enable_device_code_auth"
      m[9] !== A || m[10] !== N || m[11] !== C || m[12] !== P || m[13] !== j.deviceCode
        ? ((o = j.deviceCode
            ? (0, n.jsx)(M.GC, {
                entry: ts.JO.deviceCode,
                description: (0, n.jsxs)(n.Fragment, {
                  children: [(0, n.jsx)(p.A, { ...ts.JO.deviceCode.description }), N ? P : null],
                }),
                control: (e) =>
                  (0, n.jsx)(eh.l, {
                    ...e,
                    checked: A?.enableDeviceCodeAuth === !0,
                    disabled: null == A || C.isPending,
                    onChange: (e) => C.mutate({ feature: "enable_device_code_auth", value: e }),
                  }),
              })
            : null),
          (m[9] = A),
          (m[10] = N),
          (m[11] = C),
          (m[12] = P),
          (m[13] = j.deviceCode),
          (m[14] = o))
        : (o = m[14])
      let G = o
      ;(m[15] !== G || m[16] !== x ? ((c = x?.(G)), (m[15] = G), (m[16] = x), (m[17] = c)) : (c = m[17]),
        m[18] !== w || m[19] !== v || m[20] !== A || m[21] !== C || m[22] !== j.csp
          ? ((u = j.csp
              ? (0, n.jsxs)(I.X, {
                  children: [
                    (0, n.jsx)(I.X.Header, {
                      title: v
                        ? (0, n.jsx)("h2", {
                            children: (0, n.jsx)(p.A, {
                              id: "settings.chatGpt.security.developer.title",
                              defaultMessage: "Developer",
                            }),
                          })
                        : (0, n.jsx)(p.A, {
                            id: "settings.chatGpt.security.apps.title",
                            defaultMessage: "App security",
                          }),
                      size: v ? "overview" : void 0,
                      subtitle: v
                        ? (0, n.jsx)(p.A, {
                            id: "settings.chatGpt.security.developer.description",
                            defaultMessage: "Manage security settings for developer features",
                          })
                        : void 0,
                    }),
                    (0, n.jsx)(I.X.Content, {
                      children: (0, n.jsx)(S.t, {
                        variant: v ? "overview" : void 0,
                        children: (0, n.jsx)(M.ek, {
                          entry: w,
                          children: (0, n.jsx)(B.ic, {
                            id: "developer-mode",
                            label: (0, n.jsx)(M.Ct, { title: w.title }),
                            description: v
                              ? (0, n.jsx)(p.A, { ...tn.overview, values: ta })
                              : (0, n.jsx)(p.A, { ...tn.legacy, values: ta }),
                            control: (e) =>
                              (0, n.jsx)(eh.l, {
                                ...e,
                                checked: A?.connectorEnforceCspInDevMode === !0,
                                disabled: null == A || C.isPending,
                                onChange: (e) => C.mutate({ feature: "connector_enforce_csp_in_dev_mode", value: e }),
                              }),
                          }),
                        }),
                      }),
                    }),
                  ],
                })
              : null),
            (m[18] = w),
            (m[19] = v),
            (m[20] = A),
            (m[21] = C),
            (m[22] = j.csp),
            (m[23] = u))
          : (u = m[23]),
        m[24] !== G || m[25] !== v || m[26] !== x
          ? ((g = null == x && null != G ? (0, n.jsx)(S.t, { variant: v ? "overview" : void 0, children: G }) : null),
            (m[24] = G),
            (m[25] = v),
            (m[26] = x),
            (m[27] = g))
          : (g = m[27]))
      let E = N ? null : P
      return (
        m[28] !== E || m[29] !== c || m[30] !== u || m[31] !== g
          ? ((h = (0, n.jsxs)(n.Fragment, { children: [c, u, g, E] })),
            (m[28] = E),
            (m[29] = c),
            (m[30] = u),
            (m[31] = g),
            (m[32] = h))
          : (h = m[32]),
        h
      )
    }
    var tr = s("EQRv"),
      to = s("tzt8"),
      tl = s("AzPI")
    function tc(e, t, s) {
      return {
        queryKey: (0, eu.om)(e, t, s),
        queryFn: ({ signal: n }) =>
          eu.IN.safeGet("/client_applications/{client_id}/permissions", {
            ...(0, eu.cQ)(e, s),
            expectedErrorStatuses: [404, 409],
            parameters: { path: { client_id: t } },
            signal: n,
          }),
        staleTime: E.D.ONE_MINUTE,
        retry: !1,
      }
    }
    let td = new Set(["openid", "profile", "email"]),
      tu = new Set([
        "chatgpt.tokens.use.obo",
        "chatgpt.tokens.use.direct",
        "chatpass.enable.request",
        "chatpass.enable.request.direct",
      ])
    function tp(e) {
      return e?.type === "user_grant" || e?.type === "workspace_grant"
    }
    function tg(e) {
      let t = e.scopes?.some((e) => td.has(e)) ?? !1,
        { isIdentityOnly: s, hasChatPass: n, planGrant: a, adsGrant: i, showAppDisconnect: r } = th(e, t)
      return (r && !s && tp(e.disconnect_target)) || (n && tp(a?.disconnect_target)) || tp(i?.disconnect_target)
    }
    function th(e, t) {
      let s = t && !!e.scopes?.every((e) => td.has(e) || "offline_access" === e),
        n = e.scopes?.some((e) => tu.has(e)) ?? !1,
        a = ["ads.admin.all.read", "ads.admin.all.write"].filter((t) => e.scopes?.includes(t)),
        i = e.resource_grants?.find(({ resource: e }) => "chatgpt_plan" === e),
        r = e.resource_grants?.find(({ resource: e }) => "ads" === e),
        o = e.disconnect_target,
        l =
          o?.type === "workspace_grant" &&
          !e.resource_grants?.some(
            ({ disconnect_target: e }) =>
              "workspace_grant" === e.type &&
              e.workspace_id === o.workspace_id &&
              e.authorization_transaction_id === o.authorization_transaction_id,
          )
      return {
        isIdentityOnly: s,
        hasChatPass: n,
        adsPermissions: a,
        planGrant: i,
        adsGrant: r,
        showAppDisconnect: !e.resource_grants?.length || l,
      }
    }
    var tm = s("HDjn"),
      tf = s("cQed"),
      ty = s("on57"),
      tx = s("GK7D"),
      tv = s("okCa"),
      tb = s("PkPj"),
      t_ = s("BrP7"),
      tj = s("WXto"),
      tA = s("gPv1"),
      tw = s("yGJW")
    function tk(e) {
      let t,
        s,
        i,
        c,
        d,
        g,
        h,
        m,
        f,
        y,
        x,
        v,
        b,
        _,
        j,
        A,
        w,
        k,
        C,
        M = (0, a.c)(80),
        {
          app: I,
          accountId: P,
          userId: N,
          isIdentityOnly: S,
          resourceGrant: G,
          successFocusRef: E,
          workspaceName: T,
          isPersonalWorkspace: R,
          onDisconnected: D,
          onDisconnectingChange: O,
        } = e,
        L = (0, eH.A)(),
        F = (0, u.useRef)(null),
        z = (0, r.jE)(),
        K = G?.disconnect_target ?? I.disconnect_target,
        [B, W] = (0, u.useState)(null)
      ;(M[0] !== P || M[1] !== N
        ? ((t = (0, eu.dI)(P, { requestUserId: N })), (M[0] = P), (M[1] = N), (M[2] = t))
        : (t = M[2]),
        M[3] !== t.linkedApps
          ? (({ staleTime: i, ...s } = t.linkedApps), (M[3] = t.linkedApps), (M[4] = s), (M[5] = i))
          : ((s = M[4]), (i = M[5])))
      let Q = s.enabled && S
      ;(M[6] !== s || M[7] !== i || M[8] !== Q
        ? ((c = { ...s, staleTime: i, enabled: Q, refetchOnMount: "always" }),
          (M[6] = s),
          (M[7] = i),
          (M[8] = Q),
          (M[9] = c))
        : (c = M[9]),
        (0, o.I)(c),
        M[10] !== s.queryKey
          ? ((d = { queryKey: s.queryKey, exact: !0 }), (M[10] = s.queryKey), (M[11] = d))
          : (d = M[11]))
      let $ = d
      ;(M[12] !== P || M[13] !== I.id || M[14] !== N
        ? ((g = (0, eu.om)(P, I.id, N)), (M[12] = P), (M[13] = I.id), (M[14] = N), (M[15] = g))
        : (g = M[15]),
        M[16] !== g ? ((h = { queryKey: g, exact: !0 }), (M[16] = g), (M[17] = h)) : (h = M[17]))
      let Y = h
      ;(M[18] !== P || M[19] !== I.id || M[20] !== N
        ? ((m = (e) =>
            eu.IN.safePost("/client_applications/{client_id}/permissions/revoke", {
              ...(0, eu.cQ)(P, N),
              expectedErrorStatuses: [404, 409],
              parameters: { path: { client_id: I.id } },
              requestBody: { target: e },
            })),
          (M[18] = P),
          (M[19] = I.id),
          (M[20] = N),
          (M[21] = m))
        : (m = M[21]),
        M[22] !== $ || M[23] !== D || M[24] !== O || M[25] !== Y || M[26] !== z || M[27] !== G
          ? ((f = async () => {
              ;(await z.cancelQueries($), z.removeQueries(Y), W(null), null == G && D(), O(!1), z.invalidateQueries($))
            }),
            (M[22] = $),
            (M[23] = D),
            (M[24] = O),
            (M[25] = Y),
            (M[26] = z),
            (M[27] = G),
            (M[28] = f))
          : (f = M[28]),
        M[29] !== $ || M[30] !== z
          ? ((y = async (e) => {
              q.FetchError.hasStatus(e, 409) && (await z.cancelQueries($), await z.invalidateQueries($))
            }),
            (M[29] = $),
            (M[30] = z),
            (M[31] = y))
          : (y = M[31]),
        M[32] !== m || M[33] !== f || M[34] !== y
          ? ((x = { mutationFn: m, retry: !1, onSuccess: f, onError: y }),
            (M[32] = m),
            (M[33] = f),
            (M[34] = y),
            (M[35] = x))
          : (x = M[35]))
      let Z = (0, l.n)(x)
      M[36] !== Z.error ? ((v = q.FetchError.hasStatus(Z.error, 409)), (M[36] = Z.error), (M[37] = v)) : (v = M[37])
      let X = v
      M[38] !== K ? ((b = tp(K)), (M[38] = K), (M[39] = b)) : (b = M[39])
      let V = b
      if ((!V || S) && !(null != B && (Z.isPending || Z.isError))) return (null != B && W(null), null)
      if (G?.resource === "chatgpt_plan" && R) {
        let e
        ;(M[40] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(p.A, {
              id: "settings.chatGpt.security.linkedApps.resource.plan.personalConfirmTitle",
              defaultMessage: "Remove ChatGPT plan access from your personal workspace?",
            })),
            (M[40] = e))
          : (e = M[40]),
          (_ = e))
      } else if (G?.resource === "chatgpt_plan" && T) {
        let e
        ;(M[41] !== T
          ? ((e = (0, n.jsx)(p.A, {
              id: "settings.chatGpt.security.linkedApps.resource.plan.workspaceConfirmTitle",
              defaultMessage: "Remove ChatGPT plan access from {workspaceName}?",
              values: { workspaceName: T },
            })),
            (M[41] = T),
            (M[42] = e))
          : (e = M[42]),
          (_ = e))
      } else if (G?.resource === "chatgpt_plan") {
        let e
        ;(M[43] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(p.A, {
              id: "settings.chatGpt.security.linkedApps.resource.plan.confirmTitle",
              defaultMessage: "Remove ChatGPT plan access from this workspace?",
            })),
            (M[43] = e))
          : (e = M[43]),
          (_ = e))
      } else if (G?.resource === "ads") {
        let e
        ;(M[44] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(p.A, {
              id: "settings.chatGpt.security.linkedApps.resource.ads.confirmTitle",
              defaultMessage: "Remove Ads Manager access?",
            })),
            (M[44] = e))
          : (e = M[44]),
          (_ = e))
      } else if (B?.type === "workspace_grant") {
        let e
        ;(M[45] !== I.name
          ? ((e = (0, n.jsx)(p.A, {
              id: "settings.chatGpt.security.linkedApps.connection.workspaceConfirmTitle",
              defaultMessage: "Disconnect {name} from this workspace?",
              values: { name: I.name },
            })),
            (M[45] = I.name),
            (M[46] = e))
          : (e = M[46]),
          (_ = e))
      } else {
        let e
        ;(M[47] !== I.name
          ? ((e = (0, n.jsx)(p.A, {
              id: "settings.chatGpt.security.linkedApps.connection.confirmTitle",
              defaultMessage: "Disconnect {name}?",
              values: { name: I.name },
            })),
            (M[47] = I.name),
            (M[48] = e))
          : (e = M[48]),
          (_ = e))
      }
      if (X) {
        let e
        ;(M[49] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(p.A, {
              id: "settings.chatGpt.security.linkedApps.connection.reviewConnection",
              defaultMessage: "Review connection",
            })),
            (M[49] = e))
          : (e = M[49]),
          (j = e))
      } else if (null != G) {
        let e
        ;(M[50] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(p.A, {
              id: "settings.chatGpt.security.linkedApps.resource.removeAccess",
              defaultMessage: "Remove access",
            })),
            (M[50] = e))
          : (e = M[50]),
          (j = e))
      } else {
        let e
        ;(M[51] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(p.A, {
              id: "settings.chatGpt.security.linkedApps.connection.confirm",
              defaultMessage: "Disconnect",
            })),
            (M[51] = e))
          : (e = M[51]),
          (j = e))
      }
      if (G?.resource === "chatgpt_plan") {
        let e
        ;(M[52] !== I.name
          ? ((e = (0, n.jsx)(p.A, {
              id: "settings.chatGpt.security.linkedApps.resource.plan.confirmDescription",
              defaultMessage:
                "{name} will no longer be able to use your ChatGPT plan in this workspace. Its other access will stay connected.",
              values: { name: I.name },
            })),
            (M[52] = I.name),
            (M[53] = e))
          : (e = M[53]),
          (A = e))
      } else if (G?.resource === "ads") {
        let e
        ;(M[54] !== I.name
          ? ((e = (0, n.jsx)(p.A, {
              id: "settings.chatGpt.security.linkedApps.resource.ads.confirmDescription",
              defaultMessage:
                "{name} will no longer be able to view or manage your Ads Manager data. Its other access will stay connected.",
              values: { name: I.name },
            })),
            (M[54] = I.name),
            (M[55] = e))
          : (e = M[55]),
          (A = e))
      } else if (B?.type === "workspace_grant") {
        let e
        ;(M[56] !== I.name
          ? ((e = (0, n.jsx)(p.A, {
              id: "settings.chatGpt.security.linkedApps.connection.workspaceConfirmDescription.v2",
              defaultMessage:
                "{name} will lose access to this workspace. Connections in your other workspaces will stay active. {name} may retain information you\u2019ve already shared.",
              values: { name: I.name },
            })),
            (M[56] = I.name),
            (M[57] = e))
          : (e = M[57]),
          (A = e))
      } else {
        let e
        ;(M[58] !== I.name
          ? ((e = (0, n.jsx)(p.A, {
              id: "settings.chatGpt.security.linkedApps.connection.disconnectConfirmDescription",
              defaultMessage:
                "This removes your login connection to {name}. It may still keep information you\u2019ve already shared.",
              values: { name: I.name },
            })),
            (M[58] = I.name),
            (M[59] = e))
          : (e = M[59]),
          (A = e))
      }
      return (
        M[60] !== I || M[61] !== Z || M[62] !== V || M[63] !== L || M[64] !== G || M[65] !== K
          ? ((w =
              null != G
                ? (0, n.jsx)(U.$, {
                    ref: F,
                    type: "button",
                    color: "dangerOutline",
                    size: "toolbar",
                    disabled: Z.isSuccess,
                    "aria-label":
                      "chatgpt_plan" === G.resource
                        ? L.formatMessage({
                            id: "settings.chatGpt.security.linkedApps.resource.plan.removeAccess",
                            defaultMessage: "Remove ChatGPT plan access",
                          })
                        : L.formatMessage({
                            id: "settings.chatGpt.security.linkedApps.resource.ads.removeAccess",
                            defaultMessage: "Remove Ads Manager access",
                          }),
                    onClick: () => {
                      ;(Z.reset(), V && W({ ...K }))
                    },
                    children: (0, n.jsx)(p.A, {
                      id: "settings.chatGpt.security.linkedApps.resource.removeAccess",
                      defaultMessage: "Remove access",
                    }),
                  })
                : (0, n.jsx)(tC, {
                    app: I,
                    onDisconnect: () => {
                      V && null != K && (Z.reset(), W({ ...K }))
                    },
                  })),
            (M[60] = I),
            (M[61] = Z),
            (M[62] = V),
            (M[63] = L),
            (M[64] = G),
            (M[65] = K),
            (M[66] = w))
          : (w = M[66]),
        M[67] !== A ||
        M[68] !== j ||
        M[69] !== B ||
        M[70] !== _ ||
        M[71] !== Z ||
        M[72] !== X ||
        M[73] !== O ||
        M[74] !== G ||
        M[75] !== E
          ? ((k =
              null != B
                ? (0, n.jsx)(H.i$, {
                    title: null != G ? (0, n.jsx)("span", { className: "block pe-8", children: _ }) : _,
                    confirmLabel: j,
                    onConfirm: () => {
                      if (X) {
                        ;(W(null), O(!1))
                        return
                      }
                      ;(O(!0, null != G), Z.mutate(B))
                    },
                    onClose: () => {
                      ;(W(null), O(!1))
                    },
                    onCloseAutoFocus:
                      null != G
                        ? (e) => {
                            e.preventDefault()
                            let t = F.current
                            t?.isConnected && !t.disabled ? t.focus() : E?.current?.focus()
                          }
                        : void 0,
                    isPending: Z.isPending,
                    isError: Z.isError,
                    informational: X,
                    errorMessage: X
                      ? (0, n.jsx)(p.A, {
                          id: "settings.chatGpt.security.linkedApps.connection.changed",
                          defaultMessage:
                            "This connection changed. Review its current access before disconnecting again",
                        })
                      : void 0,
                    children: A,
                  })
                : null),
            (M[67] = A),
            (M[68] = j),
            (M[69] = B),
            (M[70] = _),
            (M[71] = Z),
            (M[72] = X),
            (M[73] = O),
            (M[74] = G),
            (M[75] = E),
            (M[76] = k))
          : (k = M[76]),
        M[77] !== w || M[78] !== k
          ? ((C = (0, n.jsxs)(n.Fragment, { children: [w, k] })), (M[77] = w), (M[78] = k), (M[79] = C))
          : (C = M[79]),
        C
      )
    }
    function tC(e) {
      let t,
        s,
        i,
        r,
        o,
        l,
        c = (0, a.c)(12),
        { app: d, onDisconnect: u } = e
      return (
        c[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, n.jsx)(I.X.Header, {
              title: (0, n.jsx)(p.A, {
                id: "settings.chatGpt.security.linkedApps.connection.title",
                defaultMessage: "Manage login connection",
              }),
            })),
            (c[0] = t))
          : (t = c[0]),
        c[1] !== d.disconnect_target?.type || c[2] !== d.name
          ? ((s =
              d.disconnect_target?.type === "workspace_grant"
                ? (0, n.jsx)(p.A, {
                    id: "settings.chatGpt.security.linkedApps.connection.workspaceDisconnectLabel",
                    defaultMessage: "Disconnect {name} from this workspace",
                    values: { name: d.name },
                  })
                : (0, n.jsx)(p.A, {
                    id: "settings.chatGpt.security.linkedApps.connection.disconnectLabel",
                    defaultMessage: "Disconnect {name}",
                    values: { name: d.name },
                  })),
            (i =
              d.disconnect_target?.type === "workspace_grant"
                ? (0, n.jsx)(p.A, {
                    id: "settings.chatGpt.security.linkedApps.connection.workspaceDescription.v2",
                    defaultMessage:
                      "{name} will lose access to this workspace. Connections in your other workspaces will stay active.",
                    values: { name: d.name },
                  })
                : (0, n.jsx)(p.A, {
                    id: "settings.chatGpt.security.linkedApps.connection.disconnectDescription",
                    defaultMessage: "This removes your login connection to {name}",
                    values: { name: d.name },
                  })),
            (c[1] = d.disconnect_target?.type),
            (c[2] = d.name),
            (c[3] = s),
            (c[4] = i))
          : ((s = c[3]), (i = c[4])),
        c[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, n.jsx)(p.A, {
              id: "settings.chatGpt.security.linkedApps.connection.disconnect",
              defaultMessage: "Disconnect",
            })),
            (c[5] = r))
          : (r = c[5]),
        c[6] !== u
          ? ((o = (0, n.jsx)(U.$, { color: "danger", size: "toolbar", onClick: u, children: r })),
            (c[6] = u),
            (c[7] = o))
          : (o = c[7]),
        c[8] !== s || c[9] !== i || c[10] !== o
          ? ((l = (0, n.jsxs)(I.X, {
              children: [
                t,
                (0, n.jsx)(I.X.Content, {
                  children: (0, n.jsx)(S.t, {
                    children: (0, n.jsx)(B.ic, {
                      className: "max-sm:flex-col max-sm:items-stretch",
                      label: s,
                      description: i,
                      control: o,
                    }),
                  }),
                }),
              ],
            })),
            (c[8] = s),
            (c[9] = i),
            (c[10] = o),
            (c[11] = l))
          : (l = c[11]),
        l
      )
    }
    var tM = s("SJoA"),
      tI = s("tKuF"),
      tP = s("hOO0"),
      tN = s("u2dk"),
      tS = s("HUHI"),
      tG = s("FpcZ"),
      tE = s("FvYa"),
      tT = s("fUne"),
      tR = s("mUDD"),
      tD = s("WzdM"),
      tO = s("kK7d"),
      tL = s("a6Zv")
    function tq(e) {
      let t,
        s = (0, a.c)(3),
        i = (0, d.Ul)(m.o8)
      return (
        s[0] !== e || s[1] !== i
          ? ((t = null == i ? null : (0, n.jsx)(tU, { ...e, userId: i }, JSON.stringify([e.accountId, i]))),
            (s[0] = e),
            (s[1] = i),
            (s[2] = t))
          : (t = s[2]),
        t
      )
    }
    function tU(e) {
      let t,
        s,
        i,
        d,
        g,
        h,
        m,
        f,
        y,
        x,
        v,
        b,
        j,
        w,
        C,
        M,
        P,
        N,
        G,
        T,
        R,
        D,
        O,
        L,
        F,
        z,
        K,
        W = (0, a.c)(80),
        { app: H, accountId: Q, groupTitle: $, userId: Y } = e,
        Z = (0, eH.A)(),
        X = (0, r.jE)(),
        { data: V, isLoading: J } = (0, _.YL)(),
        [ee, et] = (0, u.useState)(!1)
      W[0] !== Q || W[1] !== H.id || W[2] !== Y
        ? ((t = tc(Q, H.id, Y)), (W[0] = Q), (W[1] = H.id), (W[2] = Y), (W[3] = t))
        : (t = W[3])
      let es = t
      ;(W[4] !== Q || W[5] !== H.id || W[6] !== Y
        ? ((s = (e) =>
            eu.IN.safePost("/client_applications/{client_id}/permissions/revoke", {
              ...(0, eu.cQ)(Q, Y),
              expectedErrorStatuses: [404, 409],
              parameters: { path: { client_id: H.id } },
              requestBody: { target: e },
            })),
          (W[4] = Q),
          (W[5] = H.id),
          (W[6] = Y),
          (W[7] = s))
        : (s = W[7]),
        W[8] !== es || W[9] !== X
          ? ((i = () => X.cancelQueries({ queryKey: es.queryKey, exact: !0 })),
            (d = async (e, t) => {
              ;(await X.cancelQueries({ queryKey: es.queryKey, exact: !0 }),
                X.setQueryData(es.queryKey, e),
                ("plugins" === t.type || 0 === e.connector_ids.length) && et(!1))
            }),
            (g = async (e) => {
              q.FetchError.hasStatus(e, 409) &&
                (await X.cancelQueries({ queryKey: es.queryKey, exact: !0 }),
                await X.fetchQuery({ ...es, staleTime: 0 }).catch(tz))
            }),
            (W[8] = es),
            (W[9] = X),
            (W[10] = i),
            (W[11] = d),
            (W[12] = g))
          : ((i = W[10]), (d = W[11]), (g = W[12])),
        W[13] !== s || W[14] !== i || W[15] !== d || W[16] !== g
          ? ((h = { mutationFn: s, retry: !1, onMutate: i, onSuccess: d, onError: g }),
            (W[13] = s),
            (W[14] = i),
            (W[15] = d),
            (W[16] = g),
            (W[17] = h))
          : (h = W[17]))
      let { mutate: en, isPending: ea, error: ei, variables: er, reset: eo } = (0, l.n)(h),
        el = !ea
      W[18] !== es || W[19] !== el
        ? ((m = { ...es, staleTime: E.D.ONE_MINUTE, enabled: el, refetchOnMount: "always" }),
          (W[18] = es),
          (W[19] = el),
          (W[20] = m))
        : (m = W[20])
      let { data: ec, error: ed, isFetching: ep, refetch: eg } = (0, o.I)(m)
      W[21] !== ec?.connector_ids
        ? ((f = ec?.connector_ids ?? []), (W[21] = ec?.connector_ids), (W[22] = f))
        : (f = W[22])
      let eh = V?.id === Q
      W[23] !== Q || W[24] !== eh || W[25] !== f
        ? ((y = (0, tG.getHostedAppsContentQueriesOptions)({
            accountId: Q,
            appIds: f,
            enabled: eh,
            productContext: "chatgpt",
          })),
          (W[23] = Q),
          (W[24] = eh),
          (W[25] = f),
          (W[26] = y))
        : (y = W[26])
      let { data: em, isPending: ef, isFetching: ey } = (0, c.E)(y),
        ex = ec?.connector_ids.map((e) =>
          em?.find((t) => {
            let { id: s } = t
            return (0, tP.$)(s) === (0, tP.$)(e)
          }),
        ),
        ev =
          ec?.connector_ids.map((e, t) => ({
            queryKey: ["chatgpt-security", Q, "connector-metadata", e, Y],
            queryFn: (t) => {
              let { signal: s } = t,
                n = (0, eu.cQ)(Q, Y)
              return tO.CodexRequest.safeGet("/aip/connectors/{connector_id}", {
                ...n,
                surface: "settings",
                additionalHeaders: { ...(0, tD.Ac)("chatgpt"), ...n.additionalHeaders },
                expectedErrorStatuses: [404],
                parameters: { path: { connector_id: e }, query: { include_actions: !1 } },
                signal: s,
              })
            },
            enabled: V?.id === Q && !ef && ex?.[t] == null,
            staleTime: E.D.FIVE_MINUTES,
            retry: !1,
          })) ?? []
      W[27] !== ev ? ((x = { queries: ev }), (W[27] = ev), (W[28] = x)) : (x = W[28])
      let eb = (0, c.E)(x),
        e_ = ec?.connector_ids.map((e, t) => {
          let s = ex?.[t] ?? eb[t]?.data,
            a = eb[t]?.data,
            i = ex?.[t]?.icon_url ?? a?.icon_assets?.["256_square"] ?? a?.logo_url,
            r = ex?.[t]?.icon_dark_url ?? a?.icon_dark_assets?.["256_square"] ?? a?.logo_url_dark
          return {
            id: e,
            name: s?.name,
            logoUrl: i,
            logoDarkUrl: r,
            isNameLoading: s?.name == null && (J || ey || eb[t]?.isFetching === !0),
            isLogoMetadataLoading: !i?.trim() && !r?.trim() && (J || ey || eb[t]?.isFetching === !0),
            icon: (0, n.jsx)("span", {
              className:
                "flex size-8 shrink-0 items-center justify-center rounded-lg border border-default select-none",
              "aria-hidden": !0,
              children: (0, n.jsx)(tE.R, {
                alt: "",
                knownAppId: e,
                logoUrl: t$(i),
                logoDarkUrl: t$(r),
                size: 20,
                fallback: (0, n.jsx)(A.HUG, {}),
              }),
            }),
          }
        }),
        ej = e_?.slice(0, 3) ?? [],
        eA = ea || ep || null != ed
      W[29] !== ep || W[30] !== ea || W[31] !== ed || W[32] !== eg
        ? ((v =
            null == ed
              ? null
              : (0, n.jsxs)("div", {
                  role: "alert",
                  className: "flex flex-col items-start gap-3 text-sm text-secondary",
                  children: [
                    q.FetchError.hasStatus(ed, 404)
                      ? (0, n.jsx)(p.A, {
                          id: "settings.chatGpt.security.linkedApps.connectedApps.unavailable",
                          defaultMessage: "Connected app access is unavailable",
                        })
                      : (0, n.jsx)(p.A, {
                          id: "settings.chatGpt.security.linkedApps.connectedApps.loadError",
                          defaultMessage: "Couldn\u2019t load connected app access. Please try again",
                        }),
                    (0, n.jsx)(U.$, {
                      color: "secondary",
                      size: "toolbar",
                      disabled: ea || ep,
                      loading: ep,
                      onClick: () => void eg(),
                      children: (0, n.jsx)(p.A, {
                        id: "settings.chatGpt.security.linkedApps.connectedApps.retry",
                        defaultMessage: "Retry",
                      }),
                    }),
                  ],
                })),
          (W[29] = ep),
          (W[30] = ea),
          (W[31] = ed),
          (W[32] = eg),
          (W[33] = v))
        : (v = W[33])
      let ew = v
      if (ec?.connector_ids.length === 0 && null == ed) return null
      W[34] !== ew || W[35] !== ec
        ? ((b =
            ew ??
            (null == ec
              ? (0, n.jsxs)("span", {
                  role: "status",
                  className: "flex items-center gap-2",
                  children: [
                    (0, n.jsx)(k.y, {}),
                    (0, n.jsx)(p.A, {
                      id: "settings.chatGpt.security.linkedApps.connectedApps.loading",
                      defaultMessage: "Loading connected app access\u2026",
                    }),
                  ],
                })
              : null)),
          (W[34] = ew),
          (W[35] = ec),
          (W[36] = b))
        : (b = W[36])
      let ek = eA || null == ec
      ;(W[37] !== eo
        ? ((j = () => {
            ;(eo(), et(!0))
          }),
          (W[37] = eo),
          (W[38] = j))
        : (j = W[38]),
        W[39] === Symbol.for("react.memo_cache_sentinel")
          ? ((w = (0, n.jsx)(p.A, {
              id: "settings.chatGpt.security.linkedApps.connectedApps.manage",
              defaultMessage: "Manage",
            })),
            (W[39] = w))
          : (w = W[39]),
        W[40] !== ek || W[41] !== j
          ? ((C = (0, n.jsx)(U.$, { color: "secondary", size: "toolbar", disabled: ek, onClick: j, children: w })),
            (W[40] = ek),
            (W[41] = j),
            (W[42] = C))
          : (C = W[42]))
      let eC = (0, n.jsx)(tY, {
          app: H,
          description: b,
          control: (0, n.jsxs)(n.Fragment, {
            children: [(0, n.jsx)(tK, { previewConnectors: ej }, JSON.stringify([Q, ...ej.map(tF)])), C],
          }),
        }),
        eM =
          null == $
            ? eC
            : (0, n.jsxs)(I.X, {
                children: [
                  (0, n.jsx)(I.X.Header, { title: $ }),
                  (0, n.jsx)(I.X.Content, { children: (0, n.jsx)(S.t, { children: eC }) }),
                ],
              }),
        eI = tT.lG
      ;(W[43] === Symbol.for("react.memo_cache_sentinel")
        ? ((M = { "aria-describedby": void 0 }), (W[43] = M))
        : (M = W[43]),
        W[44] !== ea
          ? ((P = (e) => {
              ea || et(e)
            }),
            (W[44] = ea),
            (W[45] = P))
          : (P = W[45]))
      let eP = tR.R4
      ;(W[46] !== eA || W[47] !== en || W[48] !== ec
        ? ((N = (e) => {
            ;(e.preventDefault(), eA || null == ec || en({ type: "plugins" }))
          }),
          (W[46] = eA),
          (W[47] = en),
          (W[48] = ec),
          (W[49] = N))
        : (N = W[49]),
        W[50] === Symbol.for("react.memo_cache_sentinel")
          ? ((G = (0, n.jsx)(tR.OO, {
              children: (0, n.jsx)(tR.c7, {
                title: (0, n.jsx)(tT.L3, {
                  className: "select-none",
                  children: (0, n.jsx)(p.A, {
                    id: "settings.chatGpt.security.linkedApps.connectedApps.manageTitle",
                    defaultMessage: "Connected Apps",
                  }),
                }),
              }),
            })),
            (W[50] = G))
          : (G = W[50]))
      let eN = tR.OO
      W[51] !== ei
        ? ((T =
            null != ei
              ? (0, n.jsx)("p", {
                  role: "alert",
                  className: "text-sm text-danger",
                  children: q.FetchError.hasStatus(ei, 409)
                    ? (0, n.jsx)(p.A, {
                        id: "settings.chatGpt.security.linkedApps.connectedApps.conflict",
                        defaultMessage: "Connected app access changed. Review the current access and try again",
                      })
                    : (0, n.jsx)(p.A, {
                        id: "settings.chatGpt.security.linkedApps.connectedApps.removeError",
                        defaultMessage: "Couldn\u2019t remove access. Please try again",
                      }),
                })
              : null),
          (W[51] = ei),
          (W[52] = T))
        : (T = W[52])
      let eS = S.t,
        eG = e_?.map((e) => {
          let { id: t, name: s, isNameLoading: a, icon: i } = e
          return (0, n.jsx)(
            B.ic,
            {
              className: "max-sm:flex-col max-sm:items-stretch",
              icon: i,
              label: (0, n.jsx)("span", {
                className: "break-words",
                children: a
                  ? (0, n.jsxs)("span", {
                      role: "status",
                      className: "flex items-center gap-2",
                      children: [
                        (0, n.jsx)(k.y, {}),
                        (0, n.jsx)(p.A, {
                          id: "settings.chatGpt.security.linkedApps.connectedApps.loadingName",
                          defaultMessage: "Loading app\u2026",
                        }),
                      ],
                    })
                  : (s ??
                    (0, n.jsx)(p.A, {
                      id: "settings.chatGpt.security.linkedApps.connectedApps.nameUnavailable",
                      defaultMessage: "App name unavailable",
                    })),
              }),
              control: (0, n.jsx)(U.$, {
                type: "button",
                color: "ghost",
                size: "icon",
                disabled: eA || a,
                loading: ea && er?.type === "connector" && er.connector_id === t,
                "aria-label":
                  null == s
                    ? Z.formatMessage({
                        id: "settings.chatGpt.security.linkedApps.connectedApps.removeUnavailableLabel",
                        defaultMessage: "Remove access to this app",
                      })
                    : Z.formatMessage(
                        {
                          id: "settings.chatGpt.security.linkedApps.connectedApps.removeLabel",
                          defaultMessage: "Remove access to {name}",
                        },
                        { name: s },
                      ),
                onClick: () => {
                  eA || a || en({ type: "connector", connector_id: t })
                },
                children: ea && er?.type === "connector" && er.connector_id === t ? null : (0, n.jsx)(A.cSG, {}),
              }),
            },
            t,
          )
        })
      ;(W[53] !== eS || W[54] !== eG
        ? ((R = (0, n.jsx)(eS, { children: eG })), (W[53] = eS), (W[54] = eG), (W[55] = R))
        : (R = W[55]),
        W[56] !== eN || W[57] !== ew || W[58] !== T || W[59] !== R
          ? ((D = (0, n.jsxs)(eN, { children: [ew, T, R] })),
            (W[56] = eN),
            (W[57] = ew),
            (W[58] = T),
            (W[59] = R),
            (W[60] = D))
          : (D = W[60]))
      let eE = eA || null == ec,
        eT = ea && er?.type === "plugins"
      return (
        W[61] === Symbol.for("react.memo_cache_sentinel")
          ? ((O = (0, n.jsx)(p.A, {
              id: "settings.chatGpt.security.linkedApps.connectedApps.removeAll",
              defaultMessage: "Remove all access",
            })),
            (W[61] = O))
          : (O = W[61]),
        W[62] !== eE || W[63] !== eT
          ? ((L = (0, n.jsx)(tR.OO, {
              children: (0, n.jsx)(tR.Es, {
                expandSingleButton: !1,
                children: (0, n.jsx)(U.$, { type: "submit", color: "danger", disabled: eE, loading: eT, children: O }),
              }),
            })),
            (W[62] = eE),
            (W[63] = eT),
            (W[64] = L))
          : (L = W[64]),
        W[65] !== eP || W[66] !== N || W[67] !== G || W[68] !== D || W[69] !== L
          ? ((F = (0, n.jsxs)(eP, { as: "form", size: "viewport", onSubmit: N, children: [G, D, L] })),
            (W[65] = eP),
            (W[66] = N),
            (W[67] = G),
            (W[68] = D),
            (W[69] = L),
            (W[70] = F))
          : (F = W[70]),
        W[71] !== eI || W[72] !== ee || W[73] !== M || W[74] !== P || W[75] !== F
          ? ((z = (0, n.jsx)(eI, { open: ee, contentProps: M, onOpenChange: P, children: F })),
            (W[71] = eI),
            (W[72] = ee),
            (W[73] = M),
            (W[74] = P),
            (W[75] = F),
            (W[76] = z))
          : (z = W[76]),
        W[77] !== eM || W[78] !== z
          ? ((K = (0, n.jsxs)(n.Fragment, { children: [eM, z] })), (W[77] = eM), (W[78] = z), (W[79] = K))
          : (K = W[79]),
        K
      )
    }
    function tF(e) {
      let { id: t, logoUrl: s, logoDarkUrl: n } = e
      return [t, s, n]
    }
    function tz() {}
    function tK(e) {
      let t,
        s = (0, a.c)(4),
        { previewConnectors: i } = e,
        r = !0 === (0, tL.Y)(),
        o = r ? "dark" : "light"
      return (
        s[0] !== r || s[1] !== i || s[2] !== o
          ? ((t = (0, n.jsx)(tB, { previewConnectors: i, isDarkTheme: r }, o)),
            (s[0] = r),
            (s[1] = i),
            (s[2] = o),
            (s[3] = t))
          : (t = s[3]),
        t
      )
    }
    function tB(e) {
      let t,
        s,
        i,
        r,
        o,
        l = (0, a.c)(10),
        { previewConnectors: d, isDarkTheme: p } = e,
        g = (0, eH.A)()
      l[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = {}), (l[0] = t)) : (t = l[0])
      let [h, m] = (0, u.useState)(t)
      l[1] !== p
        ? ((s = (e) => {
            let { id: t, icon: s, isLogoMetadataLoading: n, logoUrl: a, logoDarkUrl: i } = e,
              r = null != (0, tI.N6)(t, 20),
              o = p ? i?.trim() || a?.trim() : a?.trim() || i?.trim(),
              l = r ? null : (0, tN.kk)(o)
            return {
              id: t,
              icon: s,
              isLogoMetadataLoading: n && !r,
              logoRequest: l,
              directLogoUrl: r || null == o || null != l ? null : t$(o),
            }
          }),
          (l[1] = p),
          (l[2] = s))
        : (s = l[2])
      let f = d.map(s),
        y = (0, c.E)({ queries: f.flatMap(tQ) }),
        x = f.map((e, t) => ({
          ...e,
          imageUrl: null == e.logoRequest ? e.directLogoUrl : y[f.slice(0, t).filter(tH).length]?.data,
        })),
        v =
          x.some((e) => {
            let { id: t, isLogoMetadataLoading: s, imageUrl: n } = e
            return s || (null != n && h[t] !== n)
          }) || y.some(tW),
        b = v
          ? (0, n.jsx)("span", {
              role: "status",
              "aria-label": g.formatMessage({
                id: "settings.chatGpt.security.linkedApps.connectedApps.loadingLogos",
                defaultMessage: "Loading connected app logos",
              }),
              children: (0, n.jsx)(k.y, {}),
            })
          : null,
        _ = (0, ty.A)("flex items-center gap-2", v && "pointer-events-none absolute inset-0 opacity-0")
      l[3] === Symbol.for("react.memo_cache_sentinel")
        ? ((i = (e) => {
            let { id: t, icon: s, imageUrl: a } = e,
              i = () => {
                null != a && m((e) => ({ ...e, [t]: a }))
              }
            return (0, n.jsx)("span", { onLoadCapture: i, onErrorCapture: i, children: s }, t)
          }),
          (l[3] = i))
        : (i = l[3])
      let j = x.map(i)
      return (
        l[4] !== _ || l[5] !== j
          ? ((r = (0, n.jsx)("div", { className: _, "aria-hidden": !0, children: j })),
            (l[4] = _),
            (l[5] = j),
            (l[6] = r))
          : (r = l[6]),
        l[7] !== r || l[8] !== b
          ? ((o = (0, n.jsxs)("div", { className: "relative max-sm:hidden", children: [b, r] })),
            (l[7] = r),
            (l[8] = b),
            (l[9] = o))
          : (o = l[9]),
        o
      )
    }
    function tW(e) {
      let { isPending: t } = e
      return t
    }
    function tH(e) {
      let { logoRequest: t } = e
      return null != t
    }
    function tQ(e) {
      let { logoRequest: t } = e
      return null == t ? [] : [(0, tS.xd)(t)]
    }
    function t$(e) {
      let t = e?.trim()
      return t?.startsWith("/") ? new URL(t, "https://chatgpt.com").href : t
    }
    function tY(e) {
      let t,
        s,
        i,
        r = (0, a.c)(7),
        { app: o, description: l, control: c } = e
      return (
        r[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, n.jsx)(p.A, { ...(0, tf.sl)("chatgpt.plugins.invoke") })), (r[0] = t))
          : (t = r[0]),
        r[1] !== o || r[2] !== l
          ? ((s = l ?? (0, n.jsx)(p.A, { ...(0, tf.$Z)("chatgpt.plugins.invoke"), values: { appName: o.name } })),
            (r[1] = o),
            (r[2] = l),
            (r[3] = s))
          : (s = r[3]),
        r[4] !== c || r[5] !== s
          ? ((i = (0, n.jsx)(B.ic, {
              className: "max-sm:flex-col max-sm:items-stretch",
              label: t,
              description: s,
              control: c,
            })),
            (r[4] = c),
            (r[5] = s),
            (r[6] = i))
          : (i = r[6]),
        i
      )
    }
    let tZ = new Map(Object.entries(tf.hX)),
      tX = new Map(Object.entries(tf.N5)),
      tV = (0, n.jsx)(p.A, { ...ea.B4.linkedApps.title })
    function tJ(e) {
      let t,
        s,
        i = (0, a.c)(11),
        { app: r, onOpen: o } = e,
        l = (0, eH.A)()
      if (i[0] !== r.scopes || i[1] !== l) {
        let e = r.scopes ?? []
        if (((t = []), e.some(t1))) {
          let e
          ;(i[3] !== l ? ((e = l.formatMessage((0, tf.sl)("openid"))), (i[3] = l), (i[4] = e)) : (e = i[4]), t.push(e))
        }
        if (e.some(t0)) {
          let e
          ;(i[5] !== l
            ? ((e = l.formatMessage((0, tf.sl)("chatpass.enable.request"))), (i[5] = l), (i[6] = e))
            : (e = i[6]),
            t.push(e))
        }
        for (let s of ["ads.admin.all.read", "ads.admin.all.write"])
          e.includes(s) && t.push(l.formatMessage((0, tf.sl)(s)))
        ;((i[0] = r.scopes), (i[1] = l), (i[2] = t))
      } else t = i[2]
      let c = t.length > 0 ? t.join(" \xb7 ") : void 0
      return (
        i[7] !== r || i[8] !== o || i[9] !== c
          ? ((s = (0, n.jsx)(t2, { app: r, preview: !0, description: c, onOpen: o })),
            (i[7] = r),
            (i[8] = o),
            (i[9] = c),
            (i[10] = s))
          : (s = i[10]),
        s
      )
    }
    function t0(e) {
      return tu.has(e)
    }
    function t1(e) {
      return td.has(e)
    }
    function t2(e) {
      let t,
        s,
        r,
        o,
        l,
        c,
        d,
        u = (0, a.c)(22),
        { app: p, description: g, preview: h, onOpen: m } = e,
        f = void 0 !== h && h,
        y = f ? "preview" : "list"
      u[0] !== p || u[1] !== f || u[2] !== y
        ? ((t = (0, n.jsx)(tM.y, { app: p, size: y, borderless: f })), (u[0] = p), (u[1] = f), (u[2] = y), (u[3] = t))
        : (t = u[3])
      let x = f && "text-[13px] leading-[18.571429px] font-[510]"
      ;(u[4] !== x ? ((s = (0, ty.A)("block truncate select-text", x)), (u[4] = x), (u[5] = s)) : (s = u[5]),
        u[6] !== p.name || u[7] !== s
          ? ((r = (0, n.jsx)("span", { className: s, children: p.name })), (u[6] = p.name), (u[7] = s), (u[8] = r))
          : (r = u[8]),
        u[9] !== g || u[10] !== f
          ? ((o =
              null == g
                ? void 0
                : (0, n.jsx)("span", {
                    className: (0, ty.A)("block truncate select-text", f && "font-normal"),
                    children: g,
                  })),
            (u[9] = g),
            (u[10] = f),
            (u[11] = o))
          : (o = u[11]),
        u[12] !== m
          ? ((l = (e) => {
              let t = e.currentTarget.ownerDocument.getSelection()
              ;(0 !== e.detail &&
                t?.isCollapsed === !1 &&
                (e.currentTarget.contains(t.anchorNode) || e.currentTarget.contains(t.focusNode))) ||
                m()
            }),
            (u[12] = m),
            (u[13] = l))
          : (l = u[13]))
      let v = f ? "text-secondary" : void 0
      return (
        u[14] !== v ? ((c = (0, n.jsx)(j.I, { asset: i.R, className: v })), (u[14] = v), (u[15] = c)) : (c = u[15]),
        u[16] !== c || u[17] !== t || u[18] !== r || u[19] !== o || u[20] !== l
          ? ((d = (0, n.jsx)(B.kG, {
              edgeRounding: "surface",
              icon: t,
              label: r,
              description: o,
              onClick: l,
              trailing: c,
            })),
            (u[16] = c),
            (u[17] = t),
            (u[18] = r),
            (u[19] = o),
            (u[20] = l),
            (u[21] = d))
          : (d = u[21]),
        d
      )
    }
    function t3(e, t, s, n, a) {
      let i = new URLSearchParams(t.search)
      ;(null == n ? i.delete(s) : i.set(s, n),
        e(
          { pathname: t.pathname, search: i.toString(), hash: t.hash },
          { replace: !0, state: "client_id" === s ? (0, P.o3)(t.state, a) : t.state },
        ))
    }
    function t4(e) {
      let t,
        s,
        i,
        r,
        o,
        l = (0, a.c)(23),
        { accountId: c, onBack: p } = e,
        g = (0, d.Ul)(m.o8),
        f = (0, h.zy)(),
        x = (0, h.Zp)(),
        [v] = (0, h.ok)(),
        [b, _] = (0, u.useState)(g),
        [j, A] = (0, u.useState)(null)
      if (
        (null != g && g !== b && (_(g), null != b && v.has("client_id") && A(f.key)),
        l[0] !== c || l[1] !== f.key || l[2] !== f.state || l[3] !== v || l[4] !== j || l[5] !== g)
      ) {
        let e = (0, P.qV)(f.state)
        ;((t =
          v.has("client_id") && (j === f.key || (null != e && null != g && !(0, y.s)(e, { accountId: c, userId: g })))),
          (l[0] = c),
          (l[1] = f.key),
          (l[2] = f.state),
          (l[3] = v),
          (l[4] = j),
          (l[5] = g),
          (l[6] = t))
      } else t = l[6]
      let w = t
      if (
        (l[7] !== w || l[8] !== f || l[9] !== x
          ? ((s = () => {
              w && t3(x, f, "client_id", null)
            }),
            (i = [w, f, x]),
            (l[7] = w),
            (l[8] = f),
            (l[9] = x),
            (l[10] = s),
            (l[11] = i))
          : ((s = l[10]), (i = l[11])),
        (0, u.useLayoutEffect)(s, i),
        !g?.trim() || w)
      ) {
        let e, t
        return (
          l[12] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(M.ek, {
                entry: ea.B4.linkedApps,
                children: (0, n.jsx)(H.mK, { isError: !1, onRetry: t5 }),
              })),
              (l[12] = e))
            : (e = l[12]),
          l[13] !== p
            ? ((t = (0, n.jsx)(H.kU, { title: tV, onBack: p, children: e })), (l[13] = p), (l[14] = t))
            : (t = l[14]),
          t
        )
      }
      return (
        l[15] !== c || l[16] !== g
          ? ((r = JSON.stringify([c, g])), (l[15] = c), (l[16] = g), (l[17] = r))
          : (r = l[17]),
        l[18] !== c || l[19] !== p || l[20] !== r || l[21] !== g
          ? ((o = (0, n.jsx)(t6, { accountId: c, userId: g, onBack: p }, r)),
            (l[18] = c),
            (l[19] = p),
            (l[20] = r),
            (l[21] = g),
            (l[22] = o))
          : (o = l[22]),
        o
      )
    }
    function t5() {}
    function t6(e) {
      let t,
        s,
        i,
        c,
        g,
        f,
        y,
        x,
        v,
        b,
        _,
        j,
        A,
        w,
        k,
        C,
        I,
        N,
        G,
        E,
        T,
        R,
        D = (0, a.c)(106),
        { accountId: O, userId: q, onBack: F } = e,
        z = (0, d.gh)(L.u),
        K = (0, eH.A)(),
        W = (0, h.zy)(),
        Q = (0, h.Zp)(),
        [$] = (0, h.ok)()
      D[0] !== $ ? ((t = $.get("client_id")), (D[0] = $), (D[1] = t)) : (t = D[1])
      let Y = t,
        Z = (0, r.jE)(),
        X = (0, d.Ul)(tw.YV)
      D[2] !== O || D[3] !== q
        ? ((s = (0, eu.dI)(O, { requestUserId: q })), (D[2] = O), (D[3] = q), (D[4] = s))
        : (s = D[4])
      let V = s.linkedApps,
        J = null != Y ? "always" : void 0
      D[5] !== V || D[6] !== J
        ? ((i = { ...V, staleTime: V.staleTime, refetchOnMount: J, refetchOnWindowFocus: "always" }),
          (D[5] = V),
          (D[6] = J),
          (D[7] = i))
        : (i = D[7])
      let { data: ee, isError: et, isFetching: es, refetch: en } = (0, o.I)(i)
      D[8] !== O || D[9] !== W || D[10] !== Q || D[11] !== q
        ? ((c = (e) => {
            t3(Q, W, "client_id", e, null == e ? void 0 : { accountId: O, userId: q })
          }),
          (D[8] = O),
          (D[9] = W),
          (D[10] = Q),
          (D[11] = q),
          (D[12] = c))
        : (c = D[12])
      let ei = c,
        [er, eo] = (0, u.useState)(null),
        [el, ec] = (0, u.useState)(!1),
        ed = (0, u.useRef)(null),
        ep = (0, u.useRef)(null),
        [eg, eh] = (0, u.useState)(""),
        [em, ef] = (0, u.useState)(null),
        ey = (0, u.useRef)(!1)
      ;(D[13] === Symbol.for("react.memo_cache_sentinel")
        ? ((g = () => (
            (ey.current = !0),
            () => {
              ey.current = !1
            }
          )),
          (f = []),
          (D[13] = g),
          (D[14] = f))
        : ((g = D[13]), (f = D[14])),
        (0, u.useLayoutEffect)(g, f),
        D[15] !== ee?.third_party_items || D[16] !== el || D[17] !== Y || D[18] !== er
          ? ((y =
              (el ? er : null) ??
              ee?.third_party_items?.find((e) => {
                let { id: t } = e
                return t === Y
              }) ??
              er),
            (D[15] = ee?.third_party_items),
            (D[16] = el),
            (D[17] = Y),
            (D[18] = er),
            (D[19] = y))
          : (y = D[19]))
      let ex = y,
        ev = null != ex || (null == ee && null != Y)
      D[20] !== ex?.scopes ? ((x = ex?.scopes?.some(st) ?? !1), (D[20] = ex?.scopes), (D[21] = x)) : (x = D[21])
      let eb = x
      D[22] !== V.queryKey
        ? ((v = { queryKey: V.queryKey, exact: !0 }), (D[22] = V.queryKey), (D[23] = v))
        : (v = D[23])
      let e_ = v
      ;(D[24] !== O || D[25] !== q
        ? ((b = (e) =>
            eu.IN.safeDelete("/client_applications/{client_id}", {
              ...(0, eu.cQ)(O, q),
              parameters: { path: { client_id: e } },
            })),
          (D[24] = O),
          (D[25] = q),
          (D[26] = b))
        : (b = D[26]),
        D[27] !== e_ || D[28] !== V.queryKey || D[29] !== Z
          ? ((_ = async (e, t) => {
              ;(await Z.cancelQueries(e_),
                Z.setQueryData(V.queryKey, (e) => (null == e ? e : { ...e, items: e.items.filter((e) => e.id !== t) })),
                ef(null),
                await Z.invalidateQueries(e_))
            }),
            (D[27] = e_),
            (D[28] = V.queryKey),
            (D[29] = Z),
            (D[30] = _))
          : (_ = D[30]),
        D[31] !== b || D[32] !== _
          ? ((j = { mutationFn: b, onSuccess: _ }), (D[31] = b), (D[32] = _), (D[33] = j))
          : (j = D[33]))
      let ej = (0, l.n)(j),
        eA = ee?.third_party_items?.filter(se),
        ew = ee?.third_party_items?.filter(eu.Ii)
      D[34] !== $ ? ((A = $.get("tab")), (D[34] = $), (D[35] = A)) : (A = D[35])
      let ek = A,
        eC = "apps" === ek || "sites" === ek ? ek : "all",
        eM = { apps: ew, sites: eA },
        eI = "all" === eC || es || et || eM[eC]?.length ? eC : "all",
        eP = null == ex && ((null != ek && "all" === eC) || (!es && !et && null != ee && eC !== eI))
      ;(D[36] !== W || D[37] !== Q || D[38] !== eP
        ? ((w = () => {
            ;(ep.current?.isConnected === !1 &&
              ed.current?.querySelector('[role="tab"][aria-selected="true"]')?.focus(),
              eP && t3(Q, W, "tab", null))
          }),
          (D[36] = W),
          (D[37] = Q),
          (D[38] = eP),
          (D[39] = w))
        : (w = D[39]),
        D[40] !== eI || D[41] !== W || D[42] !== Q || D[43] !== eP
          ? ((k = [eI, W, Q, eP]), (D[40] = eI), (D[41] = W), (D[42] = Q), (D[43] = eP), (D[44] = k))
          : (k = D[44]),
        (0, u.useLayoutEffect)(w, k))
      let eN = eg.trim().toLocaleLowerCase(K.locale),
        eS = eg.trim().toLowerCase(),
        eG = ("all" === eI ? ee?.third_party_items : eM[eI])?.filter(
          (e) => e.name.toLocaleLowerCase(K.locale).includes(eN) || ss(e)?.toLowerCase().includes(eS),
        ),
        eE = ee?.items.filter((e) => "all" === eI && e.name.toLocaleLowerCase(K.locale).includes(eN))
      if (null == ee) {
        let e, t
        ;(D[45] !== en ? ((e = () => void en()), (D[45] = en), (D[46] = e)) : (e = D[46]),
          D[47] !== et || D[48] !== e
            ? ((t = (0, n.jsx)(H.mK, { isError: et, onRetry: e })), (D[47] = et), (D[48] = e), (D[49] = t))
            : (t = D[49]),
          (C = t))
      } else if (null != ex) {
        let e, t, s, a
        ;(D[50] !== z || D[51] !== ei || D[52] !== q
          ? ((e = () => {
              ey.current && z.get(m.o8) === q && ei(null)
            }),
            (D[50] = z),
            (D[51] = ei),
            (D[52] = q),
            (D[53] = e))
          : (e = D[53]),
          D[54] !== ex
            ? ((t = (e, t) => {
                ;(eo(e ? ex : null), ec(e && !!t))
              }),
              (D[54] = ex),
              (D[55] = t))
            : (t = D[55]),
          D[56] !== O || D[57] !== e || D[58] !== t || D[59] !== q
            ? ((s = { accountId: O, userId: q, onDisconnected: e, onDisconnectingChange: t }),
              (D[56] = O),
              (D[57] = e),
              (D[58] = t),
              (D[59] = q),
              (D[60] = s))
            : (s = D[60]),
          D[61] !== eb || D[62] !== ex || D[63] !== s
            ? ((a = (0, n.jsx)(sn, { app: ex, hasIdentity: eb, management: s }, ex.id)),
              (D[61] = eb),
              (D[62] = ex),
              (D[63] = s),
              (D[64] = a))
            : (a = D[64]),
          (C = a))
      } else if (0 !== ee.items.length || ee.third_party_items?.length) {
        let e, t, s, a, i, r, o
        ;(D[66] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (e) => {
              ep.current = "tab" === e.target.getAttribute("role") ? e.target : null
            }),
            (t = () => {
              ep.current = null
            }),
            (D[66] = e),
            (D[67] = t))
          : ((e = D[66]), (t = D[67])),
          D[68] !== W || D[69] !== Q
            ? ((s = (e) => t3(Q, W, "tab", "all" === e ? null : e)), (D[68] = W), (D[69] = Q), (D[70] = s))
            : (s = D[70]),
          D[71] !== K
            ? ((a = K.formatMessage({
                id: "settings.chatGpt.security.linkedApps.tabs.appsAndSites",
                defaultMessage: "Connected apps and sites",
              })),
              (D[71] = K),
              (D[72] = a))
            : (a = D[72]),
          D[73] !== K
            ? ((i = K.formatMessage({
                id: "settings.chatGpt.security.linkedApps.search.appsAndSites",
                defaultMessage: "Search apps and sites",
              })),
              (D[73] = K),
              (D[74] = i))
            : (i = D[74]),
          D[75] !== K
            ? ((r = K.formatMessage({
                id: "settings.chatGpt.security.linkedApps.searchPlaceholder",
                defaultMessage: "Search",
              })),
              (D[75] = K),
              (D[76] = r))
            : (r = D[76]),
          D[77] !== eg || D[78] !== i || D[79] !== r
            ? ((o = (0, n.jsx)(tv.s, {
                id: "linked-apps-search",
                className: "w-full",
                variant: "toolbar",
                inputRole: "searchbox",
                label: i,
                placeholder: r,
                searchQuery: eg,
                onSearchQueryChange: eh,
              })),
              (D[77] = eg),
              (D[78] = i),
              (D[79] = r),
              (D[80] = o))
            : (o = D[80]),
          (C = (0, n.jsxs)("div", {
            className: "flex flex-col gap-3",
            children: [
              (0, n.jsx)(tb.uC, {
                inset: !1,
                children: (0, n.jsxs)("div", {
                  className: "flex w-full flex-wrap items-center justify-between gap-4",
                  onFocusCapture: e,
                  onBlurCapture: t,
                  children: [
                    (0, n.jsx)(t_.t, {
                      tabListRef: ed,
                      variant: "toolbar",
                      scrollable: !0,
                      selectedKey: eI,
                      onSelect: s,
                      ariaLabel: a,
                      tabs: [
                        {
                          key: "all",
                          name: (0, n.jsx)(p.A, {
                            id: "settings.chatGpt.security.linkedApps.allWithCount",
                            defaultMessage: "All <count>{total, number}</count>",
                            values: { total: ee.items.length + (ee.third_party_items?.length ?? 0), count: t9 },
                          }),
                        },
                        {
                          key: "apps",
                          name: (0, n.jsx)(p.A, {
                            id: "settings.chatGpt.security.linkedApps.thirdPartyWithCount",
                            defaultMessage: "Apps <count>{total, number}</count>",
                            values: { total: ew?.length ?? 0, count: t8 },
                          }),
                        },
                        {
                          key: "sites",
                          name: (0, n.jsx)(p.A, {
                            id: "settings.chatGpt.security.linkedApps.sitesWithCount",
                            defaultMessage: "Sites <count>{total, number}</count>",
                            values: { total: eA?.length ?? 0, count: t7 },
                          }),
                        },
                      ].filter((e) => {
                        let { key: t } = e
                        return "all" === t || t === eI || eM[t]?.length
                      }),
                    }),
                    o,
                  ],
                }),
              }),
              (eG?.length ?? 0) + (eE?.length ?? 0) === 0
                ? (0, n.jsx)("p", {
                    role: "status",
                    className: "text-sm text-secondary",
                    children: (0, n.jsx)(p.A, {
                      id: "settings.chatGpt.security.linkedApps.noMatches.appsOrSites",
                      defaultMessage: "No apps or sites found",
                    }),
                  })
                : (0, n.jsxs)(S.t, {
                    children: [
                      eG?.map((e) =>
                        (0, n.jsx)(
                          t2,
                          {
                            app: e,
                            description: e.description?.trim() || void 0,
                            onOpen: () => {
                              ;(ei(e.id), en())
                            },
                          },
                          e.id,
                        ),
                      ),
                      eE?.map((e) =>
                        (0, n.jsx)(
                          B.ic,
                          {
                            icon: (0, n.jsx)(tM.O, { app: e }),
                            label: (0, n.jsx)("span", { className: "select-text", children: e.name }),
                            description: (0, n.jsx)(so, { type: e.type }),
                            control: (0, n.jsx)(U.$, {
                              color: "danger",
                              size: "toolbar",
                              onClick: () => {
                                ;(ej.reset(), ef(e))
                              },
                              children: (0, n.jsx)(p.A, {
                                id: "settings.chatGpt.security.linkedApps.disconnect",
                                defaultMessage: "Disconnect",
                              }),
                            }),
                          },
                          e.id,
                        ),
                      ),
                    ],
                  }),
            ],
          })))
      } else {
        let e
        ;(D[65] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)("p", {
              className: "text-sm text-secondary",
              children: (0, n.jsx)(p.A, {
                id: "settings.chatGpt.security.linkedApps.empty",
                defaultMessage:
                  "You haven\u2019t used ChatGPT to sign into any websites or apps yet. Once you do, they\u2019ll show up here.",
              }),
            })),
            (D[65] = e))
          : (e = D[65]),
          (C = e))
      }
      let eT = null == ex ? tV : void 0
      return (
        D[81] !== ev || D[82] !== W || D[83] !== F || D[84] !== ei
          ? ((I =
              !ev || (0, P.jC)(W.state)
                ? F
                : () => {
                    ;(ei(null), eo(null), ec(!1))
                  }),
            (D[81] = ev),
            (D[82] = W),
            (D[83] = F),
            (D[84] = ei),
            (D[85] = I))
          : (I = D[85]),
        D[86] !== ex
          ? ((N =
              null == ex
                ? (0, n.jsx)(p.A, {
                    id: "settings.chatGpt.security.linkedApps.description",
                    defaultMessage:
                      "Review other apps and sites you\u2019ve signed in to with ChatGPT, and manage what they can access",
                  })
                : void 0),
            (D[86] = ex),
            (D[87] = N))
          : (N = D[87]),
        D[88] !== ee || D[89] !== et || D[90] !== en
          ? ((G = null != ee && et ? (0, n.jsx)(H.mK, { isError: !0, onRetry: () => void en() }) : null),
            (D[88] = ee),
            (D[89] = et),
            (D[90] = en),
            (D[91] = G))
          : (G = D[91]),
        D[92] !== C || D[93] !== ex
          ? ((E = null == ex ? (0, n.jsx)(M.ek, { entry: ea.B4.linkedApps, children: C }) : C),
            (D[92] = C),
            (D[93] = ex),
            (D[94] = E))
          : (E = D[94]),
        D[95] !== ej || D[96] !== em || D[97] !== X
          ? ((T =
              null == em
                ? null
                : (0, n.jsx)(H.i$, {
                    title: (0, n.jsx)(p.A, {
                      id: "settings.chatGpt.security.linkedApps.disconnectTitle",
                      defaultMessage: "Disconnect {name}?",
                      values: { name: em.name },
                    }),
                    confirmLabel: (0, n.jsx)(p.A, {
                      id: "settings.chatGpt.security.linkedApps.disconnect",
                      defaultMessage: "Disconnect",
                    }),
                    onConfirm: () => {
                      ;(X.logProductEvent(tm.CodexAccountSettingsConnectedAppDisconnectConfirmed, {
                        applicationId: em.id,
                        applicationType: em.type,
                      }),
                        ej.mutate(em.id))
                    },
                    onClose: () => ef(null),
                    isPending: ej.isPending,
                    isError: ej.isError,
                    children: (0, n.jsx)(p.A, {
                      id: "settings.chatGpt.security.linkedApps.removeSignInConnectionDescription.v2",
                      defaultMessage:
                        "Disconnecting ends {name}\u2019s access through ChatGPT. It may still keep information you\u2019ve already shared, such as your name or email.",
                      values: { name: em.name },
                    }),
                  })),
            (D[95] = ej),
            (D[96] = em),
            (D[97] = X),
            (D[98] = T))
          : (T = D[98]),
        D[99] !== eT || D[100] !== I || D[101] !== N || D[102] !== G || D[103] !== E || D[104] !== T
          ? ((R = (0, n.jsxs)(H.kU, { title: eT, onBack: I, subtitle: N, children: [G, E, T] })),
            (D[99] = eT),
            (D[100] = I),
            (D[101] = N),
            (D[102] = G),
            (D[103] = E),
            (D[104] = T),
            (D[105] = R))
          : (R = D[105]),
        R
      )
    }
    function t7(e) {
      return (0, n.jsx)("span", { className: "text-tertiary", children: e })
    }
    function t8(e) {
      return (0, n.jsx)("span", { className: "text-tertiary", children: e })
    }
    function t9(e) {
      return (0, n.jsx)("span", { className: "text-tertiary", children: e })
    }
    function se(e) {
      let { client_app_type: t } = e
      return "codex_generated_site" === t
    }
    function st(e) {
      return td.has(e)
    }
    function ss(e) {
      try {
        let t = new URL(e.client_uri ?? "")
        return "https:" === t.protocol || "http:" === t.protocol ? t.href : null
      } catch {
        return null
      }
    }
    function sn(e) {
      let t,
        s,
        i,
        r,
        o,
        l,
        c,
        d,
        g,
        h,
        m,
        f = (0, a.c)(35),
        { app: y, hasIdentity: x, management: v } = e,
        b = (0, u.useRef)(null)
      if (f[0] !== y || f[1] !== x || f[2] !== v) {
        let e,
          a,
          u,
          {
            isIdentityOnly: g,
            hasChatPass: h,
            adsPermissions: m,
            planGrant: _,
            adsGrant: j,
            showAppDisconnect: A,
          } = th(y, x)
        ;((i = g),
          (o = A),
          (l = null != v && h),
          f[11] !== y.scopes || f[12] !== v
            ? ((e = null != v && y.scopes?.includes("chatgpt.plugins.invoke")),
              (f[11] = y.scopes),
              (f[12] = v),
              (f[13] = e))
            : (e = f[13]),
          (c = e),
          (t = m.length > 0))
        let w = y.scopes?.filter(tf.ul)
        ;((s = w?.length !== y.scopes?.length),
          (r = new Map(
            w
              ?.filter(
                (e) =>
                  (null == v || "offline_access" !== e) &&
                  (!x || !td.has(e)) &&
                  (!l || !tu.has(e)) &&
                  (!c || "chatgpt.plugins.invoke" !== e) &&
                  !m.some((t) => t === e),
              )
              .map(si),
          )),
          f[14] !== y ? ((a = ss(y)), (f[14] = y), (f[15] = a)) : (a = f[15]))
        let k = a,
          C = null == y.linked_at ? null : Date.parse(y.linked_at)
        f[16] !== y.name
          ? ((u = (0, n.jsx)(p.A, {
              id: "settings.chatGpt.security.linkedApps.sharedWith",
              defaultMessage: "Shared with {name}",
              values: { name: y.name },
            })),
            (f[16] = y.name),
            (f[17] = u))
          : (u = f[17])
        let M = u
        ;((d =
          x || null != v || t
            ? (0, n.jsxs)("div", {
                className: "flex flex-col gap-8",
                children: [
                  (0, n.jsxs)("div", {
                    className: "flex min-w-0 items-center gap-4",
                    children: [
                      (0, n.jsx)(tM.y, { app: y, size: "detail", borderless: !0 }),
                      (0, n.jsx)("div", {
                        className: "min-w-0 flex-1",
                        children: (0, n.jsx)(tx.z, {
                          variant: "settings",
                          subtitleClassName: "flex flex-col gap-1 text-sm",
                          title: (0, n.jsx)("span", {
                            ref: b,
                            tabIndex: -1,
                            className: "select-text",
                            children: y.name,
                          }),
                          subtitle:
                            null == k && (null == C || Number.isNaN(C))
                              ? void 0
                              : (0, n.jsxs)(n.Fragment, {
                                  children: [
                                    null == k
                                      ? null
                                      : (0, n.jsx)("span", { className: "break-all select-text", children: k }),
                                    null == C || Number.isNaN(C)
                                      ? null
                                      : (0, n.jsx)(p.A, {
                                          id: "settings.chatGpt.security.linkedApps.connectedOn",
                                          defaultMessage: "Connected on {timestamp, date, long}",
                                          values: { timestamp: C },
                                        }),
                                  ],
                                }),
                        }),
                      }),
                    ],
                  }),
                  x || l || t || (null != j && null != v)
                    ? (0, n.jsxs)(I.X, {
                        children: [
                          (0, n.jsx)(I.X.Header, { title: (0, n.jsx)("h2", { children: M }) }),
                          (0, n.jsxs)(I.X.Content, {
                            className: "gap-4",
                            children: [
                              x
                                ? (0, n.jsx)(S.t, {
                                    children: (0, n.jsx)(B.ic, {
                                      label: (0, n.jsx)("h3", {
                                        children: (0, n.jsx)(p.A, { ...(0, tf.sl)("openid") }),
                                      }),
                                      description: (0, n.jsx)(p.A, { ...(0, tf.$Z)("openid") }),
                                      control: null,
                                    }),
                                  })
                                : null,
                              l
                                ? (0, n.jsx)(S.t, {
                                    children: (0, n.jsx)(sr, {
                                      app: y,
                                      successFocusRef: b,
                                      resourceGrant: _,
                                      management: v,
                                    }),
                                  })
                                : null,
                              t || (null != j && null != v)
                                ? (0, n.jsxs)(S.t, {
                                    children: [
                                      null != j && null != v
                                        ? (0, n.jsx)(B.ic, {
                                            className: "max-sm:flex-col max-sm:items-stretch",
                                            label: (0, n.jsx)("h3", {
                                              children: (0, n.jsx)(p.A, {
                                                id: "settings.chatGpt.security.linkedApps.resource.ads.title",
                                                defaultMessage: "Ads Manager",
                                              }),
                                            }),
                                            description: (0, n.jsx)(p.A, {
                                              id: "settings.chatGpt.security.linkedApps.resource.ads.scope",
                                              defaultMessage: "Your Ads accounts",
                                            }),
                                            control: (0, n.jsx)(
                                              tk,
                                              {
                                                app: y,
                                                accountId: v.accountId,
                                                userId: v.userId,
                                                isIdentityOnly: !1,
                                                resourceGrant: j,
                                                successFocusRef: b,
                                                onDisconnected: v.onDisconnected,
                                                onDisconnectingChange: v.onDisconnectingChange,
                                              },
                                              j.disconnect_target.authorization_transaction_id,
                                            ),
                                          })
                                        : null,
                                      m.map(sa),
                                    ],
                                  })
                                : null,
                              c && null != v
                                ? (0, n.jsx)(S.t, { children: (0, n.jsx)(tq, { app: y, accountId: v.accountId }) })
                                : null,
                            ],
                          }),
                        ],
                      })
                    : null,
                  x || l || t || !c || null == v
                    ? null
                    : (0, n.jsx)(tq, { app: y, accountId: v.accountId, groupTitle: M }),
                ],
              })
            : (null != k || (null != C && !Number.isNaN(C))) &&
              (0, n.jsxs)(I.X, {
                children: [
                  (0, n.jsx)(I.X.Header, {
                    title: (0, n.jsx)(p.A, {
                      id: "settings.chatGpt.security.linkedApps.details",
                      defaultMessage: "Details",
                    }),
                  }),
                  (0, n.jsxs)(I.X.Content, {
                    children: [
                      null == k
                        ? null
                        : (0, n.jsx)(S.t, {
                            children: (0, n.jsx)(B.ic, {
                              description: (0, n.jsx)(p.A, {
                                id: "settings.security.linkedAppWebsite.help",
                                defaultMessage: "Visit the website associated with this app",
                              }),
                              label: (0, n.jsx)(p.A, {
                                id: "settings.chatGpt.security.linkedApps.website",
                                defaultMessage: "Website",
                              }),
                              control: (0, n.jsx)("span", { className: "break-all select-text", children: k }),
                              controlSizing: "grow",
                            }),
                          }),
                      null == C || Number.isNaN(C)
                        ? null
                        : (0, n.jsx)("p", {
                            className: "text-sm text-secondary",
                            children: (0, n.jsx)(p.A, {
                              id: "settings.chatGpt.security.linkedApps.linkedAt",
                              defaultMessage: "Linked on {timestamp, date, medium} at {timestamp, time, short}",
                              values: { timestamp: C },
                            }),
                          }),
                    ],
                  }),
                ],
              })),
          (f[0] = y),
          (f[1] = x),
          (f[2] = v),
          (f[3] = t),
          (f[4] = s),
          (f[5] = i),
          (f[6] = r),
          (f[7] = o),
          (f[8] = l),
          (f[9] = c),
          (f[10] = d))
      } else ((t = f[3]), (s = f[4]), (i = f[5]), (r = f[6]), (o = f[7]), (l = f[8]), (c = f[9]), (d = f[10]))
      return (
        f[18] !== y.name || f[19] !== t || f[20] !== s || f[21] !== x || f[22] !== r || f[23] !== l || f[24] !== c
          ? ((g =
              ((!s && !x && !l && !c && !t) || r.size > 0) &&
              (0, n.jsxs)(I.X, {
                children: [
                  (0, n.jsx)(I.X.Header, {
                    title: (0, n.jsx)(p.A, {
                      id: "settings.chatGpt.security.linkedApps.permissions",
                      defaultMessage: "Permissions",
                    }),
                  }),
                  (0, n.jsx)(I.X.Content, {
                    children:
                      r.size > 0
                        ? (0, n.jsx)("div", {
                            role: "list",
                            children: (0, n.jsx)(S.t, {
                              children: Array.from(r, (e) => {
                                let [t, s] = e
                                return (0, n.jsx)(
                                  "div",
                                  {
                                    role: "listitem",
                                    children: (0, n.jsx)(B.ic, {
                                      label: "string" == typeof s ? s : (0, n.jsx)(p.A, { ...s.title }),
                                      description:
                                        "string" != typeof s && null != s.description
                                          ? (0, n.jsx)(p.A, { ...s.description, values: { appName: y.name } })
                                          : void 0,
                                      control: null,
                                    }),
                                  },
                                  t,
                                )
                              }),
                            }),
                          })
                        : (0, n.jsx)("p", {
                            className: "text-sm text-secondary",
                            children: (0, n.jsx)(p.A, {
                              id: "settings.chatGpt.security.linkedApps.noPermissions",
                              defaultMessage: "No permissions granted",
                            }),
                          }),
                  }),
                ],
              })),
            (f[18] = y.name),
            (f[19] = t),
            (f[20] = s),
            (f[21] = x),
            (f[22] = r),
            (f[23] = l),
            (f[24] = c),
            (f[25] = g))
          : (g = f[25]),
        f[26] !== y || f[27] !== i || f[28] !== v || f[29] !== o
          ? ((h =
              null != v && o
                ? (0, n.jsx)(tk, {
                    app: y,
                    accountId: v.accountId,
                    userId: v.userId,
                    isIdentityOnly: i,
                    onDisconnected: v.onDisconnected,
                    onDisconnectingChange: v.onDisconnectingChange,
                  })
                : null),
            (f[26] = y),
            (f[27] = i),
            (f[28] = v),
            (f[29] = o),
            (f[30] = h))
          : (h = f[30]),
        f[31] !== d || f[32] !== g || f[33] !== h
          ? ((m = (0, n.jsxs)(n.Fragment, { children: [d, g, h] })), (f[31] = d), (f[32] = g), (f[33] = h), (f[34] = m))
          : (m = f[34]),
        m
      )
    }
    function sa(e) {
      return (0, n.jsx)(
        B.ic,
        {
          label: (0, n.jsx)(p.A, { ...(0, tf.sl)(e) }),
          description: (0, n.jsx)(p.A, { ...(0, tf.$Z)(e) }),
          control: null,
        },
        e,
      )
    }
    function si(e) {
      let t = tZ.get(e)
      return [t?.id ?? `scope:${e}`, null == t ? e : { title: t, description: tX.get(e) }]
    }
    function sr(e) {
      let t,
        s,
        i,
        r,
        o,
        l,
        c,
        u,
        g,
        m,
        f = (0, a.c)(31),
        { app: y, resourceGrant: x, successFocusRef: v, management: b } = e,
        { data: j } = (0, _.oV)()
      f[0] !== j?.accounts || f[1] !== b?.accountId
        ? ((t = j?.accounts?.find((e) => {
            let { id: t } = e
            return t === b?.accountId
          })),
          (f[0] = j?.accounts),
          (f[1] = b?.accountId),
          (f[2] = t))
        : (t = f[2])
      let A = t,
        w = (0, h.Zp)(),
        { data: k } = (0, d.Ul)(tA.Ix),
        { isUsageSettingsVisible: C, isUsageSettingsAccessLoading: M } = (0, tj.AH)(k?.credits?.balance != null)
      return (
        f[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, n.jsx)("h3", { children: (0, n.jsx)(p.A, { ...(0, tf.sl)("chatpass.enable.request") }) })),
            (f[3] = s))
          : (s = f[3]),
        f[4] !== A?.name || f[5] !== A?.structure || f[6] !== x
          ? ((i =
              null != x
                ? (0, n.jsx)("p", {
                    className: "mb-1",
                    children:
                      A?.structure === "personal"
                        ? (0, n.jsx)(p.A, {
                            id: "settings.chatGpt.security.linkedApps.resource.plan.personalWorkspace",
                            defaultMessage: "Personal workspace",
                          })
                        : A?.name ||
                          (0, n.jsx)(p.A, {
                            id: "settings.chatGpt.security.linkedApps.resource.plan.currentWorkspace",
                            defaultMessage: "This workspace",
                          }),
                  })
                : null),
            (f[4] = A?.name),
            (f[5] = A?.structure),
            (f[6] = x),
            (f[7] = i))
          : (i = f[7]),
        f[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, tf.$Z)("chatpass.enable.request")), (f[8] = r))
          : (r = f[8]),
        f[9] !== y.name
          ? ((o = (0, n.jsx)(p.A, { ...r, values: { appName: y.name } })), (f[9] = y.name), (f[10] = o))
          : (o = f[10]),
        f[11] !== i || f[12] !== o
          ? ((l = (0, n.jsxs)(n.Fragment, { children: [i, o] })), (f[11] = i), (f[12] = o), (f[13] = l))
          : (l = f[13]),
        f[14] !== M || f[15] !== C || f[16] !== w
          ? ((c =
              C && !M
                ? (0, n.jsx)(U.$, {
                    color: "secondary",
                    size: "toolbar",
                    onClick: () => void w("/settings/usage"),
                    children: (0, n.jsx)(p.A, {
                      id: "settings.chatGpt.security.linkedApps.plan.manageUsage",
                      defaultMessage: "Manage usage",
                    }),
                  })
                : null),
            (f[14] = M),
            (f[15] = C),
            (f[16] = w),
            (f[17] = c))
          : (c = f[17]),
        f[18] !== A?.name || f[19] !== A?.structure || f[20] !== y || f[21] !== b || f[22] !== x || f[23] !== v
          ? ((u =
              null != x && null != b
                ? (0, n.jsx)(
                    tk,
                    {
                      app: y,
                      accountId: b.accountId,
                      userId: b.userId,
                      isIdentityOnly: !1,
                      resourceGrant: x,
                      successFocusRef: v,
                      workspaceName: A?.name,
                      isPersonalWorkspace: A?.structure === "personal",
                      onDisconnected: b.onDisconnected,
                      onDisconnectingChange: b.onDisconnectingChange,
                    },
                    x.disconnect_target.authorization_transaction_id,
                  )
                : null),
            (f[18] = A?.name),
            (f[19] = A?.structure),
            (f[20] = y),
            (f[21] = b),
            (f[22] = x),
            (f[23] = v),
            (f[24] = u))
          : (u = f[24]),
        f[25] !== c || f[26] !== u
          ? ((g = (0, n.jsxs)("div", { className: "flex flex-col items-end gap-2", children: [c, u] })),
            (f[25] = c),
            (f[26] = u),
            (f[27] = g))
          : (g = f[27]),
        f[28] !== l || f[29] !== g
          ? ((m = (0, n.jsx)(B.ic, {
              className: "max-sm:flex-col max-sm:items-stretch",
              label: s,
              description: l,
              control: g,
            })),
            (f[28] = l),
            (f[29] = g),
            (f[30] = m))
          : (m = f[30]),
        m
      )
    }
    function so(e) {
      let t = (0, a.c)(5),
        { type: s } = e
      switch (s) {
        case "codex_cli": {
          let e
          return (
            t[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, n.jsx)(p.A, {
                  id: "settings.chatGpt.security.linkedApps.codexDescription",
                  defaultMessage: "Allow Codex CLI to use models from the API",
                })),
                (t[0] = e))
              : (e = t[0]),
            e
          )
        }
        case "apple": {
          let e
          return (
            t[1] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, n.jsx)(p.A, {
                  id: "settings.chatGpt.security.linkedApps.appleDescription",
                  defaultMessage:
                    "Get personalized ChatGPT responses and Plus benefits when using Siri and Writing Tools",
                })),
                (t[1] = e))
              : (e = t[1]),
            e
          )
        }
        case "kakao_talk": {
          let e
          return (
            t[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, n.jsx)(p.A, {
                  id: "settings.chatGpt.security.linkedApps.kakaoDescription",
                  defaultMessage: "ChatGPT in KakaoTalk",
                })),
                (t[2] = e))
              : (e = t[2]),
            e
          )
        }
        case "viber": {
          let e
          return (
            t[3] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, n.jsx)(p.A, {
                  id: "settings.chatGpt.security.linkedApps.viberDescription",
                  defaultMessage: "ChatGPT in Viber",
                })),
                (t[3] = e))
              : (e = t[3]),
            e
          )
        }
        case "oai_apps": {
          let e
          return (
            t[4] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, n.jsx)(p.A, {
                  id: "settings.chatGpt.security.linkedApps.signedIn",
                  defaultMessage: "Signed in with ChatGPT",
                })),
                (t[4] = e))
              : (e = t[4]),
            e
          )
        }
      }
    }
    var sl = s("vAVs"),
      sc = s("KyCY"),
      sd = s("Y0y2"),
      su = s("O4JV")
    let sp = "text-[12px]! leading-4! font-[400]!"
    function sg(e) {
      let t,
        s,
        r,
        c,
        d,
        h,
        m,
        f,
        y,
        x,
        v,
        b,
        _ = (0, a.c)(54),
        { accountId: w, passkeyCount: k, onOpenPasskeys: C, redesign: P } = e,
        N = (0, eH.A)(),
        G = (0, u.useRef)(null),
        E = (0, u.useRef)(null),
        T = (0, u.useRef)(null)
      _[0] !== w ? ((t = (0, eu.dI)(w)), (_[0] = w), (_[1] = t)) : (t = _[1])
      let R = t,
        { data: D, isSuccess: O } = (0, o.I)(R.changePassword),
        { data: L, isSuccess: q } = (0, o.I)(R.addPassword),
        { data: F, isSuccess: z } = (0, o.I)(R.protection)
      _[2] === Symbol.for("react.memo_cache_sentinel") ? ((s = { mutationFn: eM.Fz }), (_[2] = s)) : (s = _[2])
      let K = (0, l.n)(s),
        B = F?.advanced_protection_mode_enabled === !0,
        W = O ? !0 === D.eligible : void 0,
        H = q ? !0 === L.eligible : void 0
      _[3] !== W || _[4] !== H ? ((r = (0, ea.gE)(W, H)), (_[3] = W), (_[4] = H), (_[5] = r)) : (r = _[5])
      let Q = r
      if (null == P && null == Q && null == k) return null
      let $ = z && !B,
        Y = null != P && "add" === Q && $,
        Z = !$ || K.isPending || (K.isSuccess && "failed" !== K.data)
      _[6] !== K
        ? ((c = function (e) {
            K.mutate(e, { onSuccess: sm })
          }),
          (_[6] = K),
          (_[7] = c))
        : (c = _[7])
      let X = c
      _[8] === Symbol.for("react.memo_cache_sentinel")
        ? ((d = (0, n.jsx)(p.A, {
            id: "settings.chatGpt.security.loginMethods.title",
            defaultMessage: "How you log in",
          })),
          (_[8] = d))
        : (d = _[8])
      let V = d
      _[9] !== k
        ? ((h = 0 === k ? (0, n.jsx)(p.A, { id: "settings.chatGpt.security.passkeys.add", defaultMessage: "Add" }) : k),
          (_[9] = k),
          (_[10] = h))
        : (h = _[10])
      let J = h
      _[11] !== J || _[12] !== C || _[13] !== k || _[14] !== P
        ? ((m =
            null != k && (null == P || k > 0)
              ? (0, n.jsx)(M.kk, {
                  entry: ea.B4.passkeys,
                  className: "select-none",
                  edgeRounding: "surface",
                  icon: null == P ? void 0 : (0, n.jsx)(j.I, { asset: sd.H, className: "text-secondary" }),
                  onClick: C,
                  trailing:
                    null == P
                      ? (0, n.jsxs)(n.Fragment, { children: [J, (0, n.jsx)(A.uM3, {})] })
                      : (0, n.jsxs)("span", {
                          className: "flex items-center gap-3 text-[12px] leading-4 font-[400] text-default",
                          children: [
                            (0, n.jsx)("span", { children: (0, n.jsx)(g.Gr, { value: k }) }),
                            (0, n.jsx)(j.I, { asset: i.R, className: "text-secondary" }),
                          ],
                        }),
                })
              : null),
          (_[11] = J),
          (_[12] = C),
          (_[13] = k),
          (_[14] = P),
          (_[15] = m))
        : (m = _[15])
      let ee = m
      _[16] === Symbol.for("react.memo_cache_sentinel")
        ? ((f = (0, n.jsx)(p.A, { id: "settings.chatGpt.security.password.change", defaultMessage: "Change" })),
          (_[16] = f))
        : (f = _[16])
      let et = f
      _[17] === Symbol.for("react.memo_cache_sentinel")
        ? ((y = (0, n.jsx)(p.A, { id: "settings.chatGpt.security.password.add", defaultMessage: "Add" })), (_[17] = y))
        : (y = _[17])
      let es = y
      if (
        _[18] !== w ||
        _[19] !== Q ||
        _[20] !== B ||
        _[21] !== $ ||
        _[22] !== N ||
        _[23] !== Z ||
        _[24] !== P ||
        _[25] !== X
      ) {
        if (((x = null), null == P && null != Q)) {
          let e, t, s, a, i
          ;(_[27] !== B
            ? ((e = B
                ? (0, n.jsx)(p.A, {
                    id: "settings.chatGpt.security.password.advancedProtectionDescription",
                    defaultMessage: "Password sign-in is disabled while Advanced account security is enabled",
                  })
                : void 0),
              (_[27] = B),
              (_[28] = e))
            : (e = _[28]),
            _[29] !== Q || _[30] !== X ? ((t = () => X(Q)), (_[29] = Q), (_[30] = X), (_[31] = t)) : (t = _[31]),
            _[32] !== B
              ? ((s = B
                  ? (0, n.jsx)(p.A, { id: "settings.chatGpt.security.password.disabled", defaultMessage: "Disabled" })
                  : null),
                (_[32] = B),
                (_[33] = s))
              : (s = _[33]))
          let r = B || "change" !== Q ? null : et,
            o = B || "add" !== Q ? null : es
          ;(_[34] === Symbol.for("react.memo_cache_sentinel")
            ? ((a = (0, n.jsx)(A.uM3, {})), (_[34] = a))
            : (a = _[34]),
            _[35] !== s || _[36] !== r || _[37] !== o
              ? ((i = (0, n.jsxs)(n.Fragment, { children: [s, r, o, a] })),
                (_[35] = s),
                (_[36] = r),
                (_[37] = o),
                (_[38] = i))
              : (i = _[38]),
            (x = (0, n.jsx)(M.kk, {
              className: "select-none",
              edgeRounding: "surface",
              entry: ea.B4.password,
              description: e,
              disabled: Z,
              onClick: t,
              trailing: i,
            })))
        } else if ("change" === Q && $) {
          let e, t, s, a
          ;(_[39] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(A.$Rp, { className: "text-secondary" })), (_[39] = e))
            : (e = _[39]),
            _[40] !== N
              ? ((t = N.formatMessage({
                  id: "settings.chatGpt.security.loginMethods.password.actions",
                  defaultMessage: "Password actions",
                })),
                (_[40] = N),
                (_[41] = t))
              : (t = _[41]),
            _[42] !== X ? ((s = () => X("change")), (_[42] = X), (_[43] = s)) : (s = _[43]),
            _[44] !== w || _[45] !== Z || _[46] !== t || _[47] !== s
              ? ((a = (0, n.jsx)(sf, { label: t, disabled: Z, onSelect: s, children: et }, w)),
                (_[44] = w),
                (_[45] = Z),
                (_[46] = t),
                (_[47] = s),
                (_[48] = a))
              : (a = _[48]),
            (x = (0, n.jsx)(M.GC, { entry: ea.B4.password, icon: e, controlSizing: "content", control: a })))
        }
        ;((_[18] = w),
          (_[19] = Q),
          (_[20] = B),
          (_[21] = $),
          (_[22] = N),
          (_[23] = Z),
          (_[24] = P),
          (_[25] = X),
          (_[26] = x))
      } else x = _[26]
      let en = function (e) {
          let t = function () {
              ;((E.current = G.current), e?.open())
            },
            s = e?.email
              ? (0, n.jsx)(M.GC, {
                  ref: T,
                  entry: ea.B4.email,
                  className: "gap-3!",
                  icon: (0, n.jsx)(A.VDi, { className: "text-secondary" }),
                  description: z && (0, n.jsx)(p.A, { ...(B ? ea.QM.identifierDescription : ea.QM.loginDescription) }),
                  controlSizing: "content",
                  control: (0, n.jsxs)("div", {
                    className: "flex max-w-[50cqw] min-w-0 items-center gap-2",
                    children: [
                      (0, n.jsx)("bdi", {
                        className:
                          "min-w-0 text-end text-[12px] leading-4 font-[400] wrap-anywhere text-default select-text",
                        children: e.email,
                      }),
                      e.canEdit
                        ? (0, n.jsx)(sf, {
                            triggerRef: G,
                            label: N.formatMessage({
                              id: "settings.chatGpt.security.loginMethods.email.actions",
                              defaultMessage: "Email actions",
                            }),
                            disabled: e.isOpening,
                            onSelect: t,
                            children: (0, n.jsx)(p.A, {
                              id: "settings.chatGpt.security.loginMethods.email.replace",
                              defaultMessage: "Replace",
                            }),
                          })
                        : null,
                    ],
                  }),
                })
              : null,
            a = null != P && 0 === k,
            i = e?.canAdd === !0,
            r = null != ee || null != s || null != x,
            o = a || i || Y
          return r || o
            ? (0, n.jsxs)(I.X, {
                children: [
                  (0, n.jsx)(I.X.Header, {
                    title: null == P ? V : (0, n.jsx)("h2", { children: V }),
                    size: null == P ? void 0 : "overview",
                  }),
                  (0, n.jsxs)(I.X.Content, {
                    className: null == P ? void 0 : "gap-3",
                    children: [
                      r ? (0, n.jsxs)(S.t, { variant: null == P ? void 0 : "overview", children: [ee, s, x] }) : null,
                      o
                        ? (0, n.jsxs)("div", {
                            className: "flex flex-wrap gap-2",
                            children: [
                              a
                                ? (0, n.jsx)(M.ek, {
                                    className: "flex",
                                    entry: ea.B4.passkeys,
                                    children: (0, n.jsxs)(U.$, {
                                      color: "outlineGhost",
                                      size: "actionSm",
                                      className: `px-3! ${sp}`,
                                      disabled: P.passkeyEnrollmentPending || "function" != typeof PublicKeyCredential,
                                      onClick: P.onAddPasskey,
                                      children: [
                                        (0, n.jsx)(j.I, { asset: sc.M }),
                                        (0, n.jsx)(p.A, { ...ea.It.passkey }),
                                      ],
                                    }),
                                  })
                                : null,
                              i
                                ? (0, n.jsx)(M.ek, {
                                    className: "flex",
                                    entry: ea.B4.email,
                                    children: (0, n.jsxs)(U.$, {
                                      ref: G,
                                      "aria-haspopup": "dialog",
                                      color: "secondary",
                                      size: "composerSmLabel",
                                      className: sp,
                                      disabled: e.isOpening,
                                      onClick: t,
                                      children: [(0, n.jsx)(A.D_h, {}), (0, n.jsx)(p.A, { ...ea.It.email })],
                                    }),
                                  })
                                : null,
                              Y
                                ? (0, n.jsx)(M.ek, {
                                    className: "flex",
                                    entry: ea.B4.password,
                                    children: (0, n.jsxs)(U.$, {
                                      color: "outlineGhost",
                                      size: "actionSm",
                                      className: `px-3! ${sp}`,
                                      disabled: Z,
                                      onClick: () => X("add"),
                                      children: [
                                        (0, n.jsx)(j.I, { asset: sl.Z }),
                                        (0, n.jsx)(p.A, { ...ea.It.password }),
                                      ],
                                    }),
                                  })
                                : null,
                            ],
                          })
                        : null,
                    ],
                  }),
                ],
              })
            : null
        },
        ei = P?.emailReturnRoute,
        er =
          null == ei
            ? en()
            : (0, n.jsx)(su.O, {
                returnRoute: ei,
                onDialogCloseAutoFocus: (e) => {
                  let t = [E.current, G.current].find(sh) ?? T.current
                  ;((E.current = null), t?.isConnected && (e.preventDefault(), t.focus({ preventScroll: !0 })))
                },
                children: en,
              })
      return (
        _[49] !== K
          ? ((v = K.isError || "failed" === K.data ? (0, n.jsx)(eI, { onClose: () => K.reset() }) : null),
            (_[49] = K),
            (_[50] = v))
          : (v = _[50]),
        _[51] !== er || _[52] !== v
          ? ((b = (0, n.jsxs)(n.Fragment, { children: [er, v] })), (_[51] = er), (_[52] = v), (_[53] = b))
          : (b = _[53]),
        b
      )
    }
    function sh(e) {
      return e?.isConnected && !e.disabled
    }
    function sm(e) {
      "failed" !== e && window.location.assign(e.redirectUrl)
    }
    function sf(e) {
      let t,
        s,
        i,
        r,
        o,
        l,
        c = (0, a.c)(17),
        { label: d, disabled: p, triggerRef: g, onSelect: h, children: m } = e,
        f = (0, u.useRef)(null),
        y = g ?? f,
        x = (0, u.useRef)(null)
      return (
        c[0] !== h
          ? ((t = (e) => {
              let t = x.current
              ;((x.current = null),
                t?.isConnected && !t.disabled && (e.preventDefault(), t.focus({ preventScroll: !0 }), h()))
            }),
            (c[0] = h),
            (c[1] = t))
          : (t = c[1]),
        c[2] === Symbol.for("react.memo_cache_sentinel") ? ((s = (0, n.jsx)(A.e4G, {})), (c[2] = s)) : (s = c[2]),
        c[3] !== y || c[4] !== p || c[5] !== d
          ? ((i = (0, n.jsx)(U.$, {
              ref: y,
              "aria-label": d,
              color: "ghost",
              size: "iconCircle",
              className: "shrink-0",
              disabled: p,
              children: s,
            })),
            (c[3] = y),
            (c[4] = p),
            (c[5] = d),
            (c[6] = i))
          : (i = c[6]),
        c[7] !== y.current
          ? ((r = () => {
              x.current = y.current
            }),
            (c[7] = y.current),
            (c[8] = r))
          : (r = c[8]),
        c[9] !== m || c[10] !== r
          ? ((o = (0, n.jsx)(e$.ms.Item, { onSelect: r, children: m })), (c[9] = m), (c[10] = r), (c[11] = o))
          : (o = c[11]),
        c[12] !== p || c[13] !== t || c[14] !== i || c[15] !== o
          ? ((l = (0, n.jsx)(e$.Ab, { align: "end", disabled: p, onCloseAutoFocus: t, triggerButton: i, children: o })),
            (c[12] = p),
            (c[13] = t),
            (c[14] = i),
            (c[15] = o),
            (c[16] = l))
          : (l = c[16]),
        l
      )
    }
    var sy = s("TOua"),
      sx = s("MM0V"),
      sv = s("zLIa")
    function sb(e) {
      let t,
        s,
        i,
        r,
        l,
        c,
        d,
        g,
        h,
        m = (0, a.c)(35),
        { accountId: f, pending: y, onBack: x, onAction: v, onOrder: b } = e,
        _ = (0, eH.A)()
      m[0] !== f ? ((t = (0, eu.dI)(f)), (m[0] = f), (m[1] = t)) : (t = m[1])
      let { data: A, isError: w, refetch: k } = (0, o.I)(t.mfa),
        [C, I] = (0, u.useState)(null),
        P = "function" == typeof PublicKeyCredential
      if (
        m[2] !== A ||
        m[3] !== _ ||
        m[4] !== w ||
        m[5] !== v ||
        m[6] !== x ||
        m[7] !== b ||
        m[8] !== y ||
        m[9] !== k
      ) {
        let e = A?.factors.passkeys.slice().sort(s_)
        ;((s = H.kU),
          (i = x),
          m[16] === Symbol.for("react.memo_cache_sentinel")
            ? ((r = (0, n.jsx)(p.A, {
                id: "settings.chatGpt.security.passkeys.listTitle",
                defaultMessage: "Passkeys & security keys",
              })),
              (l = (0, n.jsx)(p.A, {
                id: "settings.chatGpt.security.passkeys.listDescription",
                defaultMessage: "See all the active security keys and passkeys",
              })),
              (m[16] = r),
              (m[17] = l))
            : ((r = m[16]), (l = m[17])),
          m[18] !== A || m[19] !== _ || m[20] !== w || m[21] !== v || m[22] !== y
            ? ((c =
                null == A || w
                  ? void 0
                  : (0, n.jsx)(U.$, {
                      color: "primary",
                      size: "composerSmLabel",
                      disabled: y || !P,
                      "aria-label": _.formatMessage({
                        id: "settings.chatGpt.security.passkeys.addButton",
                        defaultMessage: "Add a passkey or security key",
                      }),
                      onClick: () => v({ action: "enable", factor: "passkey" }),
                      children: (0, n.jsx)(p.A, {
                        id: "settings.chatGpt.security.passkeys.addAction",
                        defaultMessage: "Add",
                      }),
                    })),
              (m[18] = A),
              (m[19] = _),
              (m[20] = w),
              (m[21] = v),
              (m[22] = y),
              (m[23] = c))
            : (c = m[23]),
          (d =
            null == A || w
              ? (0, n.jsx)(H.mK, { isError: w, onRetry: () => void k() })
              : (0, n.jsxs)(n.Fragment, {
                  children: [
                    e?.length
                      ? (0, n.jsx)(S.t, {
                          children: e.map((e) => {
                            let t =
                                e.metadata?.factor_name?.trim() ||
                                e.metadata?.authenticator_name?.trim() ||
                                _.formatMessage({
                                  id: "settings.chatGpt.security.passkeys.fallback",
                                  defaultMessage: "Passkey",
                                }),
                              s = e.metadata?.create_time_seconds
                            return (0, n.jsx)(
                              B.ic,
                              {
                                label: t,
                                icon: (0, n.jsx)(j.I, {
                                  className: "text-secondary",
                                  asset: e.metadata?.is_security_key ? sy.z : sc.M,
                                }),
                                description:
                                  null == s
                                    ? void 0
                                    : (0, n.jsx)(p.A, {
                                        id: "settings.chatGpt.security.passkeys.added",
                                        defaultMessage: "Added: {timestamp, date, long}",
                                        values: { timestamp: 1e3 * s },
                                      }),
                                control: (0, n.jsxs)(e$.Ab, {
                                  triggerButton: (0, n.jsx)(U.$, {
                                    color: "ghost",
                                    size: "iconCircle",
                                    disabled: y,
                                    "aria-label": _.formatMessage(
                                      {
                                        id: "settings.chatGpt.security.passkeys.actions",
                                        defaultMessage: "Actions for {name}",
                                      },
                                      { name: t },
                                    ),
                                    children: (0, n.jsx)(j.I, { className: "text-secondary", asset: eL.U }),
                                  }),
                                  children: [
                                    (0, n.jsx)(e$.ms.Item, {
                                      onSelect: () => I(e),
                                      children: (0, n.jsx)(p.A, {
                                        id: "settings.chatGpt.security.passkeys.rename",
                                        defaultMessage: "Rename",
                                      }),
                                    }),
                                    (0, n.jsx)(e$.ms.Item, {
                                      tone: "destructive",
                                      onSelect: () => v({ action: "disable", factor: "passkey", factorId: e.id }),
                                      children: (0, n.jsx)(p.A, {
                                        id: "settings.chatGpt.security.passkeys.delete",
                                        defaultMessage: "Delete",
                                      }),
                                    }),
                                  ],
                                }),
                              },
                              e.id,
                            )
                          }),
                        })
                      : null,
                    P
                      ? null
                      : (0, n.jsx)("p", {
                          className: "text-sm text-secondary",
                          children: (0, n.jsx)(p.A, {
                            id: "settings.chatGpt.security.passkeys.unsupported",
                            defaultMessage: "Your browser doesn\u2019t support passkeys",
                          }),
                        }),
                    null != b
                      ? (0, n.jsx)(M.ek, {
                          entry: ed.Z9.yubikey,
                          children: (0, n.jsx)(sx.l, {
                            variant: "settings",
                            icon: (0, n.jsx)(j.I, { className: "text-secondary", asset: sy.z }),
                            title: (0, n.jsx)(p.A, { ...ed.Z9.yubikey.title }),
                            content: (0, n.jsx)(p.A, {
                              id: "settings.chatGpt.security.passkeys.hardwareDescription",
                              defaultMessage: "Hardware security keys offer the strongest protection",
                            }),
                            customCtas: (0, n.jsx)(U.$, {
                              color: "outlineSurface",
                              size: "composer",
                              onClick: b,
                              children: (0, n.jsx)(p.A, {
                                id: "settings.chatGpt.security.passkeys.order",
                                defaultMessage: "Order a YubiKey",
                              }),
                            }),
                          }),
                        })
                      : null,
                  ],
                })),
          (m[2] = A),
          (m[3] = _),
          (m[4] = w),
          (m[5] = v),
          (m[6] = x),
          (m[7] = b),
          (m[8] = y),
          (m[9] = k),
          (m[10] = s),
          (m[11] = i),
          (m[12] = r),
          (m[13] = l),
          (m[14] = c),
          (m[15] = d))
      } else ((s = m[10]), (i = m[11]), (r = m[12]), (l = m[13]), (c = m[14]), (d = m[15]))
      return (
        m[24] !== f || m[25] !== C
          ? ((g = null == C ? null : (0, n.jsx)(sj, { accountId: f, passkey: C, onClose: () => I(null) }, C.id)),
            (m[24] = f),
            (m[25] = C),
            (m[26] = g))
          : (g = m[26]),
        m[27] !== s || m[28] !== i || m[29] !== r || m[30] !== l || m[31] !== c || m[32] !== d || m[33] !== g
          ? ((h = (0, n.jsxs)(s, { onBack: i, title: r, subtitle: l, action: c, children: [d, g] })),
            (m[27] = s),
            (m[28] = i),
            (m[29] = r),
            (m[30] = l),
            (m[31] = c),
            (m[32] = d),
            (m[33] = g),
            (m[34] = h))
          : (h = m[34]),
        h
      )
    }
    function s_(e, t) {
      return (t.metadata?.create_time_seconds ?? 0) - (e.metadata?.create_time_seconds ?? 0)
    }
    function sj(e) {
      let t,
        s,
        i,
        o,
        c,
        d,
        g,
        h,
        m,
        f,
        y,
        x,
        v,
        b,
        _,
        j,
        A,
        w,
        k,
        C,
        M,
        I,
        P = (0, a.c)(57),
        { accountId: N, passkey: S, onClose: G } = e,
        E = (0, r.jE)(),
        T = S.metadata?.create_time_seconds
      P[0] !== S.metadata?.authenticator_name || P[1] !== S.metadata?.factor_name
        ? ((t = S.metadata?.factor_name?.trim() || S.metadata?.authenticator_name?.trim() || ""),
          (P[0] = S.metadata?.authenticator_name),
          (P[1] = S.metadata?.factor_name),
          (P[2] = t))
        : (t = P[2])
      let R = t,
        [D, O] = (0, u.useState)(R)
      ;(P[3] !== N || P[4] !== D || P[5] !== S.id
        ? ((s = () =>
            eu.IN.safePost("/accounts/mfa/user/update_factor_name", {
              additionalHeaders: { "ChatGPT-Account-ID": N },
              requestBody: { factor_id: S.id, factor_name: D.trim() },
            })),
          (P[3] = N),
          (P[4] = D),
          (P[5] = S.id),
          (P[6] = s))
        : (s = P[6]),
        P[7] !== N || P[8] !== G || P[9] !== E
          ? ((i = async () => {
              ;(await E.invalidateQueries({ queryKey: (0, eu.dI)(N).mfa.queryKey }), G())
            }),
            (P[7] = N),
            (P[8] = G),
            (P[9] = E),
            (P[10] = i))
          : (i = P[10]),
        P[11] !== s || P[12] !== i
          ? ((o = { mutationFn: s, onSuccess: i }), (P[11] = s), (P[12] = i), (P[13] = o))
          : (o = P[13]))
      let L = (0, l.n)(o)
      P[14] !== D || P[15] !== R || P[16] !== L.isPending
        ? ((c = D.trim().length > 0 && D.trim() !== R && D.trim().length <= 64 && !L.isPending),
          (P[14] = D),
          (P[15] = R),
          (P[16] = L.isPending),
          (P[17] = c))
        : (c = P[17])
      let q = c
      ;(P[18] === Symbol.for("react.memo_cache_sentinel")
        ? ((d = { "aria-describedby": void 0 }), (P[18] = d))
        : (d = P[18]),
        P[19] !== G || P[20] !== L.isPending
          ? ((g = (e) => {
              e || L.isPending || G()
            }),
            (P[19] = G),
            (P[20] = L.isPending),
            (P[21] = g))
          : (g = P[21]),
        P[22] !== q || P[23] !== L
          ? ((h = (e) => {
              ;(e.preventDefault(), q && L.mutate())
            }),
            (P[22] = q),
            (P[23] = L),
            (P[24] = h))
          : (h = P[24]),
        P[25] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, n.jsx)(tR.OO, {
              children: (0, n.jsx)(tR.c7, {
                title: (0, n.jsx)(tT.L3, {
                  children: (0, n.jsx)(p.A, {
                    id: "settings.chatGpt.security.passkeys.renameTitle",
                    defaultMessage: "Rename security key",
                  }),
                }),
              }),
            })),
            (P[25] = m))
          : (m = P[25]),
        P[26] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, n.jsx)(p.A, { id: "settings.chatGpt.security.passkeys.name", defaultMessage: "Name" })),
            (P[26] = f))
          : (f = P[26]),
        P[27] === Symbol.for("react.memo_cache_sentinel") ? ((y = (e) => O(e.target.value)), (P[27] = y)) : (y = P[27]),
        P[28] !== D || P[29] !== L.isPending
          ? ((x = (0, n.jsxs)("label", {
              className: "flex flex-col gap-2 text-sm",
              children: [
                f,
                (0, n.jsx)(sv.pd, {
                  name: "passkey-name",
                  autoFocus: !0,
                  maxLength: 64,
                  value: D,
                  onChange: y,
                  disabled: L.isPending,
                }),
              ],
            })),
            (P[28] = D),
            (P[29] = L.isPending),
            (P[30] = x))
          : (x = P[30]),
        P[31] !== T
          ? ((v =
              null == T
                ? null
                : (0, n.jsx)("p", {
                    className: "text-sm text-secondary",
                    children: (0, n.jsx)(p.A, {
                      id: "settings.chatGpt.security.passkeys.added",
                      defaultMessage: "Added: {timestamp, date, long}",
                      values: { timestamp: 1e3 * T },
                    }),
                  })),
            (P[31] = T),
            (P[32] = v))
          : (v = P[32]),
        P[33] !== L.isError
          ? ((b = L.isError
              ? (0, n.jsx)("p", {
                  role: "alert",
                  className: "text-sm text-danger",
                  children: (0, n.jsx)(p.A, {
                    id: "settings.chatGpt.security.passkeys.renameError",
                    defaultMessage: "Failed to save passkey name",
                  }),
                })
              : null),
            (P[33] = L.isError),
            (P[34] = b))
          : (b = P[34]),
        P[35] !== x || P[36] !== v || P[37] !== b
          ? ((_ = (0, n.jsxs)(tR.OO, { className: "gap-4", spacing: "large", children: [x, v, b] })),
            (P[35] = x),
            (P[36] = v),
            (P[37] = b),
            (P[38] = _))
          : (_ = P[38]),
        P[39] === Symbol.for("react.memo_cache_sentinel")
          ? ((j = (0, n.jsx)(p.A, { id: "settings.chatGpt.security.cancel", defaultMessage: "Cancel" })), (P[39] = j))
          : (j = P[39]),
        P[40] !== G || P[41] !== L.isPending
          ? ((A = (0, n.jsx)(U.$, {
              type: "button",
              color: "secondary",
              onClick: G,
              disabled: L.isPending,
              children: j,
            })),
            (P[40] = G),
            (P[41] = L.isPending),
            (P[42] = A))
          : (A = P[42]))
      let F = !q
      return (
        P[43] === Symbol.for("react.memo_cache_sentinel")
          ? ((w = (0, n.jsx)(p.A, { id: "settings.chatGpt.security.passkeys.save", defaultMessage: "Save" })),
            (P[43] = w))
          : (w = P[43]),
        P[44] !== L.isPending || P[45] !== F
          ? ((k = (0, n.jsx)(U.$, {
              type: "submit",
              color: "primary",
              disabled: F,
              loading: L.isPending,
              children: w,
            })),
            (P[44] = L.isPending),
            (P[45] = F),
            (P[46] = k))
          : (k = P[46]),
        P[47] !== A || P[48] !== k
          ? ((C = (0, n.jsx)(tR.OO, { spacing: "large", children: (0, n.jsxs)(tR.Es, { children: [A, k] }) })),
            (P[47] = A),
            (P[48] = k),
            (P[49] = C))
          : (C = P[49]),
        P[50] !== _ || P[51] !== C || P[52] !== h
          ? ((M = (0, n.jsxs)(tR.R4, { as: "form", onSubmit: h, children: [m, _, C] })),
            (P[50] = _),
            (P[51] = C),
            (P[52] = h),
            (P[53] = M))
          : (M = P[53]),
        P[54] !== M || P[55] !== g
          ? ((I = (0, n.jsx)(tT.lG, { open: !0, contentProps: d, onOpenChange: g, children: M })),
            (P[54] = M),
            (P[55] = g),
            (P[56] = I))
          : (I = P[56]),
        I
      )
    }
    var sA = s("vysM")
    s("RU3e")
    var sw = s("ruIy"),
      sk = s("nHgD"),
      sC = s("c2QW"),
      sM = s("bX1J"),
      sI = s("NOPk"),
      sP = s("Lhm2")
    function sN(e) {
      return (
        e.is_trusted_device &&
        e.can_untrust &&
        !e.is_current_device &&
        !(e.session_id ?? "").trim() &&
        (e.hashed_device_id ?? "").trim().length > 0
      )
    }
    function sS(e) {
      return null != e && e.trim().length > 0
    }
    let sG = sw.Qr.confirmLabel,
      sE = {
        all: {
          title: (0, n.jsx)(p.A, {
            id: "settings.chatGpt.security.sessions.allTitle",
            defaultMessage: "Log out of all devices?",
          }),
          description: (0, n.jsx)(p.A, {
            id: "settings.chatGpt.security.sessions.allDescription",
            defaultMessage:
              "This will log you out of your account on all devices, including this one. You\u2019ll need to log in again on any device you want to use.",
          }),
          confirmLabel: (0, n.jsx)(p.A, {
            id: "settings.chatGpt.security.sessions.allConfirm",
            defaultMessage: "Log out of all devices",
          }),
        },
        unavailable: {
          title: (0, n.jsx)(p.A, {
            id: "settings.chatGpt.security.sessions.unavailableTitle",
            defaultMessage: "Can\u2019t log out",
          }),
          description: (0, n.jsx)(p.A, {
            id: "settings.chatGpt.security.sessions.unavailableDescription",
            defaultMessage: "To remove this device, go back and select \u201CLog out all\u201D",
          }),
          confirmLabel: (0, n.jsx)(p.A, { id: "settings.chatGpt.security.sessions.gotIt", defaultMessage: "Got it" }),
        },
        trusted: {
          title: (0, n.jsx)(p.A, {
            id: "settings.chatGpt.security.sessions.trustedTitle",
            defaultMessage: "Log out and remove trusted device?",
          }),
          description: (0, n.jsx)(p.A, {
            id: "settings.chatGpt.security.sessions.trustedDescription",
            defaultMessage:
              "This will log out the device and remove it from your trusted devices. The device will no longer receive push notifications or be used to unlock your account.",
          }),
          confirmLabel: sG,
        },
        session: sw.Qr,
        signedOut: {
          title: (0, n.jsx)(p.A, {
            id: "settings.chatGpt.security.sessions.signedOutTitle",
            defaultMessage: "Remove trust from this device?",
          }),
          description: (0, n.jsx)(p.A, {
            id: "settings.chatGpt.security.sessions.signedOutDescription",
            defaultMessage:
              "This device is already signed out. Removing trust means you\u2019ll need to verify it\u2019s you the next time you sign in on it.",
          }),
          confirmLabel: (0, n.jsx)(p.A, { id: "settings.chatGpt.security.sessions.remove", defaultMessage: "Remove" }),
        },
      }
    function sT(e) {
      let t,
        s,
        i,
        c,
        g,
        h,
        f,
        y,
        x,
        v,
        b,
        _,
        j,
        A,
        w,
        k,
        C,
        M,
        I,
        P,
        N = (0, a.c)(67),
        { accountId: G, includeTrustedDevices: E, acknowledgeReview: T, recommendationAttempt: R, onBack: D } = e,
        O = void 0 !== E && E,
        q = void 0 !== T && T,
        F = (0, d.gh)(L.u),
        z = (0, r.jE)(),
        K = (0, d.Ul)(m.o8)
      N[0] !== G || N[1] !== O || N[2] !== K
        ? ((t = (0, eu.dI)(G, { includeTrustedDevices: O, requestUserId: K })),
          (N[0] = G),
          (N[1] = O),
          (N[2] = K),
          (N[3] = t))
        : (t = N[3])
      let W = t.sessions,
        Q = q ? "always" : W.refetchOnMount,
        $ = q ? 0 : W.staleTime
      N[4] !== W || N[5] !== Q || N[6] !== $
        ? ((s = { ...W, refetchOnMount: Q, staleTime: $ }), (N[4] = W), (N[5] = Q), (N[6] = $), (N[7] = s))
        : (s = N[7])
      let { data: Y, isError: Z, isFetching: X, isFetchedAfterMount: V, isSuccess: J, refetch: ee } = (0, o.I)(s),
        et = (0, u.useRef)(!1)
      N[8] !== z || N[9] !== F
        ? ((i = {
            mutationFn: sD,
            onSuccess: (e, t) => {
              ;(z.invalidateQueries({ queryKey: (0, sA.m)(t.accountId, t.userId).queryKey }),
                (0, eX.gM)(F, t.recommendationAttempt))
            },
          }),
          (N[8] = z),
          (N[9] = F),
          (N[10] = i))
        : (i = N[10])
      let es = (0, l.n)(i)
      ;(N[11] !== G ||
      N[12] !== q ||
      N[13] !== V ||
      N[14] !== X ||
      N[15] !== J ||
      N[16] !== R ||
      N[17] !== K ||
      N[18] !== es
        ? ((c = () => {
            q &&
              K &&
              J &&
              !X &&
              V &&
              !et.current &&
              ((et.current = !0), es.mutate({ accountId: G, userId: K, recommendationAttempt: R }))
          }),
          (g = [q, G, K, R, J, X, V, es]),
          (N[11] = G),
          (N[12] = q),
          (N[13] = V),
          (N[14] = X),
          (N[15] = J),
          (N[16] = R),
          (N[17] = K),
          (N[18] = es),
          (N[19] = c),
          (N[20] = g))
        : ((c = N[19]), (g = N[20])),
        (0, u.useEffect)(c, g))
      let [en, ea] = (0, u.useState)(null)
      N[21] !== Y || N[22] !== O
        ? ((h = null != Y && O ? [...Y.devices.filter(sR), ...Y.devices.filter(sN)] : (Y?.devices ?? [])),
          (N[21] = Y),
          (N[22] = O),
          (N[23] = h))
        : (h = N[23])
      let ei = h
      ;(N[24] === Symbol.for("react.memo_cache_sentinel")
        ? ((f = (0, n.jsx)(p.A, { id: "settings.chatGpt.security.activeSessions", defaultMessage: "Active sessions" })),
          (N[24] = f))
        : (f = N[24]),
        N[25] !== O
          ? ((y = O
              ? (0, n.jsx)(p.A, {
                  id: "settings.chatGpt.security.sessions.devicesDescriptionWithSignedOut",
                  defaultMessage:
                    "Review active sessions and devices remembered for future sign-ins. Trusted devices can receive security notifications, such as sign-in approvals. Signed-out devices can\u2019t receive these until you sign in again.",
                })
              : (0, n.jsx)(p.A, {
                  id: "settings.chatGpt.security.sessions.devicesDescription",
                  defaultMessage:
                    "Review devices with active sessions. Trusted devices can receive security notifications, such as sign-in approvals.",
                })),
            (N[25] = O),
            (N[26] = y))
          : (y = N[26]),
        N[27] !== q || N[28] !== es
          ? ((x =
              q && es.isError
                ? (0, n.jsxs)("div", {
                    role: "alert",
                    className: "flex flex-col items-start gap-3 text-sm text-secondary",
                    children: [
                      (0, n.jsx)(p.A, {
                        id: "settings.chatGpt.security.sessions.reviewError",
                        defaultMessage: "Couldn\u2019t mark this session review complete",
                      }),
                      (0, n.jsx)(U.$, {
                        color: "secondary",
                        size: "toolbar",
                        onClick: () => {
                          es.variables && es.mutate(es.variables)
                        },
                        children: (0, n.jsx)(p.A, { id: "settings.chatGpt.security.retry", defaultMessage: "Retry" }),
                      }),
                    ],
                  })
                : null),
            (N[27] = q),
            (N[28] = es),
            (N[29] = x))
          : (x = N[29]),
        N[30] !== Y || N[31] !== Z || N[32] !== ee
          ? ((v = null == Y || Z ? (0, n.jsx)(H.mK, { isError: Z, onRetry: () => void ee() }) : null),
            (N[30] = Y),
            (N[31] = Z),
            (N[32] = ee),
            (N[33] = v))
          : (v = N[33]),
        N[34] !== G || N[35] !== Y || N[36] !== ei || N[37] !== O || N[38] !== Z || N[39] !== K
          ? ((b =
              null != Y &&
              !Z &&
              (ei.length > 0
                ? (0, n.jsx)(S.t, {
                    children: ei.map((e) => {
                      let t = !!e.session_id?.trim(),
                        s = O && sN(e),
                        a = sG
                      return (
                        s
                          ? (a = sE.signedOut.confirmLabel)
                          : t ||
                            e.is_current_device ||
                            (a = (0, n.jsx)(p.A, {
                              id: "settings.chatGpt.security.sessions.info",
                              defaultMessage: "Info",
                            })),
                        (0, n.jsx)(
                          sk.bu,
                          {
                            device: e,
                            hasSession: t,
                            signedOut: s,
                            action: (0, n.jsx)(sw.lq, {
                              Button: U.$,
                              disabled: e.is_current_device,
                              onClick: () => ea({ target: e, accountId: G, userId: K }),
                              children: a,
                            }),
                          },
                          e.render_id,
                        )
                      )
                    }),
                  })
                : (0, n.jsx)("p", {
                    className: "text-sm text-secondary",
                    children: (0, n.jsx)(p.A, {
                      id: "settings.chatGpt.security.sessions.empty",
                      defaultMessage: "No active sessions",
                    }),
                  }))),
            (N[34] = G),
            (N[35] = Y),
            (N[36] = ei),
            (N[37] = O),
            (N[38] = Z),
            (N[39] = K),
            (N[40] = b))
          : (b = N[40]),
        N[41] === Symbol.for("react.memo_cache_sentinel")
          ? ((_ = (0, n.jsx)(p.A, {
              id: "settings.chatGpt.security.sessions.logOutAllLabel",
              defaultMessage: "Log out of all sessions",
            })),
            (N[41] = _))
          : (_ = N[41]),
        N[42] !== O
          ? ((j = O
              ? (0, n.jsx)(p.A, {
                  id: "settings.chatGpt.security.sessions.logOutAllDescriptionWithSignedOut",
                  defaultMessage:
                    "Log out everywhere and remove all devices from your account, including those already signed out. This may take up to 30 minutes.",
                })
              : (0, n.jsx)(p.A, {
                  id: "settings.chatGpt.security.sessions.logOutAllDescription",
                  defaultMessage:
                    "Log out of all active sessions across all devices, including this session. This may take up to 30 minutes.",
                })),
            (N[42] = O),
            (N[43] = j))
          : (j = N[43]))
      let er = !1 === W.enabled
      return (
        N[44] !== G || N[45] !== K
          ? ((A = () => ea({ target: "all", accountId: G, userId: K })), (N[44] = G), (N[45] = K), (N[46] = A))
          : (A = N[46]),
        N[47] === Symbol.for("react.memo_cache_sentinel")
          ? ((w = (0, n.jsx)(p.A, {
              id: "settings.chatGpt.security.sessions.logOutAll",
              defaultMessage: "Log out all",
            })),
            (N[47] = w))
          : (w = N[47]),
        N[48] !== er || N[49] !== A
          ? ((k = (0, n.jsx)(U.$, { color: "danger", size: "toolbar", disabled: er, onClick: A, children: w })),
            (N[48] = er),
            (N[49] = A),
            (N[50] = k))
          : (k = N[50]),
        N[51] !== j || N[52] !== k
          ? ((C = (0, n.jsx)(S.t, { children: (0, n.jsx)(B.ic, { label: _, description: j, control: k }) })),
            (N[51] = j),
            (N[52] = k),
            (N[53] = C))
          : (C = N[53]),
        N[54] !== x || N[55] !== v || N[56] !== b || N[57] !== C
          ? ((M = (0, n.jsxs)("div", { className: "flex flex-col gap-8", children: [x, v, b, C] })),
            (N[54] = x),
            (N[55] = v),
            (N[56] = b),
            (N[57] = C),
            (N[58] = M))
          : (M = N[58]),
        N[59] !== en || N[60] !== O
          ? ((I =
              null == en
                ? null
                : (0, n.jsx)(sL, { includeTrustedDevices: O, confirmation: en, onClose: () => ea(null) })),
            (N[59] = en),
            (N[60] = O),
            (N[61] = I))
          : (I = N[61]),
        N[62] !== D || N[63] !== y || N[64] !== M || N[65] !== I
          ? ((P = (0, n.jsxs)(H.kU, { onBack: D, title: f, subtitle: y, children: [M, I] })),
            (N[62] = D),
            (N[63] = y),
            (N[64] = M),
            (N[65] = I),
            (N[66] = P))
          : (P = N[66]),
        P
      )
    }
    function sR(e) {
      return !sN(e)
    }
    function sD(e) {
      return T.Request.safePost("/accounts/security/session_review/acknowledge", {
        ...(0, eu.cQ)(e.accountId, e.userId),
        retry: !1,
      })
    }
    function sO(e) {
      let t,
        s,
        i,
        r = (0, a.c)(15),
        { accountId: o, userId: l, devices: c, seeAllRef: d } = e,
        p = (0, eH.A)(),
        [g, h] = (0, u.useState)(null)
      if (r[0] !== o || r[1] !== c || r[2] !== p || r[3] !== l) {
        let e
        ;(r[5] !== o || r[6] !== p || r[7] !== l
          ? ((e = (e, t) => {
              let s = e.display_name?.trim() || e.device_model?.trim(),
                a = t + 1
              return (0, n.jsx)(
                sk.bu,
                {
                  device: e,
                  hasSession: !0,
                  variant: "overview",
                  action: e.is_current_device
                    ? null
                    : (0, n.jsx)(U.$, {
                        color: "secondary",
                        size: "actionSm",
                        className: "font-normal",
                        "aria-label": s
                          ? p.formatMessage(
                              {
                                id: "settings.chatGpt.security.overview.sessions.logOut.named",
                                defaultMessage: "Log out of session {position, number} on {deviceName}",
                              },
                              { position: a, deviceName: s },
                            )
                          : p.formatMessage(
                              {
                                id: "settings.chatGpt.security.overview.sessions.logOut.unnamed",
                                defaultMessage: "Log out of session {position, number}",
                              },
                              { position: a },
                            ),
                        onClick: (t) => h({ target: e, accountId: o, userId: l, trigger: t.currentTarget }),
                        children: sG,
                      }),
                },
                e.render_id,
              )
            }),
            (r[5] = o),
            (r[6] = p),
            (r[7] = l),
            (r[8] = e))
          : (e = r[8]),
          (t = c.slice(0, 3).map(e)),
          (r[0] = o),
          (r[1] = c),
          (r[2] = p),
          (r[3] = l),
          (r[4] = t))
      } else t = r[4]
      return (
        r[9] !== g || r[10] !== d
          ? ((s =
              null == g
                ? null
                : (0, n.jsx)(sL, {
                    confirmation: g,
                    onClose: () => h(null),
                    onCloseAutoFocus: (e) => {
                      e.preventDefault()
                      let { trigger: t } = g
                      t.isConnected && !t.disabled ? t.focus() : d.current?.focus()
                    },
                  })),
            (r[9] = g),
            (r[10] = d),
            (r[11] = s))
          : (s = r[11]),
        r[12] !== t || r[13] !== s
          ? ((i = (0, n.jsxs)(n.Fragment, { children: [t, s] })), (r[12] = t), (r[13] = s), (r[14] = i))
          : (i = r[14]),
        i
      )
    }
    function sL(e) {
      let t,
        s,
        i,
        o,
        c,
        u,
        p = (0, a.c)(30),
        { includeTrustedDevices: g, confirmation: m, onClose: y, onCloseAutoFocus: v } = e,
        b = void 0 !== g && g,
        { target: _, accountId: j, userId: A } = m,
        w = (0, d.gh)(L.u),
        k = (0, r.jE)(),
        C = (0, h.Zp)(),
        M = (0, x.KD)()
      ;(p[0] !== j || p[1] !== b || p[2] !== k || p[3] !== w || p[4] !== A
        ? ((t = async (e) => {
            let t = (0, eu.cQ)(j, A)
            if ("all" === e) {
              let e = (0, f.getBrowserChatGptAuthSnapshot)()
              w.get(tw.YV).logProductEvent(sC.Rh, {
                location: sC.a4.ACCESS_LOGOUT_ACTION_LOCATION_SETTINGS_MODAL_LOG_OUT_ALL,
                logoutType: sC.vh.ACCESS_LOGOUT_TYPE_USER_INITIATED,
              })
              let s = (0, sI.TV)({
                  logoutCaller: "settings_sessions",
                  reasonV2: sC.Hf.ACCESS_LOGOUT_REASON_V2_INTENTIONAL_USER_INITIATED_MANUAL_LOGOUT,
                  preLogoutUserId: e?.userId,
                  location: sC.a4.ACCESS_LOGOUT_ACTION_LOCATION_SETTINGS_MODAL_LOG_OUT_ALL,
                }),
                n = (0, sP.lb)("settings_sessions", "manual_confirmed", s, { accountId: j })
              return (
                await eu.IN.safePost("/accounts/logout_all", t),
                await (0, sI.q9)(s),
                { accountId: j, authSnapshot: e, navigation: n, logoutEvent: s }
              )
            }
            let s = () => k.invalidateQueries({ queryKey: (0, eu.Xh)(j, A) })
            try {
              if (b && sN(e))
                await eu.IN.safePost("/accounts/trusted_devices/revoke", {
                  ...t,
                  expectedErrorStatuses: [409],
                  requestBody: { device_id_hash: e.hashed_device_id },
                })
              else {
                if (!e.session_id?.trim() || e.is_current_device) return null
                await eu.IN.safePost("/accounts/sessions/revoke", { ...t, requestBody: { session_id: e.session_id } })
              }
            } catch (e) {
              if (sq(e)) throw e
              try {
                await s()
              } catch {}
              throw e
            }
            return (await s(), null)
          }),
          (p[0] = j),
          (p[1] = b),
          (p[2] = k),
          (p[3] = w),
          (p[4] = A),
          (p[5] = t))
        : (t = p[5]),
        p[6] !== C || p[7] !== M
          ? ((s = (e) => {
              if (
                null == e ||
                !(function ({ accountId: e, authSnapshot: t }) {
                  if (null == t || (0, f.isBrowserWorkspaceSwitchPending)()) return !1
                  let s = t.accountId,
                    n = t.accountUserId
                  if (!sS(e) || !sS(s) || !sS(n) || s !== e) return !1
                  let a = (0, f.getBrowserChatGptAuthSnapshot)()
                  return (
                    null != a &&
                    a.accountId === s &&
                    a.accountUserId === n &&
                    (null == t.userId || null == a.userId || a.userId === t.userId)
                  )
                })(e)
              )
                return
              let t = (0, sP.W3)("/auth/logout", e.navigation, e.logoutEvent)
              ;((0, f.markBrowserChatGptSignedOut)(),
                C(t, { replace: !0, state: "complete-browser-logout" }),
                (0, sM.v)(M))
            }),
            (p[6] = C),
            (p[7] = M),
            (p[8] = s))
          : (s = p[8]),
        p[9] !== t || p[10] !== s
          ? ((i = { mutationFn: t, onSuccess: s }), (p[9] = t), (p[10] = s), (p[11] = i))
          : (i = p[11]))
      let I = (0, l.n)(i)
      p[12] !== _ || p[13] !== b
        ? ((o = "session"),
          "all" === _
            ? (o = "all")
            : b && sN(_)
              ? (o = "signedOut")
              : _.session_id?.trim()
                ? _.is_trusted_device && (o = "trusted")
                : (o = "unavailable"),
          (p[12] = _),
          (p[13] = b),
          (p[14] = o))
        : (o = p[14])
      let P = sE[o],
        N = sE[o],
        S = "unavailable" === o
      p[15] !== _ || p[16] !== o || p[17] !== y || p[18] !== I
        ? ((c = () =>
            "unavailable" === o
              ? y()
              : I.mutate(_, {
                  onSuccess: y,
                  onError: (e) => {
                    "signedOut" === o && q.FetchError.hasStatus(e, 409) && !sq(e) && y()
                  },
                })),
          (p[15] = _),
          (p[16] = o),
          (p[17] = y),
          (p[18] = I),
          (p[19] = c))
        : (c = p[19])
      let G = sE[o]
      return (
        p[20] !== y ||
        p[21] !== v ||
        p[22] !== I.isError ||
        p[23] !== I.isPending ||
        p[24] !== G.description ||
        p[25] !== P.title ||
        p[26] !== N.confirmLabel ||
        p[27] !== S ||
        p[28] !== c
          ? ((u = (0, n.jsx)(H.i$, {
              title: P.title,
              confirmLabel: N.confirmLabel,
              informational: S,
              onConfirm: c,
              onClose: y,
              onCloseAutoFocus: v,
              isPending: I.isPending,
              isError: I.isError,
              children: G.description,
            })),
            (p[20] = y),
            (p[21] = v),
            (p[22] = I.isError),
            (p[23] = I.isPending),
            (p[24] = G.description),
            (p[25] = P.title),
            (p[26] = N.confirmLabel),
            (p[27] = S),
            (p[28] = c),
            (p[29] = u))
          : (u = p[29]),
        u
      )
    }
    function sq(e) {
      return (
        (e instanceof q.FetchError && "account_changed" === e.errorCode) ||
        (e instanceof DOMException && "AbortError" === e.name)
      )
    }
    ;(0, w._)(
      async function () {
        return () => null
      },
      {
        fallback: ({ isSubview: e, onBack: t }) =>
          e
            ? (0, n.jsx)(H.kU, {
                title: (0, n.jsx)(N.s, { slug: "security" }),
                onBack: t,
                children: (0, n.jsx)(H.mK, { isError: !1, onRetry: () => window.location.reload() }),
              })
            : null,
        errorFallback: ({ isSubview: e, onBack: t }) => {
          let s = (0, n.jsx)(H.mK, { isError: !0, onRetry: () => window.location.reload() })
          return e ? (0, n.jsx)(H.kU, { title: (0, n.jsx)(N.s, { slug: "security" }), onBack: t, children: s }) : null
        },
      },
    )
    let sU = (0, u.lazy)(async () => ({ default: (await s.e(300152).then(() => s("zfFb"))).SecurityHistorySettings })),
      sF = (0, u.lazy)(async () => ({ default: (await s.e(639537).then(() => s("vUVa"))).OrderYubikeyDialog }))
    function sz() {
      let e,
        t = (0, a.c)(2),
        s = (0, d.Ul)(b.Sk)
      return (
        t[0] !== s
          ? ((e = null == s ? (0, n.jsx)(k.y, {}) : (0, n.jsx)(sK, { accountId: s }, s)), (t[0] = s), (t[1] = e))
          : (e = t[1]),
        e
      )
    }
    function sK(e) {
      let t,
        s,
        i,
        c,
        g,
        b,
        _,
        j,
        w,
        T,
        R,
        D,
        O,
        L,
        q,
        U,
        F,
        z,
        K,
        B,
        W,
        Q,
        $,
        Y,
        Z,
        V,
        J,
        ee,
        es,
        en,
        er,
        eo,
        el,
        ec,
        ed,
        ep,
        eg,
        eh = (0, a.c)(218),
        { accountId: em } = e,
        ef = (0, x.As)(),
        ey = (0, d.Ul)(m.o8),
        ex = (0, r.jE)(),
        ev = (0, h.zy)(),
        eb = (0, h.Zp)(),
        [e_, ej] = (0, h.ok)(),
        eA = (0, u.useRef)(null),
        { data: ew } = (0, d._U)(v.t, em),
        ek = (0, G.Zj)("3325635058"),
        eC = !ek || (!ef.isLoading && null != ef.userId && ef.accountId === em),
        eG = (0, G.Zj)("3219370863")
      eh[0] !== em || eh[1] !== ev.state || eh[2] !== ey || eh[3] !== eG
        ? (((t = (0, eu.dI)(em, { includeTrustedDevices: eG, requestUserId: ey })).mfa.refetchOnMount =
            !(0, P.TK)(ev.state) || "always"),
          (eh[0] = em),
          (eh[1] = ev.state),
          (eh[2] = ey),
          (eh[3] = eG),
          (eh[4] = t))
        : (t = eh[4])
      let { data: eE, isError: eT, refetch: eR } = (0, o.I)(t.mfa)
      eh[5] !== eE || eh[6] !== e_ ? ((s = (0, eM.UC)(e_, eE)), (eh[5] = eE), (eh[6] = e_), (eh[7] = s)) : (s = eh[7])
      let eD = s,
        { data: eO, isSuccess: eL } = (0, o.I)(t.sessions)
      eh[8] !== eO?.devices || eh[9] !== eO?.devices.filter || eh[10] !== eL
        ? ((i = eL ? eO?.devices.filter(sQ).length : void 0),
          (eh[8] = eO?.devices),
          (eh[9] = eO?.devices.filter),
          (eh[10] = eL),
          (eh[11] = i))
        : (i = eh[11])
      let eq = i
      eh[12] !== em ? ((c = { accountId: em }), (eh[12] = em), (eh[13] = c)) : (c = eh[13])
      let eU = (0, d._U)(ea.kU, c)
      ;(0, G.Zj)("2726095122")
      let eF = eU.accountPin,
        ez = null != ew && !0 !== ew.account.is_fedramp_compliant_workspace,
        eK = eU.linkedApps,
        eB = eK && !0 === t.linkedApps.enabled
      eh[14] !== t.linkedApps || eh[15] !== eB
        ? ((g = { ...t.linkedApps, enabled: eB, staleTime: E.D.ONE_MINUTE }),
          (eh[14] = t.linkedApps),
          (eh[15] = eB),
          (eh[16] = g))
        : (g = eh[16])
      let { data: eW } = (0, o.I)(g),
        eH = null == eW ? void 0 : (eW.third_party_items ?? []).filter(eu.Ii),
        eQ = eK && eH?.length !== 0,
        e$ = eO?.devices.length
      eh[17] !== eO?.devices || eh[18] !== eO?.devices.filter
        ? ((b = eO?.devices.filter(sH)), (eh[17] = eO?.devices), (eh[18] = eO?.devices.filter), (eh[19] = b))
        : (b = eh[19])
      let eY = b,
        eZ = null != ef.email
      eh[20] !== ew?.features
        ? ((_ = ew?.features?.includes("mfa")), (eh[20] = ew?.features), (eh[21] = _))
        : (_ = eh[21])
      let eX = !0 === _,
        eV = eE?.mfa_enabled_v2 === !0
      eh[22] !== eV || eh[23] !== eZ || eh[24] !== eX
        ? ((j = (0, ea.uF)(eZ, eX, eV)), (eh[22] = eV), (eh[23] = eZ), (eh[24] = eX), (eh[25] = j))
        : (j = eh[25])
      let e0 = j,
        e1 = e0 && void 0 === eE && !eT
      eh[26] !== e_ ? ((w = e_.get("view")), (eh[26] = e_), (eh[27] = w)) : (w = eh[27])
      let e2 = w,
        e3 = (0, h.B6)("/security-settings", ev.pathname) ? "/security-settings" : "/settings/security"
      eh[28] !== ev.state ? ((T = (0, P.TK)(ev.state)), (eh[28] = ev.state), (eh[29] = T)) : (T = eh[29])
      let e4 = T
      ;(eh[30] !== em || eh[31] !== ef.userId || eh[32] !== e4 || eh[33] !== ex
        ? ((R = () => {
            e4 && ef.userId && ex.invalidateQueries({ queryKey: (0, sA.m)(em, ef.userId).queryKey })
          }),
          (D = [em, ef.userId, e4, ex]),
          (eh[30] = em),
          (eh[31] = ef.userId),
          (eh[32] = e4),
          (eh[33] = ex),
          (eh[34] = R),
          (eh[35] = D))
        : ((R = eh[34]), (D = eh[35])),
        (0, u.useEffect)(R, D),
        eh[36] !== em || eh[37] !== ef.userId || eh[38] !== ev.state || eh[39] !== e_ || eh[40] !== ej || eh[41] !== e2
          ? ((O = () => {
              let e = ef.userId
              if (
                "advanced-protection" !== e2 ||
                "true" !== e_.get("apm_disable_confirm") ||
                e_.has("apm_account_id") ||
                null == e
              )
                return
              let t = !1
              return (
                (0, f.loadBrowserChatGptAuth)()
                  .then((s) => {
                    !t &&
                      null != s &&
                      (0, y.s)(s, { accountId: em, userId: e }) &&
                      (0, eM.m)(s.accessToken) &&
                      ej(
                        (e) => {
                          if (
                            "advanced-protection" !== e.get("view") ||
                            "true" !== e.get("apm_disable_confirm") ||
                            e.has("apm_account_id")
                          )
                            return e
                          let t = new URLSearchParams(e)
                          return (t.append("apm_account_id", em), t)
                        },
                        { replace: !0, state: ev.state },
                      )
                  })
                  .catch(sW),
                () => {
                  t = !0
                }
              )
            }),
            (L = [em, ef.userId, ev.state, e_, ej, e2]),
            (eh[36] = em),
            (eh[37] = ef.userId),
            (eh[38] = ev.state),
            (eh[39] = e_),
            (eh[40] = ej),
            (eh[41] = e2),
            (eh[42] = O),
            (eh[43] = L))
          : ((O = eh[42]), (L = eh[43])),
        (0, u.useEffect)(O, L),
        eh[44] === Symbol.for("react.memo_cache_sentinel") ? ((q = { mutationFn: sB }), (eh[44] = q)) : (q = eh[44]))
      let e5 = (0, l.n)(q),
        { mutate: e6, variables: e7 } = e5
      eh[45] !== em ||
      eh[46] !== ev.hash ||
      eh[47] !== ev.pathname ||
      eh[48] !== ev.state ||
      eh[49] !== eb ||
      eh[50] !== e_ ||
      eh[51] !== ey ||
      eh[52] !== e2
        ? ((U = (e, t, s) => {
            if (null == e && (0, P.Qt)(ev.state)) return void eb(-1)
            let n = new URLSearchParams(e_)
            ;(null == e ? n.delete("view") : n.set("view", e),
              "account-pin" !== e && n.delete(X.Aj),
              "advanced-protection" !== e && (n.delete("apm_disable_confirm"), n.delete("apm_account_id")),
              "linked-apps" === e2 && "linked-apps" !== e && (n.delete("tab"), n.delete("client_id")))
            let a = "linked-apps" === e && null != s && ey ? { accountId: em, userId: ey } : void 0
            ;(null != a && null != s && n.set("client_id", s),
              eb(
                { pathname: ev.pathname, search: 0 === n.size ? "" : `?${n.toString()}`, hash: ev.hash },
                {
                  replace: null == e,
                  state:
                    null == e
                      ? ev.state
                      : {
                          securitySubviewHasParent: !0,
                          securityLinkedAppSelectionOwner: a,
                          linkedAppDetailFromOverview: null != a || void 0,
                          securitySessionReviewIntent:
                            "sessions" === e && void 0 !== t && ey
                              ? { accountId: em, userId: ey, recommendationAttempt: t ?? void 0 }
                              : void 0,
                        },
                },
              ))
          }),
          (eh[45] = em),
          (eh[46] = ev.hash),
          (eh[47] = ev.pathname),
          (eh[48] = ev.state),
          (eh[49] = eb),
          (eh[50] = e_),
          (eh[51] = ey),
          (eh[52] = e2),
          (eh[53] = U))
        : (U = eh[53])
      let e8 = U
      eh[54] !== em || eh[55] !== ev.state || eh[56] !== e_ || eh[57] !== ej
        ? ((F = () => {
            let e = new URLSearchParams(e_)
            ;(e.set("view", "advanced-protection"),
              e.set("apm_disable_confirm", "true"),
              e.set("apm_account_id", em),
              ej(e, { replace: !0, state: ev.state }))
          }),
          (eh[54] = em),
          (eh[55] = ev.state),
          (eh[56] = e_),
          (eh[57] = ej),
          (eh[58] = F))
        : (F = eh[58])
      let e9 = F
      eh[59] !== ev.state || eh[60] !== e_ || eh[61] !== ej
        ? ((z = () => {
            let e = new URLSearchParams(e_)
            ;(e.delete("apm_disable_confirm"), e.delete("apm_account_id"), ej(e, { replace: !0, state: ev.state }))
          }),
          (eh[59] = ev.state),
          (eh[60] = e_),
          (eh[61] = ej),
          (eh[62] = z))
        : (z = eh[62])
      let tt = z
      eh[63] !== e_ || eh[64] !== e6 || eh[65] !== ej
        ? ((K = (e, t) => {
            let s = void 0 === t ? null : t
            e6(s ? { ...e, actionAttemptId: s.actionAttemptId } : e, {
              onSuccess: (e, t) => {
                if ("object" == typeof e) return void window.location.assign(e.redirectUrl)
                if ("ready" !== e) return
                let s = new URLSearchParams(e_)
                ;(s.set("action", t.action),
                  s.set("factor", t.factor),
                  void 0 !== t.actionAttemptId
                    ? s.set("action_attempt_id", t.actionAttemptId)
                    : s.delete("action_attempt_id"),
                  "disable" === t.action ? s.set("factor_id", t.factorId) : s.delete("factor_id"),
                  ej(s))
              },
            })
          }),
          (eh[63] = e_),
          (eh[64] = e6),
          (eh[65] = ej),
          (eh[66] = K))
        : (K = eh[66])
      let ts = K
      eh[67] !== e_ || eh[68] !== ej
        ? ((B = () => {
            let e = new URLSearchParams(e_)
            ;(e.delete("action"),
              e.delete("factor"),
              e.delete("factor_id"),
              e.delete("action_attempt_id"),
              "passkey_created" === e.get("_tm") && e.delete("_tm"),
              ej(e, { replace: !0 }))
          }),
          (eh[67] = e_),
          (eh[68] = ej),
          (eh[69] = B))
        : (B = eh[69])
      let tn = B
      eh[70] !== em || eh[71] !== e8 || eh[72] !== ek || eh[73] !== eF
        ? ((W = eF ? (0, n.jsx)(ei, { accountId: em, showStatus: ek, onOpen: () => e8("account-pin") }) : null),
          (eh[70] = em),
          (eh[71] = e8),
          (eh[72] = ek),
          (eh[73] = eF),
          (eh[74] = W))
        : (W = eh[74])
      let ta = W,
        tr = C.P,
        to = ek ? "overview" : void 0
      ;(eh[75] !== ek
        ? ((Q = ek
            ? void 0
            : (0, n.jsx)(p.A, {
                id: "settings.overview.security",
                defaultMessage: "Manage how you sign in and which apps can access your account",
              })),
          (eh[75] = ek),
          (eh[76] = Q))
        : (Q = eh[76]),
        eh[77] === Symbol.for("react.memo_cache_sentinel")
          ? (($ = (0, n.jsx)(N.s, { slug: "security" })), (eh[77] = $))
          : ($ = eh[77]),
        eh[78] !== e8 ? ((Y = () => e8("advanced-protection")), (eh[78] = e8), (eh[79] = Y)) : (Y = eh[79]),
        eh[80] !== em || eh[81] !== ek || eh[82] !== Y
          ? ((Z = (0, n.jsx)(eP, { accountId: em, overviewRedesignEnabled: ek, onManage: Y })),
            (eh[80] = em),
            (eh[81] = ek),
            (eh[82] = Y),
            (eh[83] = Z))
          : (Z = eh[83]),
        eh[84] !== e1 || eh[85] !== eR
          ? ((V = e1 ? (0, n.jsx)(H.mK, { isError: !1, onRetry: () => void eR() }) : null),
            (eh[84] = e1),
            (eh[85] = eR),
            (eh[86] = V))
          : (V = eh[86]),
        eh[87] !== em ||
        eh[88] !== eD ||
        eh[89] !== ef.userId ||
        eh[90] !== ts ||
        eh[91] !== e3 ||
        eh[92] !== eE ||
        eh[93] !== eT ||
        eh[94] !== e8 ||
        eh[95] !== ek ||
        eh[96] !== e5.isPending ||
        eh[97] !== eC ||
        eh[98] !== e0
          ? ((J = eC
              ? (0, n.jsx)(
                  sg,
                  {
                    accountId: em,
                    passkeyCount: e0 && !eT ? eE?.factors.passkeys.length : void 0,
                    onOpenPasskeys: () => e8("passkeys"),
                    redesign: ek
                      ? {
                          emailReturnRoute: e3,
                          passkeyEnrollmentPending:
                            e5.isPending || (eD?.action === "enable" && "passkey" === eD.factor),
                          onAddPasskey: () => ts({ action: "enable", factor: "passkey" }),
                        }
                      : void 0,
                  },
                  ek ? (ef.userId ?? void 0) : void 0,
                )
              : null),
            (eh[87] = em),
            (eh[88] = eD),
            (eh[89] = ef.userId),
            (eh[90] = ts),
            (eh[91] = e3),
            (eh[92] = eE),
            (eh[93] = eT),
            (eh[94] = e8),
            (eh[95] = ek),
            (eh[96] = e5.isPending),
            (eh[97] = eC),
            (eh[98] = e0),
            (eh[99] = J))
          : (J = eh[99]),
        eh[100] !== ta || eh[101] !== ek
          ? ((ee = ek
              ? null
              : (0, n.jsxs)(n.Fragment, { children: [null, ta ? (0, n.jsx)(S.t, { children: ta }) : null] })),
            (eh[100] = ta),
            (eh[101] = ek),
            (eh[102] = ee))
          : (ee = eh[102]),
        eh[103] !== em ||
        eh[104] !== eq ||
        eh[105] !== ts ||
        eh[106] !== e8 ||
        eh[107] !== ek ||
        eh[108] !== e5.isPending ||
        eh[109] !== e0
          ? ((es = e0
              ? (0, n.jsx)(eJ, {
                  accountId: em,
                  activeTrustedDeviceCount: eq,
                  pending: e5.isPending,
                  showLoading: !1,
                  overviewRedesignEnabled: ek,
                  onAction: ts,
                  onOpenAdvancedProtection: () => e8("advanced-protection"),
                })
              : null),
            (eh[103] = em),
            (eh[104] = eq),
            (eh[105] = ts),
            (eh[106] = e8),
            (eh[107] = ek),
            (eh[108] = e5.isPending),
            (eh[109] = e0),
            (eh[110] = es))
          : (es = eh[110]))
      let tl = ek
        ? (0, n.jsxs)(n.Fragment, {
            children: [
              eK && !eQ && null != eW
                ? (0, n.jsx)(sZ, { accountId: em, linkedApps: eW, onClick: () => e8("linked-apps") })
                : null,
              eQ
                ? (0, n.jsx)(sJ, {
                    title: (0, n.jsx)(p.A, { ...ea.pY.linkedApps }),
                    entry: ea.B4.linkedApps,
                    accessibleLabel: (0, n.jsx)(p.A, {
                      id: "settings.chatGpt.security.overview.linkedApps.action",
                      defaultMessage: "See all apps",
                    }),
                    count: eH?.length,
                    preview: eH
                      ?.slice(0, 3)
                      .map((e) => (0, n.jsx)(tJ, { app: e, onOpen: () => e8("linked-apps", void 0, e.id) }, e.id)),
                    onClick: () => e8("linked-apps"),
                  })
                : null,
              (0, n.jsx)(sJ, {
                rowRef: eA,
                title: (0, n.jsx)(p.A, { ...ea.pY.sessions }),
                entry: ea.B4.sessions,
                subtitle: (0, n.jsx)(p.A, {
                  id: "settings.chatGpt.security.overview.sessions.logoutAdvice",
                  defaultMessage: "Log out of any sessions you don\u2019t recognize.",
                }),
                accessibleLabel: (0, n.jsx)(p.A, {
                  id: "settings.chatGpt.security.overview.sessions.action",
                  defaultMessage: "See all devices",
                }),
                count: eY?.length,
                preview: (0, n.jsx)(
                  sO,
                  { accountId: em, userId: ey, devices: eL ? (eY ?? []) : [], seeAllRef: eA },
                  ey,
                ),
                onClick: () => e8("sessions"),
              }),
              (0, n.jsx)(s$, { accountId: em, showPreview: !0, onClick: () => e8("history") }),
            ],
          })
        : (0, n.jsxs)(n.Fragment, {
            children: [
              (0, n.jsxs)(I.X, {
                children: [
                  (0, n.jsx)(I.X.Header, {
                    title: (0, n.jsx)(p.A, { id: "settings.chatGpt.security.sessions", defaultMessage: "Sessions" }),
                  }),
                  (0, n.jsx)(I.X.Content, {
                    children: (0, n.jsxs)(S.t, {
                      children: [
                        (0, n.jsx)(M.kk, {
                          edgeRounding: "surface",
                          entry: ea.B4.sessions,
                          onClick: () => e8("sessions"),
                          trailing: (0, n.jsxs)(n.Fragment, { children: [e$, (0, n.jsx)(A.uM3, {})] }),
                        }),
                        (0, n.jsx)(s$, { accountId: em, showPreview: !1, onClick: () => e8("history") }),
                      ],
                    }),
                  }),
                ],
              }),
              eK
                ? (0, n.jsxs)(I.X, {
                    children: [
                      (0, n.jsx)(I.X.Header, {
                        title: (0, n.jsx)(p.A, {
                          id: "settings.chatGpt.security.loginConnections.title",
                          defaultMessage: "Login connections",
                        }),
                      }),
                      (0, n.jsx)(I.X.Content, {
                        children: (0, n.jsx)(S.t, {
                          children: (0, n.jsx)(M.kk, {
                            edgeRounding: "surface",
                            entry: ea.B4.linkedApps,
                            onClick: () => e8("linked-apps"),
                            trailing: (0, n.jsxs)(n.Fragment, {
                              children: [
                                null == eW ? null : eW.items.length + (eW.third_party_items?.length ?? 0),
                                (0, n.jsx)(A.uM3, {}),
                              ],
                            }),
                          }),
                        }),
                      }),
                    ],
                  })
                : null,
            ],
          })
      ;(eh[111] !== em || eh[112] !== e8 || eh[113] !== ek
        ? ((en = ek
            ? null
            : (0, n.jsx)(eN, { accountId: em, onOpenAdvancedProtection: () => e8("advanced-protection") })),
          (eh[111] = em),
          (eh[112] = e8),
          (eh[113] = ek),
          (eh[114] = en))
        : (en = eh[114]),
        eh[115] !== em || eh[116] !== ta || eh[117] !== e8 || eh[118] !== ek
          ? ((er = ek
              ? (e) =>
                  (0, n.jsx)(eN, {
                    accountId: em,
                    onOpenAdvancedProtection: () => e8("advanced-protection"),
                    additionalProtection: { accountPin: ta, biometric: null, deviceCode: e },
                  })
              : void 0),
            (eh[115] = em),
            (eh[116] = ta),
            (eh[117] = e8),
            (eh[118] = ek),
            (eh[119] = er))
          : (er = eh[119]),
        eh[120] !== em || eh[121] !== ek || eh[122] !== er
          ? ((eo = (0, n.jsx)(ti, { accountId: em, overviewRedesignEnabled: ek, renderAdditionalProtection: er })),
            (eh[120] = em),
            (eh[121] = ek),
            (eh[122] = er),
            (eh[123] = eo))
          : (eo = eh[123]),
        eh[124] !== tr ||
        eh[125] !== to ||
        eh[126] !== Q ||
        eh[127] !== $ ||
        eh[128] !== Z ||
        eh[129] !== V ||
        eh[130] !== J ||
        eh[131] !== ee ||
        eh[132] !== es ||
        eh[133] !== tl ||
        eh[134] !== en ||
        eh[135] !== eo
          ? ((el = (0, n.jsxs)(tr, {
              variant: to,
              overview: Q,
              ref: s0,
              title: $,
              children: [Z, V, null, J, ee, es, tl, en, eo],
            })),
            (eh[124] = tr),
            (eh[125] = to),
            (eh[126] = Q),
            (eh[127] = $),
            (eh[128] = Z),
            (eh[129] = V),
            (eh[130] = J),
            (eh[131] = ee),
            (eh[132] = es),
            (eh[133] = tl),
            (eh[134] = en),
            (eh[135] = eo),
            (eh[136] = el))
          : (el = eh[136]))
      let tc = el
      if ("advanced-protection" === e2) {
        let e, t, s
        ;(eh[137] !== em || eh[138] !== e_
          ? ((e = (0, eM.PW)(e_, em)), (eh[137] = em), (eh[138] = e_), (eh[139] = e))
          : (e = eh[139]),
          eh[140] !== e8 ? ((t = () => e8(null)), (eh[140] = e8), (eh[141] = t)) : (t = eh[141]),
          eh[142] !== em || eh[143] !== tt || eh[144] !== e9 || eh[145] !== e || eh[146] !== t
            ? ((s = (0, n.jsx)(eS, {
                accountId: em,
                disableConfirmationRequested: e,
                onBack: t,
                onClearDisableConfirmation: tt,
                onRequestDisableConfirmation: e9,
              })),
              (eh[142] = em),
              (eh[143] = tt),
              (eh[144] = e9),
              (eh[145] = e),
              (eh[146] = t),
              (eh[147] = s))
            : (s = eh[147]),
          (tc = s))
      } else if ("sessions" === e2) {
        let e,
          t,
          s,
          a,
          i = `${eG ? "trusted-devices" : "sessions"}:${em}:${ey}`
        ;(eh[148] !== em || eh[149] !== ev.state || eh[150] !== ey
          ? ((e = (0, P.z7)(ev.state, em, ey)), (eh[148] = em), (eh[149] = ev.state), (eh[150] = ey), (eh[151] = e))
          : (e = eh[151]),
          eh[152] !== em || eh[153] !== ev.state || eh[154] !== ey
            ? ((t = (0, P.x9)(ev.state, "securitySessionReviewIntent", em, ey)),
              (eh[152] = em),
              (eh[153] = ev.state),
              (eh[154] = ey),
              (eh[155] = t))
            : (t = eh[155]),
          eh[156] !== e8 ? ((s = () => e8(null)), (eh[156] = e8), (eh[157] = s)) : (s = eh[157]),
          eh[158] !== em || eh[159] !== eG || eh[160] !== i || eh[161] !== e || eh[162] !== t || eh[163] !== s
            ? ((a = (0, n.jsx)(
                sT,
                { accountId: em, includeTrustedDevices: eG, acknowledgeReview: e, recommendationAttempt: t, onBack: s },
                i,
              )),
              (eh[158] = em),
              (eh[159] = eG),
              (eh[160] = i),
              (eh[161] = e),
              (eh[162] = t),
              (eh[163] = s),
              (eh[164] = a))
            : (a = eh[164]),
          (tc = a))
      } else if ("biometric-factors" === e2) {
        let e
        ;(eh[165] !== tc
          ? ((e = (0, n.jsxs)(n.Fragment, { children: [null, (0, n.jsx)(n.Fragment, { children: tc })] })),
            (eh[165] = tc),
            (eh[166] = e))
          : (e = eh[166]),
          (tc = e))
      } else if ("history" === e2) {
        let e, t, s
        ;(eh[167] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(k.y, {})), (eh[167] = e))
          : (e = eh[167]),
          eh[168] !== e8 ? ((t = () => e8(null)), (eh[168] = e8), (eh[169] = t)) : (t = eh[169]),
          eh[170] !== em || eh[171] !== ey || eh[172] !== t
            ? ((s = (0, n.jsx)(u.Suspense, {
                fallback: e,
                children: (0, n.jsx)(sU, { accountId: em, userId: ey, onBack: t }, ey),
              })),
              (eh[170] = em),
              (eh[171] = ey),
              (eh[172] = t),
              (eh[173] = s))
            : (s = eh[173]),
          (tc = s))
      } else if ("linked-apps" === e2 && eK) {
        let e, t
        ;(eh[174] !== e8 ? ((e = () => e8(null)), (eh[174] = e8), (eh[175] = e)) : (e = eh[175]),
          eh[176] !== em || eh[177] !== e
            ? ((t = (0, n.jsx)(t4, { accountId: em, onBack: e })), (eh[176] = em), (eh[177] = e), (eh[178] = t))
            : (t = eh[178]),
          (tc = t))
      } else if ("account-pin" === e2 && eF) {
        let e, t
        ;(eh[179] !== e8 ? ((e = () => e8(null)), (eh[179] = e8), (eh[180] = e)) : (e = eh[180]),
          eh[181] !== em || eh[182] !== e
            ? ((t = (0, n.jsx)(et, { accountId: em, onBack: e })), (eh[181] = em), (eh[182] = e), (eh[183] = t))
            : (t = eh[183]),
          (tc = t))
      } else if (("passkeys" === e2 || "yubikey" === e2) && e0) {
        let e, t, s
        ;(eh[184] !== e8 || eh[185] !== ez
          ? ((e = ez ? () => e8("yubikey") : void 0), (eh[184] = e8), (eh[185] = ez), (eh[186] = e))
          : (e = eh[186]),
          eh[187] !== e8 ? ((t = () => e8(null)), (eh[187] = e8), (eh[188] = t)) : (t = eh[188]),
          eh[189] !== em || eh[190] !== ts || eh[191] !== e5.isPending || eh[192] !== e || eh[193] !== t
            ? ((s = (0, n.jsx)(sb, { accountId: em, pending: e5.isPending, onAction: ts, onOrder: e, onBack: t })),
              (eh[189] = em),
              (eh[190] = ts),
              (eh[191] = e5.isPending),
              (eh[192] = e),
              (eh[193] = t),
              (eh[194] = s))
            : (s = eh[194]),
          (tc = s))
      }
      return (
        eh[195] !== em ||
        eh[196] !== ev.state ||
        eh[197] !== eb ||
        eh[198] !== e_ ||
        eh[199] !== ej ||
        eh[200] !== e0 ||
        eh[201] !== ez ||
        eh[202] !== e2
          ? ((ec =
              "yubikey" === e2 && e0 && ez
                ? (0, n.jsx)(u.Suspense, {
                    fallback: (0, n.jsx)(k.y, {}),
                    children: (0, n.jsx)(sF, {
                      accountId: em,
                      onClose: () => {
                        if ((0, P.Qt)(ev.state)) eb(-1)
                        else {
                          let e = new URLSearchParams(e_)
                          ;(e.set("view", "passkeys"), ej(e, { replace: !0 }))
                        }
                      },
                    }),
                  })
                : null),
            (eh[195] = em),
            (eh[196] = ev.state),
            (eh[197] = eb),
            (eh[198] = e_),
            (eh[199] = ej),
            (eh[200] = e0),
            (eh[201] = ez),
            (eh[202] = e2),
            (eh[203] = ec))
          : (ec = eh[203]),
        eh[204] !== ts || eh[205] !== e7 || eh[206] !== e5
          ? ((ed =
              e5.isError || "failed" === e5.data
                ? (0, n.jsx)(eI, {
                    onClose: () => e5.reset(),
                    onRetry: e7?.factor === "passkey" ? () => ts(e7) : void 0,
                  })
                : null),
            (eh[204] = ts),
            (eh[205] = e7),
            (eh[206] = e5),
            (eh[207] = ed))
          : (ed = eh[207]),
        eh[208] !== em || eh[209] !== eD || eh[210] !== tn || eh[211] !== e0
          ? ((ep =
              eD && "complete" !== eD.action && (e0 || "enable" === eD.action)
                ? (0, n.jsx)(te, { accountId: em, action: eD, onClose: tn })
                : null),
            (eh[208] = em),
            (eh[209] = eD),
            (eh[210] = tn),
            (eh[211] = e0),
            (eh[212] = ep))
          : (ep = eh[212]),
        eh[213] !== tc || eh[214] !== ec || eh[215] !== ed || eh[216] !== ep
          ? ((eg = (0, n.jsxs)(n.Fragment, { children: [tc, ec, ed, ep] })),
            (eh[213] = tc),
            (eh[214] = ec),
            (eh[215] = ed),
            (eh[216] = ep),
            (eh[217] = eg))
          : (eg = eh[217]),
        eg
      )
    }
    function sB(e) {
      return (0, eM._M)(e)
    }
    function sW() {}
    function sH(e) {
      return e.is_current_device || !!e.session_id?.trim()
    }
    function sQ(e) {
      return e.is_trusted_device && !sN(e)
    }
    function s$(e) {
      let t,
        s,
        i,
        r,
        o,
        l,
        c = (0, a.c)(14),
        { accountId: u, showPreview: g, onClick: h } = e
      c[0] !== u || c[1] !== g
        ? ((t = { accountId: u, showPreview: g }), (c[0] = u), (c[1] = g), (c[2] = t))
        : (t = c[2])
      let { data: m, isSuccess: f } = (0, d._U)(ea.J2, t)
      if (!f || 0 === m.length) return null
      if (!g) {
        let e, t
        return (
          c[3] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, n.jsx)(A.uM3, {})), (c[3] = e)) : (e = c[3]),
          c[4] !== h
            ? ((t = (0, n.jsx)(M.kk, {
                ref: s1,
                edgeRounding: "surface",
                entry: ea.B4.history,
                onClick: h,
                trailing: e,
              })),
              (c[4] = h),
              (c[5] = t))
            : (t = c[5]),
          t
        )
      }
      return (
        c[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, n.jsx)(p.A, { ...to.d.title })),
            (i = (0, n.jsx)(p.A, {
              id: "settings.chatGpt.security.overview.history.description",
              defaultMessage: "Review logins and security changes for your account.",
            })),
            (r = (0, n.jsx)(p.A, {
              id: "settings.chatGpt.security.overview.history.action",
              defaultMessage: "See all security history",
            })),
            (c[6] = s),
            (c[7] = i),
            (c[8] = r))
          : ((s = c[6]), (i = c[7]), (r = c[8])),
        c[9] !== m ? ((o = m.map(sY)), (c[9] = m), (c[10] = o)) : (o = c[10]),
        c[11] !== h || c[12] !== o
          ? ((l = (0, n.jsx)(sJ, {
              rowRef: s1,
              entry: ea.B4.history,
              title: s,
              subtitle: i,
              accessibleLabel: r,
              preview: o,
              onClick: h,
            })),
            (c[11] = h),
            (c[12] = o),
            (c[13] = l))
          : (l = c[13]),
        l
      )
    }
    function sY(e) {
      return (0, n.jsx)(tr.r, { event: e, preview: !0 }, `${e.event_type}:${e.id}`)
    }
    function sZ(e) {
      let t,
        s,
        i,
        r,
        o,
        l = (0, a.c)(13),
        { accountId: u, linkedApps: p, onClick: g } = e,
        h = (0, d.Ul)(m.o8)
      l[0] !== p.items.length || l[1] !== p.third_party_items
        ? ((t = p.items.length > 0 || p.third_party_items?.some(tg) === !0),
          (l[0] = p.items.length),
          (l[1] = p.third_party_items),
          (l[2] = t))
        : (t = l[2])
      let f = t
      ;(l[3] !== u || l[4] !== f || l[5] !== p.third_party_items || l[6] !== h
        ? ((s =
            f || !h
              ? []
              : (p.third_party_items ?? []).filter(sV).map((e) => ({ ...tc(u, e.id, h), refetchOnMount: "always" }))),
          (l[3] = u),
          (l[4] = f),
          (l[5] = p.third_party_items),
          (l[6] = h),
          (l[7] = s))
        : (s = l[7]),
        l[8] !== s ? ((i = { queries: s }), (l[8] = s), (l[9] = i)) : (i = l[9]))
      let y = (0, c.E)(i)
      return f || y.some(sX)
        ? (l[10] === Symbol.for("react.memo_cache_sentinel") ? ((r = (0, n.jsx)(A.uM3, {})), (l[10] = r)) : (r = l[10]),
          l[11] !== g
            ? ((o = (0, n.jsx)(S.t, {
                variant: "overview",
                children: (0, n.jsx)(M.kk, { entry: ea.bj, edgeRounding: "surface", onClick: g, trailing: r }),
              })),
              (l[11] = g),
              (l[12] = o))
            : (o = l[12]),
          o)
        : null
    }
    function sX(e) {
      return e.isFetchedAfterMount && e.isSuccess && e.data.connector_ids.length > 0
    }
    function sV(e) {
      return e.scopes?.includes("chatgpt.plugins.invoke")
    }
    function sJ(e) {
      let t,
        s,
        r,
        o,
        l,
        c,
        d,
        u,
        h,
        m = (0, a.c)(24),
        { title: f, subtitle: y, accessibleLabel: x, count: v, preview: b, onClick: _, rowRef: A, entry: w } = e
      return (
        m[0] !== f ? ((t = (0, n.jsx)("h2", { children: f })), (m[0] = f), (m[1] = t)) : (t = m[1]),
        m[2] !== y || m[3] !== t
          ? ((s = (0, n.jsx)(I.X.Header, { title: t, size: "overview", subtitle: y })),
            (m[2] = y),
            (m[3] = t),
            (m[4] = s))
          : (s = m[4]),
        m[5] !== x
          ? ((r = () =>
              (0, n.jsxs)(n.Fragment, {
                children: [
                  (0, n.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, n.jsx)(p.A, {
                      id: "settings.chatGpt.security.overview.activity.seeAll",
                      defaultMessage: "See all",
                    }),
                  }),
                  (0, n.jsx)("span", { className: "sr-only", children: x }),
                ],
              })),
            (m[5] = x),
            (m[6] = r))
          : (r = m[6]),
        m[7] !== v
          ? ((o =
              null == v
                ? null
                : (0, n.jsx)("span", {
                    className: "text-xs leading-4 font-normal",
                    children: (0, n.jsx)(g.Gr, { value: v }),
                  })),
            (m[7] = v),
            (m[8] = o))
          : (o = m[8]),
        m[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, n.jsx)(j.I, { className: "text-secondary", asset: i.R })), (m[9] = l))
          : (l = m[9]),
        m[10] !== o ? ((c = (0, n.jsxs)(n.Fragment, { children: [o, l] })), (m[10] = o), (m[11] = c)) : (c = m[11]),
        m[12] !== w || m[13] !== _ || m[14] !== A || m[15] !== r || m[16] !== c
          ? ((d = (0, n.jsx)(M.kk, {
              ref: A,
              entry: w,
              description: null,
              edgeRounding: "surface",
              renderLabel: r,
              onClick: _,
              trailing: c,
            })),
            (m[12] = w),
            (m[13] = _),
            (m[14] = A),
            (m[15] = r),
            (m[16] = c),
            (m[17] = d))
          : (d = m[17]),
        m[18] !== b || m[19] !== d
          ? ((u = (0, n.jsx)(I.X.Content, { children: (0, n.jsxs)(S.t, { variant: "overview", children: [b, d] }) })),
            (m[18] = b),
            (m[19] = d),
            (m[20] = u))
          : (u = m[20]),
        m[21] !== s || m[22] !== u
          ? ((h = (0, n.jsxs)(I.X, { children: [s, u] })), (m[21] = s), (m[22] = u), (m[23] = h))
          : (h = m[23]),
        h
      )
    }
    function s0(e) {
      return (0, tl.U)(e, "security_settings_page_viewed")
    }
    function s1(e) {
      return (0, tl.U)(e, "security_history_entrypoint_viewed")
    }
  },
  yz3f(e, t, s) {
    s.d(t, { d: () => m })
    var n = s("alUj"),
      a = s("niyd"),
      i = s("q1Si"),
      r = s("AApV"),
      o = s("Uokk"),
      l = s("ygO2"),
      c = s("fUne"),
      d = s("mUDD"),
      u = s("HOLv")
    function p(e) {
      let t,
        s,
        i,
        r,
        o,
        l = (0, a.c)(14),
        { id: c, value: d, readOnly: u, invalid: p, onChange: g } = e,
        h = p || void 0
      return (
        l[0] !== g
          ? ((t = (e) => {
              ;/^[0-9]{0,4}$/.test(e.target.value) && g(e.target.value)
            }),
            (l[0] = g),
            (l[1] = t))
          : (t = l[1]),
        l[2] !== c || l[3] !== u || l[4] !== h || l[5] !== t || l[6] !== d
          ? ((s = (0, n.jsx)("input", {
              id: c,
              className: "input-zHNXeN",
              type: "password",
              inputMode: "numeric",
              autoComplete: "off",
              "data-1p-ignore": !0,
              "data-lpignore": "true",
              spellCheck: !1,
              autoFocus: !0,
              maxLength: 4,
              value: d,
              readOnly: u,
              "aria-invalid": h,
              onChange: t,
            })),
            (l[2] = c),
            (l[3] = u),
            (l[4] = h),
            (l[5] = t),
            (l[6] = d),
            (l[7] = s))
          : (s = l[7]),
        l[8] === Symbol.for("react.memo_cache_sentinel") ? ((i = [0, 1, 2, 3]), (l[8] = i)) : (i = l[8]),
        l[9] !== d
          ? ((r = (0, n.jsx)("div", {
              className: "slots-NmOWqs",
              "aria-hidden": "true",
              children: i.map((e) =>
                (0, n.jsx)(
                  "span",
                  { className: "slot-aWR4ta", "data-active": e === Math.min(d.length, 3), "data-filled": e < d.length },
                  e,
                ),
              ),
            })),
            (l[9] = d),
            (l[10] = r))
          : (r = l[10]),
        l[11] !== s || l[12] !== r
          ? ((o = (0, n.jsxs)("div", { className: "field-FtMKoG", children: [s, r] })),
            (l[11] = s),
            (l[12] = r),
            (l[13] = o))
          : (o = l[13]),
        o
      )
    }
    var g = s("U4Xt"),
      h = s("LLN1")
    function m(e) {
      let t,
        s,
        m,
        f,
        y,
        x,
        v,
        b,
        _,
        j,
        A,
        w,
        k,
        C,
        M,
        I,
        P,
        N,
        S,
        G = (0, a.c)(97),
        {
          step: E,
          currentPin: T,
          nextPin: R,
          confirmation: D,
          error: O,
          lockedFor: L,
          isPending: q,
          onCurrentPinChange: U,
          onNextPinChange: F,
          onConfirmationChange: z,
          onClearError: K,
          onLockoutExpired: B,
          onSubmit: W,
          onClose: H,
          onForgotPin: Q,
        } = e,
        [$, Y] = (0, r.useState)(!1),
        Z = "change-current" === E || "unlock" === E,
        X = "create-confirm" === E || "change-confirm" === E || "reset-confirm" === E,
        V = Z || X || "create" === E || "change-new" === E || "reset-new" === E,
        J = L > 0 || "locked" === O,
        ee = (0, r.useEffectEvent)(B)
      if (
        (G[0] !== Z || G[1] !== J || G[2] !== L || G[3] !== ee || G[4] !== V
          ? ((t = () => {
              if (!V || !Z || !J) return
              let e = setTimeout(ee, 1e3 * (L || 60))
              return () => clearTimeout(e)
            }),
            (G[0] = Z),
            (G[1] = J),
            (G[2] = L),
            (G[3] = ee),
            (G[4] = V),
            (G[5] = t))
          : (t = G[5]),
        G[6] !== Z || G[7] !== J || G[8] !== L || G[9] !== V
          ? ((s = [V, Z, J, L]), (G[6] = Z), (G[7] = J), (G[8] = L), (G[9] = V), (G[10] = s))
          : (s = G[10]),
        (0, r.useEffect)(t, s),
        !V)
      )
        return null
      if ($) {
        let e, t, s, a, i, r, l
        return (
          G[11] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(o.A, { id: "lockedChats.pin.closeSetupTitle", defaultMessage: "Close PIN setup?" })),
              (t = (0, n.jsx)(o.A, { id: "lockedChats.pin.continueSetup", defaultMessage: "Continue setup" })),
              (s = (0, n.jsx)(o.A, { id: "lockedChats.pin.closeSetup", defaultMessage: "Close" })),
              (G[11] = e),
              (G[12] = t),
              (G[13] = s))
            : ((e = G[11]), (t = G[12]), (s = G[13])),
          G[14] === Symbol.for("react.memo_cache_sentinel") ? ((a = () => Y(!1)), (G[14] = a)) : (a = G[14]),
          G[15] !== H
            ? ((i = () => {
                ;(Y(!1), H())
              }),
              (G[15] = H),
              (G[16] = i))
            : (i = G[16]),
          G[17] !== E
            ? ((r =
                "change-new" === E || "change-confirm" === E
                  ? (0, n.jsx)(o.A, {
                      id: "lockedChats.pin.closeChangeDescription",
                      defaultMessage:
                        "If you close setup now, your current PIN will stay active and no changes will be made",
                    })
                  : (0, n.jsx)(o.A, {
                      id: "lockedChats.pin.closeCreateDescription",
                      defaultMessage: "If you close setup now, your new PIN won\u2019t be saved",
                    })),
              (G[17] = E),
              (G[18] = r))
            : (r = G[18]),
          G[19] !== i || G[20] !== r
            ? ((l = (0, n.jsx)(h.i$, {
                title: e,
                cancelLabel: t,
                confirmLabel: s,
                confirmColor: "primary",
                isPending: !1,
                onClose: a,
                onConfirm: i,
                children: r,
              })),
              (G[19] = i),
              (G[20] = r),
              (G[21] = l))
            : (l = G[21]),
          l
        )
      }
      let et = R
      Z ? (et = T) : X && (et = D)
      let es = g.L.newPinInput
      Z ? (es = g.L.currentPinInput) : X && (es = g.L.confirmPinInput)
      let en = g.L.actionFailed
      if (
        ("invalid" === O
          ? (en = g.L.invalid)
          : "mismatch" === O
            ? (en = g.L.mismatch)
            : "incorrect" === O && (en = g.L.incorrect),
        Z && J)
      ) {
        let e
        ;(G[22] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(o.A, {
              id: "lockedChats.pin.blockedTitle",
              defaultMessage: "Too many incorrect attempts",
            })),
            (G[22] = e))
          : (e = G[22]),
          (m = e))
      } else if ("create" === E) {
        let e
        ;(G[23] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(o.A, { id: "lockedChats.pin.createTitle", defaultMessage: "Create account PIN" })),
            (G[23] = e))
          : (e = G[23]),
          (m = e))
      } else if (X) {
        let e
        ;(G[24] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(o.A, { id: "lockedChats.pin.confirmTitle", defaultMessage: "Confirm PIN" })), (G[24] = e))
          : (e = G[24]),
          (m = e))
      } else if ("unlock" === E) {
        let e
        ;(G[25] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(o.A, { ...g.L.unlockTitle })), (G[25] = e))
          : (e = G[25]),
          (m = e))
      } else if (Z) {
        let e
        ;(G[26] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(o.A, { ...g.L.currentPinTitle })), (G[26] = e))
          : (e = G[26]),
          (m = e))
      } else {
        let e
        ;(G[27] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(o.A, { ...g.L.createNewPinTitle })), (G[27] = e))
          : (e = G[27]),
          (m = e))
      }
      if (Z && J) {
        let e,
          t = Math.max(1, Math.ceil(L / 60))
        ;(G[28] !== t
          ? ((e = (0, n.jsx)("span", {
              role: "alert",
              children: (0, n.jsx)(o.A, {
                id: "lockedChats.pin.blockedDescription",
                defaultMessage: "You can try again in {minutes, plural, one {# minute} other {# minutes}}.",
                values: { minutes: t },
              }),
            })),
            (G[28] = t),
            (G[29] = e))
          : (e = G[29]),
          (f = e))
      } else if ("create" === E) {
        let e
        ;(G[30] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(o.A, {
              id: "lockedChats.pin.createDescriptionWithResetWarning",
              defaultMessage:
                "You\u2019ll use this PIN to access any of your locked chats. Keep this PIN somewhere safe. If you need to reset it later, all your locked chats will be permanently deleted.",
            })),
            (G[30] = e))
          : (e = G[30]),
          (f = e))
      } else if (!Z) {
        let e
        ;(G[31] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(o.A, {
              id: "lockedChats.pin.purpose",
              defaultMessage: "You\u2019ll use this PIN to access any of your locked chats.",
            })),
            (G[31] = e))
          : (e = G[31]),
          (f = e))
      }
      let ea = Z && !J ? "pinEntry" : "narrow"
      ;(G[32] === Symbol.for("react.memo_cache_sentinel")
        ? ((y = { "aria-describedby": void 0 }), (G[32] = y))
        : (y = G[32]),
        G[33] !== Z || G[34] !== q || G[35] !== H
          ? ((x = (e) => {
              e || q || (Z ? H() : Y(!0))
            }),
            (G[33] = Z),
            (G[34] = q),
            (G[35] = H),
            (G[36] = x))
          : (x = G[36]))
      let ei = Z ? "codeEntry" : "default"
      ;(G[37] !== W
        ? ((v = (e) => {
            ;(e.preventDefault(), W())
          }),
          (G[37] = W),
          (G[38] = v))
        : (v = G[38]),
        G[39] !== X || G[40] !== Z || G[41] !== E
          ? ((b = Z || X || "create" === E ? (0, n.jsx)(u.I, { asset: i.A }) : void 0),
            (G[39] = X),
            (G[40] = Z),
            (G[41] = E),
            (G[42] = b))
          : (b = G[42]),
        G[43] !== m
          ? ((_ = (0, n.jsx)(c.L3, { className: "select-none", children: m })), (G[43] = m), (G[44] = _))
          : (_ = G[44]),
        G[45] !== q || G[46] !== f || G[47] !== b || G[48] !== _
          ? ((j = (0, n.jsx)(d.c7, {
              icon: b,
              iconClassName: "self-center",
              iconVariant: "outlinedCircle",
              iconLoading: q,
              subtitle: f,
              subtitleSize: "sm",
              subtitleTone: "secondary",
              title: _,
            })),
            (G[45] = q),
            (G[46] = f),
            (G[47] = b),
            (G[48] = _),
            (G[49] = j))
          : (j = G[49]),
        G[50] !== X ||
        G[51] !== Z ||
        G[52] !== O ||
        G[53] !== es ||
        G[54] !== et ||
        G[55] !== q ||
        G[56] !== J ||
        G[57] !== K ||
        G[58] !== z ||
        G[59] !== U ||
        G[60] !== F ||
        G[61] !== W ||
        G[62] !== E
          ? ((A =
              Z && J
                ? null
                : (0, n.jsxs)(n.Fragment, {
                    children: [
                      (0, n.jsx)("label", {
                        className: "sr-only",
                        htmlFor: "account-pin-input",
                        children: (0, n.jsx)(o.A, { ...es }),
                      }),
                      (0, n.jsx)(
                        p,
                        {
                          id: "account-pin-input",
                          value: et,
                          readOnly: q,
                          invalid: null != O,
                          onChange: (e) => {
                            ;(K(), Z ? U(e) : X ? z(e) : F(e), 4 === e.length && W(e))
                          },
                        },
                        E,
                      ),
                    ],
                  })),
            (G[50] = X),
            (G[51] = Z),
            (G[52] = O),
            (G[53] = es),
            (G[54] = et),
            (G[55] = q),
            (G[56] = J),
            (G[57] = K),
            (G[58] = z),
            (G[59] = U),
            (G[60] = F),
            (G[61] = W),
            (G[62] = E),
            (G[63] = A))
          : (A = G[63]),
        G[64] !== Z || G[65] !== J || G[66] !== Q
          ? ((w =
              Z && J && null != Q
                ? (0, n.jsx)(l.$, {
                    className: "self-center",
                    type: "button",
                    color: "dangerOutline",
                    size: "medium",
                    onClick: Q,
                    children: (0, n.jsx)(o.A, { id: "lockedChats.pin.reset", defaultMessage: "Reset PIN" }),
                  })
                : null),
            (G[64] = Z),
            (G[65] = J),
            (G[66] = Q),
            (G[67] = w))
          : (w = G[67]),
        G[68] !== Z || G[69] !== O || G[70] !== J || G[71] !== B
          ? ((k =
              Z && J && "failed" === O
                ? (0, n.jsxs)(n.Fragment, {
                    children: [
                      (0, n.jsx)("p", {
                        role: "alert",
                        className: "text-sm text-danger",
                        children: (0, n.jsx)(o.A, { ...g.L.actionFailed }),
                      }),
                      (0, n.jsx)(l.$, {
                        className: "self-center",
                        type: "button",
                        color: "secondary",
                        onClick: B,
                        children: (0, n.jsx)(o.A, {
                          id: "settings.chatGpt.security.accountPin.retryStatus",
                          defaultMessage: "Try again",
                        }),
                      }),
                    ],
                  })
                : null),
            (G[68] = Z),
            (G[69] = O),
            (G[70] = J),
            (G[71] = B),
            (G[72] = k))
          : (k = G[72]),
        G[73] !== Z || G[74] !== O || G[75] !== en || G[76] !== J
          ? ((C =
              null == O || (Z && J)
                ? null
                : (0, n.jsx)("p", {
                    role: "alert",
                    className: "text-sm text-danger",
                    children: (0, n.jsx)(o.A, { ...en }),
                  })),
            (G[73] = Z),
            (G[74] = O),
            (G[75] = en),
            (G[76] = J),
            (G[77] = C))
          : (C = G[77]),
        G[78] !== j || G[79] !== A || G[80] !== w || G[81] !== k || G[82] !== C
          ? ((M = (0, n.jsxs)(d.OO, { className: "gap-4 text-center", children: [j, A, w, k, C] })),
            (G[78] = j),
            (G[79] = A),
            (G[80] = w),
            (G[81] = k),
            (G[82] = C),
            (G[83] = M))
          : (M = G[83]))
      let er = q || (Z && J)
      return (
        G[84] === Symbol.for("react.memo_cache_sentinel")
          ? ((I = (0, n.jsx)(o.A, { ...g.L.continue })), (G[84] = I))
          : (I = G[84]),
        G[85] !== er
          ? ((P = (0, n.jsx)("button", {
              type: "submit",
              className: "sr-only",
              tabIndex: -1,
              disabled: er,
              children: I,
            })),
            (G[85] = er),
            (G[86] = P))
          : (P = G[86]),
        G[87] !== q || G[88] !== M || G[89] !== P || G[90] !== ei || G[91] !== v
          ? ((N = (0, n.jsxs)(d.R4, { as: "form", variant: ei, "aria-busy": q, onSubmit: v, children: [M, P] })),
            (G[87] = q),
            (G[88] = M),
            (G[89] = P),
            (G[90] = ei),
            (G[91] = v),
            (G[92] = N))
          : (N = G[92]),
        G[93] !== N || G[94] !== ea || G[95] !== x
          ? ((S = (0, n.jsx)(c.lG, {
              open: !0,
              size: ea,
              variant: "form",
              contentProps: y,
              onOpenChange: x,
              children: N,
            })),
            (G[93] = N),
            (G[94] = ea),
            (G[95] = x),
            (G[96] = S))
          : (S = G[96]),
        S
      )
    }
  },
  U4Xt(e, t, s) {
    var n = s("H5Qk")
    let a = (0, n.YK)({
        title: { id: "settingsModal.accountPin.title", defaultMessage: "Account PIN" },
        rowDescription: {
          id: "settingsModal.accountPin.rowDescription.access",
          defaultMessage: "Control how you access your locked chats.",
        },
        createPinLabel: { id: "settingsModal.accountPin.createPin.label", defaultMessage: "Create account PIN" },
        createPinDescription: {
          id: "settingsModal.accountPin.createPin.description.new_messages",
          defaultMessage:
            "Create a PIN to lock and hide the chats you choose. Once locked, new messages in that chat won\u2019t contribute to memory.",
        },
        createPinButton: { id: "settingsModal.accountPin.createPin.button", defaultMessage: "Create a PIN" },
        changePinLabel: { id: "settingsModal.accountPin.changePin.label", defaultMessage: "Change PIN" },
        changePinButton: { id: "settingsModal.accountPin.changePin.button", defaultMessage: "Change" },
        resetPinLabel: { id: "settingsModal.accountPin.resetPin.label", defaultMessage: "Reset PIN" },
        resetPinDescription: {
          id: "settingsModal.accountPin.resetPin.description",
          defaultMessage: "Only reset your PIN if you forgot your current one.",
        },
        resetPinButton: { id: "settingsModal.accountPin.resetPin.button", defaultMessage: "Reset" },
      }),
      i = (0, n.YK)({
        ...a,
        unlockTitle: { id: "lockedChats.pin.title", defaultMessage: "Enter PIN" },
        currentPinTitle: { id: "settingsModal.accountPin.currentPin.title", defaultMessage: "Current PIN" },
        createNewPinTitle: { id: "settingsModal.accountPin.createNewPin.title", defaultMessage: "Create new PIN" },
        resetWarningTitle: { id: "settingsModal.accountPin.resetWarning.title", defaultMessage: "Reset your PIN?" },
        resetWarningDescription: {
          id: "settingsModal.accountPin.resetWarning.description",
          defaultMessage:
            "Resetting your PIN lets you create a new PIN, but deletes all content protected by your previous PIN.",
        },
        resetWarningConfirm: {
          id: "settingsModal.accountPin.resetWarning.confirm",
          defaultMessage: "Reset PIN & Delete",
        },
        currentPinInput: { id: "settings.chatGpt.security.accountPin.currentPinInput", defaultMessage: "Current PIN" },
        confirmPinInput: {
          id: "settings.chatGpt.security.accountPin.confirmPinInput",
          defaultMessage: "Confirm new PIN",
        },
        newPinInput: { id: "settings.chatGpt.security.accountPin.newPinInput", defaultMessage: "New PIN" },
        invalid: { id: "settings.chatGpt.security.accountPin.invalid", defaultMessage: "Enter a four-digit PIN" },
        mismatch: {
          id: "settings.chatGpt.security.accountPin.mismatch",
          defaultMessage: "Those PINs do not match. Try again.",
        },
        incorrect: {
          id: "settings.chatGpt.security.accountPin.incorrect",
          defaultMessage: "That PIN is incorrect. Try again.",
        },
        actionFailed: {
          id: "settings.chatGpt.security.accountPin.actionFailed",
          defaultMessage: "Locked chats are temporarily unavailable. Try again.",
        },
        createSubmit: { id: "settings.chatGpt.security.accountPin.createSubmit", defaultMessage: "Create PIN" },
        changeSubmit: { id: "settings.chatGpt.security.accountPin.changeSubmit", defaultMessage: "Change PIN" },
        continue: { id: "settings.chatGpt.security.accountPin.continue", defaultMessage: "Continue" },
      })
    s.d(t, {}, { L: i })
  },
  i7nV(e, t, s) {
    var n = s("zoXj"),
      a = s("Kwur")
    s.d(
      t,
      {},
      {
        v: function (e) {
          return (0, n.j)({
            queryKey: ["chatgpt-security", e, "account-pin"],
            queryFn: ({ signal: t }) =>
              a.Request.safeGet("/locked_chats/status", { additionalHeaders: { "ChatGPT-Account-ID": e }, signal: t }),
            staleTime: 0,
            retry: !1,
          })
        },
      },
    )
  },
  KG2G(e, t, s) {
    let n = "account_pin_reset_reauth_state"
    s.d(
      t,
      {},
      {
        Aj: n,
        As: "codex.browser.pendingAccountPinReset",
        bZ: function (e, t) {
          if (e.get(n) !== t) return e
          let s = new URLSearchParams(e)
          return (s.delete(n), s)
        },
      },
    )
  },
  VWTw(e, t, s) {
    var n = s("H5Qk"),
      a = s("vw1R")
    let i = (0, n.YK)({
        advanced: {
          id: "settings.chatGpt.security.advancedProtection.title",
          defaultMessage: "Advanced account security",
        },
        cyber: { id: "settings.chatGpt.security.cyber.title", defaultMessage: "Daybreak" },
        recoveryKeys: {
          id: "settings.chatGpt.security.advancedProtection.recoveryKeys.title",
          defaultMessage: "Recovery keys",
        },
        disable: {
          id: "settings.chatGpt.security.advancedProtection.disable.title",
          defaultMessage: "Disable advanced account security",
        },
        yubikey: { id: "settings.chatGpt.security.passkeys.yubikey", defaultMessage: "Get a YubiKey bundle" },
      }),
      r = {
        advanced: {
          section: "security",
          id: "security-advanced-account-security",
          title: i.advanced,
          description: (0, n.zR)({
            id: "settings.chatGpt.security.advancedProtection.description",
            defaultMessage:
              "Use stronger sign-in protections and additional safeguards to help prevent unauthorized access to your account",
          }),
        },
        cyber: {
          section: "security",
          id: "security-daybreak",
          title: i.cyber,
          description: (0, n.zR)({
            id: "settings.chatGpt.security.cyber.description",
            defaultMessage: "Check your eligibility for Daybreak access",
          }),
        },
        recoveryKeys: {
          section: "security",
          id: "security-recovery-keys",
          title: i.recoveryKeys,
          searchParams: { view: "advanced-protection" },
          description: (0, n.zR)({
            id: "settings.chatGpt.security.advancedProtection.recoveryKeys.description",
            defaultMessage:
              "Recovery keys help you regain access to your account if you lose your sign-in methods. Keep them stored somewhere safe. If you lose your recovery keys or think someone else has them, you can replace them here. Replacing them will invalidate the old keys.",
          }),
        },
        disable: {
          section: "security",
          id: "security-disable-advanced-account-security",
          title: i.disable,
          searchParams: { view: "advanced-protection" },
          description: (0, n.zR)({
            id: "settings.chatGpt.security.advancedProtection.disable.description",
            defaultMessage:
              "This removes additional protections. Once disabled, you'll use standard sign-in and account recovery methods.",
          }),
        },
        yubikey: { section: "security", id: "security-yubikey", title: i.yubikey, searchParams: { view: "passkeys" } },
      }
    s.d(
      t,
      {},
      {
        Z9: r,
        dA: function (e, t) {
          return t && null != e && (!0 === e.aas_eligible || !0 === e.advanced_protection_mode_enabled)
        },
        p2: function (e, t) {
          return e && null != t && !(0, a.o)(t)
        },
      },
    )
  },
  FBm3(e, t, s) {
    s("QdUF")
    var n = s("Kwur"),
      a = s("rvFo")
    let i = new (s("kK7d").lw)({ getAdditionalHeaders: n.Zj })
    function r(e, t) {
      return e.trim() && t?.trim() ? { accountId: e, userId: t } : void 0
    }
    function o(e, t) {
      let s = r(e, t)
      if (null == s) throw Error("Security settings requests require an authenticated account and user.")
      return { additionalHeaders: { "ChatGPT-Account-ID": e }, expectedIdentity: s }
    }
    function l(e, t) {
      return ["chatgpt-security", e, "sessions", t]
    }
    s.d(
      t,
      {},
      {
        IN: i,
        Ii: function (e) {
          return "codex_generated_site" !== e.client_app_type
        },
        Xh: l,
        cQ: o,
        dI: function (e, { includeTrustedDevices: t = !1, requestUserId: s } = {}) {
          let n = { "ChatGPT-Account-ID": e },
            c = r(e, s)
          return {
            addPassword: {
              queryKey: ["chatgpt-security", e, "add-password-eligibility"],
              queryFn: ({ signal: e }) =>
                i.safeGet("/accounts/add_password/eligibility", { additionalHeaders: n, signal: e }),
              staleTime: a.D.ONE_MINUTE,
              retry: !1,
            },
            changePassword: {
              queryKey: ["chatgpt-security", e, "change-password-eligibility"],
              queryFn: ({ signal: e }) =>
                i.safeGet("/accounts/change_password/eligibility", { additionalHeaders: n, signal: e }),
              staleTime: a.D.ONE_MINUTE,
              retry: !1,
            },
            mfa: {
              queryKey: ["chatgpt-security", e, "mfa"],
              queryFn: ({ signal: e }) => i.safeGet("/accounts/mfa_info", { additionalHeaders: n, signal: e }),
              staleTime: a.D.ONE_MINUTE,
              retry: !1,
            },
            sessions: {
              queryKey: [...l(e, c?.userId ?? null), { includeTrustedDevices: t }],
              enabled: null != c,
              queryFn: ({ signal: n }) =>
                i.safeGet("/accounts/sessions", {
                  ...o(e, s),
                  parameters: { query: { include_trusted_devices: t || void 0 } },
                  signal: n,
                }),
              staleTime: a.D.ONE_MINUTE,
              retry: !1,
            },
            linkedApps: {
              queryKey: ["chatgpt-security", e, "linked-apps", c?.userId ?? null],
              enabled: null != c,
              queryFn: ({ signal: t }) => i.safeGet("/client_applications", { ...o(e, s), signal: t }),
              staleTime: a.D.ONE_MINUTE,
              retry: !1,
            },
            cyber: {
              queryKey: ["chatgpt-security", e, "cyber"],
              queryFn: ({ signal: e }) => i.safeGet("/cyber_verification/status", { additionalHeaders: n, signal: e }),
              staleTime: a.D.ONE_MINUTE,
              retry: !1,
            },
            protection: {
              queryKey: ["chatgpt-security", e, "protection"],
              queryFn: ({ signal: e }) =>
                i.safeGet("/accounts/security_settings/info", { additionalHeaders: n, signal: e }),
              staleTime: a.D.ONE_MINUTE,
              refetchOnWindowFocus: "always",
              retry: !1,
            },
          }
        },
        om: function (e, t, s) {
          return ["chatgpt-security", e, "linked-app-permissions", t, s]
        },
      },
    )
  },
  pQJN(e, t, s) {
    var n = s("fo2r"),
      a = s("H5Qk"),
      i = s("OAko"),
      r = s("OWtl"),
      o = s("JYRT")
    let l = (0, a.YK)({
        csp: { id: "settings.chatGpt.security.apps.enforceCsp.title", defaultMessage: "Enforce CSP for custom apps" },
        cspOverview: {
          id: "settings.chatGpt.security.apps.enforceCsp.overview.title",
          defaultMessage: "Enforce CSP in developer mode",
        },
        deviceCode: {
          id: "settings.chatGpt.security.deviceCode.codexAndOffice.label",
          defaultMessage: "Enable device code sign-in for Codex, Excel, PowerPoint, and Word",
        },
      }),
      c = {
        csp: { section: "security", id: "security-csp-for-custom-apps", title: l.csp },
        deviceCode: {
          section: "security",
          id: "security-device-code-sign-in",
          title: l.deviceCode,
          description: (0, a.zR)({
            id: "settings.chatGpt.security.deviceCode.codexAndOffice.description",
            defaultMessage:
              "Use device codes to sign in to Codex in remote or headless environments, or to ChatGPT in Excel, PowerPoint, and Word through your browser. Exercise caution, as device codes can be phished. Never share a device code.",
          }),
        },
      },
      d = { ...c.csp, title: l.cspOverview },
      u = (0, n.i1)(r.u, (e, { get: t }) => {
        let s = t(i.LI).data?.accounts?.find(({ id: t }) => t === e),
          n = t(o.X, "2562735250")
        return {
          csp: null != s && !s.is_fedramp_compliant_workspace && n?.get("enabled", !1) === !0,
          deviceCode: s?.structure === "personal",
        }
      })
    s.d(
      t,
      {},
      {
        JO: c,
        RS: function (e) {
          return e ? d : c.csp
        },
        qc: u,
      },
    )
  },
  EQRv(e, t, s) {
    var n = s("alUj"),
      a = s("niyd"),
      i = s("GXyz"),
      r = s("z48B"),
      o = s("D11z"),
      l = s("Wkzz"),
      c = s("L7yX"),
      d = s("PUSX"),
      u = s("EZl0"),
      p = s("KyCY"),
      g = s("Y0y2"),
      h = s("r4SX"),
      m = s("jzZi"),
      f = s("on57"),
      y = s("Uokk"),
      x = s("H5Qk"),
      v = s("HOLv"),
      b = s("bVeK"),
      _ = s("AWNZ")
    let j = {
        16: { passkey: p.M, password: l.J, security: h.w, logout: d.O, login: r.X, Clock: b.QC9 },
        20: { passkey: g.H, password: c.A, security: m.p, logout: u.x, login: o.o, Clock: b.JZN },
      },
      A = new Set(["app_login_succeeded", "login_succeeded", "login_success", "native_login_success"])
    function w(e) {
      let t,
        s = (0, a.c)(12),
        { eventType: i, preview: r } = e,
        o = j[r ? 20 : 16]
      if (i.includes("passkey")) {
        let e
        return (
          s[0] !== o.passkey
            ? ((e = (0, n.jsx)(v.I, { asset: o.passkey })), (s[0] = o.passkey), (s[1] = e))
            : (e = s[1]),
          e
        )
      }
      if (i.includes("password")) {
        let e
        return (
          s[2] !== o.password
            ? ((e = (0, n.jsx)(v.I, { asset: o.password })), (s[2] = o.password), (s[3] = e))
            : (e = s[3]),
          e
        )
      }
      if (i.includes("mfa") || i.includes("advanced") || i.includes("lockdown")) {
        let e
        return (
          s[4] !== o.security
            ? ((e = (0, n.jsx)(v.I, { asset: o.security })), (s[4] = o.security), (s[5] = e))
            : (e = s[5]),
          e
        )
      }
      if (i.includes("logout")) {
        let e
        return (
          s[6] !== o.logout
            ? ((e = (0, n.jsx)(v.I, { className: "rtl:-scale-x-100", asset: o.logout })), (s[6] = o.logout), (s[7] = e))
            : (e = s[7]),
          e
        )
      }
      if (i.includes("login") || i.includes("sign_in_with_chat") || "siwc_succeeded" === i || "app_authorized" === i) {
        let e
        return (
          s[8] !== o.login
            ? ((e = (0, n.jsx)(v.I, { className: "rtl:-scale-x-100", asset: o.login })), (s[8] = o.login), (s[9] = e))
            : (e = s[9]),
          e
        )
      }
      return (s[10] !== o.Clock ? ((t = (0, n.jsx)(o.Clock, {})), (s[10] = o.Clock), (s[11] = t)) : (t = s[11]), t)
    }
    function k(e) {
      let t,
        s = (0, a.c)(21),
        { event: i } = e,
        r = i.event_type
      if (
        s[0] !== i.app_authorization?.oauth_client_name ||
        s[1] !== i.event_type ||
        s[2] !== i.login?.oauth_client_name ||
        s[3] !== i.mfa?.factor_type
      ) {
        t = Symbol.for("react.early_return_sentinel")
        e: {
          let e = r.toLowerCase()
          if (A.has(e)) {
            var o
            let e,
              a,
              r,
              l = i.login?.oauth_client_name
            s[5] !== l
              ? ((o = l),
                (a = "ChatGPT Web Client" === (e = o?.trim()) || "ChatGPT Web" === e ? "ChatGPT" : e),
                (s[5] = l),
                (s[6] = a))
              : (a = s[6])
            let c = a
            if (c) {
              let e
              ;(s[7] !== c
                ? ((e = (0, n.jsx)(y.A, {
                    id: "chatgpt.settings.security.history.event.title.login_succeeded.with_app",
                    defaultMessage: "Logged into {appName}",
                    values: { appName: (0, n.jsx)("bdi", { children: c }) },
                  })),
                  (s[7] = c),
                  (s[8] = e))
                : (e = s[8]),
                (t = e))
              break e
            }
            ;(s[9] === Symbol.for("react.memo_cache_sentinel")
              ? ((r = (0, n.jsx)(y.A, {
                  id: "chatgpt.settings.security.history.event.title.login_succeeded",
                  defaultMessage: "Logged in",
                })),
                (s[9] = r))
              : (r = s[9]),
              (t = r))
            break e
          }
          let a = i.mfa?.factor_type
          switch (e) {
            case "mfa_factor_enabled":
            case "enroll_mfa_success": {
              let e
              if ("sms" === a) {
                let e
                ;(s[10] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, n.jsx)(y.A, {
                      id: "chatgpt.settings.security.history.event.title.mfa_enrolled.sms",
                      defaultMessage: "Enabled text message as MFA",
                    })),
                    (s[10] = e))
                  : (e = s[10]),
                  (t = e))
                break e
              }
              if ("totp" === a) {
                let e
                ;(s[11] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, n.jsx)(y.A, {
                      id: "chatgpt.settings.security.history.event.title.authenticator_app_added",
                      defaultMessage: "Added an authenticator app",
                    })),
                    (s[11] = e))
                  : (e = s[11]),
                  (t = e))
                break e
              }
              ;(s[12] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, n.jsx)(y.A, {
                    id: "chatgpt.settings.security.history.event.title.mfa_enrolled",
                    defaultMessage: "Enabled multi-factor authentication",
                  })),
                  (s[12] = e))
                : (e = s[12]),
                (t = e))
              break e
            }
            case "mfa_factor_removed":
            case "disable_mfa_success": {
              let e
              if ("sms" === a) {
                let e
                ;(s[13] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, n.jsx)(y.A, {
                      id: "chatgpt.settings.security.history.event.title.mfa_removed.sms",
                      defaultMessage: "Disabled text message as MFA",
                    })),
                    (s[13] = e))
                  : (e = s[13]),
                  (t = e))
                break e
              }
              if ("totp" === a) {
                let e
                ;(s[14] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, n.jsx)(y.A, {
                      id: "chatgpt.settings.security.history.event.title.authenticator_app_removed",
                      defaultMessage: "Removed an authenticator app",
                    })),
                    (s[14] = e))
                  : (e = s[14]),
                  (t = e))
                break e
              }
              ;(s[15] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, n.jsx)(y.A, {
                    id: "chatgpt.settings.security.history.event.title.mfa_removed",
                    defaultMessage: "Disabled multi-factor authentication",
                  })),
                  (s[15] = e))
                : (e = s[15]),
                (t = e))
              break e
            }
            case "siwc_succeeded":
            case "app_authorized":
            case "sign_in_with_chat": {
              let a,
                r = "app_authorized" === e ? void 0 : i.app_authorization?.oauth_client_name?.trim()
              if (r) {
                let e
                ;(s[16] !== r
                  ? ((e = (0, n.jsx)(y.A, {
                      id: "chatgpt.settings.security.history.event.title.sign_in_with_chat.with_app",
                      defaultMessage: "Signed in to {appName} with ChatGPT",
                      values: { appName: (0, n.jsx)("bdi", { children: r }) },
                    })),
                    (s[16] = r),
                    (s[17] = e))
                  : (e = s[17]),
                  (t = e))
                break e
              }
              ;(s[18] === Symbol.for("react.memo_cache_sentinel")
                ? ((a = (0, n.jsx)(y.A, {
                    id: "chatgpt.settings.security.history.event.title.sign_in_with_chat",
                    defaultMessage: "Signed in with ChatGPT",
                  })),
                  (s[18] = a))
                : (a = s[18]),
                (t = a))
              break e
            }
            default: {
              let a,
                i = M.get(e) ?? C.unknown
              ;(s[19] !== i ? ((a = (0, n.jsx)(y.A, { ...i })), (s[19] = i), (s[20] = a)) : (a = s[20]), (t = a))
              break e
            }
          }
        }
        ;((s[0] = i.app_authorization?.oauth_client_name),
          (s[1] = i.event_type),
          (s[2] = i.login?.oauth_client_name),
          (s[3] = i.mfa?.factor_type),
          (s[4] = t))
      } else t = s[4]
      if (t !== Symbol.for("react.early_return_sentinel")) return t
    }
    let C = (0, x.YK)({
        logout_succeeded: {
          id: "chatgpt.settings.security.history.event.title.logout_current_account",
          defaultMessage: "Logged out of your account",
        },
        logout_all_sessions: {
          id: "chatgpt.settings.security.history.event.title.logout_all_sessions",
          defaultMessage: "Logged out of all devices",
        },
        logout_remote_session: {
          id: "chatgpt.settings.security.history.event.title.logout_remote_session",
          defaultMessage: "Logged out a session remotely",
        },
        password_added: {
          id: "chatgpt.settings.security.history.event.title.password_added",
          defaultMessage: "Added password",
        },
        password_updated: {
          id: "chatgpt.settings.security.history.event.title.password_updated",
          defaultMessage: "Updated password",
        },
        email_added: {
          id: "chatgpt.settings.security.history.event.title.email_added",
          defaultMessage: "Added email address",
        },
        email_updated: {
          id: "chatgpt.settings.security.history.event.title.email_updated",
          defaultMessage: "Updated email address",
        },
        passkey_enabled: {
          id: "chatgpt.settings.security.history.event.title.passkey_added",
          defaultMessage: "Added a passkey",
        },
        passkey_renamed: {
          id: "chatgpt.settings.security.history.event.title.passkey_updated",
          defaultMessage: "Updated passkey",
        },
        passkey_removed: {
          id: "chatgpt.settings.security.history.event.title.passkey_deleted",
          defaultMessage: "Removed a passkey",
        },
        mfa_updated: {
          id: "chatgpt.settings.security.history.event.title.mfa_updated",
          defaultMessage: "Updated multi-factor authentication",
        },
        advanced_account_security_enabled: {
          id: "chatgpt.settings.security.history.event.title.advanced_account_security_enabled",
          defaultMessage: "Enabled Advanced Account Security",
        },
        advanced_account_security_disabled: {
          id: "chatgpt.settings.security.history.event.title.advanced_account_security_disabled",
          defaultMessage: "Disabled Advanced Account Security",
        },
        recovery_keys_replaced: {
          id: "chatgpt.settings.security.history.event.title.recovery_keys_replaced",
          defaultMessage: "Recovery keys replaced",
        },
        lockdown_mode_enabled: {
          id: "chatgpt.settings.security.history.event.title.lockdown_mode_enabled",
          defaultMessage: "Enabled lockdown mode",
        },
        lockdown_mode_disabled: {
          id: "chatgpt.settings.security.history.event.title.lockdown_mode_disabled",
          defaultMessage: "Disabled lockdown mode",
        },
        unknown: { id: "chatgpt.settings.security.history.event.title.unknown", defaultMessage: "Security activity" },
      }),
      M = new Map([
        ...Object.entries(C),
        ["logout_success", C.logout_succeeded],
        ["logout_user_session", C.logout_succeeded],
        ["logout_user_everywhere", C.logout_succeeded],
        ["logout_current_session", C.logout_succeeded],
        ["password_reset_success", C.password_updated],
        ["passkey_added", C.passkey_enabled],
        ["passkey_creation_finished", C.passkey_enabled],
        ["passkey_updated", C.passkey_renamed],
        ["passkey_deleted", C.passkey_removed],
        ["enable_advanced_account_security_success", C.advanced_account_security_enabled],
        ["disable_advanced_account_security_success", C.advanced_account_security_disabled],
      ])
    s.d(
      t,
      {},
      {
        r: function (e) {
          let t,
            s,
            r,
            o,
            l,
            c,
            d,
            u,
            p,
            g,
            h,
            m,
            v,
            b = (0, a.c)(51),
            { event: j, preview: A } = e,
            C = void 0 !== A && A
          b[0] !== j.event_type ? ((t = j.event_type.toLowerCase()), (b[0] = j.event_type), (b[1] = t)) : (t = b[1])
          let M = t,
            I = 1e3 * j.timestamp_second
          if (b[2] !== j || b[3] !== M || b[4] !== C || b[5] !== I) {
            let e,
              t,
              a,
              h,
              m,
              v,
              A = new Date(I)
            b[15] !== j.device_description
              ? ((e = j.device_description.trim()), (b[15] = j.device_description), (b[16] = e))
              : (e = b[16])
            let P = e
            ;(b[17] !== j.location_description
              ? ((t = j.location_description?.trim()), (b[17] = j.location_description), (b[18] = t))
              : (t = b[18]),
              (r = t),
              b[19] !== C
                ? ((a = C
                    ? (0, n.jsxs)(n.Fragment, {
                        children: [
                          " ",
                          (0, n.jsx)("span", {
                            "aria-hidden": "true",
                            children: (0, n.jsx)(y.A, { ...i.D.separator }),
                          }),
                          " ",
                        ],
                      })
                    : (0, n.jsx)("span", { children: " \u2022 " })),
                  (b[19] = C),
                  (b[20] = a))
                : (a = b[20]),
              (o = a),
              (s = _.ic),
              b[21] !== M || b[22] !== C
                ? ((p = (0, n.jsx)(w, { eventType: M, preview: C })), (b[21] = M), (b[22] = C), (b[23] = p))
                : (p = b[23]))
            let N = C && "block text-[13px] leading-[18.571429px] font-[510]"
            ;(b[24] !== N ? ((h = (0, f.A)("break-words select-text", N)), (b[24] = N), (b[25] = h)) : (h = b[25]),
              b[26] !== j ? ((m = (0, n.jsx)(k, { event: j })), (b[26] = j), (b[27] = m)) : (m = b[27]),
              b[28] !== h || b[29] !== m
                ? ((g = (0, n.jsx)("span", { className: h, children: m })), (b[28] = h), (b[29] = m), (b[30] = g))
                : (g = b[30]))
            let S = C && "font-normal"
            ;(b[31] !== S
              ? ((l = (0, f.A)("text-wrap break-words select-text", S)), (b[31] = S), (b[32] = l))
              : (l = b[32]),
              b[33] !== P
                ? ((v =
                    P ||
                    (0, n.jsx)(y.A, {
                      id: "chatgpt.settings.security.history.event.device.unknown",
                      defaultMessage: "Unknown device",
                    })),
                  (b[33] = P),
                  (b[34] = v))
                : (v = b[34]),
              b[35] !== v ? ((c = (0, n.jsx)("span", { children: v })), (b[35] = v), (b[36] = c)) : (c = b[36]),
              (d = o),
              (u = Number.isNaN(A.getTime())
                ? (0, n.jsx)(y.A, {
                    id: "chatgpt.settings.security.history.event.time.unavailable",
                    defaultMessage: "Time unavailable",
                  })
                : (0, n.jsx)("time", {
                    dateTime: A.toISOString(),
                    children: C
                      ? (0, n.jsx)(y.A, { ...i.D.loginTime, values: { timestamp: A.getTime() } })
                      : (0, n.jsx)(x.ib, { value: A, hour: "numeric", minute: "2-digit" }),
                  })),
              (b[2] = j),
              (b[3] = M),
              (b[4] = C),
              (b[5] = I),
              (b[6] = s),
              (b[7] = r),
              (b[8] = o),
              (b[9] = l),
              (b[10] = c),
              (b[11] = d),
              (b[12] = u),
              (b[13] = p),
              (b[14] = g))
          } else
            ((s = b[6]),
              (r = b[7]),
              (o = b[8]),
              (l = b[9]),
              (c = b[10]),
              (d = b[11]),
              (u = b[12]),
              (p = b[13]),
              (g = b[14]))
          return (
            b[37] !== r || b[38] !== o
              ? ((h = r ? (0, n.jsxs)(n.Fragment, { children: [o, (0, n.jsx)("span", { children: r })] }) : null),
                (b[37] = r),
                (b[38] = o),
                (b[39] = h))
              : (h = b[39]),
            b[40] !== h || b[41] !== l || b[42] !== c || b[43] !== d || b[44] !== u
              ? ((m = (0, n.jsxs)("div", { className: l, children: [c, d, u, h] })),
                (b[40] = h),
                (b[41] = l),
                (b[42] = c),
                (b[43] = d),
                (b[44] = u),
                (b[45] = m))
              : (m = b[45]),
            b[46] !== s || b[47] !== m || b[48] !== p || b[49] !== g
              ? ((v = (0, n.jsx)(s, { icon: p, label: g, description: m, control: null })),
                (b[46] = s),
                (b[47] = m),
                (b[48] = p),
                (b[49] = g),
                (b[50] = v))
              : (v = b[50]),
            v
          )
        },
      },
    )
  },
  tzt8(e, t, s) {
    let n = (0, s("H5Qk").YK)({
      title: { id: "chatgpt.settings.security.history.title", defaultMessage: "Security history" },
      description: {
        id: "chatgpt.settings.security.history.description",
        defaultMessage: "Review login activity and changes to your security settings.",
      },
    })
    s.d(t, {}, { d: n })
  },
  a7x6(e, t, s) {
    var n = s("gBBO"),
      a = s("rvFo"),
      i = s("eShZ"),
      r = s("FBm3"),
      o = s("AzPI")
    let l = ["chatgpt-security-history-availability"]
    function c(e) {
      return i.FetchError.hasStatus(e, 401, 403, 404)
    }
    function d(e, t, s, n) {
      ;(e.setQueryDefaults(l, { gcTime: 1 / 0 }), e.setQueryData(l, { accountId: t, userId: s, available: n }))
    }
    function u(e) {
      return (
        (e instanceof Error && "AbortError" === e.name) ||
        (e instanceof i.FetchError && (499 === e.status || "account_changed" === e.errorCode))
      )
    }
    function p(e, t, s) {
      return r.IN.safeGet("/accounts/user_events", { ...e, signal: s, parameters: { query: { limit: 20, cursor: t } } })
    }
    s.d(
      t,
      {},
      {
        P: function (e, t) {
          return {
            queryKey: ["chatgpt-security", e, "history", t],
            enabled: !!e.trim() && !!t?.trim(),
            queryFn: ({ client: s, pageParam: n, signal: a }) => {
              var l, u, g, h, m
              let f, y, x
              return (
                (l = s),
                (u = e),
                (g = t),
                (h = n),
                (m = a),
                (f = performance.now()),
                (y = null == h ? "initial" : "pagination"),
                (x = p((0, r.cQ)(u, g), h?.cursor, m))
                  .then(
                    (e) => {
                      let t = e.events.length > 0
                      ;(!m.aborted && (t || null == e.next_cursor) && d(l, u, g, t || h?.earlierPagesHaveEvents === !0),
                        (0, o.f)("security_history_request_completed", {
                          phase: y,
                          outcome: m.aborted ? "cancelled" : "success",
                          duration_ms: performance.now() - f,
                          event_count: e.events.length,
                          visible_event_count: e.events.length,
                          has_next_page: null != e.next_cursor,
                        }))
                    },
                    (e) => {
                      let t = {
                        phase: y,
                        outcome: m.aborted ? "cancelled" : "error",
                        duration_ms: performance.now() - f,
                      }
                      ;(e instanceof i.FetchError && null != e.responseStatus && (t.http_status = e.responseStatus),
                        !m.aborted && c(e) && d(l, u, g, !1),
                        (0, o.f)("security_history_request_completed", t))
                    },
                  )
                  .catch(() => {}),
                x
              )
            },
            initialPageParam: null,
            getNextPageParam: (e, t, s) =>
              null == e.next_cursor
                ? void 0
                : {
                    cursor: e.next_cursor,
                    earlierPagesHaveEvents: e.events.length > 0 || s?.earlierPagesHaveEvents === !0,
                  },
            maxPages: 5,
            gcTime: 0,
            refetchOnMount: "always",
            staleTime: a.D.ONE_MINUTE,
            retry: !1,
          }
        },
        SR: function (e, t) {
          return {
            queryKey: l,
            enabled: !1,
            gcTime: 1 / 0,
            select: (s) => (0, n.s)(s, { accountId: e, userId: t }) && s.available,
          }
        },
        _f: function (e, t, s) {
          let n = s ? 3 : 1
          return {
            queryKey: ["chatgpt-security", e, "history-overview", n, t],
            enabled: !!e.trim() && !!t?.trim(),
            queryFn: async ({ client: s, signal: a }) => {
              try {
                let l = await (async function (e, t, s, n) {
                  let a,
                    l = performance.now(),
                    d = { outcome: "scan_limit", request_count: 0 },
                    g = [],
                    h = new Set()
                  try {
                    let i = (0, r.cQ)(e, t)
                    for (let e = 0; e < 5; e += 1) {
                      d.request_count = e + 1
                      let t = await p(i, a, n)
                      if ((g.push(...t.events.slice(0, s - g.length)), g.length === s)) break
                      let r = t.next_cursor
                      if (null == r || h.has(r)) {
                        d.outcome = null == r ? "empty" : "repeated_cursor"
                        break
                      }
                      ;((a = r), h.add(a))
                    }
                    return (g.length > 0 && (d.outcome = "available"), g)
                  } catch (s) {
                    let e = s instanceof i.FetchError ? s : void 0
                    if (n.aborted || u(s)) throw ((d.outcome = "cancelled"), s)
                    if ((e?.responseStatus != null && (d.http_status = e.responseStatus), e?.status === 404))
                      return ((d.outcome = "error"), [])
                    let t = g.length > 0 && !c(s)
                    if (((d.outcome = t ? "partial" : "error"), t)) return g
                    throw s
                  } finally {
                    ;(0, o.f)("security_history_availability_checked", {
                      ...d,
                      outcome: n.aborted ? "cancelled" : d.outcome,
                      duration_ms: performance.now() - l,
                    })
                  }
                })(e, t, n, a)
                return (a.aborted || d(s, e, t, l.length > 0), l)
              } catch (n) {
                throw (a.aborted || u(n) || d(s, e, t, !1), n)
              }
            },
            gcTime: 0,
            refetchOnMount: "always",
            staleTime: a.D.ONE_MINUTE,
            retry: !1,
          }
        },
        r0: c,
      },
    )
  },
  AzPI(e, t, s) {
    s.d(t, {}, { U: function (e, t) {}, f: function (e, t = {}) {} })
  },
  SJoA(e, t, s) {
    var n = s("alUj"),
      a = s("niyd"),
      i = s("UZd9"),
      r = s("pMWZ"),
      o = s("U3Ha"),
      l = s("bWux"),
      c = s("Bbn6"),
      d = s("on57"),
      u = s("AApV"),
      p = s("HOLv"),
      g = s("bVeK")
    let h = new Set([
        "assets.chatgpt.site",
        "auth-cdn.oaistatic.com",
        "cdn.openai.com",
        "cdn.oaistatic.com",
        "files.openai.com",
        "persistent.oaistatic.com",
      ]),
      m = {
        preview: { image: "size-5", frame: "size-5 rounded-md" },
        list: { image: "size-6", frame: "size-8 rounded-lg" },
        detail: { image: "size-10", frame: "size-12 rounded-xl" },
      }
    function f(e) {
      let t,
        s,
        i = (0, a.c)(6),
        { children: r, size: o, borderless: l } = e,
        c = !(void 0 !== l && l) && "border border-default",
        u = m[void 0 === o ? "list" : o]
      return (
        i[0] !== c || i[1] !== u.frame
          ? ((t = (0, d.A)("flex shrink-0 items-center justify-center select-none", c, u.frame)),
            (i[0] = c),
            (i[1] = u.frame),
            (i[2] = t))
          : (t = i[2]),
        i[3] !== r || i[4] !== t
          ? ((s = (0, n.jsx)("span", { className: t, "aria-hidden": !0, children: r })),
            (i[3] = r),
            (i[4] = t),
            (i[5] = s))
          : (s = i[5]),
        s
      )
    }
    s.d(
      t,
      {},
      {
        O: function (e) {
          let t,
            s,
            r = (0, a.c)(10),
            { app: o, borderless: l } = e,
            c = void 0 !== l && l
          switch (o.type) {
            case "apple": {
              let e
              ;(r[0] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, n.jsx)(g.YEY, {})), (r[0] = e))
                : (e = r[0]),
                (t = e))
              break
            }
            case "codex_cli": {
              let e
              ;(r[1] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, n.jsx)(p.I, { asset: i.E })), (r[1] = e))
                : (e = r[1]),
                (t = e))
              break
            }
            case "oai_apps": {
              let e
              ;(r[2] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, n.jsx)(g.HUG, {})), (r[2] = e))
                : (e = r[2]),
                (t = e))
              break
            }
            case "kakao_talk":
            case "viber": {
              let e, s
              ;(r[3] !== o.name
                ? ((e = Array.from(o.name.trim())[0]?.toUpperCase()), (r[3] = o.name), (r[4] = e))
                : (e = r[4]),
                r[5] !== e
                  ? ((s = (0, n.jsx)("span", { className: "text-sm font-medium text-secondary", children: e })),
                    (r[5] = e),
                    (r[6] = s))
                  : (s = r[6]),
                (t = s))
            }
          }
          return (
            r[7] !== c || r[8] !== t
              ? ((s = (0, n.jsx)(f, { borderless: c, children: t })), (r[7] = c), (r[8] = t), (r[9] = s))
              : (s = r[9]),
            s
          )
        },
        y: function (e) {
          let t,
            s,
            i,
            g,
            y = (0, a.c)(23),
            { app: x, size: v, borderless: b } = e,
            _ = void 0 === v ? "list" : v,
            j = void 0 !== b && b,
            A = "codex_generated_site" === x.client_app_type,
            w = "ads" === x.client_app_type
          y[0] !== x.logo_uri
            ? ((t = (function (e) {
                if (null == e || "" === e.trim()) return null
                try {
                  let t = new URL(e.trim())
                  return "https:" === t.protocol && h.has(t.hostname) ? t.href : null
                } catch {
                  return null
                }
              })(x.logo_uri)),
              (y[0] = x.logo_uri),
              (y[1] = t))
            : (t = y[1])
          let k = t,
            [C, M] = (0, u.useState)(null),
            [I, P] = (0, u.useState)(null),
            N = null != k && I === k,
            S = null != k && C === k && !N
          if (A) {
            let e,
              t = "detail" === _ ? c.g : l.t
            ;(y[2] !== t
              ? ((e = (0, n.jsx)(p.I, { className: "shrink-0", asset: t, focusable: "false" })), (y[2] = t), (y[3] = e))
              : (e = y[3]),
              (s = e))
          } else if (w) {
            let e,
              t = "detail" === _ ? o.o : r.T
            ;(y[4] !== t
              ? ((e = (0, n.jsx)(p.I, { className: "shrink-0", asset: t, focusable: "false" })), (y[4] = t), (y[5] = e))
              : (e = y[5]),
              (s = e))
          } else {
            let e,
              t,
              a,
              i = "detail" === _ ? "text-xl" : "text-sm"
            ;(y[6] !== i ? ((e = (0, d.A)("font-medium text-secondary", i)), (y[6] = i), (y[7] = e)) : (e = y[7]),
              y[8] !== x.name
                ? ((t = Array.from(x.name.trim())[0]?.toUpperCase()), (y[8] = x.name), (y[9] = t))
                : (t = y[9]),
              y[10] !== e || y[11] !== t
                ? ((a = (0, n.jsx)("span", { className: e, children: t })), (y[10] = e), (y[11] = t), (y[12] = a))
                : (a = y[12]),
              (s = a))
          }
          let G = !S && s
          return (
            y[13] !== N || y[14] !== S || y[15] !== k || y[16] !== _
              ? ((i =
                  null == k || N
                    ? null
                    : (0, n.jsx)(
                        "img",
                        {
                          className: (0, d.A)(m[_].image, "object-contain", !S && "hidden"),
                          alt: "",
                          src: k,
                          referrerPolicy: "no-referrer",
                          onLoad: () => {
                            ;(M(k), P(null))
                          },
                          onError: () => P(k),
                        },
                        k,
                      )),
                (y[13] = N),
                (y[14] = S),
                (y[15] = k),
                (y[16] = _),
                (y[17] = i))
              : (i = y[17]),
            y[18] !== j || y[19] !== _ || y[20] !== G || y[21] !== i
              ? ((g = (0, n.jsxs)(f, { size: _, borderless: j, children: [G, i] })),
                (y[18] = j),
                (y[19] = _),
                (y[20] = G),
                (y[21] = i),
                (y[22] = g))
              : (g = y[22]),
            g
          )
        },
      },
    )
  },
  c0c0(e, t, s) {
    let n = (0, s("H5Qk").YK)({
        totp: { id: "settings.chatGpt.security.authenticator", defaultMessage: "Authenticator app" },
        authenticatorDescription: {
          id: "settings.chatGpt.security.mfa.authenticatorDescription",
          defaultMessage: "Use one-time codes from an authenticator app",
        },
        push_auth: { id: "settings.chatGpt.security.mfa.push", defaultMessage: "Push notifications" },
        sms: { id: "settings.chatGpt.security.mfa.sms", defaultMessage: "Text message" },
        setupTotp: {
          id: "settings.chatGpt.security.mfa.overview.setup.authenticator",
          defaultMessage: "Use an authenticator code",
        },
        setupSms: { id: "settings.chatGpt.security.mfa.overview.setup.text", defaultMessage: "Add text message" },
        setupSmsDescription: {
          id: "settings.chatGpt.security.mfa.smsDescription",
          defaultMessage: "Get 6-digit verification codes by SMS or WhatsApp based on your country code",
        },
        group: { id: "settings.chatGpt.security.mfa.title", defaultMessage: "Multi-factor authentication (MFA)" },
      }),
      a = {
        totp: {
          section: "security",
          id: "security-authenticator",
          title: n.totp,
          description: n.authenticatorDescription,
        },
        push_auth: { section: "security", id: "security-push", title: n.push_auth },
        sms: { section: "security", id: "security-text-message", title: n.sms },
        group: { section: "security", id: "security-multi-factor-authentication", title: n.group },
      },
      i = {
        totp: { ...a.totp, title: n.setupTotp, keywords: [n.totp] },
        sms: { ...a.sms, title: n.setupSms, description: n.setupSmsDescription },
      }
    s.d(
      t,
      {},
      {
        _J: function (e, t, s) {
          let { totp: n, push_auth: r, sms: o } = e.factors,
            l = !t || !s,
            c = []
          if (l) {
            let e = n[0]?.id
            c.push({ factor: "totp", entry: t && void 0 === e ? i.totp : a.totp, id: e })
          }
          if (
            (!0 === e.show_push_auth && c.push({ factor: "push_auth", entry: a.push_auth, id: r?.id }),
            l && !0 === e.show_sms)
          ) {
            let e = o[0]?.id
            c.push({ factor: "sms", entry: t && void 0 === e ? i.sms : a.sms, id: e })
          }
          return c
        },
        a0: i,
        fZ: a,
      },
    )
  },
  ZL1D(e, t, s) {
    var n = s("mBJV"),
      a = s("ASxG"),
      i = s("yGJW")
    n.crf.CHATGPT_SECURITY_RECOMMENDATION_SURFACE_SECURITY_SETTINGS
    let r = a.Ikc({
        recommendationId: a.k5n(["add_passkey", "add_sms_backup", "add_email", "review_sessions"]),
        decisionId: a.YjP().optional(),
        policyVersion: a.YjP().optional(),
        presentationId: a.uRe(),
        actionAttemptId: a.uRe(),
        position: a.aig().int().positive(),
        surface: a.k5n(n.crf),
      }),
      o = {
        add_passkey: "CHATGPT_SECURITY_RECOMMENDATION_TYPE_ADD_PASSKEY",
        add_sms_backup: "CHATGPT_SECURITY_RECOMMENDATION_TYPE_ADD_SMS_BACKUP",
        add_email: "CHATGPT_SECURITY_RECOMMENDATION_TYPE_ADD_EMAIL",
        review_sessions: "CHATGPT_SECURITY_RECOMMENDATION_TYPE_REVIEW_SESSIONS",
      }
    s.d(
      t,
      {},
      {
        Ce: r,
        fY: function (e, t, s) {
          if (t && s)
            try {
              ;(0, i.yy)(e, n.vKV, {
                stage: "CHATGPT_SECURITY_RECOMMENDATION_STAGE_ACTION_STARTED",
                actionAttemptId: t,
                mfaRequestId: s,
              })
            } catch {}
        },
        gM: function (e, t) {
          if (t) {
            var s = t.actionAttemptId
            try {
              ;(0, i.yy)(e, n.vKV, {
                decisionId: t.decisionId,
                policyVersion: t.policyVersion,
                presentationId: t.presentationId,
                actionAttemptId: s,
                recommendationType: o[t.recommendationId],
                stage: "CHATGPT_SECURITY_RECOMMENDATION_STAGE_ACTION_COMPLETED",
                surface: t.surface,
                position: t.position,
              })
            } catch {}
          }
        },
      },
    )
  },
  h5qp(e, t, s) {
    var n = s("fo2r"),
      a = s("H5Qk"),
      i = s("SPnB"),
      r = s("YJm0"),
      o = s("g2p6"),
      l = s("OAko"),
      c = s("OWtl"),
      d = s("jBHQ"),
      u = s("ncJQ"),
      p = s("U4Xt"),
      g = s("VWTw"),
      h = s("FBm3"),
      m = s("pQJN"),
      f = s("tzt8"),
      y = s("a7x6"),
      x = s("c0c0")
    let v = (0, a.YK)({
        passkeys: {
          id: "settings.chatGpt.security.loginMethods.passkeys.title",
          defaultMessage: "Passkeys and security keys",
        },
        password: { id: "settings.chatGpt.security.password.title", defaultMessage: "Password" },
        sessions: { id: "settings.chatGpt.security.activeSessions", defaultMessage: "Active sessions" },
        linkedApps: {
          id: "settings.chatGpt.security.linkedApps.signInWithChatGpt.title",
          defaultMessage: "Sign in with ChatGPT",
        },
        manageConnections: {
          id: "settings.chatGpt.security.linkedApps.manageConnections.label",
          defaultMessage: "Manage connections",
        },
      }),
      b = (0, a.YK)({
        label: { id: "settings.chatGpt.security.loginMethods.email.label", defaultMessage: "Email" },
        identifierDescription: {
          id: "settings.chatGpt.security.loginMethods.email.identifierDescription",
          defaultMessage: "Your email identifies your account",
        },
        loginDescription: {
          id: "settings.chatGpt.security.loginMethods.email.loginDescription",
          defaultMessage: "Log in with a code sent to your email",
        },
      }),
      _ = (0, a.YK)({
        passkey: { id: "settings.chatGpt.security.loginMethods.passkeys.enroll", defaultMessage: "Add a passkey" },
        email: { id: "settings.chatGpt.security.loginMethods.email.add", defaultMessage: "Add email" },
        password: { id: "settings.chatGpt.security.loginMethods.password.addAction", defaultMessage: "Add password" },
      }),
      j = (0, a.YK)({
        linkedApps: {
          id: "settings.chatGpt.security.overview.linkedApps.title",
          defaultMessage: "Logging in to external apps",
        },
        sessions: { id: "settings.chatGpt.security.overview.sessions.title", defaultMessage: "Where you're logged in" },
      }),
      A = {
        passkeys: {
          section: "security",
          id: "security-passkeys",
          title: v.passkeys,
          description: (0, a.zR)({
            id: "settings.chatGpt.security.passkeys.description",
            defaultMessage: "Use a phishing-resistant alternative to passwords",
          }),
        },
        password: {
          section: "security",
          id: "security-password",
          title: v.password,
          description: (0, a.zR)({
            id: "settings.chatGpt.security.password.description",
            defaultMessage: "Manage the password you use to log in",
          }),
        },
        email: {
          section: "security",
          id: "security-email",
          title: b.label,
          keywords: [b.identifierDescription, b.loginDescription],
        },
        sessions: {
          section: "security",
          id: "security-active-sessions",
          title: v.sessions,
          keywords: [j.sessions],
          description: (0, a.zR)({
            id: "settings.chatGpt.security.sessions.description",
            defaultMessage:
              "View all devices that have accessed your account. You can review active sessions, remove trusted devices, or use Log out all to end all sessions.",
          }),
        },
        linkedApps: {
          section: "security",
          id: "security-linked-apps",
          title: v.linkedApps,
          searchParams: { view: "linked-apps" },
          keywords: [j.linkedApps, v.manageConnections],
          description: (0, a.zR)({
            id: "settings.chatGpt.security.linkedApps.description",
            defaultMessage:
              "Review other apps and sites you\u2019ve signed in to with ChatGPT, and manage what they can access",
          }),
        },
        history: { section: "security", id: "security-history", title: f.d.title, description: f.d.description },
        accountPin: {
          section: "security",
          id: "security-account-pin",
          title: p.L.title,
          description: p.L.rowDescription,
        },
      },
      w = {
        passkeys: { ...A.passkeys, keywords: [_.passkey] },
        email: { ...A.email, title: _.email },
        password: { ...A.password, keywords: [_.password] },
      },
      k = { ...A.linkedApps, description: void 0, title: v.manageConnections },
      C = (0, n.vU)(c.u, (e, { get: t }) => (0, y.SR)(e, t(i.o8))),
      M = (0, n.vU)(c.u, ({ accountId: e, showPreview: t }, { get: s }) => (0, y._f)(e, s(i.o8), t)),
      I = (0, n.i1)(c.u, ({ accountId: e, search: t }, { get: s }) => {
        let n = t ? s(r.t, e, { enabled: !1 }).data : s(r.t, e).data
        return {
          accountPin: null != s(i.chatGptAuthenticatedUserId$) && s(d.P, "2726095122"),
          linkedApps: n?.account.is_fedramp_compliant_workspace === !1,
        }
      }),
      P = (0, n.vU)(c.u, (e) => (0, h.dI)(e).mfa),
      N = (0, n.vU)(c.u, (e) => (0, h.dI)(e).changePassword),
      S = (0, n.vU)(c.u, (e) => (0, h.dI)(e).addPassword),
      G = (0, n.vU)(c.u, (e) => (0, h.dI)(e).protection),
      E = (0, n.vU)(c.u, (e) => (0, h.dI)(e).cyber)
    function T(e, t) {
      return !0 === e ? "change" : !1 === e && !0 === t ? "add" : null
    }
    function R(e, t, s) {
      return e && (t || s)
    }
    let D = (0, n.un)(c.u, ({ get: e }) => {
      let t = e(o.Sk)
      if (null == t) return []
      let s = [A.sessions],
        n = e(d.P, "3325635058"),
        a = e(i.PO),
        c = e(u.wJ),
        p = null != c
      if (n && null != c) {
        let { email: t, canAdd: n } = e(u.DM, { ...c, search: !0 })
        t ? s.push(A.email) : n && s.push(w.email)
      }
      let h = e(P, t, { enabled: !1 }),
        f = e(r.t, t, { enabled: !1 }).data,
        y = e(G, t, { enabled: !1 })
      if (h.isSuccess && R(null != a.email, f?.features?.includes("mfa") === !0, !0 === h.data.mfa_enabled_v2)) {
        var v, b, _
        let e
        ;((!n || p) &&
          s.push(
            n && 0 === h.data.factors.passkeys.length && "function" == typeof PublicKeyCredential
              ? w.passkeys
              : A.passkeys,
          ),
          s.push(
            ...((v = h.data),
            (b = y.isSuccess ? y.data?.advanced_protection_mode_enabled !== !1 : void 0),
            (_ = !n && null != f && !0 !== f.account.is_fedramp_compliant_workspace),
            (e = (0, x._J)(v, n, !1 !== b)),
            [x.fZ.group, ...e.flatMap(({ factor: e, entry: t }) => ("totp" === e && _ ? [t, g.Z9.yubikey] : [t]))]),
          ))
      }
      let j = e(N, t, { enabled: !1 }),
        k = e(S, t, { enabled: !1 }),
        M = T(j.isSuccess ? !0 === j.data.eligible : void 0, k.isSuccess ? !0 === k.data.eligible : void 0)
      ;(!n || (p && y.isSuccess && !0 !== y.data.advanced_protection_mode_enabled)) &&
        null != M &&
        s.push(n && "add" === M ? w.password : A.password)
      let D = e(I, { accountId: t, search: !0 })
      ;(0, g.dA)(y.data, y.isSuccess) &&
        (s.push(g.Z9.advanced),
        y.data?.advanced_protection_mode_enabled === !0 && s.push(g.Z9.recoveryKeys, g.Z9.disable))
      let O = e(E, t, { enabled: !1 }).data,
        L = e(l.LI).data?.accounts?.find(({ id: e }) => e === t)?.plan_type
      ;(0, g.p2)(O?.tac1_enabled === !0, L) && s.push(g.Z9.cyber)
      let q = e(m.qc, t)
      ;(q.csp && s.push((0, m.RS)(e(d.P, "3325635058"))), q.deviceCode && s.push(m.JO.deviceCode))
      let U = e(C, t)
      return (
        U.isSuccess && U.data && s.push(A.history),
        D.accountPin && s.push(A.accountPin),
        D.linkedApps && s.push(A.linkedApps),
        s
      )
    })
    s.d(t, {}, { B4: A, It: _, J2: M, QM: b, bj: k, gE: T, kU: I, pY: j, uF: R, zo: D })
  },
  pO0d(e, t, s) {
    var n = s("alUj"),
      a = s("niyd"),
      i = s("VsZQ"),
      r = s("Uokk"),
      o = s("AWNZ"),
      l = s("DDOY")
    function c(e, t) {
      return void 0 !== t || null == e.description ? t : (0, n.jsx)(d, { title: e.description })
    }
    function d(e) {
      let t,
        s = (0, a.c)(2),
        { title: i } = e
      return (
        s[0] !== i
          ? ((t =
              "localizedText" in i ? (0, n.jsx)(n.Fragment, { children: i.localizedText }) : (0, n.jsx)(r.A, { ...i })),
            (s[0] = i),
            (s[1] = t))
          : (t = s[1]),
        t
      )
    }
    s.d(
      t,
      {},
      {
        Ct: d,
        GC: function (e) {
          let t,
            s,
            i,
            r,
            l,
            u,
            p,
            g,
            h,
            m = (0, a.c)(19)
          m[0] !== e
            ? (({ entry: s, anchored: l, description: t, renderLabel: r, ...i } = e),
              (m[0] = e),
              (m[1] = t),
              (m[2] = s),
              (m[3] = i),
              (m[4] = r),
              (m[5] = l))
            : ((t = m[1]), (s = m[2]), (i = m[3]), (r = m[4]), (l = m[5]))
          let f = void 0 === l || l
          m[6] !== s.title ? ((u = (0, n.jsx)(d, { title: s.title })), (m[6] = s.title), (m[7] = u)) : (u = m[7])
          let y = u,
            x = f ? s.id : void 0
          return (
            m[8] !== y || m[9] !== r ? ((p = null == r ? y : r(y)), (m[8] = y), (m[9] = r), (m[10] = p)) : (p = m[10]),
            m[11] !== t || m[12] !== s ? ((g = c(s, t)), (m[11] = t), (m[12] = s), (m[13] = g)) : (g = m[13]),
            m[14] !== i || m[15] !== x || m[16] !== p || m[17] !== g
              ? ((h = (0, n.jsx)(o.ic, { ...i, searchAnchor: x, label: p, description: g })),
                (m[14] = i),
                (m[15] = x),
                (m[16] = p),
                (m[17] = g),
                (m[18] = h))
              : (h = m[18]),
            h
          )
        },
        ek: function (e) {
          let t,
            s,
            r = (0, a.c)(8),
            { entry: o, anchored: c, className: d, children: u } = e,
            p = void 0 === c || c,
            g = (0, i.A)()
          return (
            r[0] !== p || r[1] !== o || r[2] !== g
              ? ((t = p && {
                  id: o.id,
                  "data-settings-search-entry": o.id,
                  tabIndex: -1,
                  role: "group",
                  "aria-label": (0, l.hz)(g, o.title),
                }),
                (r[0] = p),
                (r[1] = o),
                (r[2] = g),
                (r[3] = t))
              : (t = r[3]),
            r[4] !== u || r[5] !== d || r[6] !== t
              ? ((s = (0, n.jsx)("div", { ...t, className: d, children: u })),
                (r[4] = u),
                (r[5] = d),
                (r[6] = t),
                (r[7] = s))
              : (s = r[7]),
            s
          )
        },
        iu: function (e) {
          let t,
            s,
            i,
            r = (0, a.c)(6)
          return (
            r[0] !== e ? (({ action: t, ...s } = e), (r[0] = e), (r[1] = t), (r[2] = s)) : ((t = r[1]), (s = r[2])),
            r[3] !== t || r[4] !== s
              ? ((i = (0, n.jsx)(o.ic, { ...s, control: t })), (r[3] = t), (r[4] = s), (r[5] = i))
              : (i = r[5]),
            i
          )
        },
        kk: function (e) {
          let t,
            s,
            i,
            r,
            l,
            u,
            p,
            g,
            h,
            m = (0, a.c)(19)
          m[0] !== e
            ? (({ entry: s, anchored: l, description: t, renderLabel: r, ...i } = e),
              (m[0] = e),
              (m[1] = t),
              (m[2] = s),
              (m[3] = i),
              (m[4] = r),
              (m[5] = l))
            : ((t = m[1]), (s = m[2]), (i = m[3]), (r = m[4]), (l = m[5]))
          let f = void 0 === l || l
          m[6] !== s.title ? ((u = (0, n.jsx)(d, { title: s.title })), (m[6] = s.title), (m[7] = u)) : (u = m[7])
          let y = u,
            x = f ? s.id : void 0
          return (
            m[8] !== y || m[9] !== r ? ((p = null == r ? y : r(y)), (m[8] = y), (m[9] = r), (m[10] = p)) : (p = m[10]),
            m[11] !== t || m[12] !== s ? ((g = c(s, t)), (m[11] = t), (m[12] = s), (m[13] = g)) : (g = m[13]),
            m[14] !== i || m[15] !== x || m[16] !== p || m[17] !== g
              ? ((h = (0, n.jsx)(o.kG, { ...i, searchAnchor: x, label: p, description: g })),
                (m[14] = i),
                (m[15] = x),
                (m[16] = p),
                (m[17] = g),
                (m[18] = h))
              : (h = m[18]),
            h
          )
        },
      },
    )
  },
  BSnr(e, t, s) {
    s.d(t, { X: () => r })
    var n = s("alUj"),
      a = s("niyd"),
      i = s("on57")
    let r = Object.assign(
      function (e) {
        let t,
          s,
          r = (0, a.c)(6),
          { children: o, id: l, className: c } = e
        return (
          r[0] !== c ? ((t = (0, i.A)("flex flex-col", c)), (r[0] = c), (r[1] = t)) : (t = r[1]),
          r[2] !== o || r[3] !== l || r[4] !== t
            ? ((s = (0, n.jsx)("section", { id: l, className: t, children: o })),
              (r[2] = o),
              (r[3] = l),
              (r[4] = t),
              (r[5] = s))
            : (s = r[5]),
          s
        )
      },
      {
        Header: function (e) {
          let t,
            s,
            r,
            o,
            l,
            c,
            d,
            u = (0, a.c)(36),
            {
              title: p,
              subtitle: g,
              actions: h,
              actionsAlignment: m,
              className: f,
              size: y,
              showDivider: x,
              titleGap: v,
              spacing: b,
              subtitlePlacement: _,
              subtitleWrap: j,
            } = e,
            A = void 0 === y ? "default" : y,
            w = void 0 === b ? "default" : b,
            k = void 0 === _ ? "below-title" : _,
            C = void 0 === j ? "balance" : j,
            M = null != p,
            I = null != g,
            P = null != h,
            N = "compact" === A
          u[0] !== N || u[1] !== A || u[2] !== g || u[3] !== k || u[4] !== C
            ? ((t = g
                ? (0, n.jsx)("div", {
                    className: (0, i.A)(
                      "font-normal text-secondary group-data-[density=compact]/settings:text-wrap",
                      "balance" === C ? "text-balance" : "text-wrap",
                      N && "text-xs leading-4",
                      "overview" === A && "text-settings-overview-subtitle",
                      !N && "overview" !== A && "text-sm leading-[18px]",
                      "below-header" === k && "w-full",
                    ),
                    children: g,
                  })
                : null),
              (u[0] = N),
              (u[1] = A),
              (u[2] = g),
              (u[3] = k),
              (u[4] = C),
              (u[5] = t))
            : (t = u[5])
          let S = t
          if (!M && !I && !P) {
            let e
            return (
              u[6] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, n.jsx)(n.Fragment, {})), (u[6] = e))
                : (e = u[6]),
              e
            )
          }
          let G =
              M &&
              (void 0 === x || x) &&
              "overview" !== A &&
              "[[data-settings-panel]_&]:border-b [[data-settings-panel]_&]:border-default",
            E = "below-header" === k ? "flex-wrap gap-x-4 gap-y-0.5" : "gap-4",
            T = I && "compact" === w && "pb-2",
            R = I && "compact" !== w && "pb-3",
            D = !I && "overview" === A && "items-center pb-3"
          u[7] !== f ||
          u[8] !== I ||
          u[9] !== N ||
          u[10] !== A ||
          u[11] !== w ||
          u[12] !== T ||
          u[13] !== R ||
          u[14] !== D ||
          u[15] !== G ||
          u[16] !== E
            ? ((s = (0, i.A)(
                "flex justify-between group-data-[density=compact]/settings:min-h-0 group-data-[density=compact]/settings:pb-3",
                G,
                E,
                T,
                R,
                D,
                !I &&
                  "overview" !== A &&
                  (0, i.A)("items-center pb-1.5", "compact" === w ? "min-h-8" : "min-h-toolbar"),
                I && N && "items-center",
                I && !N && "items-start",
                f,
              )),
              (u[7] = f),
              (u[8] = I),
              (u[9] = N),
              (u[10] = A),
              (u[11] = w),
              (u[12] = T),
              (u[13] = R),
              (u[14] = D),
              (u[15] = G),
              (u[16] = E),
              (u[17] = s))
            : (s = u[17])
          let O =
            "none" === (void 0 === v ? "default" : v)
              ? "gap-0"
              : "gap-0.5 group-data-[density=compact]/settings:gap-0.75"
          ;(u[18] !== O ? ((r = (0, i.A)("flex min-w-0 flex-1 flex-col", O)), (u[18] = O), (u[19] = r)) : (r = u[19]),
            u[20] !== I || u[21] !== A || u[22] !== p
              ? ((o = p
                  ? (0, n.jsx)("div", {
                      className: (0, i.A)(
                        "text-default group-data-[density=compact]/settings:text-lg group-data-[density=compact]/settings:leading-5",
                        "overview" === A ? "text-settings-overview-title font-settings-overview" : "font-medium",
                        "compact" === A && "text-sm leading-[18px]",
                        ("large" === A || ("default" === A && I)) && "text-lg",
                        ("base" === A || ("default" === A && !I)) && "text-base",
                      ),
                      children: p,
                    })
                  : null),
                (u[20] = I),
                (u[21] = A),
                (u[22] = p),
                (u[23] = o))
              : (o = u[23]))
          let L = "below-title" === k ? S : null
          ;(u[24] !== r || u[25] !== o || u[26] !== L
            ? ((l = (0, n.jsxs)("div", { className: r, children: [o, L] })),
              (u[24] = r),
              (u[25] = o),
              (u[26] = L),
              (u[27] = l))
            : (l = u[27]),
            u[28] !== h || u[29] !== m
              ? ((c = h
                  ? (0, n.jsx)("div", {
                      className: (0, i.A)("flex items-center gap-2", "end" === m && "self-end"),
                      children: h,
                    })
                  : null),
                (u[28] = h),
                (u[29] = m),
                (u[30] = c))
              : (c = u[30]))
          let q = "below-header" === k ? S : null
          return (
            u[31] !== s || u[32] !== l || u[33] !== c || u[34] !== q
              ? ((d = (0, n.jsxs)("div", { className: s, children: [l, c, q] })),
                (u[31] = s),
                (u[32] = l),
                (u[33] = c),
                (u[34] = q),
                (u[35] = d))
              : (d = u[35]),
            d
          )
        },
        Content: function (e) {
          let t,
            s,
            r = (0, a.c)(5),
            { children: o, className: l } = e
          return (
            r[0] !== l ? ((t = (0, i.A)("flex flex-col gap-1.5", l)), (r[0] = l), (r[1] = t)) : (t = r[1]),
            r[2] !== o || r[3] !== t
              ? ((s = (0, n.jsx)("div", { className: t, children: o })), (r[2] = o), (r[3] = t), (r[4] = s))
              : (s = r[4]),
            s
          )
        },
        Footer: function (e) {
          let t,
            s,
            r = (0, a.c)(6),
            { children: o, className: l, variant: c } = e,
            d =
              "action" === (void 0 === c ? "description" : c)
                ? "pt-4 text-sm leading-5"
                : "px-4 pt-1.5 text-xs leading-4"
          return (
            r[0] !== l || r[1] !== d
              ? ((t = (0, i.A)("text-balance text-secondary", d, l)), (r[0] = l), (r[1] = d), (r[2] = t))
              : (t = r[2]),
            r[3] !== o || r[4] !== t
              ? ((s = (0, n.jsx)("div", { className: t, children: o })), (r[3] = o), (r[4] = t), (r[5] = s))
              : (s = r[5]),
            s
          )
        },
      },
    )
  },
  b8kl(e, t, s) {
    var n = s("ASxG"),
      a = s("gBBO"),
      i = s("ZL1D")
    let r = n.Ikc({ accountId: n.YjP(), userId: n.YjP() }),
      o = n
        .Ikc({
          passkeyEnrollmentCompleted: n.euz(!0).optional(),
          pepperOnboardingPersonalization: n.euz(!0).optional(),
          pepperOnboardingAccountId: n.YjP().optional(),
          returnToPreviousHistoryEntry: n.euz(!0).optional(),
          securitySubviewHasParent: n.euz(!0).optional(),
          linkedAppDetailFromOverview: n.euz(!0).optional(),
          securityLinkedAppSelectionOwner: r.optional(),
          securitySessionReviewIntent: n
            .Ikc({ accountId: n.YjP(), userId: n.YjP(), recommendationAttempt: i.Ce.optional().catch(void 0) })
            .optional(),
          securityAddEmailIntent: n
            .Ikc({ accountId: n.YjP(), userId: n.YjP(), recommendationAttempt: i.Ce.optional().catch(void 0) })
            .optional(),
          workspaceRoot: n.YjP().min(1).nullable().optional(),
        })
        .loose()
    s.d(
      t,
      {},
      {
        Ei: function (e) {
          let t = o.safeParse(e)
          return t.success && Object.hasOwn(t.data, "workspaceRoot")
            ? { hasValue: !0, workspaceRoot: t.data.workspaceRoot ?? null }
            : { hasValue: !1, workspaceRoot: null }
        },
        Kn: function (e, t, s) {
          let n = o.safeParse(e)
          return n.success && (0, a.s)(n.data.securityAddEmailIntent, { accountId: t, userId: s })
        },
        Qt: function (e) {
          let t = o.safeParse(e)
          return t.success && !0 === t.data.securitySubviewHasParent
        },
        TK: function (e) {
          let t = o.safeParse(e)
          return t.success && !0 === t.data.passkeyEnrollmentCompleted
        },
        VX: function (e) {
          let t = o.safeParse(e)
          return t.success && !0 === t.data.returnToPreviousHistoryEntry
        },
        jC: function (e) {
          let t = o.safeParse(e)
          return t.success && !0 === t.data.linkedAppDetailFromOverview
        },
        lX: function (e) {
          let t = o.safeParse(e)
          if (!t.success || !t.data.securityAddEmailIntent) return e
          let s = { ...t.data }
          return (delete s.securityAddEmailIntent, s)
        },
        o3: function (e, t) {
          let s = o.safeParse(e)
          return {
            ...(s.success ? s.data : {}),
            securityLinkedAppSelectionOwner: t,
            linkedAppDetailFromOverview: void 0,
          }
        },
        qV: function (e) {
          let t = o.safeParse(e)
          return t.success ? t.data.securityLinkedAppSelectionOwner : void 0
        },
        tt: function (e) {
          let t = o.safeParse(e)
          return t.success && !0 === t.data.pepperOnboardingPersonalization
            ? (t.data.pepperOnboardingAccountId ?? null)
            : null
        },
        x9: function (e, t, s, n) {
          let i = o.safeParse(e),
            r = i.success ? i.data[t] : void 0
          return null != r && (0, a.s)(r, { accountId: s, userId: n }) ? r.recommendationAttempt : void 0
        },
        z7: function (e, t, s) {
          let n = o.safeParse(e)
          return n.success && (0, a.s)(n.data.securitySessionReviewIntent, { accountId: t, userId: s })
        },
      },
    )
  },
  DDOY(e, t, s) {
    var n = s("To5n"),
      a = s("iiZm")
    function i(e, t, s) {
      return "localizedText" in t ? t.localizedText : e.formatMessage(t, s ?? t.values)
    }
    function r(e) {
      let t = (0, a.WE)(e.replaceAll("\u2013", "-"))
      return (e) => t(e.replaceAll("\u2013", "-"))
    }
    s.d(
      t,
      {},
      {
        Xl: function (e, t, s) {
          let a = (0, n.Rr)(e),
            i = new URLSearchParams(a.search)
          for (let [e, t] of Object.entries(s ?? {})) i.set(e, t)
          return (0, n.AO)({ ...a, search: i.toString(), hash: t })
        },
        aM: r,
        hr: function (e) {
          return e.join("")
        },
        hz: i,
        s9: function (e, t, s) {
          let n = s.trim()
          if (0 === n.length) return []
          let a = r(n),
            o = n.toLocaleLowerCase(t.locale)
          return e
            .flatMap((e) => {
              let s = i(t, e.title),
                n = a(s),
                r =
                  null != e.description &&
                  i(t, e.description, e.descriptionSearchValues).toLocaleLowerCase(t.locale).includes(o),
                l = [...(e.options ?? []), ...(e.keywords ?? [])].some((e) => a(i(t, e)) > 0)
              return 0 !== n || r || l
                ? [
                    {
                      id: e.id,
                      label: s,
                      score: n,
                      sectionSlug: e.section,
                      ...(null != e.path && { path: e.path }),
                      searchParams: e.searchParams,
                    },
                  ]
                : []
            })
            .sort((e, t) => t.score - e.score)
            .map(({ score: e, ...t }) => t)
        },
      },
    )
  },
}
//# sourceMappingURL=186224.25b6f31ecb.js.map
