---
title: 'Lesson 4: Trial balance and the accounting cycle'
description: >-
  Using a trial balance to prove debits equal credits, and how source documents
  flow through journals into financial statements.
date: '2026-12-04'
tags:
  - Accounting
kind: course
course: accounting
featured: false
---
## 1. What is a Trial Balance?

Imagine a company has hundreds of accounts in its General Ledger:

- Bank
- Accounts Receivable
- Inventory
- Equipment
- Accounts Payable
- Loan Payable
- Sales Revenue
- Rent Expense
- Salary Expense

How do we check whether the accounting records are mathematically balanced?

We prepare a **Trial Balance**.

A Trial Balance is a report that lists the balances of all General Ledger accounts at a particular date.

Its main purpose is to check whether:

\text{Total Debits} = \text{Total Credits}

### Example

Suppose a company has the following account balances:

| Account | Debit | Credit |
|---|---:|---:|
| Bank | 4,00,000 | — |
| Computer Equipment | 50,000 | — |
| Inventory | 1,00,000 | — |
| Accounts Payable | — | 50,000 |
| Owner's Capital | — | 5,00,000 |
| Sales Revenue | — | 1,00,000 |
| Rent Expense | 50,000 | — |
| **Total** | **6,00,000** | **6,50,000** |

**Not balanced.** There is a 50,000 difference. Something needs investigation.

Let's correct the example by changing Bank to 3,50,000.

| Account | Debit | Credit |
|---|---:|---:|
| Bank | 3,50,000 | — |
| Computer Equipment | 50,000 | — |
| Inventory | 1,00,000 | — |
| Accounts Payable | — | 50,000 |
| Owner's Capital | — | 4,00,000 |
| Sales Revenue | — | 1,00,000 |
| Rent Expense | 50,000 | — |
| **Total** | **5,50,000** | **5,50,000** |

**Balanced.** Total debits now equal total credits.

**Important:** A balanced Trial Balance does not guarantee that every transaction is correct. For example, if someone debits the wrong expense account but credits the correct bank account, the totals can still balance.

## 2. Why do we need a Trial Balance?

Think of the accounting process like this:

1. A business performs a transaction.
2. The transaction is recorded through a Journal Entry.
3. The entries update the General Ledger.
4. The Trial Balance collects the account balances.
5. Financial statements are prepared using those balances.

The Trial Balance acts as an important checkpoint before preparing financial statements.

## 3. What is the Accounting Cycle?

The Accounting Cycle is the sequence of steps a business follows to record transactions and prepare financial statements for an accounting period.

1. **Identify transactions** — For example: purchase inventory, pay salary, receive a customer payment.
2. **Record journal entries** — Choose the debit and credit accounts.
3. **Post to the general ledger** — Update each affected account balance.
4. **Prepare a trial balance** — Confirm total debits equal total credits.
5. **Make adjusting entries** — Record depreciation, accruals, prepaids, and similar items.
6. **Prepare financial statements** — Build the income statement and balance sheet.
7. **Close the accounting period** — Close temporary accounts and carry balances forward.

We'll study adjusting entries and financial statements in later lessons.

## 4. How does this relate to NetSuite?

This is where the concepts connect to your development work.

In NetSuite, you can access the Trial Balance report to see account balances for a selected accounting period.

For example:

- A Vendor Bill can increase an expense and Accounts Payable.
- A Vendor Payment can reduce Bank and Accounts Payable.
- A Customer Invoice can increase Accounts Receivable and Revenue.

These transactions affect the General Ledger, and their balances contribute to the Trial Balance.

As a NetSuite developer, this helps you understand why a transaction's GL Impact matters and how it affects financial reporting.

## 5. Practice exercise

```exercise
{
  "title": "Lesson 4 quiz",
  "questions": [
    {
      "prompt": "What is the primary purpose of a trial balance?",
      "choices": [
        "To calculate net profit",
        "To check whether total debits equal total credits",
        "To pay vendors"
      ],
      "answer": 1,
      "explanation": "A trial balance lists account balances and checks mathematical equality."
    },
    {
      "prompt": "A balanced trial balance guarantees that:",
      "choices": [
        "Every transaction was recorded to the correct accounts",
        "Total debits equal total credits",
        "The company is profitable"
      ],
      "answer": 1,
      "explanation": "Wrong accounts can still balance if offsetting amounts are correct."
    },
    {
      "prompt": "After journal entries are created, they are typically:",
      "choices": [
        "Posted to the general ledger",
        "Sent directly to customers",
        "Deleted after one day"
      ],
      "answer": 0,
      "explanation": "Posting updates each account's running balance in the GL."
    },
    {
      "prompt": "Financial statements are generally prepared:",
      "choices": [
        "Before any transactions occur",
        "After the trial balance is reviewed",
        "Only at company formation"
      ],
      "answer": 1,
      "explanation": "Statements summarize GL balances after the books are updated."
    }
  ]
}
```
