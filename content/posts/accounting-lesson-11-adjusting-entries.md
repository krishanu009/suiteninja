---
title: 'Lesson 11: Adjusting entries'
description: >-
  Accrued expenses, prepaid amounts, and other period-end adjustments that keep
  accrual statements accurate.
date: '2026-12-11'
tags:
  - Accounting
kind: course
course: accounting
---
Before closing a period, accountants post **adjusting entries** so revenue and expenses belong to the right period.

## Accrued expenses

Salaries of 30,000 earned in December but paid in January:

December accrual:

| Account | Debit | Credit |
| --- | ---: | ---: |
| Salary expense | 30,000 | — |
| Salaries payable | — | 30,000 |

January payment clears salaries payable and bank.

## Prepaid expenses

Pay 12,000 in December for insurance covering January–December next year. In December, capitalize prepaid:

| Account | Debit | Credit |
| --- | ---: | ---: |
| Prepaid insurance | 12,000 | — |
| Bank | — | 12,000 |

Each month, recognize 1,000 expense:

| Account | Debit | Credit |
| --- | ---: | ---: |
| Insurance expense | 1,000 | — |
| Prepaid insurance | — | 1,000 |

## Why this matters in NetSuite

Period-end journals and amortization schedules automate many adjustments. If scripts create transactions dated in a closed period, NetSuite may block them or require override permissions. Understanding adjusting logic helps you explain why a deployment must respect **accounting periods** and period locks.

Adjusting entries do not always involve cash—they align the accrual income statement and balance sheet before the trial balance is used for statements.

## Practice exercise

```exercise
{
  "title": "Lesson 11 quiz",
  "questions": [
    {
      "prompt": "An accrued salary entry at period-end typically debits:",
      "choices": [
        "Salary expense",
        "Bank",
        "Revenue"
      ],
      "answer": 0,
      "explanation": "Expense belongs to the period worked; credit is a liability."
    },
    {
      "prompt": "A prepaid expense is initially recorded as:",
      "choices": [
        "An asset",
        "Revenue",
        "Accounts payable"
      ],
      "answer": 0,
      "explanation": "Prepaid is future benefit; expensed over time."
    },
    {
      "prompt": "Adjusting entries are made:",
      "choices": [
        "To align accrual balances before statements",
        "Only when cash moves",
        "Only at company setup"
      ],
      "answer": 0,
      "explanation": "They correct timing without necessarily moving cash."
    }
  ]
}
```
