"""MySQL 8 answers with executable SQLite fixtures where SQL is portable."""
SQL = {}
def add(number, goal, schema, rows, query, expected, explanation, edges, test_query=None, verify_query=None):
    SQL[number] = dict(goal=goal, schema=schema, rows=rows, query=query, expected=expected,
                       explanation=explanation, edges=edges, test_query=test_query or query, verify_query=verify_query)

add(175, 'Return every person with their address, including people without an address.',
    'CREATE TABLE Person(personId INT PRIMARY KEY, lastName VARCHAR(50), firstName VARCHAR(50));\nCREATE TABLE Address(addressId INT PRIMARY KEY, personId INT, city VARCHAR(50), state VARCHAR(50));',
    "INSERT INTO Person VALUES (1,'Sen','Asha'),(2,'Das','Ravi');\nINSERT INTO Address VALUES (10,1,'Pune','MH');",
    'SELECT p.firstName, p.lastName, a.city, a.state\nFROM Person p LEFT JOIN Address a ON a.personId = p.personId;',
    [('Asha','Sen','Pune','MH'),('Ravi','Das',None,None)],
    'Person is the preserved side of LEFT JOIN. Matching addresses supply city/state; an unmatched person produces NULL address columns. An inner join would silently remove Ravi.',
    'Multiple addresses produce multiple rows for the same person; do not invent a one-address rule. A filter on the right table in WHERE can unintentionally turn this into an inner join.')
add(176, 'Return the second highest distinct salary, or one NULL value when it does not exist.',
    'CREATE TABLE Employee(id INT PRIMARY KEY, salary INT);', 'INSERT INTO Employee VALUES (1,100),(2,300),(3,300),(4,200);',
    'SELECT MAX(salary) AS SecondHighestSalary\nFROM Employee\nWHERE salary < (SELECT MAX(salary) FROM Employee);', [(200,)],
    'The subquery finds 300. Filtering salaries strictly below 300 leaves 100 and 200; the outer MAX returns 200. An aggregate over an empty set returns NULL, so the result still has one row.',
    'Test an empty table, one distinct salary, tied maximum salaries and negative salaries. Ranking must use distinct salary values, not employee positions.')
add(177, 'Return the Nth highest distinct salary through the required MySQL function.',
    'CREATE TABLE Employee(id INT PRIMARY KEY, salary INT);', 'INSERT INTO Employee VALUES (1,100),(2,300),(3,300),(4,200);',
    '''CREATE FUNCTION getNthHighestSalary(N INT) RETURNS INT
READS SQL DATA
BEGIN
    IF N <= 0 THEN RETURN NULL; END IF;
    RETURN (
        SELECT MAX(salary)
        FROM (
            SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS salary_rank
            FROM Employee
            WHERE salary IS NOT NULL
        ) ranked
        WHERE salary_rank = N
    );
END''', [(200,)],
    'DENSE_RANK assigns 300 -> 1, 200 -> 2 and 100 -> 3, without gaps for ties. MAX collapses equal ranked salaries into one scalar and returns NULL if the rank is absent. The fixture tests N=2. In a MySQL CLI, change the statement delimiter while creating the routine; a judge submits the function as one statement.',
    'Test N=1, N larger than the distinct count and nonpositive N. SQLite cannot create MySQL stored functions; the ranked SELECT is fixture-tested separately, while the MySQL routine wrapper needs MySQL/judge execution.',
    'SELECT MAX(salary) FROM (SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS salary_rank FROM Employee WHERE salary IS NOT NULL) ranked WHERE salary_rank = 2;')
add(178, 'Rank scores in descending order, giving tied scores the same rank without gaps.',
    'CREATE TABLE Scores(id INT PRIMARY KEY, score DECIMAL(5,2));', 'INSERT INTO Scores VALUES (1,9.5),(2,8.0),(3,9.5),(4,7.0);',
    'SELECT score, DENSE_RANK() OVER (ORDER BY score DESC) AS `rank`\nFROM Scores ORDER BY score DESC;', [(9.5,1),(9.5,1),(8,2),(7,3)],
    'DENSE_RANK counts distinct larger score values plus one. RANK would skip a rank after a tie, and ROW_NUMBER would give tied scores different positions.',
    'Test all scores equal and one row. The output alias rank is quoted because it is also a function/keyword.')
add(180, 'Find values occurring in at least three consecutive rows when ordered by id.',
    'CREATE TABLE Logs(id INT PRIMARY KEY, num INT);', 'INSERT INTO Logs VALUES (1,4),(2,4),(3,4),(4,2),(5,4);',
    '''WITH runs AS (
    SELECT num, LAG(num,1) OVER (ORDER BY id) AS previous,
           LAG(num,2) OVER (ORDER BY id) AS previous_two
    FROM Logs
)
SELECT DISTINCT num AS ConsecutiveNums FROM runs
WHERE num = previous AND num = previous_two;''', [(4,)],
    'LAG reads the preceding ordered rows. The third 4 matches both predecessors, so 4 qualifies. DISTINCT prevents repeated output for longer runs. The condition concerns consecutive records in id order, not arbitrary table storage order.',
    'Test fewer than three rows, runs of four or more, and separated runs. If a variant explicitly requires consecutive numeric IDs, also compare id gaps.')
add(181, 'Find employees paid more than their own manager.',
    'CREATE TABLE Employee(id INT PRIMARY KEY, name VARCHAR(50), salary INT, managerId INT);',
    "INSERT INTO Employee VALUES (1,'Asha',90,2),(2,'Ravi',80,NULL),(3,'Mina',70,2);",
    'SELECT e.name AS Employee FROM Employee e\nJOIN Employee m ON m.id = e.managerId\nWHERE e.salary > m.salary;', [('Asha',)],
    'Alias e represents a report and m represents a manager from the same table. Joining managerId to id establishes the relationship; comparing unrelated employees would answer a different question.',
    'Equal salaries do not qualify. A NULL managerId has no matching manager and is excluded.')
add(182, 'Return each email appearing more than once.',
    'CREATE TABLE Person(id INT PRIMARY KEY, email VARCHAR(100));', "INSERT INTO Person VALUES (1,'a@test'),(2,'b@test'),(3,'a@test');",
    'SELECT email AS Email FROM Person GROUP BY email HAVING COUNT(*) > 1;', [('a@test',)],
    'GROUP BY forms one group per email. HAVING filters after aggregation; WHERE cannot filter COUNT(*) at this query level.',
    'Test three duplicates and no duplicates. Case sensitivity follows database collation; document a normalization policy if adapting the exercise.')
add(183, 'Return customers who have no order.',
    'CREATE TABLE Customers(id INT PRIMARY KEY, name VARCHAR(50));\nCREATE TABLE Orders(id INT PRIMARY KEY, customerId INT);',
    "INSERT INTO Customers VALUES (1,'Asha'),(2,'Ravi');\nINSERT INTO Orders VALUES (8,1);",
    'SELECT c.name AS Customers FROM Customers c\nWHERE NOT EXISTS (SELECT 1 FROM Orders o WHERE o.customerId = c.id);', [('Ravi',)],
    'The correlated subquery asks whether any order belongs to the current customer. NOT EXISTS keeps only customers for whom no such row exists. It avoids NOT IN surprises when a subquery contains NULL.',
    'Test an empty Orders table and multiple orders per customer. An index on Orders(customerId) supports efficient existence checks.')
add(184, 'Return every employee tied for the maximum salary in their department.',
    'CREATE TABLE Department(id INT PRIMARY KEY, name VARCHAR(50));\nCREATE TABLE Employee(id INT PRIMARY KEY, name VARCHAR(50), salary INT, departmentId INT);',
    "INSERT INTO Department VALUES (1,'IT'),(2,'Sales');\nINSERT INTO Employee VALUES (1,'Asha',90,1),(2,'Ravi',90,1),(3,'Mina',80,1),(4,'Dev',70,2);",
    '''SELECT d.name AS Department, e.name AS Employee, e.salary AS Salary
FROM Employee e JOIN Department d ON d.id = e.departmentId
JOIN (SELECT departmentId, MAX(salary) AS top_salary FROM Employee GROUP BY departmentId) maxima
  ON maxima.departmentId = e.departmentId AND maxima.top_salary = e.salary;''',
    [('IT','Asha',90),('IT','Ravi',90),('Sales','Dev',70)],
    'The grouped subquery computes one maximum per department; joining on both department and salary retains all ties. LIMIT 1 would incorrectly discard tied employees.',
    'Departments with no employees produce no result. Test identical salaries in different departments.')
add(185, 'Return employees whose salaries are among the top three distinct salaries in their department.',
    'CREATE TABLE Department(id INT PRIMARY KEY, name VARCHAR(50));\nCREATE TABLE Employee(id INT PRIMARY KEY, name VARCHAR(50), salary INT, departmentId INT);',
    "INSERT INTO Department VALUES (1,'IT');\nINSERT INTO Employee VALUES (1,'Asha',90,1),(2,'Ravi',90,1),(3,'Mina',80,1),(4,'Dev',70,1),(5,'Ira',60,1);",
    '''WITH ranked AS (
    SELECT e.*, DENSE_RANK() OVER (PARTITION BY departmentId ORDER BY salary DESC) AS salary_rank
    FROM Employee e
)
SELECT d.name AS Department, r.name AS Employee, r.salary AS Salary
FROM ranked r JOIN Department d ON d.id = r.departmentId
WHERE r.salary_rank <= 3;''', [('IT','Asha',90),('IT','Ravi',90),('IT','Mina',80),('IT','Dev',70)],
    'PARTITION BY restarts ranking for every department. DENSE_RANK preserves all employees tied at ranks 1, 2 or 3. The derived ranking must be filtered at the outer level after window evaluation.',
    'Top three salary levels can contain more than three employees. Test departments with fewer than three salary levels.')
add(196, 'Delete duplicate email rows, keeping the row with the smallest id for each email.',
    'CREATE TABLE Person(id INT PRIMARY KEY, email VARCHAR(100));', "INSERT INTO Person VALUES (1,'a@test'),(2,'a@test'),(3,'b@test');",
    'DELETE newer FROM Person newer\nJOIN Person older ON newer.email = older.email AND newer.id > older.id;',
    [(1,'a@test'),(3,'b@test')],
    'Every duplicate except the minimum-id row has an older matching row and is deleted. This is an actual DELETE, not a SELECT of deduplicated results. Preview the matching rows before adapting it to personal data.',
    'The exercise assumes non-null emails. If NULL emails are considered equal in a variant, use MySQL null-safe equality <=>. Run this fixture only in a disposable database.',
    'DELETE FROM Person WHERE id NOT IN (SELECT MIN(id) FROM Person GROUP BY email);', 'SELECT id,email FROM Person ORDER BY id;')
add(197, 'Return days warmer than the immediately previous calendar date.',
    'CREATE TABLE Weather(id INT PRIMARY KEY, recordDate DATE, temperature INT);', "INSERT INTO Weather VALUES (1,'2024-01-01',10),(2,'2024-01-02',15),(3,'2024-01-04',20);",
    'SELECT today.id FROM Weather today JOIN Weather yesterday\nON today.recordDate = DATE_ADD(yesterday.recordDate, INTERVAL 1 DAY)\nWHERE today.temperature > yesterday.temperature;', [(2,)],
    'Join by an exact one-day date offset. January 4 must not compare with January 2 merely because it is the preceding stored row.',
    'Test date gaps, equal temperatures and month/year boundaries. MySQL DATE_ADD syntax is replaced with SQLite date() only for local fixture verification.',
    "SELECT today.id FROM Weather today JOIN Weather yesterday ON today.recordDate = date(yesterday.recordDate, '+1 day') WHERE today.temperature > yesterday.temperature;")
add(511, 'Find the first login date for each player.',
    'CREATE TABLE Activity(player_id INT, device_id INT, event_date DATE, games_played INT, PRIMARY KEY(player_id,event_date));',
    "INSERT INTO Activity VALUES (1,3,'2024-03-02',0),(1,3,'2024-03-01',5),(2,7,'2024-04-01',1);",
    'SELECT player_id, MIN(event_date) AS first_login FROM Activity GROUP BY player_id;', [(1,'2024-03-01'),(2,'2024-04-01')],
    'MIN chooses the earliest date within each player group. games_played=0 still represents a login and must not be filtered out.',
    'Test one login and multiple devices for a player. Dates should use an actual date type in MySQL.')
add(596, 'Return classes with at least five enrolled students.',
    'CREATE TABLE Courses(student VARCHAR(50), class VARCHAR(50), PRIMARY KEY(student,class));',
    "INSERT INTO Courses VALUES ('A','Math'),('B','Math'),('C','Math'),('D','Math'),('E','Math'),('A','Art');",
    'SELECT class FROM Courses GROUP BY class HAVING COUNT(*) >= 5;', [('Math',)],
    'The composite key prevents duplicate student/class enrolments, so COUNT(*) counts students correctly. HAVING retains the group of exactly five as well as larger groups.',
    'If the adapted schema permits duplicate enrolments, use COUNT(DISTINCT student) instead. Test exactly four and five students.')
add(626, 'Swap every adjacent pair of seat IDs; leave the final odd seat unchanged.',
    'CREATE TABLE Seat(id INT PRIMARY KEY, student VARCHAR(50));', "INSERT INTO Seat VALUES (1,'A'),(2,'B'),(3,'C');",
    '''SELECT CASE
    WHEN id % 2 = 0 THEN id - 1
    WHEN id < (SELECT MAX(id) FROM Seat) THEN id + 1
    ELSE id END AS id, student
FROM Seat ORDER BY id;''', [(1,'B'),(2,'A'),(3,'C')],
    'Even IDs move one left. Odd IDs with a partner move one right. The last odd ID has no partner and stays in place. ORDER BY uses the computed output id.',
    'This relies on consecutive IDs starting at 1, as in the exercise. Test one seat and an even seat count.')
add(1581, 'Count each customer’s visits that had no transaction.',
    'CREATE TABLE Visits(visit_id INT PRIMARY KEY, customer_id INT);\nCREATE TABLE Transactions(transaction_id INT PRIMARY KEY, visit_id INT, amount INT);',
    'INSERT INTO Visits VALUES (1,5),(2,5),(3,8),(4,5);\nINSERT INTO Transactions VALUES (10,1,40),(11,1,20);',
    '''SELECT v.customer_id, COUNT(*) AS count_no_trans
FROM Visits v LEFT JOIN Transactions t ON t.visit_id = v.visit_id
WHERE t.transaction_id IS NULL GROUP BY v.customer_id;''', [(5,2),(8,1)],
    'The outer join retains visits without a match. Filtering the non-null primary key of Transactions selects only those unmatched visits, then grouping counts visits per customer.',
    'Two transactions on one visit must not count as two missing visits. Test customers who always transact; they should be absent.')
add(1661, 'Average each machine’s process duration, rounded to three decimal places.',
    'CREATE TABLE Activity(machine_id INT, process_id INT, activity_type VARCHAR(5), timestamp DECIMAL(10,3), PRIMARY KEY(machine_id,process_id,activity_type));',
    "INSERT INTO Activity VALUES (1,0,'start',1.0),(1,0,'end',3.0),(1,1,'start',4.0),(1,1,'end',7.0);",
    '''SELECT s.machine_id, ROUND(AVG(e.timestamp - s.timestamp),3) AS processing_time
FROM Activity s JOIN Activity e
ON e.machine_id = s.machine_id AND e.process_id = s.process_id
AND s.activity_type = 'start' AND e.activity_type = 'end'
GROUP BY s.machine_id;''', [(1,2.5)],
    'Pair starts and ends on BOTH machine_id and process_id, subtract timestamps and average the resulting durations. Here durations 2 and 3 average to 2.500; a database client may display the numeric value as 2.5.',
    'The problem guarantees a start/end pair for each process. Missing or duplicate events in real telemetry require an explicit data-quality policy.')
add(577, 'Return employees with bonus below 1000, including employees with no bonus record.',
    'CREATE TABLE Employee(empId INT PRIMARY KEY, name VARCHAR(50), supervisor INT, salary INT);\nCREATE TABLE Bonus(empId INT PRIMARY KEY, bonus INT);',
    "INSERT INTO Employee VALUES (1,'Asha',NULL,5000),(2,'Ravi',1,4000),(3,'Mina',1,4000);\nINSERT INTO Bonus VALUES (1,1500),(2,500);",
    'SELECT e.name, b.bonus FROM Employee e LEFT JOIN Bonus b ON b.empId = e.empId\nWHERE b.bonus < 1000 OR b.bonus IS NULL;', [('Ravi',500),('Mina',None)],
    'The outer join preserves missing bonus rows. SQL comparisons with NULL yield UNKNOWN, so bonus < 1000 alone would incorrectly discard Mina.',
    'A bonus of exactly 1000 is excluded. Test an empty Bonus table and a zero bonus.')
add(1068, 'Return product name, sale year and price for every sales row.',
    'CREATE TABLE Product(product_id INT PRIMARY KEY, product_name VARCHAR(50));\nCREATE TABLE Sales(sale_id INT, product_id INT, year INT, quantity INT, price INT, PRIMARY KEY(sale_id,year));',
    "INSERT INTO Product VALUES (1,'Keyboard');\nINSERT INTO Sales VALUES (1,1,2024,2,500),(2,1,2025,3,450);",
    'SELECT p.product_name, s.year, s.price FROM Sales s JOIN Product p ON p.product_id = s.product_id;', [('Keyboard',2024,500),('Keyboard',2025,450)],
    'Join the foreign key to its product row, then project the requested columns. Do not aggregate repeated product sales or multiply price by quantity; the requested price is the stored unit price.',
    'Repeated sales must remain separate rows. Product ID is unique, so the join does not multiply each sale.')
add(595, 'Return countries with area at least 3,000,000 or population at least 25,000,000.',
    'CREATE TABLE World(name VARCHAR(50) PRIMARY KEY, continent VARCHAR(50), area INT, population BIGINT, gdp BIGINT);',
    "INSERT INTO World VALUES ('AreaLand','X',3000000,100,0),('PeopleLand','Y',10,25000000,0),('Small','X',10,100,0);",
    'SELECT name, population, area FROM World\nWHERE area >= 3000000 OR population >= 25000000;', [('AreaLand',100,3000000),('PeopleLand',25000000,10)],
    'OR accepts either threshold. AND would wrongly require both. Using >= includes countries exactly on either boundary.',
    'Test countries meeting one, both or neither threshold. A country satisfying both still appears once.')

def lesson(number):
    d = SQL[number]
    return f'''## Problem and schema

{d['goal']}

Dialect: **MySQL 8+**. The table names match the exercise; fixtures below are original teaching data. Run them in a disposable schema, not the LMS database.

```sql
{d['schema']}
{d['rows']}
```

## Complete answer

```sql
{d['query']}
```

## Code explanation and dry run

{d['explanation']}

Expected rows for the fixture (row order is unspecified unless ORDER BY is present; `None` below represents SQL NULL):

```text
{chr(10).join(str(row) for row in d['expected'])}
```

## Edge cases and complexity

{d['edges']}

There is no universal runtime for a SQL statement: inspect EXPLAIN with actual row counts and indexes. A scan/group typically processes all relevant rows; sort-based grouping/window ranking can cost O(n log n) time and O(n) working space. Appropriate join-key indexes avoid repeated full scans. A nested-loop join without useful indexes can cost O(n*m). Confirm cardinality and ties before optimizing.

## Independent practice

Rebuild the query from the schema, predict the fixture result, then add a tie, missing relation or boundary case from the notes. Explain why each join, aggregate or window clause is necessary.

Reference for ranking semantics: [MySQL window functions](https://dev.mysql.com/doc/refman/8.4/en/window-function-descriptions.html). [Exercise {number}](https://leetcode.com/problems/{ {175:'combine-two-tables',176:'second-highest-salary',177:'nth-highest-salary',178:'rank-scores',180:'consecutive-numbers',181:'employees-earning-more-than-their-managers',182:'duplicate-emails',183:'customers-who-never-order',184:'department-highest-salary',185:'department-top-three-salaries',196:'delete-duplicate-emails',197:'rising-temperature',511:'game-play-analysis-i',596:'classes-with-at-least-5-students',626:'exchange-seats',1581:'customer-who-visited-but-did-not-make-any-transactions',1661:'average-time-of-process-per-machine',577:'employee-bonus',1068:'product-sales-analysis-i',595:'big-countries'}[number] }/). The answer and fixture are newly authored, not extracted from an editorial.
'''
