---
title: 'Lesson 8: Inventory and cost of goods sold'
description: >-
  How purchased inventory moves from balance sheet to income statement when
  goods are sold, and why fulfillment matters in NetSuite.
date: '2026-12-08'
tags:
  - Accounting
kind: course
course: accounting
---
Inventory sits on the balance sheet until you sell or consume it. **Cost of goods sold (COGS)** is the expense that records that transfer when revenue is recognized on a sale.

## Buying inventory

Purchase inventory for 50,000 on credit:

| Account | Debit | Credit |
| --- | ---: | ---: |
| Inventory asset | 50,000 | — |
| Accounts payable | — | 50,000 |

Inventory is an asset until used or sold.

## Selling inventory

Sell goods for 90,000 on credit (revenue side):

| Account | Debit | Credit |
| --- | ---: | ---: |
| Accounts receivable | 90,000 | — |
| Sales revenue | — | 90,000 |

Record the cost of the items sold. If the items cost 50,000:

| Account | Debit | Credit |
| --- | ---: | ---: |
| Cost of goods sold | 50,000 | — |
| Inventory asset | — | 50,000 |

Gross profit on this sale is 40,000 (90,000 revenue − 50,000 COGS). COGS does not always equal the latest purchase price; companies use costing methods (average, FIFO, etc.) configured in the ERP.

## NetSuite notes

- **Inventory Asset** and **COGS** accounts are common in item accounting.
- Item fulfillments often drive inventory relief; revenue may post on invoice or fulfillment depending on setup.
- Scripts that change item cost or quantity should be tested for GL impact on both inventory and COGS.

Mis-posting COGS shows up as margins that look too good or too thin even when bank balances are fine.

## Practice exercise

```exercise
{
  "title": "Lesson 8 quiz",
  "questions": [
    {
      "prompt": "When inventory is sold, which pair of accounts is affected on the cost side?",
      "choices": [
        "COGS and inventory asset",
        "Sales revenue and bank",
        "Accounts payable and equity"
      ],
      "answer": 0,
      "explanation": "COGS (expense) increases; inventory (asset) decreases."
    },
    {
      "prompt": "Unsold inventory appears on:",
      "choices": [
        "Income statement only",
        "Balance sheet as an asset",
        "Retained earnings only"
      ],
      "answer": 1,
      "explanation": "Inventory is a current asset until sold or written off."
    },
    {
      "prompt": "Gross profit equals:",
      "choices": [
        "Revenue − COGS",
        "Cash − inventory",
        "Assets − liabilities"
      ],
      "answer": 0,
      "explanation": "Gross profit is revenue minus the cost of what was sold."
    }
  ]
}
```
