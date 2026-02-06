
# Evolution of Todo: Phase 5 - Advanced Cloud Deployment

This final phase represents the pinnacle of the Todo Evolution project, moving from local execution to a robust, event-driven cloud architecture.

## Key Advancements
- **Dapr Integration**: Sidecar patterns for pub/sub (Kafka) and state (Postgres).
- **Event-Driven Services**: Notification and Recurring services operating asynchronously.
- **Production Infrastructure**: Full Helm charts for DOKS/AKS deployment with CI/CD.
- **Advanced UX**: Task priorities, tags, smart search, and recurring task engine.

## Demo Script (90 Seconds)
1. **0-15s**: Introduction to the Evolution. Show the Phase 5 dashboard and the live Event Stream.
2. **15-45s**: Create a recurring task (e.g., "Weekly Sync") with High Priority. Explain how Dapr publishes the completion event.
3. **45-60s**: Switch to the "Infrastructure" tab. Briefly highlight the Kafka Pub/Sub component and the K8s deployment logic.
4. **60-75s**: Show the AI Agent (MCP) parsing a complex command: "Remind me in 10 minutes to scale the replicas."
5. **75-90s**: Conclusion: A fully scalable, resilient, cloud-native todo ecosystem.

## Environment Variables
Ensure these are set in your GitHub Secrets for the CI/CD pipeline:
- `DIGITALOCEAN_ACCESS_TOKEN`: For DOKS cluster management.
- `NEON_DB_URL`: The serverless Postgres connection string.
- `REDPANDA_BROKERS`: Kafka endpoint for Dapr sidecars.
