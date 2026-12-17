"""Import the supplied, checksum-pinned conversation without inventing missing answers.
Run with --apply to create files; reruns never overwrite authored files.
"""
from pathlib import Path
import hashlib, json, re, sys, html
ROOT=Path(__file__).resolve().parents[2]
SOURCE=ROOT/'docs/sources/java-learning-material.txt'
RAW=SOURCE.read_bytes()
EXPECTED='7cb2f75a8fe76223113b46743a1e4deef5e045fb64a18b8eb5bc277374da8374'
assert hashlib.sha256(RAW).hexdigest()==EXPECTED,'Source changed; review a new import separately.'
LINES=RAW.decode('utf-8').splitlines()
COURSE=ROOT/'server/content/courses/java'
MANIFEST=ROOT/'docs/sources/java-material-import.json'
modules={}
for p in COURSE.rglob('module.json'):
 m=json.loads(p.read_text(encoding='utf-8'));part=json.loads((p.parent.parent/'part.json').read_text(encoding='utf-8'))
 modules[(part['order'],m['order'])]=(p,m)
def norm(s):
 s=re.sub(r'\s*[—–-]\s*LC\s*\d+\.?','',s,flags=re.I)
 return re.sub('[^a-z0-9]','',s.lower())
def slug(s):return re.sub('[^a-z0-9]+','-',s.lower()).strip('-')[:75] or 'section'
def lc(s):
 m=re.search(r'\b(?:LC|LeetCode)\s*(\d+)',s,re.I);return int(m[1]) if m else None
outlines={};lessons={};refs=[]
def outline_range(part,start,end):
 current=None;group=None
 for i in range(start-1,end):
  text=LINES[i];m=re.match(r'Module (\d+):',text)
  if m:current=(part,int(m[1]));outlines.setdefault(current,[]);group=None
  elif current and text.startswith('• '):outlines[current].append(dict(title=text[2:],line=i+1,group=group))
  elif current and text in ['Easy','Medium','Hard','1D Dynamic Programming','2D and Grid DP','Subsequence and Knapsack DP','String DP','Advanced DP']:group=text
for args in [(1,1538,1607),(2,4784,4885),(2,8411,8466),(2,11294,11528),(3,17627,17667),(4,17668,17694)]:outline_range(*args)
# Detailed MODULE blocks are explicitly delimited in the source.
for part,start,end in [(1,1618,4713),(2,4899,8310),(2,8476,11159),(2,11549,17522)]:
 heads=[i for i in range(start-1,end) if re.match(r'^MODULE \d+\s',LINES[i])]
 for j,a in enumerate(heads):
  b=heads[j+1] if j+1<len(heads) else end
  number=int(re.match(r'MODULE (\d+)',LINES[a])[1]);key=(part,number)
  sections=[]
  for i in range(a+1,b):
   m=re.match(rf'^{number}\.\d+(?:[–-]{number}\.\d+)?\s+(.+)$',LINES[i])
   if m:sections.append((i,m[1],'lesson'))
   elif re.match(rf'^Module {number}\s+[—–]',LINES[i]):sections.append((i,LINES[i],'reference'))
  if not sections:continue
  if sections[0][0]>a:refs.append((key,'Module introduction',a+1,sections[0][0]))
  for k,(i,title,role) in enumerate(sections):
   stop=sections[k+1][0] if k+1<len(sections) else b
   record=dict(title=title,start=i+1,end=stop,role=role)
   if role=='lesson':lessons.setdefault(key,[]).append(record)
   else:refs.append((key,title,i+1,stop))
# Exception Handling starts mid-topic; retain its opening as an owner draft, not a fabricated chapter.
refs.append(((1,8),'Exception examples (partial supplied excerpt)',1,26))
starts=[];expected=3
for i in range(26,1537):
 m=re.match(r'^(\d+)\.\s+(.+)$',LINES[i])
 if m and int(m[1])==expected:
  starts.append((i,m[2]));expected+=1
for k,(i,title) in enumerate(starts):
 stop=starts[k+1][0] if k+1<len(starts) else 1537
 if int(re.match(r'(\d+)',LINES[i])[1])>=11:refs.append(((1,8),title,i+1,stop))
 else:lessons.setdefault((1,8),[]).append(dict(title=title,start=i+1,end=stop,role='lesson'))
# The exception interview section contains forty actual supplied Q&A pairs.
questions=[]
for i in range(1312,1475):
 m=re.match(r'^(\d+)\. (.+)$',LINES[i])
 if m and int(m[1])==len(questions)+1:questions.append((i,m[2]))
for index,(i,title) in enumerate(questions):
 end=questions[index+1][0] if index+1<len(questions) else 1475
 lessons.setdefault((1,8),[]).append(dict(title=title,start=i+1,end=end,role='lesson'))
# Detailed Parts 3-5: only the sequential top-level numbered headings, never inner numbered steps.
for part,start,end in [(3,17769,18686),(4,18689,19337),(5,19340,20069)]:
 heads=[i for i in range(start-1,end) if re.match(r'^Module \d+:',LINES[i])]
 for j,a in enumerate(heads):
  b=heads[j+1] if j+1<len(heads) else end;number=int(re.match(r'Module (\d+)',LINES[a])[1]);key=(part,number)
  primary={
   1:['DBMS fundamentals','Database keys','Normalization','SQL joins','Transactions and ACID','Indexing','Database concurrency'],
   2:['CRUD operations','Joins','Subqueries','Aggregate functions','Common Table Expressions (CTEs)','Window functions'],
   3:['Processes','Threads','CPU scheduling','Deadlock','Paging','Virtual memory'],
   4:['OSI model','TCP/IP model','HTTP and HTTPS','DNS','TCP and UDP'],
   5:['SDLC','Agile','Scrum','Software testing','Software design principles'],
   6:['Scalability','Caching','Load balancing','Database design','Additional system design topics'],
   7:['SOLID principles','Design patterns','UML diagrams','Object-oriented design practice'],
   8:['Quantitative aptitude','Logical reasoning','Verbal ability'],
  }
  expected_titles=[e['title'] for e in outlines.get(key,[])] if part in [3,4] else primary[number]
  sections=[]
  for i in range(a+1,b):
   m=re.match(r'^(\d+)\. (.+)$',LINES[i])
   if m and norm(m[2]) in [norm(t) for t in expected_titles]:sections.append((i,m[2]))
  if sections and sections[0][0]>a:refs.append((key,'Module introduction',a+1,sections[0][0]))
  for k,(i,title) in enumerate(sections):
   stop=sections[k+1][0] if k+1<len(sections) else b
   lessons.setdefault(key,[]).append(dict(title=title,start=i+1,end=stop,role='lesson'))
# Company questions are representative practice prompts, not supplied solutions.
heads=[i for i in range(20073,20260) if re.match(r'^Module \d+:',LINES[i])]
for j,a in enumerate(heads):
 b=heads[j+1] if j+1<len(heads) else 20260;number=int(re.match(r'Module (\d+)',LINES[a])[1]);key=(6,number)
 refs.append((key,'Company practice focus and supplied question list',a+1,b))
 for i in range(a+1,b):
  text=LINES[i];title=None
  m=re.match(r'^\d+(?:\.|\t)\s*(.+)$',text)
  if m:title=m[1]
  elif '\t' in text:
   cells=text.split('\t')
   if len(cells)==2 and cells[1].isdigit():title=f'{cells[0]} — LC {cells[1]}'
  if title:outlines.setdefault(key,[]).append(dict(title=title,line=i+1,group='Representative practice'))
# SQL placement problems have prompts but no per-problem answers.
for i in range(19566,19586):
 cells=LINES[i].split('\t')
 if len(cells)==2 and cells[1].isdigit():outlines.setdefault((5,2),[]).append(dict(title=f'{cells[0]} — LC {cells[1]}',line=i+1,group='SQL placement practice'))
# Separate the supplied 40 unanswered exception practice prompts.
practice_group='Practice Programming Questions'
for i in range(1250,1296):
 if LINES[i].startswith('Level '):practice_group=LINES[i]
 m=re.match(r'^\d+\t(.+)$',LINES[i])
 if m:outlines.setdefault((1,8),[]).append(dict(title=m[1],line=i+1,group=practice_group))
# Revision, priority and practice-target material is reference content, never 950 generated topics.
for key,title,start,end in [((1,9),'Core Java modules 9-12 source outline',1538,1617),((1,12),'Combined Core Java preparation reference',4714,4783),((2,1),'DSA modules 1-6 source outline',4784,4898),((2,6),'DSA modules 1-6 revision reference',8311,8410),((2,7),'DSA modules 7-10 source outline',8411,8475),((2,10),'DSA modules 7-10 revision reference',11160,11293),((2,11),'DSA modules 11-23 source outline',11294,11548),((2,23),'Advanced DSA revision reference',17523,17626),((3,1),'Parts 3-6 syllabus and recommended practice targets',17627,17768),((6,14),'Company preparation priority',20261,20277),((2,1),'Recommended practice targets (reference only)',20278,20297),((2,1),'How to Practise Every DSA Question',20298,20405),((6,14),'Final preparation checklist and learning order',20406,20490)]:refs.append((key,title,start,end))

def format_text(start,end):
 """Keep every supplied line; add fences/tables/headings without inventing prose."""
 lines=LINES[start-1:end];result=[];i=0
 code_start=re.compile(r'^(?:import |package |(?:public |private |protected |static |final |abstract |synchronized )*(?:class |interface |enum |record |sealed |void |int\b|long\b|boolean\b|double\b|String\b|char\b|List<|Map<|Set<|TreeNode\b|Node\b|[A-Z]\w*<)|(?:try|catch|finally|if|for|while|switch)\s*\(|try\s*\{|System\.|throw |return |//|@\w|[a-zA-Z_]\w*\.[a-zA-Z_]\w*\(|[a-zA-Z_]\w*(?:\[[^\]]*\])?\s*=)')
 while i<len(lines):
  line=lines[i];s=line.strip()
  if '\t' in line:
   table=[]
   while i<len(lines) and '\t' in lines[i]:table.append(lines[i].split('\t'));i+=1
   cols=max(map(len,table))
   def row(cells):return '| '+' | '.join(html.escape(c).replace('|','&#124;') for c in cells+['']*(cols-len(cells)))+' |'
   result+=['',row(table[0]),'| '+' | '.join(['---']*cols)+' |']+[row(c) for c in table[1:]]+[''];continue
  if s.startswith('\\['):
   chunk=[line];i+=1
   while i<len(lines):
    chunk.append(lines[i]);i+=1
    if chunk[-1].strip()=='\\]':break
   result+=['','```text',*chunk,'```',''];continue
  if s and (code_start.match(s) and (s.endswith((';','{','(')) or s.startswith(('//','@','import ','package ')))):
   chunk=[];balance=0
   while i<len(lines):
    c=lines[i];t=c.strip()
    if chunk and balance<=0 and t and not (code_start.match(t) or t.startswith(('}',')','else ','catch ','finally','//')) or (c.startswith(' ') and (t.endswith((';',',','{','(')) or t.startswith(('.','"'))))):break
    chunk.append(c);balance+=c.count('{')-c.count('}');i+=1
   result+=['','```java',*chunk,'```',''];continue
  if re.match(r'^(?:SELECT|INSERT INTO|UPDATE |DELETE FROM|CREATE |WITH |ALTER |DROP )',s):
   chunk=[line];i+=1
   while i<len(lines) and not chunk[-1].rstrip().endswith(';'):chunk.append(lines[i]);i+=1
   result+=['','```sql',*chunk,'```',''];continue
  if re.match(r'^\d+(?:\.\d+)?(?:[–-]\d+\.\d+)?\.?(?:\s+)',s):result+=['','### '+html.escape(s),'']
  elif s.startswith('• '):result.append('- '+html.escape(s[2:]))
  elif s.startswith('[ ] '):result.append('- [ ] '+html.escape(s[4:]))
  elif s and len(s)<85 and (s.endswith(':') or s in ['Syntax','Example','Output','Explanation','Dry run','Time complexity','Space complexity','How it works','Features','Interview questions','Best practices']):result+=['','### '+html.escape(s),'']
  else:result.append(html.escape(line))
  i+=1
 return '\n'.join(result).strip()+'\n'

records=[];files={};used=set()
def add(key,title,order,start=None,end=None,role='lesson',group=None,sourceHeading=None,partial=False):
 p,module=modules[key];identity=f"{module['id']}:{role}:{title}";digest=hashlib.sha256(identity.encode()).hexdigest()[:10]
 id=module['id'][:55]+'-'+slug(title)[:45]+'-'+digest
 if id in used:return
 used.add(id);body=format_text(start,end) if start else ''
 status='draft' if partial else 'published' if body.strip() else 'pending'
 metadata=dict(schemaVersion=1,id=id,slug=slug(title),title=title,order=order,contentStatus=status,published=status=='published',tags=['Java', 'DSA' if key[0]==2 else 'Placement'],role=role,sourceId='java-material-7cb2f75a8fe7')
 if group:metadata['topicGroup']=group
 if lc(title):metadata['leetcode']=lc(title)
 if group in ['Easy','Medium','Hard']:metadata['difficulty']=group.lower()
 if group and group.startswith('Level '):metadata['difficulty']='beginner' if 'Beginner' in group else 'intermediate' if 'Intermediate' in group else 'advanced'
 if start:metadata.update(sourceStartLine=start,sourceEndLine=end,sourceHeading=sourceHeading or title)
 if partial:metadata['sourceIncomplete']=True
 text='---\n'+json.dumps(metadata,ensure_ascii=False,indent=2)+'\n---\n'+body
 target=p.parent/f'{order:03d}-{slug(title)[:65]}-{digest[:6]}.md'
 record=dict(id='file:'+id,moduleId='file:'+module['id'],part=key[0],module=key[1],title=title,role=role,contentStatus=status,path=str(target.relative_to(ROOT)).replace('\\','/'),sourceStartLine=start,sourceEndLine=end,bodySha256=hashlib.sha256(body.encode()).hexdigest(),fileSha256=hashlib.sha256(text.encode()).hexdigest())
 if start:record['sourceTextSha256']=hashlib.sha256('\n'.join(LINES[start-1:end]).encode()).hexdigest()
 records.append(record);files[target]=text

# Match by exact LC identifier or conservative title equivalence only. Never fuzzy-publish uncertain mappings.
shared={((2,13),'preordertraversal'):'Tree Traversals',((2,13),'inordertraversal'):'Tree Traversals',((2,13),'postordertraversal'):'Tree Traversals',((2,14),'bstimplementation'):'BST Implementation, Search and Insertion',((2,15),'minheapimplementation'):'Min Heap and Max Heap',((2,15),'maxheapimplementation'):'Min Heap and Max Heap',((2,15),'heapify'):'Heapify and Heap Sort',((2,15),'heapsort'):'Heapify and Heap Sort',((2,17),'graphrepresentation'):'Graph Representation, Adjacency List and Matrix',((2,17),'adjacencylistandmatrix'):'Graph Representation, Adjacency List and Matrix'}
# Reviewed aliases refer only to explicit headings or examples present in the source.
shared.update({
 ((1,9),'failfastandfailsafeiterationconcepts'):'Fail-fast and fail-safe iteration',
 ((1,12),'jvmarchitectur'):'JVM Architecture',
 ((2,2),'findsecondlargestelement'):'Find Second-Largest Distinct Element',
 ((2,12),'factorialusingrecursion'):'Recursion Fundamentals',
 ((2,12),'fibonacciusingrecursion'):'Recursion Fundamentals',
 ((2,12),'reversearrayusingrecursion'):'Recursion Fundamentals',
 ((2,12),'subsets'):'Subsequences',
 ((2,14),'searchinabst'):'BST Implementation, Search and Insertion',
 ((2,14),'insertintoabst'):'BST Implementation, Search and Insertion',
 ((2,18),'spaceoptimization'):'Memoization and Tabulation',
 ((2,18),'fibonaccinumber'):'Memoization and Tabulation',
 ((2,19),'checkandsetabit'):'Check, Set, Clear and Toggle a Bit',
 ((2,19),'clearandtoggleabit'):'Check, Set, Clear and Toggle a Bit',
 ((2,23),'rangequeries'):'Range Query Techniques',
})
for key in sorted(modules):
 available=lessons.get(key,[]);matched=set();entries=outlines.get(key,[]);order=1
 for entry in entries:
  title=entry['title'];candidate=None
  for index,lesson in enumerate(available):
   same_lc=lc(title) and lc(title)==lc(lesson['title'])
   same_title=norm(title)==norm(lesson['title'])
   explicit=shared.get((key,norm(title)))==lesson['title']
   if same_lc or same_title or explicit:candidate=(index,lesson);break
  if candidate:
   index,lesson=candidate;matched.add(index)
   add(key,title,order,lesson['start'],lesson['end'],group=entry['group'],sourceHeading=lesson['title'])
  else:add(key,title,order,group=entry['group'])
  records[-1]['outlineSourceLine']=entry['line'];order+=1
 for index,lesson in enumerate(available):
  if index not in matched:add(key,lesson['title'],order,lesson['start'],lesson['end']);order+=1
 # Context and revision material remains separate from learning-preparation counts.
 for refkey,title,start,end in refs:
  if refkey==key:add(key,title,order,start,end,role='reference',partial=(start==1));order+=1

manifest=dict(schemaVersion=1,sourcePath='docs/sources/java-learning-material.txt',sourceSha256=EXPECTED,duplicateAttachments=2,totalSourceLines=len(LINES),learningSourceEndLine=20490,records=records,missingModules=[modules[k][1]['title'] for k in modules if not any(r['part']==k[0] and r['module']==k[1] for r in records)],notes=['Input begins mid-Exception Handling; earlier material is absent.','Scraped widget labels preserve only the supplied visible text, not hidden answers or interactive state.','Lines 20491 onward are retained in the source archive as conversation about sharing/PDF generation, not course lessons.','Repeated LC problems across modules retain separate identities.','Unmatched outline entries remain empty pending topics; detailed unmatched sections remain additional source-backed lessons.'])
# Every learning source line is retained in at least one mapped article (including source references).
covered=set()
for r in records:
 if r['sourceStartLine']:covered.update(range(r['sourceStartLine'],r['sourceEndLine']+1))
manifest['unmappedLearningLines']=[i for i in range(1,20491) if i not in covered and LINES[i-1].strip()]
# No silent omissions: remaining context is explicitly kept as source reference excerpts.
if manifest['unmappedLearningLines']:
 missing=manifest['unmappedLearningLines'];runs=[];a=prev=missing[0]
 for i in missing[1:]:
  if i>prev+1:runs.append((a,prev));a=i
  prev=i
 runs.append((a,prev))
 for index,(a,b) in enumerate(runs):add((2,1),f'Supplied course context {index+1}',900+index,a,b,role='reference')
 manifest['unmappedLearningLines']=[]
manifest['counts']={s:sum(r['contentStatus']==s and r['role']!='reference' for r in records) for s in ['pending','draft','published']}
manifest['counts']['references']=sum(r['role']=='reference' for r in records)
manifest['counts']['markdownFiles']=len(records)
if '--apply' in sys.argv:
 prior=json.loads(MANIFEST.read_text(encoding='utf-8')) if MANIFEST.exists() else None
 reconcile='--reconcile-initial-import' in sys.argv
 old_files={}
 if prior and prior!=manifest:
  if not reconcile:raise SystemExit('Import manifest differs; review before replacing it.')
  assert prior['sourceSha256']==EXPECTED
  for record in prior['records']:
   old=(ROOT/record['path']).resolve()
   assert old.is_relative_to(COURSE.resolve()) and old.suffix=='.md'
   assert old.exists() and hashlib.sha256(old.read_bytes()).hexdigest()==record['fileSha256'],'An authored file changed; reconciliation aborted.'
   old_files[old]=record['fileSha256']
 # Check every destination before creating any file; no overwrites of existing author content.
 existing={}
 for path in COURSE.rglob('*.md'):
  front=path.read_text(encoding='utf-8').split('---',2)
  if len(front)==3:
   try:existing[json.loads(front[1])['id']]=path
   except (ValueError,KeyError):
    identity=re.search(r'^id:\s*[\"\']?([a-z0-9-]+)',front[1],re.M)
    if identity:existing[identity[1]]=path
 for target,text in files.items():
  entity=json.loads(text.split('---',2)[1])
  if entity['id'] in existing and existing[entity['id']]!=target and not reconcile:raise SystemExit('Imported file moved; preserve its identity and review the manifest instead of regenerating.')
  if target.exists() and target.resolve() not in old_files and target.read_text(encoding='utf-8')!=text:raise SystemExit(f'Refusing to overwrite edited file: {target.relative_to(ROOT)}')
 for target,text in files.items():
  if not target.exists():
   with target.open('x',encoding='utf-8',newline='\n') as f:f.write(text)
  elif target.resolve() in old_files:target.write_text(text,encoding='utf-8',newline='\n')
 new_paths={p.resolve() for p in files}
 for old in old_files:
  if old not in new_paths:old.unlink()
 MANIFEST.write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
 for key,(p,module) in modules.items():
  module['outlineStatus']='source-imported' if any(r['part']==key[0] and r['module']==key[1] for r in records) else 'missing-source'
  p.write_text(json.dumps(module,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
 skill=COURSE/'skill.json';meta=json.loads(skill.read_text(encoding='utf-8'));meta['outlineStatus']='partial-source-imported';skill.write_text(json.dumps(meta,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print(json.dumps(dict(counts=manifest['counts'],missingModules=manifest['missingModules'],unmappedLearningLines=len(manifest['unmappedLearningLines']),apply='--apply' in sys.argv),indent=2))
