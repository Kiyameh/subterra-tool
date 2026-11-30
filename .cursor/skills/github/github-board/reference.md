# Centro de control — IDs

Owner: `Kiyameh` (`U_kgDOBjk7mw`)

| Resource | Value |
| --- | --- |
| Project title | Centro de control |
| Project number | 9 |
| Project node id | `PVT_kwHOBjk7m84Bsw_P` |
| Project URL | https://github.com/users/Kiyameh/projects/9 |
| Hub repo | `Kiyameh/agenda-personal` |
| Hub repo node id | `R_kgDOV36N-g` |

## Category labels (issues)

Exactly one per functionality/task issue. Distinct from Project field `Domain`.

| Label | Color | Meaning |
| --- | --- | --- |
| `código` | `1D76DB` | Engineering / code work |
| `contenido` | `FBCA04` | Editorial, media, copy |
| `otros` | `C5DEF5` | Admin, house, misc (fallback) |

Also used with type labels: `type:functionality`, `type:task`, `agent-ready`.

Canonical home: `Kiyameh/agenda-personal`. When creating issues in a code repo, ensure the same three labels exist there (create if missing).

## Fields

| Field | Node id | Type |
| --- | --- | --- |
| Status | `PVTSSF_lAHOBjk7m84Bsw_Pzhq9i0s` | single select |
| Project | `PVTSSF_lAHOBjk7m84Bsw_Pzhq9jDY` | single select |
| Executor | `PVTSSF_lAHOBjk7m84Bsw_Pzhq9jDs` | single select |
| Domain | `PVTSSF_lAHOBjk7m84Bsw_Pzhq9jEY` | single select |
| Iteration | `PVTIF_lAHOBjk7m84Bsw_Pzhq9jEw` | iteration |

### Status options

| Name | Option id |
| --- | --- |
| Backlog | `86f9be75` |
| Ready | `996fb895` |
| In progress | `c44a9b35` |
| In review | `5bff94b1` |
| Done | `222e57e0` |

### Project options

| Name | Option id |
| --- | --- |
| metalicas-irati | `2af89844` |
| agents-utils | `9ca352c9` |
| casa | `67084f2d` |
| admin | `7a14c798` |

### Executor options

| Name | Option id |
| --- | --- |
| me | `30d64250` |
| agent | `04148b42` |

### Domain options

| Name | Option id |
| --- | --- |
| code | `b55ed6f3` |
| personal | `50eaed0a` |

### Iteration options (2026)

| Title | Start | Option id |
| --- | --- | --- |
| Week 47 | 2026-11-16 | `b5643c08` |
| Week 48 | 2026-11-23 | `eeb99662` |
| Week 49 | 2026-11-30 | `a043881a` |
| Week 50 | 2026-12-07 | `9ebac6f8` |
| Week 51 | 2026-12-14 | `fd620c99` |
| Week 52 | 2026-12-21 | `10bfc42e` |

## Views

| Name | Node id | Layout | Filter |
| --- | --- | --- | --- |
| This week | `PVTV_lAHOBjk7m84Bsw_PzgMrnRY` | BOARD | `iteration:@current` |
| Backlog by project | `PVTV_lAHOBjk7m84Bsw_PzgMrnTY` | TABLE | `no:iteration -status:Done` |
| Agent queue | `PVTV_lAHOBjk7m84Bsw_PzgMrnTc` | TABLE | `executor:agent status:Ready` |
| Overflow | `PVTV_lAHOBjk7m84Bsw_PzgMrnTg` | TABLE | `no:iteration -status:Done -status:Ready` |

## Common GraphQL snippets

```graphql
# Add issue/PR to project
mutation($projectId:ID!, $contentId:ID!) {
  addProjectV2ItemById(input: { projectId: $projectId, contentId: $contentId }) {
    item { id }
  }
}

# Set single-select field
mutation($projectId:ID!, $itemId:ID!, $fieldId:ID!, $optionId:String!) {
  updateProjectV2ItemFieldValue(input: {
    projectId: $projectId
    itemId: $itemId
    fieldId: $fieldId
    value: { singleSelectOptionId: $optionId }
  }) { projectV2Item { id } }
}

# Set iteration
mutation($projectId:ID!, $itemId:ID!, $fieldId:ID!, $iterationId:String!) {
  updateProjectV2ItemFieldValue(input: {
    projectId: $projectId
    itemId: $itemId
    fieldId: $fieldId
    value: { iterationId: $iterationId }
  }) { projectV2Item { id } }
}

# Link sub-issue
mutation($parent:ID!, $child:ID!) {
  addSubIssue(input: { issueId: $parent, subIssueId: $child }) {
    issue { number }
    subIssue { number }
  }
}
```

## Refreshing IDs

If options are renamed or iterations roll forward:

```bash
export PATH="$HOME/.local/bin:$PATH"
gh api graphql -f query='
query {
  user(login:"Kiyameh") {
    projectV2(number:9) {
      id
      fields(first:30) {
        nodes {
          ... on ProjectV2SingleSelectField { id name options { id name } }
          ... on ProjectV2IterationField {
            id name
            configuration { iterations { id title startDate } }
          }
        }
      }
    }
  }
}'
```

Update this file after any structural change to the Project.
