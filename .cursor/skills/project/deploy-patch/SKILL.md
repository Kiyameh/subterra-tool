---
name: deploy-patch
description: Hacer release de un patch y desplegar
disable-model-invocation: true
metadata:
  version: "1.0.0"
  domain: project
---

# Deploy de versión patch

## This repo (subterra-tool)

This skill only **bumps the patch version** when the user invokes `/deploy-patch`. Hosting is Vercel (`deploy-to-vercel` for CLI/preview). Do not run this unless invoked.

## Trigger

**NUNCA ejecutar este flujo automáticamente.** Solo usar este skill cuando el usuario lo invoque explícitamente con `/deploy-patch`.

## 1. Comprobar todos los cambios pendientes

```bash
git status
git diff --staged
git diff
```

## 2. Ejecutar comandos de verificación (en orden)

Verificar si en el proyecto existe comando de build. Si es asi, ejecutarlo.

- Si devuelve un error (código distinto de 0):
  - Detener inmediatamente el proceso.
  - Comunicar al usuario qué comando ha fallado y el resumen del error.
- Si termina correctamente, continuar.

## 3. Incrementar versión patch en `package.json`

- Leer el campo `version` de `package.json` (formato estándar `MAJOR.MINOR.PATCH`, por ejemplo `4.1.0`).
- Calcular una nueva versión incrementando en **uno** el número patch
  - `4.1.0` → `4.1.1`
  - `1.9.3` → `1.9.4`
  - `0.0.1` → `0.0.2`
- Actualizar la versión en `package.json`.

## 4. Añadir cambios y crear commit

- Hacer stage de todos los cambios pendientes y la actualización de `package.json`:

```bash
git add .
```

- Construir el mensaje de commit con el siguiente formato exacto:

Formato: `tipo<versión>: descripción`

- Tipo: `patch:`
- Versión: [version-a-la-que-se-cambia]
- Descripción: Descriptivo, primera en mayuscula, sin punto final. Máximo 72 caracteres. En castellano salvo que te pidan lo contrario.

```bash
git commit -m "patch<4.2.1>: Corrige fallo en verificación de unidades "
```

- Si el commit falla (por hooks, etc.), detener el proceso y comunicar al usuario el motivo.

## 5. Hacer `git push`

- Tras completar con éxito el flujo anterior, pushear cambios:

```bash
git push
```

- Confirmar al usuario que:
  - La nueva versión patch ha sido publicada en el remoto.
