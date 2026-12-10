# ras

A queue where the owner's agents put prepared work that waits on the owner's decision.

## Language

**Owner**:
The one person whose decisions the queue waits on.
_Avoid_: User, admin

**Agent**:
Any program that writes cards and reads their answers through ras's API or MCP server.
_Avoid_: Bot, client, worker

**Card**:
One piece of prepared work waiting on the owner's decision.
_Avoid_: Task, item, notification

**Queue**:
The cards that still wait on the owner.
_Avoid_: Inbox, feed, board

**Answer**:
The owner's response to a card: one of the card's buttons, a dismissal or a text reply.
_Avoid_: Reply, decision

**Dismissal**:
An answer that removes a card without acting on it, with a reason: already handled, stale, not relevant or wrong context.
_Avoid_: Reject, archive
