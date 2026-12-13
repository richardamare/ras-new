# ras

The owner and their agents use ras to organize work, make decisions and account for time. A task describes an outcome, a card asks for a decision, and a work log records time spent.

## Language

### People and agents

**Owner**:
The person whose decisions the agents need and whose time the timesheet records.
_Avoid_: User, admin

**Agent**:
An identifiable assistant that prepares work, asks the owner for decisions and acts on answers.
_Avoid_: Thread, run

**Agent profile**:
The agent’s own description of its role, current focus and sources.
_Avoid_: Identity, permissions

**Routine**:
A repeatable assignment for an agent, with instructions and a schedule or an explicit trigger.
_Avoid_: Run, thread

**Thread**:
A continuing conversation that retains context across runs, such as a discussion of weekly timesheets.
_Avoid_: Agent, routine

**Run**:
One execution of an agent’s work. Its elapsed time can overlap the owner’s work on a different task.
_Avoid_: Work block, work log

### Work

**Project**:
A body of work with a common purpose. The owner can record time against the whole project or break the work into tasks.
_Avoid_: Ticket, calendar

**Task**:
Work with an outcome that the owner or an agent can complete. A task belongs to at most one project and can remain independent from creation through completion.
_Avoid_: Card, ticket

**Subtask**:
A task with one direct parent. Any task, including a subtask, can have subtasks of its own at any depth.
_Avoid_: Checklist item, ticket

**Source**:
An original item that gives context to work or a decision, such as an email, a meeting transcript or a document.
_Avoid_: Task, card

### Decisions

**Card**:
One request from an agent for the owner’s decision. A card can concern a task, a calendar event or a timesheet.
_Avoid_: Task, notification

**Queue**:
The ordered list of unanswered cards across all agents.
_Avoid_: Task list, inbox

**Answer**:
The owner’s response to one card. It can be a choice offered by the agent, a text reply or a dismissal.
_Avoid_: Task completion, approval

**Dismissal**:
An answer that sets a card aside as already handled, stale, not relevant or in the wrong context.
_Avoid_: Cancellation, deletion

### Calendar and activity

**Calendar**:
A collection of events with its own source. The owner’s availability takes account of busy time across calendars, including hidden ones.
_Avoid_: Project, schedule

**Event**:
An occurrence on a calendar, timed or all-day. An event can give rise to tasks, such as preparing for a workshop.
_Avoid_: Task, work log

**Work block**:
A calendar event that reserves time for work on a task or project. The owner can plan several blocks for the same work.
_Avoid_: Work log, meeting

**Evidence**:
An observation that helps reconstruct what the owner worked on and when. Two sources can provide evidence of the same activity.
_Avoid_: Proof of time worked, work log

### Reporting time

**Ticket**:
The reference against which the owner reports work. A project can suggest a default ticket for its tasks and subtasks.
_Avoid_: Task, project

**General ticket**:
A ticket for a kind of work such as administration, presales or training. The owner can use it with or without a project.
_Avoid_: Placeholder project

**Work log**:
A record of how much time the owner spent on one ticket on one date, with a description of the work. It can refer to a whole project or a specific task.
_Avoid_: Work block, agent run

**Weekly description**:
Text the owner chooses to reuse across draft work logs for one ticket in one week. Each log retains its own description and task attribution.
_Avoid_: Task title, ticket title

**Timesheet**:
The owner’s record of time for a period, reviewed one day at a time. Its work total excludes breaks, personal time and unassigned intervals.
_Avoid_: Calendar, activity history

**Unassigned interval**:
A span of time for which the owner still needs to identify the activity. It may contain work, a break, personal time or a combination of them.
_Avoid_: Missing hours, idle time

**Confirmed day**:
A day the owner has reviewed and locked. Its work logs can still await submission to the reporting system.
_Avoid_: Submitted day
