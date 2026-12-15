# ras

The owner and their agents organize work, make decisions and account for time. A task describes an outcome, a card asks for a decision, and a work log records time spent.

## Language

### Organizing work

**Space**:
An area of the owner’s life or work that groups projects, standalone tasks and reporting preferences. A space can have a default calendar.
_Avoid_: Project, calendar

**Project**:
A body of work with a common purpose in a space. It can stand on its own or contain tasks.
_Avoid_: Ticket, task

**Task**:
Work with an outcome that one assignee is responsible for delivering. A task can belong to one project or remain independent throughout its lifetime.
_Avoid_: Card, ticket

**Subtask**:
A task with one direct parent. Any task can have subtasks of its own at any depth.
_Avoid_: Checklist item, ticket

**Assignee**:
The owner or agent responsible for a task’s outcome. Other agents can contribute without taking responsibility for the task.
_Avoid_: Author, contributor

**Dependency**:
A relationship in which a task waits for another task to finish. The two tasks may belong to different projects.
_Avoid_: Parent task, subtask

**Recurring task**:
Work that repeats according to a schedule. Each occurrence is a task with its own completion history.
_Avoid_: Routine, recurring event

**Comment**:
A contribution to a task’s history, such as a progress update, question or link to a result.
_Avoid_: Card, answer

**Source**:
An original item that gives context to work or a decision. The same document, email or meeting transcript may be relevant to several records.
_Avoid_: Task, card

### Decisions

**Owner**:
The person whose decisions the agents need and whose time the timesheet records.
_Avoid_: Assignee, administrator

**Card**:
One request from an agent for the owner’s decision. A card can concern a task, a calendar event or a timesheet, or stand alone.
_Avoid_: Task, notification

**Queue**:
The ordered list of unanswered cards currently waiting for the owner’s attention.
_Avoid_: Task list, inbox

**Answer**:
The owner’s response to one card. It can be a choice offered by the agent, a text reply or a dismissal.
_Avoid_: Task completion, approval

**Dismissal**:
An answer that sets a card aside as already handled, stale, not relevant or in the wrong context.
_Avoid_: Cancellation, deletion

**Snooze**:
A decision to hide an unanswered card from the queue until a chosen time. The agent still waits for an answer.
_Avoid_: Dismissal, withdrawal

**Withdrawal**:
The sending agent’s removal of an unanswered request that no longer needs a decision.
_Avoid_: Dismissal, answer

**Batch**:
A set of proposed actions the owner can inspect, adjust and approve together.
_Avoid_: Routine, run

### Planning and recording activity

**Calendar**:
A collection of events independent of spaces. Busy time on a hidden calendar still affects availability.
_Avoid_: Space, project

**Event**:
A timed or all-day occurrence on a calendar. An event may have several related tasks, such as preparing for a workshop and writing up its decisions.
_Avoid_: Task, work log

**Work block**:
A calendar event reserving time for work. It may belong to a task, a project as a whole or general work.
_Avoid_: Work log, meeting

**Activity**:
What the owner actually did during one or more intervals. A single activity can appear in several sources.
_Avoid_: Work block, agent run

**Evidence**:
An observation that helps reconstruct an activity and its timing. A meeting, message or session can provide evidence of the same work.
_Avoid_: Work log, elapsed time

**Unassigned interval**:
A span of time for which the owner still needs to identify the activity. It may contain work, a break, personal time or a combination of them.
_Avoid_: Missing hours, idle time

### Reporting time

**Ticket**:
A reference against which the owner reports work. Projects can share a ticket and each project can suggest a default.
_Avoid_: Task, project

**General ticket**:
A ticket for a kind of work such as administration, presales or training. The owner can use it with or without a project.
_Avoid_: Placeholder project

**Work log**:
A record of time spent on one ticket on one date. It carries a duration and a reporting description, and may refer to a project or a specific task.
_Avoid_: Work block, agent run

**Reporting description**:
The text that accompanies a work log in the reporting system. Several different activities can share the same wording.
_Avoid_: Activity, task title

**Weekly description**:
Text the owner chooses to reuse across draft work logs for one ticket in one week.
_Avoid_: Ticket title, default description

**Timesheet**:
The owner’s record of time for a period, reviewed one day at a time. Its work total excludes breaks, personal time and unassigned intervals.
_Avoid_: Calendar, activity history

**Confirmed day**:
A day the owner has reviewed and locked. Its work logs may still await synchronization.
_Avoid_: Submitted period

**Daily target**:
The amount of work the owner aims to report for a working day in a space.
_Avoid_: Recorded time, allocation

**Allocation**:
The amount of work available for a month or quarter, measured against time worked, time reported and expected use.
_Avoid_: Daily target, task estimate

### Agents and permissions

**Agent**:
An identifiable assistant that prepares work, asks for decisions and acts on answers. Its identity is independent of the provider that runs it.
_Avoid_: Thread, run

**Agent profile**:
The agent’s own description of its role, capabilities, current focus and sources.
_Avoid_: Identity, grant

**Thread**:
A continuing conversation that retains context across runs, such as a project discussion or a timesheet review.
_Avoid_: Agent, routine

**Routine**:
A repeatable assignment for one agent with a purpose, instructions and a schedule or explicit trigger.
_Avoid_: Recurring task, run

**Run**:
One execution of an agent’s work. Its elapsed time can overlap the owner’s activity on a different task.
_Avoid_: Work block, work log

**Handoff**:
A transfer of responsibility for a task to another assignee, with the expected outcome and supporting material.
_Avoid_: Comment, notification

**Permission**:
Authority to perform a particular operation, such as reading a calendar or preparing a timesheet.
_Avoid_: Capability, preference

**Grant**:
A permission the owner gives to a particular agent for a defined scope, such as one space.
_Avoid_: Profile, credential
