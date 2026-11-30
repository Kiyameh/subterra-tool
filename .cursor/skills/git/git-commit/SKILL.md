---
name: git-commit
description: Crear commit semántico
disable-model-invocation: true
metadata:
  version: "1.1.0"
  domain: git
---

# Commit Semántico

## This repo (subterra-tool)

Mensajes de commit en **inglés** (`core-rules.mdc`). No commitear salvo que el usuario lo pida.

## Trigger

**NUNCA hacer commits automáticamente.** Solo ejecutar este skill cuando el usuario lo invoque explícitamente con `/git-commit` o tras un `/git-split-commits`

## Proceso

### 1. Analizar cambios (si no se ha hecho ya)

```bash
git status
git diff --staged
git diff
```

### 2. Generar mensaje de commit

Formato: `<type>: <description>`

**Allowed types:**

- `feat`: new behavior
- `fix`: bug fix
- `refactor`: no behavior change
- `docs`: documentation
- `style`: formatting only
- `test`: tests
- `chore`: maintenance (deps, config)

**Description:** English, imperative mood, capital first letter, no trailing period. Max 72 characters.

### 3. Mostrar al usuario

Antes de ejecutar, mostrar:

- Archivos que se van a incluir
- Mensaje de commit propuesto

Pedir confirmación o ajustes.

### 4. Ejecutar commit

Solo después de confirmación del usuario:

```bash
git add <files>
git commit -m "<message>"
```

## Examples

```
feat: Add document download option
fix: Correct price table alignment
refactor: Extract Card layout from the about page
docs: Update install instructions
```
