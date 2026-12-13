---
title: 'Lesson 7: Accounts receivable and accounts payable'
description: >-
  Customer invoices and payments, vendor bills and payments, partial
  settlements, and the GL lines you should expect in NetSuite.
date: '2026-12-07'
tags:
  - Accounting
kind: course
course: accounting
---
Lesson 7 tracks money customers owe you and money you owe vendors. In NetSuite these are the order-to-cash and procure-to-pay building blocks.

## Accounts receivable (AR)

**Accounts receivable** is the asset for money customers owe after you have earned revenue. Under accrual accounting you recognize revenue when the invoice posts—not when cash arrives.

A customer invoice for 80,000 of services:

| Account | Debit | Credit |
| --- | ---: | ---: |
| Accounts receivable | 80,000 | — |
| Service revenue | — | 80,000 |

When the customer pays:

| Account | Debit | Credit |
| --- | ---: | ---: |
| Bank | 80,000 | — |
| Accounts receivable | — | 80,000 |

Revenue is not recorded again on payment. The payment clears the receivable.

In NetSuite, an invoice creates GL impact when it is posted. A customer payment applies to the open receivable and updates bank and AR accounts. As a developer, inspect **GL Impact** on both transaction types rather than assuming a sales order already recognized revenue.

## Accounts payable (AP)

**Accounts payable** is the liability for amounts you owe vendors after expense or inventory is recorded.

A vendor bill for 1,00,000 of inventory:

| Account | Debit | Credit |
| --- | ---: | ---: |
| Inventory asset | 1,00,000 | — |
| Accounts payable | — | 1,00,000 |

A payment of 60,000:

| Account | Debit | Credit |
| --- | ---: | ---: |
| Accounts payable | 60,000 | — |
| Bank | — | 60,000 |

After payment, expense or inventory stays at 1,00,000; accounts payable shows 40,000 outstanding until the remainder is paid.

## Partial payments and applications

Partial customer or vendor payments are normal. The bill or invoice balance should decrease by the applied amount while the open portion remains on AR or AP.

Watch for:

- Payments applied to the wrong transaction.
- Write-offs or credit memos that adjust AR without new revenue.
- Vendor bills booked to the wrong expense or asset account—GL impact will still balance, but statements will be wrong.

## NetSuite touchpoints

| Process | Typical transactions | GL impact moment |
| --- | --- | --- |
| O2C | Invoice, customer payment, credit memo | Usually when invoice/credit posts; payment clears AR |
| P2P | Vendor bill, vendor payment | When bill posts; payment clears AP |

SuiteScript often works with `record.Type.INVOICE`, `record.Type.CUSTOMER_PAYMENT`, `record.Type.VENDOR_BILL`, and `record.Type.VENDOR_PAYMENT`. Searches on transaction accounting lines show the debit and credit accounts NetSuite posted.

## Practice exercise

```exercise
{
  "title": "Lesson 7 quiz",
  "questions": [
    {
      "prompt": "When is service revenue generally recognized under accrual accounting?",
      "choices": [
        "When the invoice is posted",
        "When cash is received",
        "When the sales order is created"
      ],
      "answer": 0,
      "explanation": "Revenue is earned when billed, not when the sales order is entered."
    },
    {
      "prompt": "A customer payment against an existing invoice primarily affects:",
      "choices": [
        "Bank and accounts receivable",
        "Revenue and bank",
        "Expense and accounts payable"
      ],
      "answer": 0,
      "explanation": "Cash increases; the receivable decreases."
    },
    {
      "prompt": "A vendor bill for inventory increases:",
      "choices": [
        "Inventory and accounts payable",
        "Bank and revenue",
        "Equity only"
      ],
      "answer": 0,
      "explanation": "Inventory (asset) up; AP (liability) up."
    }
  ]
}
```
