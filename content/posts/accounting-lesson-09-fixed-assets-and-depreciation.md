---
title: 'Lesson 9: Fixed assets and depreciation'
description: >-
  Capitalizing equipment versus expensing it, and spreading cost over useful
  life with depreciation entries.
date: '2026-12-09'
tags:
  - Accounting
kind: course
course: accounting
---
Large purchases that benefit many periods are **capitalized** as fixed assets rather than expensed immediately.

## Capitalize versus expense

Buy laptops for 2,00,000 cash:

| Account | Debit | Credit |
| --- | ---: | ---: |
| Computer equipment (fixed asset) | 2,00,000 | — |
| Bank | — | 2,00,000 |

The full amount does not hit the income statement at once.

## Depreciation

**Depreciation** allocates cost over the asset's useful life. Suppose straight-line depreciation is 40,000 per year:

| Account | Debit | Credit |
| --- | ---: | ---: |
| Depreciation expense | 40,000 | — |
| Accumulated depreciation | — | 40,000 |

Accumulated depreciation is a contra-asset on the balance sheet; net book value = cost − accumulated depreciation.

## NetSuite

Fixed asset modules (when licensed) track asset records, depreciation schedules, and journal entries. Even without the module, journal entries or custom workflows may post depreciation. Account types **Fixed Asset** and **Deferred Expense** belong on the balance sheet; **Depreciation Expense** on the income statement.

Capitalization policies matter: a 5,000 monitor might be expensed immediately while a 2,00,000 server fleet is capitalized—policies vary by company.

## Practice exercise

```exercise
{
  "title": "Lesson 9 quiz",
  "questions": [
    {
      "prompt": "Purchasing equipment for cash initially increases:",
      "choices": [
        "Fixed asset and decreases bank",
        "Revenue and bank",
        "COGS and accounts payable"
      ],
      "answer": 0,
      "explanation": "One asset (equipment) rises; another (bank) falls."
    },
    {
      "prompt": "Depreciation expense recognition:",
      "choices": [
        "Spreads asset cost over useful life",
        "Records cash paid to vendors",
        "Increases inventory"
      ],
      "answer": 0,
      "explanation": "Depreciation matches expense to periods benefited."
    },
    {
      "prompt": "Accumulated depreciation is shown as:",
      "choices": [
        "A contra-asset",
        "Revenue",
        "Accounts payable"
      ],
      "answer": 0,
      "explanation": "It reduces net fixed assets on the balance sheet."
    }
  ]
}
```
