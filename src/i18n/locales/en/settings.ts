export const settings = {
  title: 'Settings',
  subtitle:
    'Everything in one place — your account and your workspace. Pick a section to manage it.',
  rail: {
    ariaLabel: 'Settings sections',
    groups: {
      account: 'Account',
      workspace: 'Workspace',
    },
  },
  sections: {
    overview: 'Overview',
    profile: 'Your profile',
    security: 'Login & security',
    appearance: 'Appearance',
    whatsapp: 'WhatsApp',
    templates: 'Templates',
    quickReplies: 'Quick replies',
    fields: 'Fields & tags',
    deals: 'Deals & currency',
    members: 'Team members',
    api: 'API keys',
  },
  overview: {
    yourAccount: 'Your account',
    loading: 'Loading…',
    whatsapp: {
      notSetup: 'Not set up yet',
      connected: 'Connected',
      needsReconnect: 'Needs reconnecting',
    },
    members: {
      viewTeam: 'View team members',
      count: '{count} member',
      count_plural: '{count} members',
      pendingInvite: '{count} pending invite',
      pendingInvites: '{count} pending invites',
    },
    templates: {
      manage: 'Manage message templates',
      count: '{count} template',
      count_plural: '{count} templates',
      pendingReview: '{count} pending review',
    },
    fields: {
      summary: 'Tags and custom fields',
      tagsAndFields: '{tags} tag · {fields} custom field',
      tagsAndFields_plural: '{tags} tags · {fields} custom fields',
    },
    appearance: {
      subtitle: '{mode} mode · {theme} accent',
    },
  },
  appearance: {
    title: 'Appearance',
    description:
      'Customize your account brand (name, logo, accent color) and set the mode and accent theme for this device.',
    mode: {
      title: 'Mode',
      ariaLabel: 'Color mode',
      light: 'Light',
      lightDescription: 'Bright surfaces, dark text.',
      dark: 'Dark',
      darkDescription: 'The default — easy on the eyes.',
      useMode: 'Use {mode} mode',
    },
    accent: {
      title: 'Accent color',
      selected: 'Selected',
      active: 'Active',
      useTheme: 'Use {name} theme',
    },
    themes: {
      violet: {
        name: 'Violet',
        tagline: 'The default — confident, slightly playful.',
      },
      emerald: {
        name: 'Emerald',
        tagline: 'Growth-coded, nods at messaging without copying WhatsApp green.',
      },
      cobalt: {
        name: 'Cobalt',
        tagline: 'Clean B2B-SaaS blue — calm and product-y.',
      },
      amber: {
        name: 'Amber',
        tagline: 'Warm and friendly — feels good for SMB teams.',
      },
      rose: {
        name: 'Rose',
        tagline: 'Bold and modern — D2C, creator-economy, lifestyle.',
      },
    },
    branding: {
      title: 'Brand & white-label',
      description:
        'Customize how the app looks for everyone on this account. Logo and name appear in the sidebar; the accent color overrides the preset themes below.',
      nameLabel: 'App name',
      logoLabel: 'Logo',
      uploadLogo: 'Upload logo',
      removeLogo: 'Remove logo',
      logoHint: 'PNG, JPG, WebP, GIF or SVG. Up to 2 MB. Shown in white on the accent background.',
      colorLabel: 'Accent color',
      pickColor: 'Pick accent color',
      clearColor: 'Clear',
      colorHint:
        'Applies to buttons, links and highlights for all team members. Leave empty to use the preset themes below.',
      previewHint: 'Preview of the sidebar brand',
      resetDefaults: 'Reset to defaults',
      adminOnly: 'Only admins and owners can change account branding.',
      toast: {
        saved: 'Branding saved.',
        saveFailed: 'Failed to save branding.',
        uploadFailed: 'Failed to upload logo.',
        nameTooLong: 'App name must be 60 characters or fewer.',
        invalidColor: 'Enter a valid hex color (e.g. #7c3aed).',
      },
    },
  },
  profile: {
    title: 'Your profile',
    description:
      'How you show up across the app. Your avatar and name appear in the header, sidebar, and anywhere your teammates see you.',
    fullName: 'Full name',
    displayName: 'Display name',
    email: 'Email address',
    emailPending: 'Check your inbox to confirm the new address.',
    emailConfirmBoth:
      'Check the inbox for {oldEmail} and {newEmail} — both need to confirm before the change takes effect.',
    avatar: 'Profile photo',
    uploadPhoto: 'Upload photo',
    changePhoto: 'Change photo',
    removePhoto: 'Remove photo',
    avatarHint: 'PNG, JPG, WebP, or GIF. Up to 2 MB.',
    placeholderName: 'Ada Lovelace',
    accountDetails: 'Account details',
    role: 'Role',
    joined: 'Joined',
    userId: 'User ID',
    loadingProfile: 'Loading your profile…',
    saveChanges: 'Save changes',
    errors: {
      unsupportedImage: 'Unsupported image type',
      unsupportedImageHint: 'Use PNG, JPG, WebP, or GIF.',
      imageTooLarge: 'Image is too large',
      imageTooLargeHint: 'Maximum 2 MB.',
      invalidEmail: 'Enter a valid email address',
      displayNameRequired: 'Display name is required',
      saveFailed: 'Save failed',
      emailChangeFailed: 'Email change failed: {message}',
    },
    success: {
      saved: 'Profile saved',
      savedEmailPending:
        'Profile saved — check your email to confirm the address change',
      avatarRemoved: 'Avatar removed',
    },
  },
  security: {
    title: 'Login & security',
    description:
      'Change your password and sign out of your devices. These keep your account safe.',
  },
  password: {
    title: 'Password',
    description:
      'Use at least {min} characters. You will stay signed in on this device after changing it.',
    current: 'Current password',
    new: 'New password',
    confirm: 'Confirm new password',
    update: 'Update password',
    updating: 'Updating…',
    errors: {
      noEmail: 'Cannot change password without a current email',
      tooShort: 'Password must be at least {min} characters',
      mismatch: 'New password and confirmation do not match',
      wrongCurrent: 'Current password is incorrect',
      updateFailed: 'Password update failed: {message}',
    },
    success: {
      updated: 'Password updated',
    },
  },
  sessions: {
    title: 'Active sessions',
    description:
      "Sign out of every device where you're logged in — including this one. Useful if you lost a laptop or shared your password.",
    signOutAll: 'Sign out of all devices',
    dialog: {
      title: 'Sign out everywhere?',
      description:
        'Every device logged into this account will be signed out and will need to log in again. You will be redirected to the login page.',
      confirm: 'Sign out everywhere',
    },
    errors: {
      signOutFailed: 'Sign-out failed: {message}',
    },
  },
  browserNotifications: {
    title: 'Browser notifications',
    description:
      "Get a desktop alert for every new customer message, even while you're on another page. Saved to this device.",
    toggleLabel: 'Notify me about new customer messages',
    toggleDesc: 'Works only while the app is open in a browser tab.',
    statusGranted: 'Allowed by your browser.',
    statusDefault: 'Turning this on will ask your browser for permission.',
    statusDenied: 'Blocked in browser settings',
    deniedHint:
      "Allow notifications for this site in your browser's site settings (usually the lock icon next to the address bar), then reload the page.",
    unsupported: "This browser doesn't support desktop notifications.",
    sendTest: 'Send test notification',
    testTitle: 'Test notification',
    testBody:
      'Notifications are working. New customer messages will show up like this.',
    permissionDeniedToast: 'Your browser blocked notifications',
    labels: {
      fallbackTitle: 'New message',
      image: '📷 Photo',
      audio: '🎤 Voice message',
      video: '🎬 Video',
      document: '📄 Document',
      location: '📍 Location',
      template: '📋 Template',
    },
  },
  members: {
    title: 'Team members',
    description: 'Invite teammates and manage roles.',
    invite: 'Invite member',
    pending: 'Pending invitations',
    remove: 'Remove member',
    changeRole: 'Change role',
    inviteDialog: {
      title: 'Invite a teammate',
      description:
        'Generate a one-time invite link. Share it via WhatsApp, Slack, or any channel you like — no email service required.',
      role: 'Role',
      validFor: 'Link valid for',
      label: 'Label',
      labelOptional: '(optional)',
      labelPlaceholder: 'e.g. Sara — support team',
      labelHint: 'Helps you remember who you sent the link to in the pending list below.',
      expiry: {
        oneDay: '1 day',
        sevenDays: '7 days',
        thirtyDays: '30 days',
      },
      roleDescriptions: {
        admin:
          'Can invite teammates, manage settings, send messages, and edit data.',
        agent:
          'Can use the inbox, contacts, broadcasts, automations, and flows. No settings or member access.',
        viewer: 'Read-only access across every page. Cannot send or edit anything.',
      },
      generate: 'Generate link',
      created: {
        title: 'Invite created',
        description:
          "Share this link with your new teammate. They'll be able to sign up (or sign in) and join the account as {role}. The link is valid for {days} day.",
        description_plural:
          "Share this link with your new teammate. They'll be able to sign up (or sign in) and join the account as {role}. The link is valid for {days} days.",
        linkLabel: 'Invite link',
        saveWarning:
          'Save this link now. We never store the plaintext — once you close this dialog the URL is gone. To re-share, revoke this invite and create a new one.',
        whatsappShare: 'Send via WhatsApp',
        whatsappMessage:
          'Join {account} on wacrm using this link (valid for {days} days): {url}',
        accountFallback: 'our wacrm account',
      },
      done: 'Done',
      errors: {
        labelTooLong: 'Label must be {max} characters or fewer',
        createFailed: 'Failed to create invitation',
      },
      success: {
        copied: 'Invite link copied',
        clipboardBlocked: 'Clipboard blocked — copy the link manually',
      },
    },
    toast: {
      loadMembersFailed: 'Failed to load members',
      loadInvitationsFailed: 'Failed to load invitations',
      networkError: 'Could not reach the server',
      updateRoleFailed: 'Failed to update role',
      roleUpdated: 'Updated {name} to {role}',
      removeFailed: 'Failed to remove member',
      memberRemoved: 'Removed {name}',
      revokeFailed: 'Failed to revoke invitation',
      invitationRevoked: 'Invitation revoked',
    },
  },
  quickReplies: {
    title: 'Quick replies',
    description:
      'Reusable snippets — plain text or a saved interactive message — that agents can insert from the inbox composer.',
    newButton: 'New quick reply',
    empty: 'No quick replies yet. Create one to reuse it across conversations.',
    editTitle: 'Edit quick reply',
    createTitle: 'New quick reply',
    nameLabel: 'Name',
    namePlaceholder: 'e.g. Business hours',
    kindText: 'Text',
    kindInteractive: 'Interactive',
    contentPlaceholder: 'The message text to insert',
    toast: {
      nameRequired: 'Give the quick reply a name.',
      saveFailed: "Couldn't save the quick reply.",
      updated: 'Quick reply updated.',
      created: 'Quick reply created.',
      deleteFailed: "Couldn't delete the quick reply.",
      deleteConfirm: 'Delete this quick reply?',
    },
  },
  whatsapp: {
    title: 'WhatsApp connection',
    description:
      'Connect your Meta WhatsApp Business API. Credentials, webhook, and setup steps all live here.',
    connection: {
      valid: 'Credentials valid',
      notConnected: 'Not Connected',
      validHint:
        'Your access token authenticates with Meta. See Registration status below for whether webhooks are actually wired.',
      notConnectedHint:
        'Configure your Meta API credentials below to connect your WhatsApp Business account.',
      tokenExpired:
        'Meta access token has expired — generate a new permanent token in Meta Business Suite and save it here.',
      tokenCorrupted:
        "Stored token can't be decrypted — reset the configuration and re-enter your credentials.",
      credentialsRejected: 'Meta rejected the credentials: {detail}',
      objectNotFound:
        'This number could not be accessed on Meta. The credentials may have expired or the number was disconnected — click Connect WhatsApp to reconnect.',
    },
    metaErrorStep: 'Step',
    metaErrorCode: 'Meta error code',
    metaErrorTrace: 'Trace ID',
    metaErrorMessage: 'Meta said',
    metaErrorDetailsHint: 'Quote these details when contacting Meta support.',
    phoneNumberIdNotNumeric:
      'Phone Number ID must contain only digits. Copy the numeric id from Meta → WhatsApp → API Setup, not the phone number itself.',
    wabaIdNotNumeric:
      'WhatsApp Business Account ID must contain only digits. Copy it from Meta → WhatsApp → API Setup.',
    wabaSubscribed:
      'The WhatsApp Business Account is subscribed to this app — inbound webhooks can be delivered.',
    wabaNotSubscribed:
      'The WhatsApp Business Account is not subscribed to this app, so Meta will not deliver inbound webhooks. Re-enter the access token and save again to subscribe it.',
    registration: {
      registered: 'Registered — Meta will deliver events to wacrm',
      notRegistered: 'Not registered — Meta will not deliver events',
      verify: 'Verify with Meta',
      subscribedSince: 'Subscribed since {date}.',
      subscribedUnknown: 'unknown',
      verifyHint: 'Click Verify with Meta if events stop arriving.',
      lastFailed: 'Last attempt failed with: "{error}".',
      retryHint: 'Enter (or correct) the 2-step PIN below and click Save Configuration to retry.',
      legacyHint:
        'This number was saved before registration tracking existed, or registration was skipped. Enter the 2-step PIN below and click Save Configuration to subscribe it.',
      diagnostic: 'Diagnostic — last run:',
      live: 'live',
      notLive: 'not live',
    },
    resetBanner: {
      title: "Stored token can't be decrypted",
      reset: 'Reset Configuration',
      resetting: 'Resetting...',
    },
    advanced: {
      show: 'Advanced configuration (manual)',
      hide: 'Hide advanced configuration',
    },
    credentials: {
      lastSaveFailed: 'Last save failed',
      title: 'API Credentials',
      description: 'Enter your Meta WhatsApp Business API credentials.',
      phoneNumberId: 'Phone Number ID',
      phoneNumberIdPlaceholder: 'e.g. 100234567890123',
      wabaId: 'WhatsApp Business Account ID',
      wabaIdPlaceholder: 'e.g. 100234567890456',
      accessToken: 'Permanent Access Token',
      accessTokenPlaceholder: 'Enter your access token',
      tokenHidden: 'Token is hidden for security. Re-enter it to update configuration.',
      verifyToken: 'Webhook Verify Token',
      verifyTokenPlaceholder: 'Create a custom verify token',
      verifyTokenHint:
        'A custom string you create. Must match the token you set in Meta webhook settings.',
      verifyTokenSaved:
        'A verify token is saved. Leave it as is to keep it, or type a new one to replace it.',
      pin: 'Two-step verification PIN',
      pinOptional: '(optional)',
      pinPlaceholder: '6-digit PIN from Meta WhatsApp Manager',
    },
    embeddedSignup: {
      title: 'Connect with Meta',
      description:
        'Opens Meta Embedded Signup. When you finish, the number and token are saved automatically — no pasting credentials by hand.',
      cta: 'Connect WhatsApp',
      connecting: 'Connecting…',
      success: 'WhatsApp connected successfully.',
      failed: 'Could not complete the connection.',
      cancelled: 'Connection cancelled.',
      noCode: 'Meta did not return an authorization code.',
      missingAssets: 'Missing phone number or WABA ID. Complete the flow to the end.',
      sdkNotReady: 'Meta SDK is not ready yet. Try again in a moment.',
      savedWithRegisterError:
        'Credentials saved, but phone registration failed — check the PIN and use Verify with Meta.',
      savedNeedsPin:
        'Number connected, but not registered yet. Enter the two-step verification PIN and connect again to send and receive messages.',
      verifyTokenHint: 'Save this webhook verify token (or keep the one already on the Meta app):',
      appSyncStarted: 'Importing chats and contacts from the WhatsApp Business app',
      appSyncStartedDesc:
        'Keep the app open on the phone. It can take a few minutes; conversations show up in the inbox as they arrive.',
      appSyncFailed:
        'Number connected, but importing the app history failed. New messages still sync; to import the history, disconnect in the WhatsApp Business app and connect again.',
      timeout:
        'The connection took too long. Close the Meta popup if it is still open, then try again.',
      cancel: 'Cancel',
      metaError: 'Meta stopped the signup: {message}',
      popupBlockedTitle: 'Your browser blocked the Meta window',
      popupBlockedHelp:
        'Signup happens in a popup window. Click the blocked-popup icon in the address bar and choose “Always allow pop-ups from this site”, or disable ad-blocking extensions on this tab.',
      popupBlockedEdge:
        'On Edge: Settings → Cookies and site permissions → Pop-ups and redirects → Allow. On Chrome: Settings → Privacy and security → Site settings → Pop-ups and redirects.',
      popupBlockedOpenTab: 'Open signup in a new tab',
      diagnostics: 'Connection diagnostics',
      copyDiagnostics: 'Copy diagnostics',
      diagnosticsCopied: 'Diagnostics copied.',
    },
    webhook: {
      title: 'Webhook Configuration',
      description: 'Use this URL as your webhook callback in the Meta App Dashboard.',
      callbackUrl: 'Webhook Callback URL',
    },
    media: {
      title: 'Attachment Storage',
      description:
        'Meta deletes received media about 30 days after it arrives. Attachments can be copied to your own storage so they stay viewable.',
      mirrorInbound: 'Keep inbound attachments',
      mirrorInboundDesc:
        'Save a copy of every photo, video, voice note and document customers send. Uses your Supabase storage; files over 16 MB are skipped.',
      mirrorInboundOffWarning:
        'New attachments will stop being copied and will become unavailable about 30 days after they arrive.',
      mirrorInboundSaveFailed: 'Could not update the attachment setting.',
    },
    actions: {
      save: 'Save Configuration',
      saving: 'Saving...',
      test: 'Test API Connection',
      testing: 'Testing...',
      reset: 'Reset Configuration',
    },
    setup: {
      title: 'Setup Instructions',
      description: 'Follow these steps to connect your WhatsApp Business API.',
      docsLink: 'Meta WhatsApp API Documentation',
      step1Title: 'Create a Meta App',
      step1_1: 'Go to developers.facebook.com',
      step1_2: 'Click "My Apps" and then "Create App"',
      step1_3: 'Select "Business" as the app type',
      step1_4: 'Fill in app details and create',
      step2Title: 'Add WhatsApp Product',
      step2_1: 'In your app dashboard, click "Add Product"',
      step2_2: 'Find "WhatsApp" and click "Set Up"',
      step2_3: 'Follow the setup wizard to link your business',
      step3Title: 'Get API Credentials',
      step3_1: 'Go to WhatsApp > API Setup',
      step3_2: 'Copy your <strong class="text-foreground">Phone Number ID</strong>',
      step3_3: 'Copy your <strong class="text-foreground">WhatsApp Business Account ID</strong>',
      step3_4: 'Generate a <strong class="text-foreground">Permanent Access Token</strong> from Business Settings > System Users',
      step4Title: 'Configure Webhooks',
      step4_1: 'Go to WhatsApp > Configuration',
      step4_2: 'Click "Edit" on the Webhook section',
      step4_3: 'Paste the <strong class="text-foreground">Webhook Callback URL</strong> from above',
      step4_4: 'Enter the same <strong class="text-foreground">Verify Token</strong> you set here',
      step4_5: 'Subscribe to "messages" webhook field',
    },
    toast: {
      loadFailed: 'Failed to load WhatsApp configuration',
      phoneRequired: 'Phone Number ID is required',
      tokenRequired: 'Access Token is required for initial setup',
      reenterToken: 'Please re-enter the Access Token to save changes',
      saveFailed: 'Failed to save configuration',
      registeredFailed: "Saved, but Meta couldn't register the number: {error}",
      registeredSkipped:
        'Credentials saved and verified. Inbound registration was skipped (no PIN) — see Registration status below.',
      connectedNamed: 'Live — {name} can now receive events.',
      connected: 'WhatsApp connected. Events will start flowing within a minute.',
      testSuccessNamed: 'Connected to {name}',
      testSuccess: 'API connection successful',
      testFailed: 'API connection failed',
      testNetworkFailed: 'Connection test failed. Check network and try again.',
      verifySuccess: 'Number is fully wired — Meta is delivering events.',
      verifyFailed:
        'Number is not fully registered. See the checks below for which step failed.',
      verifyEndpointFailed: 'Could not reach the verification endpoint.',
      resetConfirm:
        'This will delete the current WhatsApp config so you can re-enter it. Continue?',
      resetFailed: 'Failed to reset configuration',
      resetSuccess: 'Configuration cleared. You can now re-enter your credentials.',
      webhookCopied: 'Webhook URL copied to clipboard',
    },
  },
  templates: {
    title: 'Message templates',
    description:
      'Create templates and submit them to Meta for approval. Use "Sync from Meta" to pull templates approved elsewhere.',
    sync: 'Sync from Meta',
    syncing: 'Syncing…',
    syncTitle: 'Pull approved templates from your Meta WhatsApp Business Account',
    new: 'New Template',
    empty: 'No templates yet.',
    emptyHint: 'Create your first message template to get started.',
    qualityScore: 'Meta quality score',
    edit: 'Edit',
    delete: 'Delete',
    submit: 'Submit for Approval',
    submitting: 'Submitting…',
    deleteDialog: {
      title: 'Delete template?',
      meta:
        '"{name}" will be deleted from Meta and from wacrm. Active broadcasts using this template will start failing on their next send. This can\'t be undone.',
      local:
        '"{name}" will be deleted from wacrm. It was never submitted to Meta, so no remote cleanup is needed.',
    },
    toast: {
      loadFailed: 'Failed to load templates',
      submitFailed: 'Failed to submit',
      syncFailed: 'Failed to sync templates',
      syncPartial: 'Failed to sync: {names}{suffix}',
      deleted: 'Template deleted',
      deleteFailed: 'Failed to delete template',
      headerImageType: 'Header image must be a JPEG or PNG.',
      headerImageSize: 'Header image must be under {maxMb} MB.',
      headerVideoType: 'Header video must be an MP4 or 3GPP file.',
      headerDocumentType: 'Header document must be a PDF, Word, PowerPoint, Excel or text file.',
      mediaTooLarge: 'File is {size} MB — the upload limit is {max} MB.',
      imageUploaded: 'File uploaded.',
      uploadFailed: 'Upload failed.',
    },
    form: {
      uploadImage: 'Upload image',
      uploadVideo: 'Upload video',
      uploadDocument: 'Upload document',
      uploadHintImage: 'JPEG or PNG, ≤5 MB',
      uploadHintVideo: 'MP4 or 3GPP, ≤16 MB',
      uploadHintDocument: 'PDF, Word, PowerPoint, Excel or text, ≤16 MB',
      mediaHint: 'Upload a file or paste a public HTTPS link — we upload it to Meta for review automatically.',
      imageHint: ' ≥800×418 px recommended.',
      videoHint: ' MP4 or 3GPP, ≤16 MB, ≤60 seconds recommended.',
      documentHint: ' PDF, Word, PowerPoint, Excel or text, ≤100 MB via link (≤16 MB when uploaded here).',
      headerTextPlaceholder: 'Header text (max 60 chars, optional {{1}})',
      headerSampleAria: 'Sample value for header variable',
      headerSamplePlaceholder: 'Sample value for {{1}} (required for Meta review)',
      bodyPlaceholder: 'Hello {{1}}, your order {{2}} is confirmed.',
      bodyHint: 'Use {{1}}, {{2}} for variables (must be contiguous starting at {{1}}).',
      urlPlaceholder: 'https://example.com/path or with {{1}} suffix',
      urlSamplePlaceholder: 'Example value for {{1}} (required when URL has a variable)',
    },
  },
  fields: {
    title: 'Fields & tags',
    description:
      'Two ways to organize contacts: colour-coded tags for quick grouping, and custom fields for structured data.',
    tags: {
      title: 'Tags',
      description: 'Colour-coded labels for grouping and filtering contacts.',
      empty: 'No tags yet — create your first one below.',
      placeholder: 'e.g. Newsletter',
      add: 'Add tag',
      deleteTitle: 'Delete tag',
      deleteDescription:
        'Delete the tag "{name}"? This removes it from all contacts and cannot be undone.',
      deleteConfirm: 'Delete tag',
      useColor: 'Use {name}',
      deleteAria: 'Delete {name}',
      toast: {
        loadFailed: 'Failed to load tags',
        nameRequired: 'Tag name is required',
        notAuthenticated: 'Not authenticated',
        created: 'Tag created',
        createFailed: 'Failed to create tag',
        deleted: 'Tag deleted',
        deleteFailed: 'Failed to delete tag',
      },
    },
    customFields: {
      title: 'Custom fields',
      description:
        'Extra contact fields (e.g. ZIP code, lead source). They appear on every contact and in the “Update Contact Field” automation action.',
    },
  },
  deals: {
    title: 'Deals & currency',
    description:
      'The currency used for new deals and for pipeline and dashboard totals.',
    defaultCurrency: 'Default currency',
    cardDescription:
      'New deals default to this currency, and pipeline and dashboard totals are shown in it. Existing deals keep the currency they were saved with.',
    currency: 'Currency',
    adminOnly: 'Only account admins can change the default currency.',
    toast: {
      saveFailed: 'Failed to save default currency',
      saved: 'Default currency updated',
    },
  },
  api: {
    title: 'API keys',
    description: 'Create and manage API keys for integrations.',
    descriptionRich:
      'Keys authenticate the public REST API ({path}) so you can build your own automations. Send them as {authHeader}.',
    new: 'New API key',
    empty: 'No API keys yet.',
    emptyAdmin: 'Click New API key to create one.',
    emptyViewer: 'Ask an admin to create one.',
    revoked: 'Revoked',
    expired: 'Expired',
    noScopes: 'No scopes',
    created: 'Created {date}',
    lastUsed: 'last used {date}',
    neverUsed: 'never used',
    expires: 'expires {date}',
    revoke: 'Revoke',
    revokedToast: 'Revoked "{name}"',
    create: {
      title: 'New API key',
      description:
        'Name it after the integration that will use it, and grant only the scopes it needs.',
      revealTitle: 'Copy your API key',
      revealDescription:
        'This is the only time the full key is shown. Store it somewhere safe — if you lose it, revoke it and create a new one.',
      keyLabel: 'API key',
      name: 'Name',
      namePlaceholder: 'e.g. Zapier automation',
      scopes: 'Scopes',
      noScopesHint:
        'A key with no scopes can still call GET /api/v1/me to verify it works.',
      create: 'Create key',
      done: 'Done',
      errors: {
        nameRequired: 'Give the key a name',
        createFailed: 'Failed to create key',
        loadFailed: 'Failed to load API keys',
        revokeFailed: 'Failed to revoke key',
        copyManual: 'Copy failed — select and copy manually',
      },
      success: {
        copied: 'API key copied',
      },
    },
  },
  ai: {
    title: 'Agent setup',
    description: 'Configure the AI agent that replies in your inbox.',
    adminOnly: 'Only admins and owners can change the AI configuration.',
    loading: 'Loading…',
    provider: {
      title: 'Provider & key',
      description:
        'Your key is encrypted at rest (AES-256-GCM) and never shown again after saving.',
      providerLabel: 'Provider',
      modelLabel: 'Model',
      apiKeyLabel: 'API key',
      testKey: 'Test key',
      embeddingsKeyLabel: 'Embeddings key',
      embeddingsKeyOptional: '(optional — enables semantic knowledge-base search)',
      embeddingsPlaceholder: 'sk-... (OpenAI)',
      embeddingsHint:
        'An OpenAI key used only to embed your knowledge base (text-embedding-3-small){sameKey}. Leave blank to use keyword search instead. Clear it to turn semantic search off.',
      embeddingsSameKey: ' — can be the same key as above',
      providers: {
        openai: 'OpenAI',
        anthropic: 'Anthropic (Claude)',
        openai_compatible: 'OpenAI-compatible API (OpenRouter, Groq, Ollama…)',
      },
      modelFreeTextHint:
        'Type the exact model ID your provider expects (e.g. llama-3.3-70b-versatile on Groq).',
      baseUrl: 'Base URL',
      baseUrlHint:
        'Base URL for the OpenAI-compatible API, for example https://api.groq.com/openai/v1. /chat/completions is added automatically unless you include that path yourself.',
    },
    behaviour: {
      title: 'Behaviour',
      description:
        'Tell the assistant about your business — products, tone, what it may and may not promise. This context feeds both drafts and auto-replies.',
      promptLabel: 'Business context & instructions',
      promptPlaceholder:
        'e.g. We are Acme, a coffee-equipment store. Be warm and concise. Never quote prices or delivery dates — hand off to a human for those.',
      enableTitle: 'Enable AI assistant',
      enableDescription:
        'Master switch. Turns on the “Draft with AI” button in the inbox.',
      autoReplyTitle: 'Auto-reply to inbound messages',
      autoReplyDescription:
        'The bot answers new inbound messages automatically (only when no flow handles them and no agent is assigned). Hands off to a human when it can’t help.',
      maxRepliesLabel: 'Max auto-replies per conversation',
      maxRepliesDescription:
        'After this many bot replies in one thread, the AI stops and hands that conversation to a human (the teammate set under “Hand off to”, or the shared queue).',
      handoffTo: 'Hand off to',
      handoffToDesc:
        'When the bot can’t help or hits the reply limit, assign the conversation to this teammate (or leave it in the shared queue).',
      handoffQueue: 'Shared queue (unassigned)',
    },
    knowledge: {
      title: 'Knowledge base',
      description: 'Documents the agent can search when answering customers.',
      semanticOn: ' Semantic search is on (embeddings key set).',
      semanticOff:
        ' Using keyword search — add an embeddings key above for semantic search.',
      empty: 'No documents yet.',
      edit: 'Edit',
      delete: 'Delete',
      titleLabel: 'Title',
      titlePlaceholder: 'e.g. Returns & refunds policy',
      contentLabel: 'Content',
      contentPlaceholder:
        'Paste the FAQ answer, policy text, or product details…',
      cancel: 'Cancel',
      saveDocument: 'Save document',
      addDocument: 'Add document',
      reindex: 'Reindex',
      reindexTitle: 'Re-embed all documents (e.g. after adding an embeddings key)',
    },
    actions: {
      remove: 'Remove',
      save: 'Save',
    },
    toast: {
      loadFailed: 'Failed to load AI configuration',
      loadKnowledgeFailed: 'Failed to load knowledge base',
      testSuccess: 'Key works — the provider responded.',
      testFailed: 'The provider rejected the request.',
      testUnreachable: 'Could not reach the provider.',
      modelRequired: 'Enter a model name.',
      baseUrlRequired: 'Enter the Base URL for the OpenAI-compatible API.',
      keyRequired: 'Enter your API key.',
      saveSuccess: 'AI assistant saved.',
      saveFailed: 'Failed to save.',
      removeSuccess: 'AI configuration removed.',
      removeFailed: 'Failed to remove.',
      openDocFailed: 'Failed to open document',
      titleContentRequired: 'Title and content are required.',
      docAdded: 'Document added.',
      docUpdated: 'Document updated.',
      docRemoved: 'Document removed.',
      reindexed: 'Reindexed {count} document(s).',
      reindexWithFailures:
        'Reindexed {reindexed} of {total} document(s). {failedCount} failed: {titles}. Use Reindex to retry.',
      reindexKeywordOnly:
        'Reindexed {count} document(s), but {keywordOnlyCount} are searchable by keyword only (semantic indexing failed). Use Reindex to retry.',
      reindexFailed: 'Reindex failed.',
    },
  },
} as const;
