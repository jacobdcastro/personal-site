# Applications

One folder per active application:

```text
applications/<company>-<role>/
  resume.md      # tailored from ../resume/master.md
  cover-letter.md
```

Use lowercase company slug and a short role slug, for example `acme-staff-engineer` or `globex-senior-fullstack`.

Scout creates these folders when you add a row to `../pipeline.md`, copying and editing bullets from `../resume/master.md` and drafting `cover-letter.md` from `../profile.md` plus the job description.

No application folders yet — start by filling TODOs in `../profile.md` and `../resume/master.md`, then add a pipeline row.