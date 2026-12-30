import { tracks } from './catalog.ts'
import { concepts } from './concepts.ts'
import { professional } from './professional.ts'

// One case study per module. Each row pairs a worked example with a prediction and explanation.
type Case = [context: string, example: string, practice: string, answer: string]
const cases: Record<string, Case[]> = {
  integration: [
    ['Normalize transport errors before the rest of the app consumes a response.',`async function read(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error("HTTP " + response.status);
  return response.json();
}`,'Does a 404 reach the JSON parser here?','No. The explicit status check throws first.'],
    ['Tie the request lifetime to its consumer and stop obsolete work.',`useEffect(() => {
  const c = new AbortController();
  load(id, c.signal).then(setRow, err => {
    if (!c.signal.aborted) setError(err);
  });
  return () => c.abort();
}, [id]);`,'What must load do for cancellation to work?','Forward the signal to an API supporting cancellation and respect it before returning stale results.'],
    ['Translate provider-specific data at one boundary and expose a stable internal contract.',`function adapt(row) {
  if (!Number.isSafeInteger(row.amount_cents)) throw new Error("Invalid price");
  return { amountMinor: row.amount_cents };
}`,'Why check the integer before using it?','A changed provider format could otherwise corrupt totals without an obvious error.'],
    ['Assign a request identity before waiting. Compare it again before changing the view.','Search A starts → search AB starts → AB finishes → A finishes','Which response should update the current results?','AB. The earlier A result is now obsolete regardless of completion time.'],
    ['External payment completion is not guaranteed by the browser returning to a confirmation screen.','Create sandbox checkout → receive verified provider event → update order once','What if the same event arrives twice?','Check the recorded event identity and avoid applying the change twice.'],
  ],
  debugging: [
    ['Start from a specific expected result and trace the earliest deviation.',`const total = ["2", "3"].reduce((a, b) => a + b, 0);
console.log(total); // "023"`,'Is this a syntax, runtime or logic error?','A logic error. Valid code concatenated strings instead of summing validated numbers.'],
    ['Correlate a visible problem with the underlying response and live DOM.','Network: 200 {"items":[1,2]}\\nUI expects response.rows','Would retrying the same request fix this?','No. Correct the schema mapping and verify the two rendered entries.'],
    ['Inspect the binding at callback execution, not just when the callback was scheduled.',`let label = "before";
queueMicrotask(() => console.log(label));
label = "after";`,'Which value appears?','after. The closure reads the current binding once the synchronous code finishes.'],
    ['A prop can have a new identity even when its fields are unchanged.',`<Chart options={{ color: "blue" }} />`,'Why might a memoized Chart re-render every time?','Each render creates a new options object. Measure before stabilizing it or passing a primitive prop.'],
    ['Use one request ID to connect timings across layers.','API: 820 ms\\nDatabase wait: 760 ms\\nSerialization: 12 ms','What should you measure next?','Separate pool queue time from actual SQL execution before rewriting queries.'],
    ['An incident timeline should distinguish user impact, observed evidence and confirmed causes.','10:00 release → 10:03 errors rise → 10:08 rollback → 10:10 recovery','Does recovery alone identify the faulty line?','No. Compare builds and isolate the suspected behavior in a controlled reproduction.'],
  ],
  structures: [
    ['Estimate growth by counting how often the central operation executes.',`for (const x of xs) {
  for (const y of xs) compare(x, y);
}`,'How many calls for 10 and 20 elements?','100 and 400. Doubling the length quadruples the calls, giving quadratic growth.'],
    ['Prefix totals reuse previous work. Start with a zero so the first range needs no special case.','Values: [2,4,1,3]\\nPrefixes: [0,2,6,7,10]','Find the sum from index 1 through index 2 inclusive.','Subtract prefix[1] from prefix[3]: 7 minus 2 gives 5.'],
    ['A map stores one running count for each unique key.',`const counts = new Map();
for (const x of "banana") counts.set(x, (counts.get(x) ?? 0) + 1);`,'How many keys and what count for a?','Three keys, with a occurring three times.'],
    ['During reversal keep a reference to the unprocessed tail before changing a link.',`let prev = null, cur = head;
while (cur) {
  const next = cur.next;
  cur.next = prev;
  prev = cur;
  cur = next;
}`,'Which variable holds the new head?','prev. At termination cur is null and prev points to the former tail.'],
    ['Order of removal is the core difference between a stack and a queue.','Insert A → B → C\\nRemove one entry','Which item leaves first in each structure?','A leaves the queue first. C leaves the stack first.'],
    ['Binary search discards a half only because the sequence is ordered.','Sorted: [2, 4, 7, 9, 12]\\nTarget: 9 → middle: 7','Which side remains?','The right side, [9,12]. Repeating the halving gives logarithmic comparisons.'],
    ['Traversal order determines whether a parent is processed before or after its children.','    4\\n   / \\\\\\n  2   6','List inorder, preorder and postorder.','Inorder: 2,4,6. Preorder: 4,2,6. Postorder: 2,6,4.'],
    ['Breadth-first traversal explores an unweighted graph by distance from the start.','A → B, C\\nB → D\\nC → E\\nD → E','What is the shortest path from A to E?','A → C → E takes two edges. Mark vertices when enqueuing them to avoid repeated work.'],
    ['Choose a state whose answer depends on smaller states and seed the base cases.','Ways to climb using 1 or 2 steps:\\nf(0)=1, f(1)=1, f(n)=f(n−1)+f(n−2)','How many ways reach step four?','Five. The successive counts are 1, 1, 2, 3, 5.'],
    ['Sorted order can justify eliminating many candidate pairs with a single comparison.','Values: [1,3,5,9], target 8\\nStart with 1 + 9 = 10','Which pointer moves first?','Move the right pointer left. Even the smallest partner is too large with 9. Then increase the left pointer to find 3 + 5.'],
    ['Explain the simplest correct solution and then identify repeated work.',`const seen = new Set();
for (const x of xs) {
  if (seen.has(target - x)) return true;
  seen.add(x);
}
return false; // inside a pair-sum function`,'Why check before adding x?','A single element must not pair with itself. The set contains earlier elements only.'],
  ],
  design: [
    ['Turn vague goals into testable service targets.','Feature: search notes\\nLoad: 100 requests/s\\nTarget: p95 latency below 250 ms','Does an average of 120 ms prove the target?','No. Measure the 95th percentile under the specified workload.'],
    ['A request can traverse several layers before a response reaches the browser.','Browser → DNS lookup → CDN → reverse proxy → application','Which stages can a cached asset skip?','A valid CDN cache hit can avoid the origin proxy and application request.'],
    ['Choose the store and keys from the consistency requirement and frequent queries.','Order(id, customer_id, status)\\nOrderLine(order_id, product_id, quantity)','What must hold when creating the order?','Required lines and the order should commit together. Foreign keys prevent orphaned lines.'],
    ['Separate synchronous confirmation from optional downstream work.','Checkout → order committed → order-created event → email worker','Should email downtime erase a confirmed order?','No. Record pending notification work reliably and retry it separately.'],
    ['Failures between services can leave the sender uncertain about a completed action.','Reserve inventory → payment fails → release reservation','What if the release message is delivered twice?','Use a reservation ID so a second release cannot double the available stock.'],
    ['Scale the bottleneck, not merely the most visible tier.','API: 4 instances × 100 requests/s\\nDatabase: 150 transactions/s\\nOne transaction per request','Can the system sustain 400 requests/s?','Not under those assumptions. Storage caps the rate near 150 transactions/s before other overhead.'],
    ['Define how much downtime and data loss a business operation can tolerate.','Recovery time objective: 30 min\\nRecovery point objective: 5 min','Is a single nightly backup sufficient?','Not for a five-minute recovery point. Use a suitably frequent recovery mechanism and rehearse restoration.'],
    ['Depend on a small interface instead of coupling the caller to a vendor implementation.',`function checkout(cart, pricingStrategy) {
  return pricingStrategy.total(cart);
}`,'How could you add promotional pricing?','Pass a new strategy implementing total without modifying checkout.'],
    ['Design the read and write paths separately and make the main invariant explicit.','Shorten: URL → unique code → store mapping\\nRedirect: code → lookup → redirect response','What if two creators generate the same code?','Enforce uniqueness at storage and retry generation on collision.'],
    ['Start with units and assumptions, then estimate a peak rather than using averages alone.','864,000 requests/day ÷ 86,400 seconds/day = 10 requests/s','With a 15× peak factor, what capacity should you test first?','150 requests/s, then add headroom and measure latency and resource saturation.'],
  ],
  ai: [
    ['A model generates plausible output conditioned on its input. Plausibility is not independent verification.','Input: sales were 10 in March.\\nQuestion: what were April sales?','Is 12 a justified answer?','No April value was supplied. Report insufficient data or retrieve the missing period.'],
    ['Budget input, retrieved context and generated output together for models with a shared limit.','Context: 8,000 tokens\\nInstructions and history: 2,000\\nEvidence: 5,000','How much remains for output under this simplified budget?','1,000 tokens. Allow additional room for provider-specific overhead.'],
    ['Make the task and expected output explicit, including what to do when information is missing.','Task: extract quantity from the supplied sentence.\\nReturn {"quantity": number or null}.\\nInput: "Order delayed."','Which quantity should be returned?','null. No quantity appears. Validate the result against the schema and source.'],
    ['A backend adapter should expose only the application response the UI needs.','React → POST /summary → backend validates input → provider SDK → {summary, usage}','Where should credentials and quota enforcement live?','At the protected backend or managed service boundary, not in the downloadable React bundle.'],
    ['A similarity score ranks candidates; it does not prove an answer is correct.','Query vector [1,0]\\nA [2,0] → cosine 1\\nB [0,1] → cosine 0','Which item is closer by cosine similarity?','A points in the same direction. The magnitude difference does not change cosine similarity.'],
    ['Separate evidence retrieval from answer generation so each can be evaluated independently.','Question: return window?\\nRetrieved policy: returns accepted within 14 days.\\nAnswer: 14 days, citing the policy.','If the policy is never retrieved, which stage needs investigation first?','Check access filters, indexing, chunk boundaries and ranking before changing the generation prompt.'],
    ['Applications decide whether a proposed tool operation is valid and permitted.','User asks for order status → model proposes lookup → app validates identity and order access → read-only result','Should the model decide who owns the order?','No. Enforce ownership in trusted application logic before executing the lookup.'],
    ['Choose a framework because it solves a demonstrated orchestration need.','Simple summary: one SDK call\\nDocument workflow: import → index → retrieve → cite','Does a single summary request require an agent framework?','No. Use a direct integration unless extra orchestration provides measurable value.'],
    ['Measure quality, latency and cost per successful task, including failed attempts.','100 attempts → 80 accepted answers\\nTotal provider cost: 4 units','What is the cost per accepted answer?','4 divided by 80 is 0.05 units, not 0.04. Track rejected answers separately.'],
    ['Keep computation deterministic and let the language model explain verified results.','Approved sales rows: 4, 6, 10\\nBackend computes total: 20\\nAssistant explains the total and cites the period.','How would you catch an answer claiming 25?','Compare the stated numeric result to the computed total before displaying it.'],
    ['Evaluate whether retrieval improves supported answers rather than just increasing output length.','Baseline: 12 supported answers out of 20\\nWith retrieval: 17 out of 20','How much did the supported-answer rate improve?','From 60% to 85%, an improvement of 25 percentage points. Confirm quality on a larger held-out set.'],
  ],
  aws: [
    ['Design around failure boundaries rather than the number of machines alone.','Zone A: two instances\\nZone B: no instances','Does this survive a Zone A outage?','No. Distribute healthy capacity across zones and check shared dependencies.'],
    ['An application should receive only the access its task requires.','Report reader → workload role → read approved reports prefix','Does generating a report preview require object deletion?','No. Restrict operations to the required reads and approved locations.'],
    ['Choose compute according to execution length, traffic pattern and operating requirements.','Occasional upload → event → short thumbnail function','Why consider Lambda here?','The work is event-driven and bounded. Check concurrency, timeout and cost against expected traffic.'],
    ['Different access patterns call for different storage interfaces.','Product photos → S3\\nVM filesystem → EBS\\nShared file tree → EFS','Which storage is naturally addressed using a bucket and key?','S3. An application retrieves an object rather than mounting a block volume.'],
    ['A managed database still needs a workload-specific recovery policy.','Primary → replica\\nNightly backup + point-in-time recovery','Will a replica reliably recover an accidental deletion?','No. Deletion may replicate too. Restore an appropriate earlier backup into an isolated environment.'],
    ['Expose only the intended entry point and separate private dependencies.','Browser → HTTPS load balancer → private API → private database','Does the database need a public address?','No. The API connects privately with constrained connectivity.'],
    ['Use separate signals for symptoms, changes and historical configuration.','Error alarm at 14:05\\nDeployment at 14:03\\nConfiguration change at 14:02','Does the timeline prove the deployment caused the failure?','No. Compare affected versions, request traces and controlled reproduction.'],
    ['Promote a known image rather than rebuilding an unknown version in each environment.','Build → ECR image digest → ECS task definition → service rollout','What identifies the exact previous build for rollback?','The previous task definition and immutable image digest, not a mutable latest tag.'],
    ['Separate static delivery from API processing and durable storage.','Browser → CDN → static React assets\\nBrowser → HTTPS API → RDS','Where should private database settings live?','Only in the protected backend environment, never in the downloadable frontend bundle.'],
    ['Estimate both steady demand and burst behavior before choosing capacity.','Baseline: 10 requests/s\\nCampaign: 200 requests/s for 5 minutes','What else must scale when API replicas increase?','Database connection limits, downstream quotas and cache capacity may become the next constraints.'],
  ],
  fabric: [
    ['A workspace groups related artifacts; a capacity supplies shared compute and OneLake provides storage.','Sales workspace → ingestion pipeline → lakehouse → report','If a report is slow during ingestion, what should you compare?','Check overlapping job times, capacity consumption and report query duration.'],
    ['Each workload contributes a specific operation to the same business flow.','Data Factory copies orders → Spark validates → Power BI displays revenue','Where should rejected source records be counted?','At validation, before aggregation. Keep a traceable reject count for reconciliation.'],
    ['Separate raw evidence from cleaned records and business summaries.','Bronze: 100 rows → Silver: 97 valid rows → Gold: totals by region','How do you explain the missing three?','Preserve the rejected rows and reasons. Verify 97 accepted plus 3 rejected equals 100.'],
    ['A run parameter lets one pipeline process multiple dates without changing the definition.','Processing date: 2026-01-10\\nCopy that partition → validate → publish','What must happen if the same date runs twice?','Replace or merge by a stable key so a replay does not duplicate records.'],
    ['Build a relational reporting layer around a declared grain.','FactSale(order_line_id, product_id, amount)\\nDimProduct(product_id, category)','What would duplicate product keys cause?','A join can multiply sale rows and inflate revenue. Check dimension uniqueness before publishing.'],
    ['Workspace-wide roles and item sharing are different scopes.','Report consumer: view report\\nData engineer: edit pipeline','Which user needs pipeline editing privileges?','The engineer. Share only the required report and model access with the consumer.'],
    ['Check every transition with row counts and a business total.','Source: 50 orders, 900 revenue\\nWarehouse: 50 orders, 900 revenue\\nReport: 1,800 revenue','Where would you investigate first?','Inspect report relationships, model refresh and measures because warehouse totals already reconcile.'],
  ],
  'fabric-sql': [
    ['Select an endpoint supporting the intended operation before choosing SQL syntax.','SELECT TOP (10) id, amount FROM dbo.Sales ORDER BY id;','Why include ORDER BY?','Without it the chosen ten rows are not deterministic.'],
    ['The SQL interface to lakehouse data supports reads, while changes to that data require a supported writer.','Notebook writes Delta table → endpoint sync → SELECT COUNT(*) FROM dbo.Sales;','Why might an immediate SQL query not see a newly created table?','Metadata synchronization may still be pending. Also verify registration, access and supported types.'],
    ['A window aggregate can show both individual sales and the regional total.','SELECT region, amount, SUM(amount) OVER (PARTITION BY region) AS region_total FROM dbo.Sales;','Two sales of 3 and 7 share a region. How many rows remain?','Two. Each row also shows the regional total of 10.'],
    ['A shared table can be exposed through multiple reading paths with distinct metadata and freshness behavior.','Delta commit → SQL metadata visibility → semantic model query','Does success at the first step guarantee the final report changed?','No. Check endpoint visibility and semantic model state separately.'],
    ['Match the writing tool to the storage and authoring requirements.','Team A: Spark and raw files\\nTeam B: SQL-managed analytical tables','Which Fabric items would you evaluate?','A lakehouse for A and Warehouse for B, with governed sharing where appropriate.'],
  ],
  onelake: [
    ['One logical lake organizes assets without granting every user universal access.','Tenant → Finance workspace → Sales lakehouse → Tables/Orders','Does the tenant name alone grant read access?','No. Access depends on the identity, item and effective permissions.'],
    ['Separate a file path from a recognized analytical table.','Files/raw/orders.csv → ingestion → Tables/Orders','Does placing a CSV under Files automatically make it a Delta table?','No. It must be converted and registered through a suitable operation.'],
    ['A shortcut allows reuse while the original source remains authoritative.','Engineering table → shortcut in reporting lakehouse → semantic model','Does the shortcut create an independent backup?','No. Availability still depends on the source and access configuration.'],
    ['Evaluate grants in the context of the actual consumer, not only an administrator.','Engineer can open table → report viewer cannot → compare effective permissions','Should the viewer become a workspace administrator?','No. Identify the minimum missing item or data permission.'],
    ['Trace each layer when data appears unavailable.','Source readable → shortcut resolves → table query succeeds → report fails','Which layer remains to inspect?','Check the model connection, identity and report filters before moving data again.'],
  ],
  'power-bi': [
    ['A shared semantic model keeps metric definitions consistent across reports.','Sales facts → Revenue measure → regional and executive reports','Where should a shared definition of revenue live?','In the semantic model rather than duplicate report-specific calculations.'],
    ['Select the connection mode using freshness, capacity and source load requirements.','Import refreshed at 09:00\\nNew sale arrives at 09:10\\nReport opened at 09:15','Will the sale appear automatically in the imported data?','Not until a refresh includes the new sale.'],
    ['Shape data before modeling and compare row counts after transformations.','January: 30 rows\\nFebruary: 25 rows\\nAppend both → 55 rows','Would Merge necessarily return 55 rows?','No. Merge pairs matching keys while append stacks records.'],
    ['A dimension filters many fact rows using a unique key.','Product: (1, Pen)\\nSales: (1, 3), (1, 5)','What total appears for Pen?','8. If the product key is duplicated, review the relationship before trusting totals.'],
    ['A measure is reevaluated within the current filters. An iterator can calculate each line before summing.','Revenue = SUMX(Sales, Sales[Qty] * Sales[Price])','Two lines have (2, 3) and (1, 5). What does the measure return?','11. Multiplying the two column sums instead would give 24.'],
    ['Choose visuals by the comparison the reader needs to make.','Trend: monthly line chart\\nComparison: revenue bars\\nDetails: transaction table','How can a reader investigate a single month?','Enable meaningful cross-filtering or drill-through and display the active period.'],
    ['A slow report may spend time in the model, the visual or the source.','Visual A: 40 ms query + 800 ms display\\nVisual B: 900 ms query + 30 ms display','Which one should prompt query analysis first?','Visual B. For A, investigate rendering and the number of marks.'],
    ['Ratios often need recalculation at total level instead of averaging visible percentages.','A: 1 success / 2\\nB: 9 successes / 10','What is the combined success rate?','10/12, about 83.3%, not the unweighted average of 50% and 90%.'],
  ],
  git: [
    ['Working files, the index and the last commit can contain three versions of one file.','HEAD: A → stage B → edit again to C','Which version is staged?','B. Later edits remain in the working tree until staged again.'],
    ['Compare the correct two snapshots before recording changes.','git status\\ngit diff\\ngit diff --staged','Which command shows what is ready for the next commit?','git diff --staged compares the index to HEAD.'],
    ['A fast-forward is possible only when one history contains the other.','main: A—B\\nfeature: A—B—C','Does integrating C require a merge commit?','No. The main pointer can advance to C.'],
    ['Bisect uses a repeatable pass/fail check to eliminate possible regression points.','Known good → 16 candidate commits → known bad','Approximately how many binary decisions distinguish sixteen candidates?','Four in an ideal linear history without skipped commits.'],
    ['Keep changes reviewable by separating unrelated motivations.','Small feature branch → checks → review → merge → release','What should a review include besides the changed code?','The expected behavior, validation evidence, compatibility concerns and rollout risk.'],
    ['Public history is a collaboration contract. Prefer an additive fix when others depend on it.','Shared history: A—B—C\\nUndo B with a new inverse commit D','Why avoid moving everyone back to A?','That would also discard C from the branch history and disrupt collaborators.'],
  ],
  docker: [
    ['A shared image can start multiple isolated processes with different runtime configuration.','Image: api:v1 → containers api-a and api-b','Does a local file created in api-a appear in api-b?','No, unless both intentionally use shared storage.'],
    ['Check lifecycle state before interpreting application logs.','docker ps -a\\ndocker logs demo-api','Why might docker ps omit a failed service?','The process exited. The -a option includes stopped containers.'],
    ['Put stable inputs before frequently edited files to preserve reusable build layers.',`FROM node:24-slim
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY src ./src
CMD ["node", "src/server.js"]`,'If only server.js changes, must npm ci run again?','Normally no, provided the earlier layers and cache remain unchanged.'],
    ['Host ports and internal service addresses serve different audiences.','Host 127.0.0.1:8080 → api:3000\\napi → db:3306','Why not connect to localhost:3306 inside api?','localhost refers to the API container, not the database container.'],
    ['Compose names services and gives them a shared network by default.',`services:
  api:
    build: .
    environment:
      DB_HOST: db
  db:
    image: mysql:8.4
    # Supply database configuration separately.`,'Does a started database process imply it accepts connections?','No. Use a health check and bounded application retries.'],
    ['Build dependencies do not all belong in the runtime environment.','Builder: compiler, source and dependencies\\nRuntime: compiled output and runtime libraries','Why copy only the output?','It can reduce transfer size and the number of packages needing maintenance.'],
    ['Separate disposable processes from durable data.','Static React image → API image → database with named volume','Which part must survive replacement of a database container?','Its database files, plus a verified external backup for recovery.'],
  ],
  postman: [
    ['Construct a request in parts and compare it with the server contract.','GET {{baseUrl}}/notes?limit=5\\nAccept: application/json','What changes when you switch environments?','The resolved baseUrl can change while the collection request stays the same.'],
    ['Body format and Content-Type must describe the same representation.','POST /notes\\nContent-Type: application/json\\n\\n{"title":"Study"}','Should the same raw body be labeled multipart/form-data?','No. Multipart requires independently encoded parts and a matching boundary.'],
    ['A narrower active variable can override a broader default.','Collection: pageSize = 20\\nEnvironment: pageSize = 5\\nGET /notes?limit={{pageSize}}','With no narrower override, which limit is sent?','5 from the active environment.'],
    ['Check both response status and a meaningful field.',`pm.test("Note returned", () => {
  pm.response.to.have.status(200);
  pm.expect(pm.response.json().title).to.be.a("string");
});`,'Does HTTP 200 with an empty object pass?','No. The title assertion fails.'],
    ['Run the same request against a small table of boundary values.','limit=1 → 200\\nlimit=0 → 400\\nlimit=101 → 400','What contract does this assume?','An allowed lower bound of one and a maximum below 101. Add a test for the exact maximum.'],
    ['Pass a newly created fixture ID to the next request rather than hard-coding an existing record.','Create note → save returned ID → read ID → compare title','What should the runner do if creation fails?','Stop the dependent path instead of accidentally reading a stale ID.'],
  ],
  cicd: [
    ['Build a release candidate once and promote it only after verification.','Commit → tests → artifact → approval → production','Is a manual production decision continuous deployment?','No. A release-ready workflow with a manual gate is continuous delivery.'],
    ['A protected integration branch makes review and automated checks consistent across changes.','Feature branch → pull request → tests pass → approval → merge','Can a review alone guarantee a passing build?','No. Review and automated checks provide different evidence.'],
    ['Run independent checks concurrently, but publish only after all required stages succeed.','Install 2 min → lint 1 min and tests 4 min in parallel → build 3 min','What is the ideal elapsed time?','2 + max(1,4) + 3 = 9 minutes, excluding scheduling overhead.'],
    ['Keep release identity constant while applying environment-specific configuration.','Artifact v6 → staging → smoke checks → production','Why avoid rebuilding after staging?','A rebuild can change dependencies or output, leaving the deployed artifact unverified.'],
    ['Small exposure makes regressions easier to contain.','Canary: 5% traffic, 8% errors\\nExisting version: 95% traffic, 0.2% errors','Would you increase the rollout?','Pause, verify sample size and investigate. Return traffic to the healthy version if the guardrail is breached.'],
    ['Each platform needs a trigger, an execution environment and steps with explicit results.',`# Example steps after checkout and Node setup
- run: npm ci
- run: npm run build`,'Should the release run when the build fails?','No. Make deployment depend on successful verification and an available artifact.'],
    ['Diagnose the first failing stage, not the number of downstream skips.','Install passed → type check failed → package skipped → deploy skipped','Which log matters first?','The type-check failure. The skipped stages are consequences, not separate causes.'],
  ],
  react: [
    ['Think of your screen as a function of props and state. A click requests a new render; React compares the resulting elements with the previous ones and updates the necessary DOM nodes.',`function Counter({ initial = 0 }) {
  const [n, setN] = useState(initial);
  return <button onClick={() => setN(x => x + 1)}>{n}</button>;
}`,'Does clicking twice create two new buttons?','No. The element type and position stay the same. React can reuse the button and change its text from 0 to 1 to 2.'],
    ['Hook calls belong to a specific component instance. React stores state between calls and processes updater functions in order.',`const [count, setCount] = useState(0);
function addTwo() {
  setCount(n => n + 1);
  setCount(n => n + 1);
  console.log(count);
}`,'On the first click, what is logged and what is displayed next?','The handler logs 0 from its render. The first updater receives 0 and returns 1; the second receives 1 and returns 2. The next render displays 2.'],
    ['Keys identify children over time. An input’s draft belongs to the child instance, not the row position.',`rows.map(row => <Editor key={row.id} row={row} />)`,'Insert a new first row. Why avoid key={index}?','Position keys can reuse the old first editor for the new row and display the wrong draft.'],
    ['Store facts once and derive other views from them. Updating the selected entity should also update the detail view.',`const selected = useSelector(s => s.users.byId[s.selectedId]);`,'Why not store another copy of the selected user?','A copied record can become stale when the canonical record changes.'],
    ['A code-split route loads its bundle only when requested. Suspense handles waiting; a separate boundary handles rejection.',`const Chart = lazy(() => import("./Chart"));
<Suspense fallback={<p>Loading…</p>}><Chart /></Suspense>`,'What if the chunk cannot be downloaded?','A rejected import is an error. Provide an error boundary and a recovery option.'],
    ['First measure which part of an interaction is slow. A cached calculation can avoid repeated filtering without reducing the number of DOM nodes.',`const shown = useMemo(() => rows.filter(matches), [rows, matches]);`,'What if matches is recreated on every render?','The changed dependency invalidates the cache. Move the predicate inside the calculation or stabilize its true inputs.'],
    ['Keep the form value controlled and validate before submitting. The server must validate again.',`<input value={name} onChange={e => setName(e.target.value)} />
<button disabled={!name.trim()}>Save</button>`,'Should three spaces enable Save?','No. trim produces an empty string. The button is a usability aid, not a security boundary.'],
    ['Test what the user sees after the interaction rather than internal component fields.',`await user.click(screen.getByRole("button", { name: "Save" }));
expect(await screen.findByText("Saved")).toBeVisible();`,'Why use findByText here?','The confirmation may arrive after the async save finishes. The query waits for it within a timeout.'],
    ['Explain each result through the snapshot and update queue, then show a correction.',`setCount(count + 1);
setCount(count + 1);`,'Starting at 4, predict the result.','Both replacements contain 5. Use two functional increments to reach 6.'],
  ],
  'micro-frontends': [
    ['Choose boundaries around stable business responsibilities, not arbitrary widgets.','Shell: navigation and layout\\nCatalog: browsing\\nCheckout: order submission','Should every button have its own deployment?','No. The coordination and loading overhead is rarely justified for a small UI primitive.'],
    ['The host owns integration. The remote owns its internal implementation and offers a public entry.','/orders → shell route → orders remote → OrderList','What must remain stable during a remote upgrade?','The exposed entry, supported inputs and navigation contract used by existing hosts.'],
    ['A container publishes a named module. The host imports the public name rather than referencing private paths.',`// Remote configuration
exposes: { "./Cart": "./src/Cart" }
// Host with the shop remote configured
const Cart = lazy(() => import("shop/Cart"));`,'Can the remote reorganize its folders?','Yes, as long as the exposed name and contract stay compatible.'],
    ['Use small explicit messages across ownership boundaries. A consumer can request fresh data by ID.',`window.dispatchEvent(new CustomEvent("cart:changed", {
  detail: { version: 1, cartId: 42 }
}));`,'Why avoid sending the entire store?','It couples consumers to private data structures and exposes unrelated information.'],
    ['Split the router at an agreed prefix and keep the shell mounted while nested pages change.','Shell: /account/*\\nRemote: profile, preferences\\nFull path: /account/profile','Who handles a missing profile subroute?','The account remote can show its own fallback while the shell retains navigation.'],
    ['Separate asset delivery from component behavior when investigating a blank panel.','Entry: 200 → chunk: 404 → component never mounted','Would changing component state fix this?','No. Restore compatible chunk URLs or roll back the manifest before debugging React.'],
    ['Independent releases require explicit compatibility across time.','Shell v1 uses label\\nRemote v2 adds optional color\\nRemote v3 removes label','Which change threatens the deployed shell?','Removing label breaks the contract. Introduce a migration period before removal.'],
  ],
  node: [
    ['The JavaScript thread starts work and returns to other callbacks while the host waits for I/O.',`console.log("A");
setTimeout(() => console.log("B"), 0);
console.log("C");`,'Can the timer interrupt the current script?','No. The output is A, C, B.'],
    ['Choose a built-in module for each responsibility rather than reimplementing paths or file access.',`import { readFile } from "node:fs/promises";
const text = await readFile(new URL("./demo.txt", import.meta.url), "utf8");`,'What does omitting utf8 change?','The promise resolves to a Buffer rather than a decoded string.'],
    ['Module format and installed dependencies determine what code can be loaded.','package.json: { "type": "module" }\\nmath.js: export const double = n => n * 2;\\napp.js: import { double } from "./math.js";','What does double(3) return?','6. The named import must match the exported binding.'],
    ['Start independent operations together but keep a result dependency explicit.',`const user = await readUser(id);
const [orders, alerts] = await Promise.all([
  readOrders(user.id), readAlerts(user.id)
]);`,'What if readUser rejects?','Neither downstream call starts. The surrounding caller must handle the rejection.'],
    ['The router matches method and path before the handler interprets inputs.',`app.get("/orders/:id", (req, res) => {
  res.json({ id: req.params.id, view: req.query.view });
});`,'Predict GET /orders/7?view=summary.','The JSON contains id "7" and view "summary". The path parameter is a string.'],
    ['Keep transport logic separate from the business rule and persistent storage.',`Route → controller parses ID → service checks access
→ repository loads order → controller returns DTO`,'Where should a rule shared by HTTP and a background job live?','In the service so both callers enforce the same domain behavior.'],
    ['Streaming connects a producer to a consumer and avoids buffering the complete file.',`import { pipeline } from "node:stream/promises";
await pipeline(sourceStream, destinationStream);`,'What if the destination slows down?','Backpressure limits reading. A failed pipeline rejects and must be handled.'],
    ['Validate the request and bind input as data rather than building a SQL statement from strings.',`if (!Number.isSafeInteger(id) || id < 1) throw new RangeError("Invalid ID");
const [rows] = await db.execute("SELECT title FROM notes WHERE id = ?", [id]);`,'Is validating the ID enough to grant access?','No. The service must independently verify ownership or permissions.'],
    ['Exercise the request with a controlled application and assert both status and content.',`const r = await request(app).get("/health").expect(200);
expect(r.body.status).toBe("ok");`,'Would a 200 with a broken status field pass?','The status check passes but the body assertion fails.'],
    ['A long synchronous callback delays all other work sharing that JavaScript thread.','Request A: CPU work for 300 ms\\nRequest B: ready 20 ms later','How much time can B spend waiting for A?','About 280 ms before its own processing even starts. Consider a worker for sustained CPU work.'],
  ],
  rest: [
    ['The resource identity stays stable while the representation can change.','GET /orders/42\\nAccept: application/json\\n→ 200 {"id":42,"state":"paid"}','Which part identifies the order?','The URI identifies the resource; Accept requests a representation format.'],
    ['The method expresses intent and headers describe the body.','PATCH /orders/42\\nContent-Type: application/merge-patch+json\\n\\n{"status":"sent"}','What should happen to omitted fields under merge patch?','Existing omitted fields remain unchanged. A null value has separate removal semantics.'],
    ['Document both the page order and how to continue it.','GET /notes?limit=2&sort=id\\n→ {"items":[{"id":2},{"id":5}],"next":"5"}','How could a client continue?','Supply the documented cursor for rows after ID 5, keeping the same filters and order.'],
    ['A successful identity check does not imply access to every record.','No identity → 401\\nKnown user without required permission → 403','Should a hidden button replace a permission check?','No. The server must enforce permission for each operation.'],
    ['Conditional requests can reuse a representation when its version is unchanged.','GET /notes/2 → 200, ETag: "v3"\\nGET /notes/2, If-None-Match: "v3" → 304','Where does the response body come from after 304?','The client reuses its cached representation.'],
    ['A lost response can occur after a successful write. Design repeated submissions to be safe.','Submit order A → server commits → connection times out\\nRetry with operation ID A → return prior result','Why not retry with a new ID?','The server could interpret it as a second purchase.'],
    ['Compare intended effects, not only returned status codes.','DELETE /items/9 → 204\\nDELETE /items/9 → 404','Can this still be idempotent?','Yes. In both final states the item is absent.'],
  ],
  typeorm: [
    ['Map a class to a table, then obtain the repository from an initialized data source.',`const notes = source.getRepository(Note);
const row = await notes.findOneBy({ id: 7 });`,'What happens when there is no match?','findOneBy returns null. Translate that result explicitly at the API boundary.'],
    ['Entity metadata controls column mapping independently of TypeScript annotations.',`@Entity()
class Note {
  @PrimaryGeneratedColumn() id!: number;
  @Column({ nullable: true, type: "text" }) body!: string | null;
}`,'What permits a missing body in storage?','The nullable database setting. The TypeScript union describes the corresponding application type.'],
    ['The side containing the foreign key owns a many-to-one relation.',`// On Order
@ManyToOne(() => Customer, customer => customer.orders)
customer!: Customer;`,'Where does the customer reference live?','On each order row. Multiple orders can reference one customer.'],
    ['Choose direct writes when the changed fields and criteria are already known.',`await notes.update({ id: 7 }, { title: "Review" });
const note = await notes.findOneBy({ id: 7 });`,'Why check the result?','An update can match no records. Verify affected rows or read back the result.'],
    ['A builder separates the SQL structure from the values supplied at runtime.',`await notes.createQueryBuilder("n")
  .where("n.ownerId = :id", { id: userId })
  .orderBy("n.id", "DESC").take(10).getMany();`,'Which notes are returned?','At most ten for the supplied owner, highest ID first. Authorization is still required.'],
    ['Deploy schema changes in compatible stages when older application versions are still running.','Add nullable column → backfill → update readers → enforce required value','Why not begin with a required field?','Existing rows or older writers may not supply it, causing deployment failures.'],
    ['Use the transaction-scoped manager for every write that belongs to one operation.',`await source.transaction(async manager => {
  await manager.save(order);
  await manager.save(auditEntry);
});`,'If saving the audit entry throws, should the order persist?','No. Let the exception escape so the transaction rolls both writes back.'],
    ['Query count often reveals more than a single fast query timing.','1 parent query + 50 relation queries = 51 database calls','How could you reduce this?','Use an appropriate join or batched relation query, then compare the number of returned rows and calls.'],
  ],
  sql: [
    ['A primary key identifies the row. A separate nullable field may legitimately have no value.','CREATE TABLE notes (id INT PRIMARY KEY, title VARCHAR(120) NOT NULL, score INT);','Can two notes have a missing score?','Yes. The primary key must be distinct and the title required, but score is nullable.'],
    ['Filter input rows before grouping and use HAVING to test the aggregate.',`SELECT owner_id, COUNT(*) AS n
FROM notes WHERE archived = 0
GROUP BY owner_id HAVING COUNT(*) >= 2;`,'An owner has one active and two archived notes. Does the owner appear?','No. Only one row survives WHERE.'],
    ['A left join retains customers with no orders. Count a non-null child key to avoid counting placeholder rows.',`SELECT c.id, COUNT(o.id)
FROM customers c LEFT JOIN orders o ON o.customer_id = c.id
GROUP BY c.id;`,'What count does a customer with no orders receive?','Zero. COUNT(*) would instead count the unmatched left-side row.'],
    ['Missing numeric observations usually do not belong in the denominator.','Scores: 4, NULL, 8\\nSELECT COUNT(*), COUNT(score), AVG(score) FROM results;','Predict the three results.','3, 2 and 6. Replacing NULL with zero would change the average to 4.'],
    ['Window ordering controls ranking while preserving original detail rows.',`SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS pos
FROM employees;`,'Predict ranks for 90, 90, 70.','1, 1, 2. RANK would assign 1, 1, 3.'],
    ['Keep each independently changing fact in one place.','Customers(id, name)\\nOrders(id, customer_id, total)','How many rows need editing when a customer changes their current name?','One customer row. Join it to orders for the current name. Historical invoice names may require separate snapshots.'],
    ['Related changes must succeed or fail together.','Begin transfer → debit 10 → credit 10 → commit','The credit fails after the debit. What restores the original total?','Roll back the whole transaction, including the debit.'],
    ['Index order should reflect common filters and ordering.',`CREATE INDEX ix_notes ON notes(owner_id, created_at);
SELECT id FROM notes WHERE owner_id = 4 ORDER BY created_at;`,'Is this equally effective for searches by created_at alone?','Not necessarily. The leading owner key groups entries first. Inspect the plan.'],
    ['Group by the business identifier rather than a unique row ID.',`SELECT email, COUNT(*) FROM contacts
GROUP BY email HAVING COUNT(*) > 1;`,'Why not group by the primary key?','Each primary key is unique, so no group would have multiple records.'],
    ['Always specify the grain of each joined dataset before computing totals.','One order worth 100 joins three line items.\\nSUM(order.total) after joining = 300.','How do you restore the correct total?','Aggregate items to one row per order before joining, or total orders separately. DISTINCT amounts can remove valid equal-valued orders.'],
  ],
  mysql: [
    ['The SQL layer plans an operation and the chosen storage engine implements record access.','CREATE TABLE tasks (id BIGINT PRIMARY KEY, title VARCHAR(80)) ENGINE=InnoDB;','What prevents reusing the same task identifier?','The primary key enforces uniqueness and identifies the clustered record.'],
    ['A view can publish an aggregate while keeping the underlying rows in their source table.','CREATE VIEW daily_sales AS SELECT sale_date, SUM(amount) AS total FROM sales GROUP BY sale_date;','Does this create an independent copy of every sales row?','No. A normal view stores the query definition.'],
    ['The leading columns of a tree index determine the order of adjacent entries.','Index: (team, score)\\nEntries: (A,1), (A,9), (B,2)','Are all rows ordered globally by score?','No. Scores are ordered within each team.'],
    ['Concurrent writers may have to wait for the same index record.','A locks row 1 → B locks row 2 → A needs 2 → B needs 1','What breaks the cycle?','The engine aborts a victim. Acquire rows in consistent order and handle retries safely.'],
    ['Use a plan to verify whether a selective lookup can avoid scanning a large table.','EXPLAIN SELECT id FROM orders WHERE customer_id = 12;','Which plan fields would you inspect first?','The selected key, access type and estimated rows, then compare actual timing in a safe environment.'],
    ['A replica can answer before a new write has propagated.','Primary commits order 42 → replica still has orders through 41','Where should an immediate order confirmation read?','Use the primary or a read strategy guaranteeing the new write is visible.'],
  ],
  mongodb: [
    ['Represent a bounded object that is usually read as a unit.',`{ name: "Mira", preferences: { theme: "dark" } }`,'Which path selects the theme?','preferences.theme. An embedded preference can be retrieved with its owner.'],
    ['Separate filtering and projection to reduce returned data.',`db.orders.find({ paid: true }, { total: 1, _id: 0 })`,'Will the response include paid?','No. It filters documents but is not selected for output.'],
    ['Use one element condition when two criteria must match the same item.',`db.orders.find({ items: { $elemMatch: { sku: "A", qty: { $gte: 2 } } } })`,'Would A with quantity one and B with quantity three match?','No single array element satisfies both requirements.'],
    ['Filter before aggregating so unpaid orders never contribute.',`db.orders.aggregate([
  { $match: { paid: true } },
  { $group: { _id: "$city", total: { $sum: "$amount" } } }
])`,'Two paid orders of 4 and 6 share a city. What total is returned?','10 for that group.'],
    ['Bounded data can fit inside its parent. Independently growing histories often need separate records.','User: { id, preferences }\\nEvent: { userId, time, action }','Why avoid one unbounded events array on the user?','It grows with every event and eventually creates inefficient writes or document size problems.'],
    ['Use an index matching a common filter and sort pattern.',`db.events.createIndex({ userId: 1, time: -1 })`,'Which access pattern benefits most?','Retrieving one user’s newest events first.'],
    ['A model applies a schema and exposes document operations.',`const Task = mongoose.model("Task", new Schema({
  title: { type: String, required: true }
}));`,'What happens when validating a new empty task?','The required title rule produces a validation error.'],
    ['Choose document boundaries by how data changes, not just how it looks in one screen.','Order contains shipping address snapshot and customerId.','Should a customer changing address rewrite old orders?','Usually not. An embedded shipping snapshot preserves the historical destination.'],
  ],
  javascript: [
    ['An engine evaluates expressions using the types of the values it actually receives. Browser inputs often look numeric but return strings. Work out the type after each operation before predicting the next one.', '', 'A form returns "5". Predict "5" + 1, Number("5") + 1 and Boolean("0").', 'The first result is "51" because + concatenates. Explicit conversion gives 6. The nonempty string "0" is truthy, unlike the number 0.'],
    ['Name lookup starts in the current lexical environment and moves outward. A declaration in the nearest block hides an outer binding even before the new value has been initialized.', '', 'Predict: const n = 1; { console.log(n); let n = 2; }','ReferenceError. The inner binding already exists but is in its temporal dead zone. Removing the inner declaration would print 1.'],
    ['A function definition creates a callable value. A call supplies arguments and creates local bindings. The return value becomes the value of the call expression.', '', 'What does [2, 3].map(x => { x * 2 }) produce?','Two undefined entries. The braces start a block; add return or use an expression body.'],
    ['A function can retain access to an enclosing binding after its creator returns. Keep this separate from how a regular function receives this at the call site.', '', 'Two counters from separate factory calls both start at zero. Increment the first twice. What does the second read?','Zero, if each invocation declared its own local counter. A shared outer variable would instead read two.'],
    ['Drawing each object once helps explain mutation. Two arrows point to the same nested object after a shallow copy. Changing that object is visible along both paths.', '', 'After const a = {x:[1]}, b = {...a}; b.x.push(2), predict a.x.length.','It is 2. Copy the array too, with { ...a, x: [...a.x] }, to isolate this edit.'],
    ['The host handles waiting while JavaScript runs the current job. In a browser, ready promise reactions run at the microtask checkpoint before another timer task. A delay of zero is not an interruption.', '', 'Schedule a zero-delay timer, then a resolved promise callback, then log immediately. Which runs first?','The immediate log, then the promise reaction, then the timer, assuming all three were scheduled in one task.'],
    ['Events have an origin and a path through the document. Inspect target to identify the origin and currentTarget to find the node whose listener is executing.', '', 'A button contains an icon. What happens when a delegated listener checks only event.target.tagName for BUTTON?','Clicking the icon can fail the test. Find the closest matching button and verify it belongs to the container.'],
    ['Reproduce the smallest failing case. Compare expected and actual values at each boundary. Break at the first divergence rather than compensating for a bad result in the UI.', '', 'A request returns HTTP 200 but the list is blank. Which two values would you compare?','Compare the response shape with the array passed to rendering, then inspect mapping and filters. A successful transport does not prove correct application data.'],
    ['Distinguish a binding from the object it points to. Identity, lifetime and access rules often explain surprising behavior better than comparing printed values.', '', 'Does new Set([{}, {}]).size equal 1 or 2?', 'Two. Each literal creates a separate identity even though both objects have the same visible contents.'],
    ['Measure with representative inputs, isolate the expensive step and repeat under the same conditions. Count both operations and retained data; improving one can make the other worse.', '', 'How many comparisons can a full scan of 1,000 rows for each of 100 queries require?','Up to 100,000. Repeated exact lookups may justify the extra memory and initial cost of an index.'],
    ['Read compact syntax by expanding it into smaller operations. Becoming comfortable with the longer form makes it easier to see when short syntax changes behavior.', '', 'Predict const { n = 5 } = { n: null }. What does n ?? 7 give?', 'The binding stays null because destructuring defaults apply only to undefined. The nullish fallback then returns 7.'],
    ['The engine executes JavaScript. The browser also manages tasks, rendering and user input. Delayed callbacks do not move expensive synchronous work off the main thread.', '', 'Why can a timer be late while a large array is being sorted?', 'The current synchronous job must finish. A worker or smaller chunks can reduce UI delays.'],
    ['Start with the input and output contract, identify what stays true at each iteration, then test a minimal case, duplicates and an edge case before comparing costs.', '', 'Trace the example by hand. Which input assumptions could break your solution?', 'Check the empty case, repeated values, type assumptions and whether the original input changes. State the expected result for each before running it.'],
    ['Write a timeline of user actions, work started and callbacks completed. A reliable fix accounts for ownership and cleanup, not only the most common ordering.', '', 'How would you make an intermittent UI failure reproducible?', 'Control event order, network delay or component lifetime. Run the same sequence before and after the change and compare the visible result.'],
    ['Give a prediction, explain the rule, then show a counterexample. Interviews often change one assumption to distinguish understanding from memorization.', '', 'How would you explain the example without running it?', 'Identify the inputs and execution order, trace the changed values, then change one input and justify the new result.'],
  ],
}

const jsFlows = [
  ['Source text','Parse & execute','Value or effect'], ['Local binding','Enclosing scopes','Global scope'],
  ['Arguments','Function body','Return value'], ['Factory invocation','Captured binding','Later callback'],
  ['Original object','Shallow copy','Shared nested value'], ['Current task','Drain microtasks','Next task'],
  ['Capture','Event target','Bubble'], ['Symptom','First wrong value','Regression check'],
  ['Binding','Object identity','Observable behavior'], ['Profile','Change one variable','Measure again'],
  ['Expression','Evaluation rules','Result'], ['Browser host','Engine execution','Render opportunity'],
  ['Test input','Trace algorithm','Check output'], ['Trigger','State transition','Visible result'], ['Predict','Explain','Test edge case'],
]

const foundations: Case[] = [
  ['Imagine clicking Save in a React form. The browser dispatches a click and the engine runs your handler on the call stack. When you schedule a timer, the browser tracks the wait outside that stack. The callback becomes eligible to run later, after the current task and its queued microtasks finish. That is why a zero delay still does not mean “run now”.','', 'Insert queueMicrotask(() => console.log("checked")) after scheduling the timer. Predict all four messages.', 'click → render → checked → saved. The first two are synchronous. The microtask runs before the later timer task. The word “render” here is a log label, not a guarantee that pixels have been painted.'],
  ['V8 first turns source into a representation it can execute. Ignition interprets bytecode while V8 collects information about values. Frequently executed paths may be compiled further. The surrounding product still supplies its own APIs. Chrome supplies document and Node supplies process.','','If both platforms use V8, why can document.querySelector fail in Node?','The DOM belongs to the browser host. Sharing the engine does not mean sharing every platform API.'],
  ['Translation and execution can alternate. Interpreting bytecode lets a function start before spending time on expensive optimization. If the same code runs repeatedly, compiling a specialized version may pay off.','','Does calling a function a thousand times prove that it was optimized?','No. The tier is an engine decision. Inspect a profile instead of assuming a fixed optimization threshold.'],
  ['Think of a binding as a name pointing at a value. Reassigning moves that pointer; mutating a property changes the object. A block limits where a lexical name can be used, independently of whether the value can change.','','Would const items = []; items.push(1) fail? What about items = [1]?','push modifies the same array, which is allowed. Assigning a different array to the const binding throws a TypeError.'],
  ['Passing an object to a function copies the reference value. Mutating that object affects the caller, but assigning a different object to the parameter does not replace the caller’s variable.','','A function receives a row, sets row.n = 2 and then assigns row = {n:3}. What does the caller see?','The original object has n equal to 2. The last assignment only redirects the local parameter.'],
  ['A numeric HTML input commonly supplies a string through value. Once that value crosses into a calculation, the same operator can behave differently. Normalize and validate data where it enters your application.','','What happens if a variable holding 5 is later assigned "5" and then added to 1?','It produces "51". The variable was not permanently restricted to numbers.'],
  cases.javascript![0]!,
  ['Strict equality compares without converting types. Loose equality has specific conversion rules, not a general comparison of truthiness. For example, false can be converted to zero while a numeric string can be converted to a number.','','Predict "0" == false and Boolean("0").','Both are true for different reasons. Loose equality compares numeric zeros. Boolean conversion sees a nonempty string.'],
  ['Logical operators return operands rather than always returning booleans. In JSX, count && <List /> can therefore produce the number 0 instead of hiding the list.','','How can you hide a list when its length is zero?','Use items.length > 0 && <List />. The left operand is now a boolean and React omits false.'],
  ['A missing value and an intentional empty value may mean different things to an API. Agree on the update contract before serializing a form.','','In a JSON merge patch, how could you distinguish leaving a field unchanged from removing it?','Omit the field to leave it alone. Send null to request removal under JSON Merge Patch semantics. Other APIs may define different behavior.'],
  ['typeof classifies a value broadly; it does not prove that the number is usable or that an object has a particular shape. Validate the property your operation actually needs.','','Is typeof Number("five") === "number" enough to accept a price?','No. The result is NaN. Check Number.isFinite and validate the permitted range, while rejecting empty input separately.'],
  ['Operator precedence determines grouping before values are evaluated. Short-circuiting then determines whether some operands are evaluated at all.','','Predict true || false && expensive(). Does expensive run?','The expression groups as true || (false && expensive()). The left side of OR already decides the result, so the function does not run.'],
  ['A template literal produces a string when its expression runs. React recomputes strings inside the component on later renders, but an existing string is not a live subscription.','','Build a label with a count of 1, increment the count and log the existing label. Does it change?','No. Construct the string again to use the new count.'],
  ['Optional access protects a particular nullable boundary. A continuous optional chain can return undefined, after which ?? supplies a default. It does not turn arbitrary invalid values into valid ones.','','What does ({ user: { score: 0 } }).user?.score ?? 10 produce?','Zero. The fallback applies only to null or undefined.'],
]

const hookCases: Case[] = [
  cases.react![1]!,
  ['A subscription must match the committed room. When roomId changes, React first cleans up the old subscription, then sets up the new one.',`useEffect(() => {
  const room = connect(roomId);
  return () => room.disconnect();
}, [roomId]);`,'What happens when switching from A to B?','Disconnect A, connect B, then disconnect B when the component leaves. Development checks may run an extra setup and cleanup.'],
  ['Context is resolved by walking up the rendered tree, not by finding where a component was defined.',`const theme = useContext(ThemeContext);
return <button className={theme}>Save</button>;`,'An outer provider says light and the nearest one says dark. Which wins?','The nearest matching provider supplies dark.'],
  ['The ref object stays stable across renders. React assigns a DOM node to current after commit and clears it on removal.',`const input = useRef(null);
return <><input ref={input} />
  <button onClick={() => input.current?.focus()}>Focus</button></>;`,'Does focusing the input require a state update?','No. This is an imperative browser operation rather than a change to rendered data.'],
  ['A memoized calculation must include every reactive input it reads.',`const visible = useMemo(
  () => rows.filter(r => r.name.includes(query)),
  [rows, query]
);`,'What happens when only query changes?','The calculation runs again. Omitting query could leave stale results.'],
  ['Stable function identity matters when a consumer compares references, for example a memoized child.',`const select = useCallback(id => setSelected(id), []);`,'Does useCallback cache the result of selecting a row?','No. It caches a function reference. Calling it still executes the body.'],
  ['A reducer maps a previous state and an action to a next state without external side effects.',`function reducer(n, action) {
  return action.type === "inc" ? n + 1 : n;
}
const [n, dispatch] = useReducer(reducer, 0);`,'Two inc actions arrive. What value results?','2. Each action is applied to the previous result.'],
  ['Extract reusable behavior while keeping the rendered controls independent.',`function useToggle() {
  const [open, setOpen] = useState(false);
  return [open, () => setOpen(x => !x)];
}`,'If two components call useToggle, does one toggle both?','No. Each call has its own state. Lift state if both controls must stay synchronized.'],
  ['Keep hook calls unconditional. Put decisions inside the effect or below the hooks instead.',`useEffect(() => {
  if (!enabled) return;
  return subscribe();
}, [enabled]);`,'Why not wrap useEffect itself in if (enabled)?','Changing enabled would change which hooks execute between renders.'],
  ['The order of calls connects each useState invocation to its own stored value.',`const [name, setName] = useState("");
const [age, setAge] = useState(0);`,'Why must both calls run before an early return?','React needs a consistent sequence to map each call to its previous state.'],
  ['Effects depend on values used in setup and cleanup. Object dependencies also change when an equal-looking object is recreated.',`useEffect(() => {
  document.title = title;
}, [title]);`,'What if the dependency array were empty?','A new title prop would not trigger synchronization after mount.'],
  ['Capture a specific resource in the closure and release that same resource.',`useEffect(() => {
  const timer = setInterval(refresh, 5000);
  return () => clearInterval(timer);
}, [refresh]);`,'What happens without cleanup after five mounts?','Multiple timers may continue calling refresh, including for views no longer present.'],
  ['A scheduled callback closes over its render. A functional state update can instead use the latest queued value.',`setTimeout(() => setCount(n => n + 1), 1000);`,'If the count changes from 2 to 9 before this callback runs, what happens?','It increments the latest count to 10 rather than replacing it with 3.'],
  ['Choose a measurable bottleneck and avoid caching trivial calculations by default.',`const total = useMemo(() => sum(rows), [rows]);`,'When would this not avoid repeated calculations?','If the parent creates a new array on every render, the dependency changes every time.'],
]

export function guideFor(slug: string, i: number, j: number, title: string, flow: string[]) {
  const section = professional[slug]?.[i]
  if (section) {
    const [, explanation, context, example, practice, answer] = section.lessons[j]!
    return { title, explanation, context, example, practice, answer, flow: section.flow }
  }
  const selected = slug === 'javascript' && i === 0 ? foundations[j] : slug === 'react' && i === 1 ? hookCases[j] : undefined
  const [context, example, practice, answer] = selected ?? cases[slug]![i]!
  const explanation = slug === 'javascript' ? '' : concepts[slug]![i]![j]!
  const diagram = slug === 'javascript' && i === 0 && j === 0 ? ['Click handler runs','Microtasks drain','Timer can run']
    : slug === 'javascript' ? jsFlows[i]! : flow
  return { title, explanation, context, example, practice, answer, flow: diagram }
}

export function validateContent() {
  for (const track of Object.values(tracks)) {
    if (professional[track.slug]) continue
    if (cases[track.slug]?.length !== track.modules.length) throw Error(`Missing case: ${track.slug}`)
    if (track.slug === 'javascript') continue
    track.modules.forEach((m,i) => {
      const entries = concepts[track.slug]?.[i]
      if (entries?.length !== m.topics.length || entries.some(text => !text.trim())) {
        throw Error(`${track.slug} ${m.title}: ${entries?.length} explanations for ${m.topics.length} topics`)
      }
    })
  }
}
validateContent()
