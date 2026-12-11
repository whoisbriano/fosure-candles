---
name: n8n
category: Workflow-Automation
docs: https://docs.n8n.io
---

# n8n

## Zweck
Low-Code Workflow-Automation: externe Dienste verbinden, Zeitpläne, Webhooks, Datenpipelines.

## Wann einsetzen
- Integrationen zwischen SaaS-Tools (Slack, Airtable, Gmail, …)
- Scheduled Jobs ohne eigenen Worker
- Prototyping von Business-Logik
- Webhook-Fanout / Event-Routing

## Konventionen
- Workflows versionieren: Export als JSON in `n8n/workflows/`
- Credentials **nie** ins Repo — nur Env-Refs
- Trigger: bevorzugt Webhooks oder Schedules
- Error-Workflow für kritische Flows aktivieren

## Integration
- Webhook-URL als Trigger aus der App aufrufen
- n8n ruft zurück via HTTP/Webhook in Next.js API-Route

## Hosting
- Self-hosted (Docker) oder n8n Cloud

## Links
- Docs: https://docs.n8n.io
- Nodes-Referenz: https://docs.n8n.io/integrations
