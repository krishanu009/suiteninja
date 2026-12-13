---
title: 'Lesson 6: Cash versus accrual accounting'
description: >-
  When revenue and expenses are recognized, the matching principle, and why
  invoices and payments are separate in NetSuite.
date: '2026-12-06'
tags:
  - Accounting
kind: course
course: accounting
featured: false
---
This lesson will help you understand something that can initially seem confusing:

**How can a company record revenue or expenses when no money has entered or left its bank account?**

The answer is the difference between cash accounting and accrual accounting.

## 1. Cash Accounting

Under cash accounting, a business records:

- Revenue when it receives money.
- Expenses when it pays money.

Let's say you provide a service worth 50,000 to a customer in December, but the customer pays you in January.

Under cash accounting:

| Month | Accounting treatment |
|---|---|
| December | No revenue recorded |
| January | 50,000 revenue recorded |

The business records the revenue when cash is received.

## 2. Accrual Accounting

Under accrual accounting, a business records:

- Revenue when it is earned.
- Expenses when they are incurred.

The timing of cash receipt or payment is not the deciding factor.

Using the same example:

You complete a service worth 50,000 in December and send an invoice. The customer pays in January.

Under accrual accounting:

**December — When the invoice is issued**

| Account | Debit | Credit |
|---|---:|---:|
| Accounts Receivable | 50,000 | — |
| Service Revenue | — | 50,000 |

Why?

- Accounts Receivable increases because the customer owes you money.
- Revenue increases because the service has been earned.

**January — When payment is received**

| Account | Debit | Credit |
|---|---:|---:|
| Bank | 50,000 | — |
| Accounts Receivable | — | 50,000 |

Notice something important: January's payment does not create revenue again. It simply converts Accounts Receivable into Bank.

## 3. Compare the two methods

**Example: 50,000 customer invoice in December, payment in January**

<div class="statement-compare">
<article class="statement-card">
<h3>Cash accounting</h3>
<ul>
<li>Records revenue in <strong>January</strong></li>
<li>When payment arrives</li>
</ul>
</article>
<article class="statement-card">
<h3>Accrual accounting</h3>
<ul>
<li>Records revenue in <strong>December</strong></li>
<li>When the service is earned</li>
</ul>
</article>
</div>

**The key difference:** Cash accounting focuses on money movement. Accrual accounting focuses on when economic activity happens.

Accrual accounting is widely used by businesses because it gives a better picture of financial performance for a particular period.

## 4. Let's understand expenses too

Suppose your company receives an electricity bill of 10,000 for December.

You pay it in January.

Under accrual accounting:

**December — Electricity expense incurred**

| Account | Debit | Credit |
|---|---:|---:|
| Electricity Expense | 10,000 | — |
| Accounts Payable | — | 10,000 |

**January — Bill paid**

| Account | Debit | Credit |
|---|---:|---:|
| Accounts Payable | 10,000 | — |
| Bank | — | 10,000 |

The expense belongs to December, even though the cash leaves in January.

This is called the **matching principle**: expenses should generally be recognized in the period in which they help generate revenue or are otherwise incurred.

## 5. How this works in NetSuite

Now let's connect this to transactions you work with.

**Customer invoice (accrual)**

| Account | Debit | Credit |
| --- | ---: | ---: |
| Accounts receivable | 50,000 | — |
| Sales revenue | — | 50,000 |

**Customer payment**

| Account | Debit | Credit |
| --- | ---: | ---: |
| Bank | 50,000 | — |
| Accounts receivable | — | 50,000 |

In NetSuite:

1. You create a Customer Invoice.
2. NetSuite records the receivable and revenue when the invoice posts.
3. Later, you create a Customer Payment.
4. NetSuite reduces the receivable and increases the bank account.

This is why an Invoice and a Customer Payment are separate transactions.

**Important NetSuite distinction:** Creating a Sales Order generally does not recognize revenue. Revenue recognition depends on the transaction and accounting configuration, including fulfillment and revenue recognition rules. We'll study this in the O2C section.

## 6. A common real-world scenario

Imagine your company receives a Vendor Bill for 1,00,000 in December.

You pay only 60,000 in December. The remaining 40,000 is paid in January.

What happens?

**December — Vendor Bill**

| Account | Debit | Credit |
|---|---:|---:|
| Expense | 1,00,000 | — |
| Accounts Payable | — | 1,00,000 |

**December — Partial payment**

| Account | Debit | Credit |
|---|---:|---:|
| Accounts Payable | 60,000 | — |
| Bank | — | 60,000 |

After the payment:

- Expense recorded = 1,00,000.
- Amount paid = 60,000.
- Outstanding Accounts Payable = 40,000.

**January — Remaining payment**

| Account | Debit | Credit |
|---|---:|---:|
| Accounts Payable | 40,000 | — |
| Bank | — | 40,000 |

The expense remains recorded in December. January only settles the remaining liability.

---

## 7. Practice exercise

```exercise
{
  "title": "Lesson 6 quiz",
  "questions": [
    {
      "prompt": "A company invoices a customer 80,000 in December; the customer pays in January. Under accrual accounting, when is revenue recorded?",
      "choices": [
        "December",
        "January",
        "Both months"
      ],
      "answer": 0,
      "explanation": "Revenue is recognized when earned, not when cash is received."
    },
    {
      "prompt": "A company receives a vendor bill for 30,000 in December and pays in January. When is the expense recorded?",
      "choices": [
        "December",
        "January",
        "Only at year-end"
      ],
      "answer": 0,
      "explanation": "Under accrual, the expense is recorded when incurred."
    },
    {
      "prompt": "A company receives 50,000 from a customer against an already-recorded invoice. What happens?",
      "choices": [
        "Revenue increases again",
        "Bank increases and accounts receivable decreases",
        "Expenses increase"
      ],
      "answer": 1,
      "explanation": "Payment settles the receivable; revenue was recognized on the invoice."
    },
    {
      "prompt": "A vendor bill is 1,00,000. The company pays 60,000. What is the remaining accounts payable?",
      "choices": [
        "1,00,000",
        "60,000",
        "40,000"
      ],
      "answer": 2,
      "explanation": "1,00,000 bill minus 60,000 payment leaves 40,000 outstanding."
    }
  ]
}
```
