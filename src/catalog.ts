import syllabus from './syllabus.json' with { type: 'json' }
import { modules as javascript } from './javascript.ts'
import { professional } from './professional.ts'

type Unit = { title: string; topics: string[]; day?: number; hint?: string }
type Track = { slug: string; base: number; modules: Unit[]; reference: string; flow: string[] }
export const { steps, projects, goals } = syllabus
const tracks: Record<string, Track> = {
  JavaScript: { slug: 'javascript', base: 0, modules: javascript, reference: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript', flow: ['Source code','Engine','Host environment'] },
}

// Each track owns a fixed range of database IDs. Existing JavaScript IDs stay 1–15.
function add(name: keyof typeof syllabus.tracks, slug: string, base: number, reference: string, flow: string[]) {
  tracks[name] = { slug, base, reference, flow, modules: syllabus.tracks[name] }
}
add('React.js','react',100,'https://react.dev/learn/render-and-commit',['State change','Render components','Commit DOM changes'])
add('Micro-frontends','micro-frontends',200,'https://webpack.js.org/concepts/module-federation/',['Application shell','Load remote entry','Mount feature'])
add('Node.js','node',300,'https://nodejs.org/api/',['Request','Event loop & I/O','Response'])
add('REST APIs','rest',400,'https://developer.mozilla.org/en-US/docs/Web/HTTP',['Client request','Resource handler','HTTP response'])
add('TypeORM','typeorm',500,'https://typeorm.io/docs/getting-started/',['Entity','Repository','SQL database'])
add('SQL','sql',600,'https://www.postgresql.org/docs/current/tutorial.html',['Read rows','Filter or group','Return columns'])
add('MySQL','mysql',700,'https://dev.mysql.com/doc/refman/8.4/en/',['SQL statement','Optimizer','InnoDB storage'])
add('MongoDB','mongodb',800,'https://www.mongodb.com/docs/manual/',['Query filter','Collection & indexes','Matching documents'])
add('AWS','aws',900,'https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html',['Client','Compute service','Managed storage'])
add('Microsoft Fabric','fabric',1000,'https://learn.microsoft.com/en-us/fabric/fundamentals/microsoft-fabric-overview',['Data Factory','OneLake','Power BI'])
add('Fabric SQL','fabric-sql',1100,'https://learn.microsoft.com/en-us/fabric/data-warehouse/data-warehousing',['T-SQL query','SQL endpoint','Delta tables'])
add('OneLake','onelake',1200,'https://learn.microsoft.com/en-us/fabric/onelake/onelake-overview',['Workspace','Lakehouse','Files & tables'])
add('Power BI','power-bi',1300,'https://learn.microsoft.com/en-us/power-bi/fundamentals/power-bi-overview',['Power Query','Semantic model','Report visuals'])
add('Git','git',1400,'https://git-scm.com/book/en/v2',['Working tree','Staging area','Commit history'])
add('Docker','docker',1500,'https://docs.docker.com/get-started/',['Dockerfile','Image','Running container'])
add('Postman','postman',1600,'https://learning.postman.com/docs/getting-started/quick-start/',['Request','API response','Assertions'])
add('CI/CD','cicd',1700,'https://docs.github.com/en/actions/get-started/understand-github-actions',['Commit','Build & verify','Release artifact'])
add('API integration','integration',1800,'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch',['UI interaction','API client','Data or error state'])
add('Debugging','debugging',1900,'https://developer.chrome.com/docs/devtools/javascript/',['Reproduce','Isolate cause','Verify fix'])
add('Data structures','structures',2000,'https://opendatastructures.org/',['Input constraints','Choose representation','Measure operations'])
add('System design','design',2100,'https://learn.microsoft.com/en-us/azure/architecture/guide/',['Requirements','Architecture','Failure analysis'])
add('AI/LLM integration','ai',2200,'https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview',['Input & context','Model inference','Validate output'])

function addProfessional(name: string, slug: string, base: number, reference: string) {
  const sections = professional[slug]!
  const modules = sections.map(({ title, lessons }) => ({ title, topics: lessons.map(([topic]) => topic) }))
  tracks[name] = { slug, base, reference, modules, flow: sections[0]!.flow }
}
addProfessional('Communication', 'communication', 2300, 'https://developers.google.com/tech-writing/one/clear-sentences')
addProfessional('Customer interaction', 'customer-interaction', 2400, 'https://www.gov.uk/service-manual/user-research/using-in-depth-interviews')
addProfessional('Problem-solving', 'problem-solving', 2500, 'https://sre.google/sre-book/effective-troubleshooting/')

export { tracks }
export const units = new Map(Object.values(tracks).flatMap(t => t.modules.map((m,i) => [t.base+i+1,m] as const)))
