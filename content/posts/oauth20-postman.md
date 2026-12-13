---
title: "How to Configure oAuth 2.0 in Netsuite and Connect with Postman & Celigo"
description: "Step by step process for creating oAuth 2.0 integration in netsuite"
date: "2026-12-13"
updated: "2026-12-13"
tags:
  - "Netsuite"
  - "oAuth 2.0"
  - "Celigo"
  - "Integration"
kind: post
featured: true
---

## 1. NetSuite setup

### A) Create an Integration record

<p><span style="background-color: transparent; color: rgb(221, 221, 221); font-family: Roboto, sans-serif; font-size: 12pt;">In NetSuite, create a new integration record:</span></p><p><span style="background-color: transparent; color: rgb(221, 221, 221); font-family: Roboto, sans-serif; font-size: 12pt;"><strong>Setup → Integration → Manage Integrations → New</strong></span></p><ul><li><p><span style="background-color: transparent; color: rgb(221, 221, 221); font-family: Roboto, sans-serif; font-size: 12pt;">Enable <strong>Client Credentials (Machine To Machine) Grant</strong></span></p></li><li><p><span style="background-color: transparent; color: rgb(221, 221, 221); font-family: Roboto, sans-serif; font-size: 12pt;"><strong>Use this callback URL for postman </strong></span><a target="_blank" rel="noopener noreferrer nofollow" href="https://oauth.pstmn.io/v1/browser-callback"><u>https://oauth.pstmn.io/v1/browser-callback</u></a></p></li><li><p><span style="background-color: transparent; color: rgb(221, 221, 221); font-family: Roboto, sans-serif; font-size: 12pt;">Enable the <strong>scopes</strong> you will need (make note of which ones)</span></p></li><li><p><span style="background-color: transparent; color: rgb(221, 221, 221); font-family: Roboto, sans-serif; font-size: 12pt;">Save the record, then copy and save the <strong>Client ID</strong></span></p></li></ul><p><br></p>

### B) Generate a public/private key pair

<p><a target="_blank" rel="noopener noreferrer nofollow" href="https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_0602033701.html#Related-Topics">https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_0602033701.html#Related-Topics</a></p><p></p><p>For <strong>Client Credentials</strong>, NetSuite requires a certificate containing a public/private key pair. The public certificate is uploaded/configured in NetSuite, while your application keeps the private key and uses it to sign the JWT sent to NetSuite's token endpoint.</p><p></p><p></p><p></p><p>So, if you're using Client Credentials</p><p>You <strong>do not need a callback URL</strong>.</p><p>The flow is essentially:</p><p></p><p></p><p></p><p></p>

```html
Your Server
    │
    │ Create JWT
    │ Sign with private key
    ▼
NetSuite Token Endpoint
    │
    │ Validate JWT + certificate
    ▼
Access Token
    │
    ▼
NetSuite REST API
```

<p>Run the Command</p>

```html
openssl req -new -x509 -newkey ec \
  -pkeyopt ec_paramgen_curve:prime256v1 \
  -pkeyopt ec_param_enc:named_curve \
  -nodes \
  -days 365 \
  -out public.pem \
  -keyout private.pem
```

<p>You run that command in a <strong>terminal/command prompt on your computer</strong> where OpenSSL is installed.</p><p><strong><u>Option 1 — Git Bash</u></strong><br>If you have Git installed, open <strong>Git Bash</strong>, navigate to the folder where you want the certificates, and run:</p><p></p>

```html
openssl req -new -x509 -newkey ec \
-pkeyopt ec_paramgen_curve:prime256v1 \
-pkeyopt ec_param_enc:named_curve \
-nodes -days 365 \
-out public.pem \
-keyout private.pem
```

<p>It might ask for additional information like country, state etc.</p>

<p>It will create:</p>

```
<Directory>/
├── public.pem
└── private.pem
```

### C) Create an OAuth 2.0 M2M setup record

<p>Go to:</p><p><strong>Setup → Integrations → OAuth 2.0 Client Credentials (M2M) Setup → Create New</strong></p><p>Then select:</p><ul><li><p><strong>Entity</strong></p></li><li><p><strong>Role</strong></p></li><li><p><strong>Application/Integration</strong> → the Integration Record you created</p></li><li><p><strong>Certificate</strong> → upload your <code>public.pem</code></p></li></ul><p>Save it.</p><p>NetSuite will generate a <strong>Certificate ID</strong>.</p><p>Save that value — you'll need it when configuring Celigo.</p><p>This is a particularly important step: Oracle says the mapping of <strong>entity + role + application + public certificate</strong> is required for Client Credentials Flow to work.</p>

## 2. Postman Setup

### Authorization

<p>under authorization subtab</p><ul><li><p>Auth Type -&gt; oAuth 2.0</p></li><li><p>Header Prefix -&gt; Bearer</p></li><li><p>Token Name -&gt; &lt;name of yout choice&gt;</p></li><li><p>Grant type -&gt; Authorization Code</p></li><li><p>Callback URL -&gt; <a target="_blank" rel="noopener noreferrer nofollow" href="https://oauth.pstmn.io/v1/browser-callback">https://oauth.pstmn.io/v1/browser-callback</a></p></li><li><p>Auth URL -&gt; <a target="_blank" rel="noopener noreferrer nofollow" href="https://td2911684.app.netsuite.com/app/login/oauth2/authorize.nl">https://&lt;account-id&gt;.app.netsuite.com/app/login/oauth2/authorize.nl</a></p></li><li><p>Access Token URL -&gt; <a target="_blank" rel="noopener noreferrer nofollow" href="https://td2911684.app.netsuite.com/services/rest/auth/oauth2/v1/token">https://&lt;account-id&gt;.app.netsuite.com/services/rest/auth/oauth2/v1/token</a></p></li><li><p>Client Secret -&gt; &lt;consumer secret from integration record&gt;</p></li><li><p>Scope -&gt; rest_webservices</p></li><li><p>State -&gt; &lt;randomly generated 22 characters&gt;</p></li><li><p>Client Authentication -&gt; Send as Basic Auth header</p></li></ul><p></p><p>Click Get New Access Token on bottom</p>

![](/media/1797157989906-kn9a8q.png)

<p>Login to the account, the token will be saved </p>

## 3. Celigo setup (HTTP connection)

### A) Create the HTTP connection

<p></p><p>Create a new HTTP connection in Celigo:</p><p><strong><u>Edit Connection &gt; Application Detials</u></strong></p><ul><li><p>Base URI -&gt; https://&lt;accountid&gt;.<a target="_blank" rel="noopener noreferrer nofollow" href="http://suitetalk.api.netsuite.com">suitetalk.api.netsuite.com</a></p></li></ul><p></p><p><strong><u>Edit Connection &gt; Configure authentication</u></strong></p><ul><li><p>Auth Type -&gt; OAuth 2.0</p></li><li><p>create a new OAuth 2.0 client (iClient)</p></li></ul><p></p><p><strong><u>Edit Connection &gt; Configure authentication &gt; Edit iClient &gt; Configure OAuth 2.0</u></strong></p><p></p><ul><li><p>Grant Type -&gt; Client Credentials</p></li><li><p>Use JWT -&gt; enabled</p></li><li><p>Signature method -&gt; use the one that matches your cert in our case it was ES256</p></li><li><p>Private Key -&gt; paste the private key we generated</p></li></ul><p></p><p><strong><em><u>Payload</u></em></strong></p><p></p><p>edit the payload with the accountid and the scope that was selected</p>

```json
{
  "iss": "{{{iClient.oauth2.encrypted.clientId}}}",
  "aud": "https://<accountid>.suitetalk.api.netsuite.com/services/rest/auth/oauth2/v1/token",
  "iat": {{{dateFormat 'X' (timestamp) 'YYYY-MM-DDTHH:mm:ss.SSS[Z]'}}},
  "exp": {{{dateFormat 'X' (dateAdd (timestamp) '2700000' 'UTC') 'YYYY-MM-DDTHH:mm:ss.SSS[Z]'}}},
  "scope": "rest_webservices,restlets"
}
```

<p><strong><em><u>JWT Header</u></em></strong></p><p>update the correct cert type in our case it is ES256</p><p></p>

```json
{
  "typ": "JWT",
  "alg": "ES256",
  "kid": "{{{iClient.oauth2.encrypted.certificateId}}}"
}
```

<p>Access token URL: <a target="_blank" rel="noopener noreferrer nofollow" href="https://td2911684.app.netsuite.com/services/rest/auth/oauth2/v1/token">https://&lt;accountid&gt;.app.netsuite.com/services/rest/auth/oauth2/v1/token</a></p><p></p><p><strong><u>Edit Connection &gt; Configure authentication &gt; Edit iClient &gt; OAuth 2.0 overrides</u></strong></p><ul><li><p>Override access token HTTP headers -&gt; content-type: application/x-www-form-urlencoded</p></li><li><p>Override access token HTTP request body </p></li></ul><p> </p><p></p><p></p><p></p>

```json
{
  "grant_type": "client_credentials",
  "client_assertion_type": "urn:ietf:params:oauth:client-assertion-type:jwt-bearer",
  "client_assertion": "{{{iClient.jwt.token}}}"
}
```

<p><strong><u>Edit Connection &gt; Configure authentication &gt; Edit iClient &gt; Configure token auth</u></strong></p><p>Send token via -&gt; HTTP header</p><p>Header name -&gt; Authorization</p><p>Header Scheme -&gt; Bearer</p><p><strong><u>Edit Connection &gt; Configure authentication &gt; Edit iClient &gt; Non-standard API response patterns</u></strong></p><ul><li><p>HTTP Status code -&gt; 400</p></li></ul><p><strong><u>Edit Connection &gt; Configure authentication &gt; Edit iClient &gt; Advanced</u></strong></p><ul><li><p>Unencrypted</p></li></ul><p></p>

```json
{"certificateId":"<certidicateid>","clientId":"<clientid>"}
```

<p><span style="background-color: transparent; color: rgb(221, 221, 221); font-family: Roboto, sans-serif; font-size: 12pt;">and populate those values with: </span></p><ul><li><p><span style="background-color: transparent; color: rgb(221, 221, 221); font-family: &quot;Courier New&quot;, monospace; font-size: 12pt;">certificateId</span><span style="background-color: transparent; color: rgb(221, 221, 221); font-family: Roboto, sans-serif; font-size: 12pt;"> = the NetSuite Certificate ID from the M2M setup record</span></p></li><li><p><span style="background-color: transparent; color: rgb(221, 221, 221); font-family: &quot;Courier New&quot;, monospace; font-size: 12pt;">clientId</span><span style="background-color: transparent; color: rgb(221, 221, 221); font-family: Roboto, sans-serif; font-size: 12pt;"> = the NetSuite Integration record Client ID</span></p></li></ul>
