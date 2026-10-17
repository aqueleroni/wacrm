export const dashboardOverview = {
  "overview": {
    "loadFailed": "Couldn't load the dashboard.",
    "retry": "Try again",
    "header": {
      "greeting": {
        "morning": "Good morning, {name}",
        "afternoon": "Good afternoon, {name}",
        "evening": "Good evening, {name}"
      },
      "greetingNoName": {
        "morning": "Good morning",
        "afternoon": "Good afternoon",
        "evening": "Good evening"
      },
      "contextWaiting": "{count, plural, =1 {1 customer is waiting for a reply,} other {# customers are waiting for a reply,}} the oldest for {wait}.",
      "contextClear": "Nobody is waiting for a reply right now.",
      "contextSetup": "Finish setup to start receiving WhatsApp messages here.",
      "rangeLabel": "Date range",
      "range": {
        "1": "Today",
        "7": "7 days",
        "30": "30 days",
        "90": "90 days"
      },
      "new": "New",
      "newContact": "New contact",
      "newDeal": "New deal",
      "newBroadcast": "New broadcast",
      "newAutomation": "New automation"
    },
    "health": {
      "title": "WhatsApp number health",
      "quality": {
        "GREEN": "Quality: high",
        "YELLOW": "Quality: medium",
        "RED": "Quality: low",
        "UNKNOWN": "Quality: not rated"
      },
      "perDay": "{count}/day",
      "unlimited": "No daily limit",
      "disconnected": "WhatsApp not connected",
      "unavailable": "Couldn't check your number"
    },
    "attention": {
      "waiting": "Waiting for a reply",
      "waitingMeta": "Oldest {wait} · {count} over target",
      "waitingNone": "Everyone has a reply",
      "unassigned": "Unassigned",
      "onlineNow": "{count, plural, =0 {No teammates online} =1 {1 teammate online} other {# teammates online}}",
      "closing": "Reply windows closing",
      "closingMeta": "Free replies end within 2 hours",
      "failed": "Failed messages",
      "failedMeta": "Last 24 hours · see why"
    },
    "failedDialog": {
      "title": "Failed messages",
      "description": "Messages WhatsApp didn't deliver in the last 24 hours.",
      "empty": "No failed messages in the last 24 hours.",
      "unknownContact": "Unknown contact",
      "unknownReason": "WhatsApp didn't give a reason.",
      "reasonWithCode": "{reason} (error {code})",
      "showingLatest": "Showing the latest {shown} of {total}."
    },
    "kpi": {
      "newConversations": "New conversations",
      "newConversationsInfo": "Conversations started in this period.",
      "medianReply": "Median first reply",
      "medianReplyInfo": "Typical time from a customer's first unanswered message to a reply from a teammate. AI and automation replies aren't counted.",
      "resolved": "Resolved",
      "resolvedInfo": "Conversations closed in this period.",
      "dealsWon": "Deals won",
      "dealsWonInfo": "Deals moved to won in this period, and their total value.",
      "readRate": "Broadcast read rate",
      "readRateInfo": "Read messages divided by delivered messages, for broadcasts sent in this period.",
      "readOfDelivered": "{read} read of {delivered} delivered",
      "noBroadcasts": "No broadcasts in this period",
      "none": "—",
      "vsPrevious": {
        "1": "vs yesterday",
        "7": "vs previous 7 days",
        "30": "vs previous 30 days",
        "90": "vs previous 90 days"
      },
      "noComparison": "No change",
      "new": "New",
      "better": "Better than before",
      "worse": "Worse than before",
      "unchanged": "Unchanged",
      "target": "Target {minutes} min",
      "targetMax": "{minutes} min"
    },
    "volume": {
      "title": "Message volume",
      "description": "Incoming and outgoing messages",
      "hoursDescription": "Average incoming messages by hour of day",
      "byDay": "By day",
      "byHour": "By hour",
      "busiestHours": "Busiest hours",
      "incoming": "Incoming",
      "outgoing": "Outgoing",
      "averageIncoming": "Average incoming",
      "perDay": "Incoming per day",
      "perHour": "Incoming per hour",
      "busiestDay": "Busiest day",
      "busiestHour": "Busiest hour",
      "peakHour": "Busiest hour",
      "secondPeak": "Second busiest",
      "none": "—",
      "empty": "No messages in this period",
      "emptyHint": "Messages show up here as customers write to you."
    },
    "queue": {
      "title": "Reply queue",
      "description": "Longest wait first",
      "openInbox": "Open inbox",
      "empty": "You're all caught up",
      "emptyHint": "No customer is waiting for a reply.",
      "unknownContact": "Unknown contact",
      "noPreview": "No preview",
      "windowLeft": "{time} left to reply for free",
      "handedOff": "Handed over by AI",
      "assigned": "Assigned",
      "unassigned": "Unassigned"
    },
    "pipeline": {
      "title": "Pipeline",
      "description": "Open deals by stage",
      "link": "Pipelines",
      "choosePipeline": "Choose a pipeline",
      "deals": "{count, plural, =1 {1 deal} other {# deals}}",
      "open": "Open",
      "winRate": "Win rate",
      "avgToWin": "Average time to win",
      "days": "{count, plural, =1 {1 day} other {# days}}",
      "none": "—",
      "idle": "{count, plural, =1 {1 open deal has} other {# open deals have}} had no activity for 7+ days",
      "empty": "No open deals",
      "emptyHint": "Create deals in Pipelines to see them here."
    },
    "team": {
      "title": "Team",
      "description": "Replies in this period",
      "link": "Members",
      "member": "Member",
      "open": "Open",
      "replies": "Replies",
      "median": "Median reply",
      "teammate": "Teammate",
      "ai": "AI agent",
      "none": "—",
      "presence": {
        "online": "Online",
        "away": "Away",
        "offline": "Offline"
      }
    },
    "campaigns": {
      "title": "Campaigns and automations",
      "description": "In this period",
      "link": "Broadcasts",
      "sentAt": "{date} · {count, plural, =1 {1 recipient} other {# recipients}}",
      "delivered": "Delivered",
      "read": "Read",
      "replied": "Replied",
      "failed": "Failed",
      "noBroadcast": "No broadcasts sent yet.",
      "automations": "{count, plural, =1 {Automations · 1 run} other {Automations · # runs}}",
      "noRuns": "No runs",
      "succeeded": "{percent} succeeded",
      "flows": "Flows",
      "flowNamed": "Flow “{name}”",
      "flowFailed": "{count, plural, =1 {1 failed run} other {# failed runs}}",
      "flowsOk": "No failed runs",
      "aiReplies": "{count, plural, =1 {AI replies · 1} other {AI replies · #}}",
      "aiMedian": "Median {time}",
      "templates": "{count, plural, =1 {Templates · 1 approved} other {Templates · # approved}}",
      "templatesRejected": "{count, plural, =1 {1 rejected} other {# rejected}}",
      "templatesOk": "None rejected",
      "none": "—"
    },
    "setup": {
      "title": "Get set up",
      "progress": "{done} of {total} done",
      "doneLabel": "(done)",
      "todoLabel": "(to do)",
      "steps": {
        "whatsapp": {
          "title": "Connect your WhatsApp number",
          "description": "Link the number your customers message.",
          "action": "Connect"
        },
        "contacts": {
          "title": "Add your contacts",
          "description": "Import a CSV, or contacts are added as people message you.",
          "action": "Add contacts"
        },
        "template": {
          "title": "Get a message template approved",
          "description": "You need one to message people who haven't written to you in the last 24 hours.",
          "action": "Create template"
        },
        "teammate": {
          "title": "Invite a teammate",
          "description": "Share the inbox and assign conversations.",
          "action": "Invite"
        }
      },
      "previewTitle": "Your numbers will show up here",
      "previewHint": "Once customers start messaging you, this page shows who is waiting, how fast your team replies, and how your deals and campaigns are doing.",
      "previewAction": "Open inbox"
    },
    "duration": {
      "seconds": "{value} s",
      "minutes": "{value} min",
      "hours": "{value} h {remainder} min",
      "hoursOnly": "{value} h",
      "days": "{value} d {remainder} h",
      "daysOnly": "{value} d"
    }
  },
  "activityFeed": {
    "title": "Recent Activity",
    "viewAll": "View all →",
    "noActivity": "No activity yet",
    "noActivityHint": "Activity from messages, deals, broadcasts, and automations will appear here.",
    "showingOf": "Showing {visible} of {totalLoaded}{plus}",
    "show": "Show",
    "timeS": "{sec}s ago",
    "timeM": "{min}m ago",
    "timeH": "{hr}h ago",
    "timeD": "{day}d ago",
    "items": {
      "newMessage": "New message from {who}",
      "newMessages": "{who} sent {count} messages",
      "newContact": "New contact: {name}",
      "dealInStage": "Deal \"{title}\" in {stage}",
      "dealUpdated": "Deal \"{title}\" updated",
      "broadcastSent": "Broadcast \"{name}\" sent to {count} contacts",
      "broadcastStatus": "Broadcast \"{name}\" {status} ({count} recipients)",
      "broadcastStatusNames": {
        "draft": "draft",
        "scheduled": "scheduled",
        "sending": "sending",
        "sent": "sent",
        "failed": "failed"
      },
      "automationFailed": "Automation \"{name}\" failed for {who}",
      "automationTriggered": "Automation \"{name}\" triggered for {who}",
      "unknown": "Unknown",
      "aContact": "a contact",
      "automationFallback": "Automation"
    }
  }
} as const;
