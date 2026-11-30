# .cursor — harness de agentes (subterra-tool)

Rules siempre activas y skills del repo. OpenSpec vive en `/openspec`; sus skills de flujo están en `skills/specs`. **No arrancar OpenSpec salvo que el usuario lo pida** (features nuevas con entidad). Bugs, ajustes y trabajo rutinario van directo a código.

```
.cursor/
  rules/      core-rules, clean-code, project-rules, style-guide
  skills/
    git/      commit, branch, merge, split, deploy-branch  (slash: /git-commit, …)
    project/  naming, insight, deploy-minor/patch         (slash: /deploy-minor, …)
    stack/    react, typescript, vercel, shadcn, vitest
    specs/    OpenSpec (explore, propose, apply, archive, update, sync)
    tools/
    accessibility/
  context/    insights and other notes (not repo-root context/)
  README.md
```

## Invocación

- Rules `alwaysApply` entran solas.
- Skills de **git** y **deploy-minor/patch** tienen `disable-model-invocation`: solo si el usuario usa el slash o las nombra.
- **Deploy a Vercel:** skill `deploy-to-vercel`. Minor/patch/git-deploy-branch solo suben versión y hacen push.
- Skills de **stack** se usan al escribir código de esa tech. `vercel-react-best-practices`: abrir `rules/<archivo>.md`, **nunca** su `AGENTS.md`.

## CLI vs carpeta canónica

`npx skills add` y `openspec init/update` escriben en `.agents/skills` (gitignorado). El harness canónico es `.cursor/skills`. Tras un update: `npm run sync-skills`, fusionar a mano en `.cursor/skills/...`, borrar `.agents`.

Prioridad: prompt del usuario → rules → skills → `.cursor/context`.
