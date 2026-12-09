# JSONPlaceholder Users API Automation Test Plan

## Application Overview

Plan API-only Playwright TypeScript automation for GET https://jsonplaceholder.typicode.com/users. Every scenario uses Playwright's built-in { request } APIRequestContext fixture; no browser pages, UI actions, or locators. Each scenario is independent and sends its own request. The source requirements are specs/users-api.md. For the collection endpoint, assert HTTP 200, JSON content type, an array of exactly 10 users, mandatory user and nested fields with appropriate types, unique IDs, and a client-observed response time within 5 seconds. Negative coverage uses read-only GET requests for an unknown user and unknown route; no state-changing requests are required.

## Test Scenarios

### 1. Collection response: status, headers, and body

**Seed:** `tests/api_sample.spec.ts`

#### 1.1. GET /users returns HTTP 200

**File:** `tests/users_api.spec.ts`

**Steps:**
  1. Starting from a clean test run, use the Playwright test's { request } fixture (APIRequestContext) to send GET https://jsonplaceholder.typicode.com/users. Do not create a page or use UI locators.
    - expect: The response status is 200 OK.

#### 1.2. GET /users returns JSON content

**File:** `tests/users_api.spec.ts`

**Steps:**
  1. Use { request } to send GET https://jsonplaceholder.typicode.com/users and inspect response.headers()['content-type'].
    - expect: The Content-Type header exists and includes application/json (case-insensitive; a charset parameter is allowed).

#### 1.3. GET /users returns an array containing exactly 10 users

**File:** `tests/users_api.spec.ts`

**Steps:**
  1. Use { request } to GET https://jsonplaceholder.typicode.com/users, parse the response body as JSON, and validate its shape and length.
    - expect: The JSON body is an array.
    - expect: The array contains exactly 10 entries.
    - expect: The request succeeds with HTTP 200 before the body is treated as the users collection.

### 2. User schema and data integrity

**Seed:** `tests/api_sample.spec.ts`

#### 2.1. Every user has mandatory top-level fields with valid types

**File:** `tests/users_api.spec.ts`

**Steps:**
  1. Use { request } to GET /users and parse the JSON array. For each user, validate id, name, username, email, address, phone, website, and company. Check id is a positive integer; name, username, email, phone, and website are non-empty strings; and address and company are objects.
    - expect: Every array entry satisfies the mandatory top-level schema.
    - expect: No required field is missing, null, empty where a non-empty string is required, or of the wrong type.
    - expect: Each email value has a plausible email format; do not require a particular domain.

#### 2.2. Every user has complete address and company details

**File:** `tests/users_api.spec.ts`

**Steps:**
  1. For each user from GET /users, validate address.street, address.suite, address.city, address.zipcode, address.geo.lat, address.geo.lng, company.name, company.catchPhrase, and company.bs.
    - expect: address and company are objects.
    - expect: street, suite, city, zipcode, geo.lat, geo.lng, company.name, company.catchPhrase, and company.bs are non-empty strings.
    - expect: No required nested property is missing or null.

#### 2.3. User IDs are unique

**File:** `tests/users_api.spec.ts`

**Steps:**
  1. Use { request } to GET /users, collect all user.id values, and compare the number of IDs with the number of distinct IDs.
    - expect: All IDs are unique; the distinct-ID count equals the response array length (10).

### 3. Negative and not-found behavior

**Seed:** `tests/api_sample.spec.ts`

#### 3.1. GET for an unknown user returns not found

**File:** `tests/users_api.spec.ts`

**Steps:**
  1. Use { request } to send GET https://jsonplaceholder.typicode.com/users/9999. Keep the scenario read-only and independent of other tests.
    - expect: The response status is 404 Not Found.
    - expect: The response is not a successful user record; do not assert undocumented error-body fields.

#### 3.2. GET for an unknown collection route returns not found

**File:** `tests/users_api.spec.ts`

**Steps:**
  1. Use { request } to send GET https://jsonplaceholder.typicode.com/userz.
    - expect: The response status is 404 Not Found.
    - expect: The response is not a successful users collection.

### 4. Response-time objective

**Seed:** `tests/api_sample.spec.ts`

#### 4.1. GET /users completes within five seconds

**File:** `tests/users_api.spec.ts`

**Steps:**
  1. Use { request } to send GET https://jsonplaceholder.typicode.com/users. Measure elapsed client time with a monotonic timer such as performance.now(), from immediately before request.get() until the response is received; keep this measurement separate from JSON parsing.
    - expect: The measured duration is at most 5,000 milliseconds.
    - expect: The response is HTTP 200 and can be evaluated against the collection response contract.
