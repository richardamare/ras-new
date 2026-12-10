# Agents read the owner's answers; wake-ups come later

An agent learns the owner's answer by asking ras over MCP on its next run. ras calling an agent back, through a webhook that starts a Grok bot routine or wakes a T3 Code thread, is a later, optional addition.

## Considered Options

- Waking the agent right away. Each client needs its own bridge, and waking a running T3 Code thread from outside is unproven, so the first version would depend on its riskiest part.
