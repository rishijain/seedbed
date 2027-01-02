# Seedbed

One place to keep every idea and thing to do, and to send the buildable ones to GitHub.

## Language

**Item**:
A single thing worth keeping, whether an idea or something to do, with a title and an optional description.
_Avoid_: Note, task, ticket, issue

**Category**:
The kind of an **Item**, either **Idea** or **To-do**, assigned automatically and correctable by the user. An Item has at most one, and may have none yet.
_Avoid_: Section, type

**Idea**:
The **Category** for something that might be built or created.

**To-do**:
The **Category** for something to get done.
_Avoid_: Task, chore

**Tag**:
A user-defined label on an **Item**, added by the user or automatically; an Item can have any number of them.
_Avoid_: Folder, label

**Open**:
The state of an **Item** that still needs attention.

**Done**:
The state of an **Item** that has been completed.

**Dropped**:
The state of an **Item** judged no longer relevant.
_Avoid_: Not relevant, deleted, archived

**Push**:
Manually creating a GitHub issue from an **Item**. Later changes to the Item then reach that issue automatically, never the other way round.
_Avoid_: Sync, export

**Pushed**:
An **Item** that has a GitHub issue. It is a marker, separate from the Item's state and its **Tags**.
