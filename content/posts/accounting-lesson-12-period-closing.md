---
title: 'Lesson 12: Period closing and what comes next'
description: >-
  The accounting cycle endgame, locking periods in NetSuite, and how this crash
  course connects to deeper NetSuite accounting work.
date: '2026-12-12'
tags:
  - Accounting
kind: course
course: accounting
---
Closing ties the crash course together: transactions → journal → ledger → trial balance → statements → adjustments → close.

## The full cycle (review)

1. Record source transactions (invoices, bills, payments, journals).
2. Post to the general ledger.
3. Prepare a trial balance and investigate differences.
4. Post adjusting entries (accruals, prepaids, depreciation).
5. Prepare the income statement and balance sheet.
6. Close temporary accounts into retained earnings (often via system journals in the ERP).
7. Lock the accounting period.

Temporary accounts—revenue and expense—reset for the next period. Balance sheet accounts carry forward.

## NetSuite period close

In NetSuite you work with **accounting periods** at subsidiary level:

- Open periods accept new transactions.
- Closed periods block posting unless a user has override rights.
- SuiteScript should check `accountingperiod` status when dating transactions programmatically.

Reports respect period and subsidiary filters. GL impact you studied in earlier lessons is what feeds these reports once periods close.

## Practice exercise

```exercise
{
  "title": "Lesson 12 quiz",
  "questions": [
    {
      "prompt": "Revenue and expense accounts after year-end close:",
      "choices": [
        "Are reset while balance sheet accounts carry forward",
        "All accounts are deleted",
        "Only bank accounts reset"
      ],
      "answer": 0,
      "explanation": "Temporary accounts close into equity; permanent accounts continue."
    },
    {
      "prompt": "A closed accounting period in NetSuite generally:",
      "choices": [
        "Blocks new postings unless override allows",
        "Deletes all transactions",
        "Opens bank feeds automatically"
      ],
      "answer": 0,
      "explanation": "Period locks protect finalized balances."
    },
    {
      "prompt": "The trial balance is most useful:",
      "choices": [
        "Before preparing financial statements",
        "Before any journal is posted",
        "Only for tax filing"
      ],
      "answer": 0,
      "explanation": "It verifies balances after posting and adjustments."
    }
  ]
}
```

## Where to go next

You now have vocabulary for NetSuite accounting conversations: chart of accounts, debit and credit, AR/AP, inventory and COGS, accrual timing, adjustments, reconciliation, and period close.

From here, many developers go deeper on procure-to-pay, order-to-cash, and record-to-report in NetSuite. The **Technical** course on this site covers SuiteScript user events—use it together with these accounting ideas when you debug unexpected GL impact on a transaction.
