---
title: 'Lesson 10: Bank reconciliation and tax payable'
description: >-
  Matching bank statements to the ledger, timing differences, and where tax
  liabilities sit before settlement.
date: '2026-12-10'
tags:
  - Accounting
kind: course
course: accounting
---
The bank account on your balance sheet rarely equals the bank statement balance on any given day. **Bank reconciliation** explains the difference.

## Why balances differ

Common reconciling items:

- Checks written but not yet cleared.
- Deposits in transit.
- Bank fees recorded by the bank but not yet in the books.
- Interest income posted by the bank.

Your GL bank balance plus or minus these items should agree with the statement.

## Reconciliation flow

1. Start from the bank statement ending balance.
2. Add deposits in transit.
3. Subtract outstanding checks.
4. Adjust for bank-only items (fees, interest) with journal entries if needed.
5. Compare to the GL bank balance after adjustments.

In NetSuite, the Bank Reconciliation page marks cleared transactions and records adjustments. Unreconciled lines often explain script timing issues—payments posted in the ledger on the last day of the month but clearing two days later.

## Tax payable

Sales tax or VAT you collect from customers is usually a **liability** until remitted to the authority. Expense-side taxes may be recoverable or embedded in expense depending on jurisdiction.

Example: collect 18,000 tax on an invoice (simplified):

| Account | Debit | Credit |
| --- | ---: | ---: |
| Accounts receivable | 1,18,000 | — |
| Sales revenue | — | 1,00,000 |
| Tax payable | — | 18,000 |

Paying the authority debits tax payable and credits bank. Tax configuration in NetSuite drives which accounts receive these lines—verify on GL Impact when deploying to a new subsidiary.

## Practice exercise

```exercise
{
  "title": "Lesson 10 quiz",
  "questions": [
    {
      "prompt": "Outstanding checks in a bank reconciliation are:",
      "choices": [
        "Subtracted from the bank statement balance",
        "Added to revenue",
        "Ignored"
      ],
      "answer": 0,
      "explanation": "The bank has not yet reduced balance for checks still in transit."
    },
    {
      "prompt": "A deposit in transit is:",
      "choices": [
        "Added to the bank statement balance",
        "Recorded as COGS",
        "Equity"
      ],
      "answer": 0,
      "explanation": "Cash is in the books but not yet on the bank statement."
    },
    {
      "prompt": "Sales tax collected from customers is generally:",
      "choices": [
        "A liability until remitted",
        "Revenue immediately",
        "An expense"
      ],
      "answer": 0,
      "explanation": "You owe the tax authority until paid."
    }
  ]
}
```
