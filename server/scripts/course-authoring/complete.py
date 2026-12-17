"""Idempotent, owner-authorized content completion. No database access.

Run: python server/scripts/course-authoring/complete.py
All authored Java examples and SQL fixtures must pass before content is written.
Original bytes and resulting hashes are retained for source-integrity checks/rollback.
"""
from pathlib import Path
import collections
import hashlib
import json
import os
import re
import sqlite3
import subprocess
import tempfile

from exceptions import EXERCISES, lesson as exception_lesson
from sql_lessons import SQL, lesson as sql_lesson
from coding import BANK, SUPPORT
import coding_advanced  # registers algorithms
import coding_practice  # registers representative practice
import structures  # registers graph/trie and a complete bitmask DP example

ROOT = Path(__file__).resolve().parents[3]
COURSE = ROOT / 'server/content/courses/java'
MANIFEST = ROOT / 'docs/sources/java-authored-completion.json'
MARKER = '\n\n<!-- owner-authorized-completion:2026-12-18 -->\n\n'
SOURCE = 'java-authored-completion-2026-12-18'

COMPANIES = {
    '01-tcs-nqt': ['prime','armstrong','gcd-lcm','second-largest','character-frequency','move-zeroes','268','53'],
    '02-infosys': ['1','53','3','1143','70','560','128'],
    '03-wipro': ['reverse-number','fibonacci','palindrome-string','sort','deduplicate-chars','intersection','binary'],
    '04-cognizant': ['242','151','387','88','189','20','49'],
    '05-accenture': ['digits','swap','even-odd-sum','sorted','max-difference','vowels','duplicates'],
    '06-capgemini': ['factorial','perfect','first-unique-array','35','27','21','stack-array'],
    '07-hcltech': ['binary-search','bubble-sort','array-frequency','206','141','876','232'],
    '08-ltimindtree': ['14','238','75','169','33','121','268'],
    '09-deloitte': ['highest-paid','employee-sort','employee-group','duplicate-records','20','longest-word','employee-system'],
    '10-zoho': ['443','54','48','79','150','railway','taxi'],
    '11-amazon': ['146','347','200','42','23','973','76','124'],
    '12-microsoft': ['4','25','236','207','127','72','84'],
    '13-adobe': ['5','300','138','297','85','322','41'],
    '14-oracle': ['singleton','immutable','146','98','230','295','sql-185'],
}

def java_source(item):
    return 'import java.util.*;\n\npublic class Main {\n' + SUPPORT + '\n' + item['code'] + '\npublic static void main(String[] args) {\n' + item['demo'] + '\n}\n}\n'

def coding_lesson(key, company=False):
    item = BANK[key]
    note = ('Representative placement practice, not an authenticated past company question. The company grouping comes from the supplied outline; the implementation below is newly authored.\n\n' if company else '')
    code = java_source(item)
    return f'''{note}## Problem, input and constraints

{item['problem']}

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** {item['brute']}

**Chosen approach and correctness:** {item['approach']}

## Complete Java solution

Save as `Main.java`, then run `javac Main.java` and `java Main`. For LeetCode, copy the named method/class into its supplied skeleton; the judge supplies ListNode/TreeNode/Node where relevant. Remove the console fixture and unused helpers there.

```java
{code}```

## Expected output

```text
{item['output']}
```

## Code explanation and dry run

{item['trace']}

{item['approach']}

## Time and space complexity

{item['complexity']}

## Edge cases and common mistakes

{item['edges']}

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
'''

def check_examples():
    verification = []
    with tempfile.TemporaryDirectory(prefix='lms-authored-java-') as temp:
        directory = Path(temp)
        cases = [(f'algorithm-{key}', java_source(item), item['output']) for key,item in BANK.items()]
        cases += [(f'exception-{i}', *exception_lesson(i)[1:]) for i in range(1,len(EXERCISES)+1)]
        for index,(key,code,expected) in enumerate(cases):
            name=f'Example{index:03}'
            (directory/f'{name}.java').write_text(code.replace('public class Main',f'public class {name}').replace('Main::',name+'::'),encoding='utf-8')
        (directory/'sources.txt').write_text('\n'.join(p.name for p in directory.glob('*.java')),encoding='utf-8')
        compiled=subprocess.run(['javac','-encoding','UTF-8','@sources.txt'],cwd=directory,capture_output=True,text=True)
        if compiled.returncode:
            raise RuntimeError('Java compilation failed:\n'+compiled.stderr)
        for index,(key,code,expected) in enumerate(cases):
            # Suppress ambient JDBC configuration: the disconnected example is the fixture.
            env={k:v for k,v in os.environ.items() if not k.startswith('DEMO_JDBC_')}
            result=subprocess.run(['java','-cp',str(directory),f'Example{index:03}'],capture_output=True,text=True,env=env,timeout=15)
            if result.returncode or result.stdout.strip()!=expected.strip():
                raise AssertionError(f'{key}: expected {expected!r}; got {result.stdout!r}; stderr={result.stderr}')
            verification.append(dict(case=key,status='passed',expected=expected))
    for number,item in SQL.items():
        with sqlite3.connect(':memory:') as db:
            db.executescript(item['schema']+'\n'+item['rows'])
            cursor=db.execute(item['test_query'])
            actual=db.execute(item['verify_query']).fetchall() if item['verify_query'] else cursor.fetchall()
            if collections.Counter(actual)!=collections.Counter(item['expected']):
                raise AssertionError(f'SQL {number}: expected {item["expected"]!r}; got {actual!r}')
            verification.append(dict(case=f'sql-{number}',status='passed',dialect='SQLite portable query/explicit equivalent; MySQL wrapper not executed' if item['query']!=item['test_query'] else 'Portable SQL fixture executed in SQLite'))
    return verification

def parse(raw):
    match=re.match(r'^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$',raw)
    if not match: raise ValueError('Invalid frontmatter')
    return json.loads(match[1]),match[2]

def sha(raw): return hashlib.sha256(raw.encode('utf-8')).hexdigest()

def run():
    verification=check_examples()
    print(f'Passed {len(verification)} executable Java/SQL fixtures before publishing.',flush=True)
    existing=json.loads(MANIFEST.read_text(encoding='utf-8')) if MANIFEST.exists() else {'records':[]}
    saved={entry['path']:entry['original'] for entry in existing['records']}
    planned=[]
    for path in sorted(COURSE.rglob('*.md')):
        relative=path.relative_to(ROOT).as_posix()
        current=path.read_bytes().decode('utf-8')
        original=saved.get(relative,current)
        meta,body=parse(original)
        addition=None
        if meta.get('contentStatus')=='pending':
            order=meta['order']; parent=path.parent.name
            if parent=='08-exception-handling': addition=exception_lesson(order)[0]
            elif parent=='02-sql': addition=sql_lesson(int(re.search(r'LC\s+(\d+)',meta['title'])[1]))
            elif parent=='17-graphs': addition=coding_lesson('graph-types')
            elif parent=='22-trie': addition=coding_lesson('trie-operations')
            elif parent in COMPANIES:
                key=COMPANIES[parent][order-1]
                addition=sql_lesson(185) if key=='sql-185' else coding_lesson(key,company=True)
            else: raise ValueError('Unmapped pending topic '+relative)
            meta['contentStatus']='published';meta['published']=True
        elif '02-data-structures-and-algorithms' in relative and meta.get('role')!='reference':
            lc=re.search(r'\bLC\s+(\d+)\b',meta['title'],re.I)
            if lc and lc[1] in BANK: addition=coding_lesson(lc[1])
            elif meta['title']=='Bitmask DP': addition=coding_lesson('bitmask-dp')
        if addition is None: continue
        meta['authoredSourceId']=SOURCE
        meta['answerOrigin']='owner-requested original answer; original imported text preserved'
        new_body=body+MARKER+addition
        updated='---\n'+json.dumps(meta,indent=2,ensure_ascii=False)+'\n---\n'+new_body
        planned.append(dict(path=relative,id='file:'+meta['id'],original=original,
                            originalFileSha256=sha(original),fileSha256=sha(updated),
                            previousStatus=parse(original)[0]['contentStatus'],contentStatus='published',updated=updated))
    # Write the byte-preserving source archive first, before editing any course file.
    manifest=dict(sourceId=SOURCE,authorization='Owner request: can you complete all the topic ??',
                  authoredDate='2026-12-18',sourcePolicy='Original answers, not imported/hidden source text. Representative company grouping is not historical attribution.',
                  verification=verification,records=[{k:v for k,v in e.items() if k!='updated'} for e in planned])
    MANIFEST.write_text(json.dumps(manifest,indent=2,ensure_ascii=False)+'\n',encoding='utf-8')
    for entry in planned: (ROOT/entry['path']).write_text(entry['updated'],encoding='utf-8',newline='\n')
    completed=sum(e['previousStatus']=='pending' for e in planned)
    print(f'Published {completed} formerly pending answers; expanded {len(planned)-completed} existing DSA lessons. Original bytes and hashes: {MANIFEST.relative_to(ROOT)}')

if __name__=='__main__': run()
