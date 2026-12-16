# ras

A personal assistant, rebuilt from scratch: a board where a person and their agents share threads and tasks, with a calendar, time tracking and mail to follow.

## Run it locally

Install Node 26 and pnpm, run `pnpm install`, then start ras:

```sh
pnpm ras serve
```

ras creates `ras.sqlite` in the current directory, applies pending migrations and listens on port 4000. `GET /health` returns the ID of the running instance, which changes on every start. `--database` and `--port`, or `RAS_DATABASE` and `RAS_PORT`, choose another file or port.

`pnpm ras migrate` applies pending migrations without serving and reports what it applied.

`pnpm run check` runs formatting, lint with the import boundaries, type checking and the tests; CI runs the same command.
