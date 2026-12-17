---
{
  "schemaVersion": 1,
  "id": "java-core-java-object-oriented-programming-oop-practice-programs",
  "slug": "oop-practice-programs",
  "title": "21. OOP Practice Programs",
  "order": 21,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Object-Oriented Programming"
  ],
  "role": "lesson",
  "topicGroup": "Object-Oriented Programming",
  "difficulty": "intermediate"
}
---
## 21. OOP Practice Programs

The following seven programs cover beginner-to-intermediate OOP concepts.

Each program is independent. Save and run each separately as `Main.java`. Monetary values use whole rupees for learning purposes. Production financial applications require appropriate monetary types, persistence and transaction handling.

---

### Practice Program 1 — Bank Account Management

#### Problem statement

Create a bank account management system that supports:

- Account creation
- Deposit
- Withdrawal
- Balance enquiry
- Account details
- Invalid transaction validation

##### Concepts covered

- Classes and objects
- Constructors
- Encapsulation
- Private variables
- Methods
- Final keyword

##### Complete Java code

```java
class BankAccount {

    private final String accountNumber;
    private final String holderName;
    private long balance;

    BankAccount(String accountNumber,
                String holderName,
                long balance) {

        if (balance < 0) {
            throw new IllegalArgumentException(
                "Invalid opening balance"
            );
        }

        this.accountNumber = accountNumber;
        this.holderName = holderName;
        this.balance = balance;
    }

    // Deposit money
    public void deposit(long amount) {

        if (amount <= 0) {

            System.out.println("Invalid deposit");
            return;
        }

        balance = Math.addExact(balance, amount);

        System.out.println("Deposited: " + amount);
    }

    // Withdraw money
    public void withdraw(long amount) {

        if (amount <= 0) {

            System.out.println("Invalid amount");

        } else if (amount > balance) {

            System.out.println("Insufficient balance");

        } else {

            balance -= amount;

            System.out.println("Withdrawn: " + amount);
        }
    }

    public long getBalance() {

        return balance;
    }

    public void displayDetails() {

        System.out.println("Account: " + accountNumber);

        System.out.println("Holder: " + holderName);

        System.out.println("Balance: " + balance);
    }
}

public class Main {

    public static void main(String[] args) {

        BankAccount account =
            new BankAccount("ACC101", "Suman", 10000);

        account.deposit(5000);

        account.withdraw(3000);

        account.withdraw(20000);

        account.displayDetails();
    }
}
```

##### Output

```text
Deposited: 5000
Withdrawn: 3000
Insufficient balance
Account: ACC101
Holder: Suman
Balance: 12000
```

##### Additional practice

- Add savings and current accounts.
- Add interest calculation.
- Add transaction history.
- Add money transfer between accounts.
- Store multiple accounts using `HashMap`.

---

### Practice Program 2 — Employee Management System

#### Problem statement

Create a system to calculate salaries for full-time and part-time employees.

##### Concepts covered

- Abstract class
- Inheritance
- Method overriding
- Runtime polymorphism
- Constructor chaining
- `super` keyword

##### Complete Java code

```java
abstract class Employee {

    private final int id;
    private final String name;

    Employee(int id, String name) {

        this.id = id;
        this.name = name;
    }

    abstract long calculateSalary();

    void display() {

        System.out.println("ID: " + id);

        System.out.println("Name: " + name);

        System.out.println(
            "Salary: " + calculateSalary()
        );
    }
}

class FullTimeEmployee extends Employee {

    private final long monthlySalary;

    FullTimeEmployee(int id,
                     String name,
                     long monthlySalary) {

        super(id, name);

        if (monthlySalary < 0) {
            throw new IllegalArgumentException();
        }

        this.monthlySalary = monthlySalary;
    }

    @Override
    long calculateSalary() {

        return monthlySalary;
    }
}

class PartTimeEmployee extends Employee {

    private final int hours;
    private final long hourlyRate;

    PartTimeEmployee(int id,
                     String name,
                     int hours,
                     long hourlyRate) {

        super(id, name);

        if (hours < 0 || hourlyRate < 0) {
            throw new IllegalArgumentException();
        }

        this.hours = hours;
        this.hourlyRate = hourlyRate;
    }

    @Override
    long calculateSalary() {

        return Math.multiplyExact(hourlyRate, hours);
    }
}

public class Main {

    public static void main(String[] args) {

        Employee[] employees = {

            new FullTimeEmployee(
                101, "Suman", 50000
            ),

            new PartTimeEmployee(
                102, "Rahul", 80, 300
            )
        };

        for (Employee employee : employees) {

            employee.display();
        }
    }
}
```

##### Output

```text
ID: 101
Name: Suman
Salary: 50000
ID: 102
Name: Rahul
Salary: 24000
```

##### Dry run

| Employee | Calculation | Salary |
|---|---|---:|
| Suman | Fixed monthly salary | 50000 |
| Rahul | 80 × 300 | 24000 |

##### Additional practice

- Add employee departments.
- Add performance bonuses.
- Add salary deductions.
- Search employees by ID.
- Sort employees by salary.

---

### Practice Program 3 — Student Management System

#### Problem statement

Create a student management system that calculates total marks, percentage, grade and pass/fail status.

##### Concepts covered

- Encapsulation
- Arrays
- Constructors
- Methods
- Conditional statements
- Defensive copying

##### Complete Java code

```java
class Student {

    private final int rollNumber;
    private final String name;
    private final int[] marks;

    Student(int rollNumber,
            String name,
            int[] marks) {

        if (marks == null || marks.length == 0) {

            throw new IllegalArgumentException(
                "Marks are required"
            );
        }

        this.rollNumber = rollNumber;
        this.name = name;

        // Create an independent array
        this.marks = marks.clone();

        for (int mark : this.marks) {

            if (mark < 0 || mark > 100) {

                throw new IllegalArgumentException(
                    "Invalid marks"
                );
            }
        }
    }

    int calculateTotal() {

        int total = 0;

        for (int mark : marks) {

            total += mark;
        }

        return total;
    }

    double calculatePercentage() {

        return (double) calculateTotal()
                / marks.length;
    }

    boolean isPassed() {

        for (int mark : marks) {

            if (mark < 40) {

                return false;
            }
        }

        return true;
    }

    String calculateGrade() {

        if (!isPassed()) {
            return "F";
        }

        double percentage = calculatePercentage();

        if (percentage >= 90) return "A+";

        if (percentage >= 80) return "A";

        if (percentage >= 70) return "B";

        if (percentage >= 60) return "C";

        return "D";
    }

    void display() {

        System.out.println("Roll: " + rollNumber);

        System.out.println("Name: " + name);

        System.out.println("Total: " + calculateTotal());

        System.out.println(
            "Percentage: " + calculatePercentage()
        );

        System.out.println("Grade: " + calculateGrade());

        System.out.println(
            "Result: " + (isPassed() ? "Pass" : "Fail")
        );
    }
}

public class Main {

    public static void main(String[] args) {

        int[] marks = {90, 85, 80, 95, 100};

        Student student =
            new Student(101, "Suman", marks);

        student.display();
    }
}
```

##### Output

```text
Roll: 101
Name: Suman
Total: 450
Percentage: 90.0
Grade: A+
Result: Pass
```

##### Additional practice

- Add multiple students.
- Find the highest-scoring student.
- Calculate class average.
- Search students by roll number.
- Sort students according to percentage.

---

### Practice Program 4 — Library Management System

#### Problem statement

Create a library system that supports:

- Adding books
- Displaying books
- Issuing books
- Returning books
- Checking availability
- Preventing duplicate book IDs

##### Concepts covered

- Classes and objects
- Encapsulation
- Aggregation
- ArrayList
- Object relationships

##### Complete Java code

```java
import java.util.ArrayList;

class Book {

    private final int id;
    private final String title;

    private boolean issued;

    Book(int id, String title) {

        this.id = id;
        this.title = title;
        this.issued = false;
    }

    int getId() {

        return id;
    }

    void issue() {

        if (issued) {

            System.out.println("Book already issued");

        } else {

            issued = true;

            System.out.println("Issued: " + title);
        }
    }

    void returnBook() {

        if (!issued) {

            System.out.println("Book already available");

        } else {

            issued = false;

            System.out.println("Returned: " + title);
        }
    }

    void display() {

        System.out.println(
            id + " - " + title + " - " +
            (issued ? "Issued" : "Available")
        );
    }
}

class Library {

    private final ArrayList<Book> books =
        new ArrayList<>();

    void addBook(Book book) {

        if (findBook(book.getId()) != null) {

            System.out.println("Duplicate book ID");
            return;
        }

        books.add(book);
    }

    private Book findBook(int id) {

        for (Book book : books) {

            if (book.getId() == id) {

                return book;
            }
        }

        return null;
    }

    void issueBook(int id) {

        Book book = findBook(id);

        if (book != null) {

            book.issue();

        } else {

            System.out.println("Book not found");
        }
    }

    void returnBook(int id) {

        Book book = findBook(id);

        if (book != null) {

            book.returnBook();

        } else {

            System.out.println("Book not found");
        }
    }

    void displayBooks() {

        for (Book book : books) {

            book.display();
        }
    }
}

public class Main {

    public static void main(String[] args) {

        Library library = new Library();

        library.addBook(new Book(1, "Core Java"));

        library.addBook(new Book(2, "DSA"));

        library.issueBook(1);

        library.issueBook(1);

        library.displayBooks();

        library.returnBook(1);

        library.displayBooks();
    }
}
```

##### Output

```text
Issued: Core Java
Book already issued
1 - Core Java - Issued
2 - DSA - Available
Returned: Core Java
1 - Core Java - Available
2 - DSA - Available
```

##### Additional practice

- Add library members.
- Store issue dates.
- Calculate late return fines.
- Search books by author.
- Track which member borrowed each book.

---

### Practice Program 5 — ATM Simulation

#### Problem statement

Create a console-based ATM simulation that supports:

- PIN verification
- Balance enquiry
- Deposit
- Withdrawal
- Exit
- Invalid input handling

##### Concepts covered

- Encapsulation
- Constructors
- Scanner
- Switch statements
- Loops
- Business validation

##### Complete Java code

```java
import java.util.Scanner;

class ATM {

    private final String pin;
    private long balance;

    ATM(String pin, long balance) {

        if (balance < 0) {
            throw new IllegalArgumentException();
        }

        this.pin = pin;
        this.balance = balance;
    }

    boolean verifyPin(String enteredPin) {

        return pin.equals(enteredPin);
    }

    void checkBalance() {

        System.out.println("Balance: " + balance);
    }

    void deposit(long amount) {

        if (amount <= 0 ||
            amount > Long.MAX_VALUE - balance) {

            System.out.println("Invalid amount");
            return;
        }

        balance += amount;

        System.out.println("Deposit successful");
    }

    void withdraw(long amount) {

        if (amount <= 0) {

            System.out.println("Invalid amount");

        } else if (amount > balance) {

            System.out.println("Insufficient balance");

        } else {

            balance -= amount;

            System.out.println("Withdrawal successful");
        }
    }
}

public class Main {

    public static void main(String[] args) {

        try (Scanner sc = new Scanner(System.in)) {

            // Demo credentials for local practice
            ATM atm = new ATM("1234", 10000);

            System.out.print("Enter PIN: ");

            String pin = sc.nextLine();

            if (!atm.verifyPin(pin)) {

                System.out.println("Incorrect PIN");
                return;
            }

            while (true) {

                System.out.println("\n1. Check Balance");
                System.out.println("2. Deposit");
                System.out.println("3. Withdraw");
                System.out.println("4. Exit");

                System.out.print("Enter choice: ");

                String choice = sc.nextLine();

                try {

                    switch (choice) {

                        case "1":

                            atm.checkBalance();
                            break;

                        case "2":

                            System.out.print("Enter amount: ");

                            atm.deposit(
                                Long.parseLong(sc.nextLine())
                            );

                            break;

                        case "3":

                            System.out.print("Enter amount: ");

                            atm.withdraw(
                                Long.parseLong(sc.nextLine())
                            );

                            break;

                        case "4":

                            System.out.println("Thank you");
                            return;

                        default:

                            System.out.println("Invalid choice");
                    }

                } catch (NumberFormatException e) {

                    System.out.println("Enter a valid number");
                }
            }
        }
    }
}
```

##### Example execution

```text
Enter PIN: 1234

1. Check Balance
2. Deposit
3. Withdraw
4. Exit

Enter choice: 3
Enter amount: 2000
Withdrawal successful

1. Check Balance
2. Deposit
3. Withdraw
4. Exit

Enter choice: 1
Balance: 8000
```

The PIN is hardcoded for this educational simulation. Real authentication systems require secure credential management.

##### Additional practice

- Limit incorrect PIN attempts.
- Add PIN change functionality.
- Add transaction history.
- Introduce daily withdrawal limits.
- Support multiple user accounts.

---

### Practice Program 6 — Shopping Cart

#### Problem statement

Develop a shopping cart that allows users to:

- Add products
- Remove products
- Display products
- Calculate total price
- Apply discounts

##### Concepts covered

- Encapsulation
- Aggregation
- ArrayList
- Constructors
- Object interaction
- Method overloading

##### Complete Java code

```java
import java.util.ArrayList;

class Product {

    private final int id;
    private final String name;
    private final long price;

    Product(int id, String name, long price) {

        if (price < 0) {

            throw new IllegalArgumentException(
                "Invalid price"
            );
        }

        this.id = id;
        this.name = name;
        this.price = price;
    }

    int getId() {

        return id;
    }

    long getPrice() {

        return price;
    }

    void display() {

        System.out.println(name + " - " + price);
    }
}

class ShoppingCart {

    private final ArrayList<Product> products =
        new ArrayList<>();

    void addProduct(Product product) {

        products.add(product);
    }

    void removeProduct(int id) {

        for (int i = 0; i < products.size(); i++) {

            if (products.get(i).getId() == id) {

                products.remove(i);

                System.out.println("Product removed");

                return;
            }
        }

        System.out.println("Product not found");
    }

    long calculateTotal() {

        long total = 0;

        for (Product product : products) {

            total = Math.addExact(
                total, product.getPrice()
            );
        }

        return total;
    }

    // Overloaded method with discount
    long calculateTotal(int discountPercent) {

        if (discountPercent < 0 ||
            discountPercent > 100) {

            throw new IllegalArgumentException(
                "Invalid discount"
            );
        }

        long total = calculateTotal();

        long discount =
            Math.multiplyExact(total, discountPercent)
            / 100;

        return total - discount;
    }

    void displayCart() {

        for (Product product : products) {

            product.display();
        }
    }
}

public class Main {

    public static void main(String[] args) {

        ShoppingCart cart = new ShoppingCart();

        cart.addProduct(
            new Product(1, "Laptop", 50000)
        );

        cart.addProduct(
            new Product(2, "Mouse", 1000)
        );

        cart.addProduct(
            new Product(3, "Keyboard", 2000)
        );

        cart.displayCart();

        System.out.println(
            "Total: " + cart.calculateTotal()
        );

        System.out.println(
            "After 10% discount: " +
            cart.calculateTotal(10)
        );
    }
}
```

##### Output

```text
Laptop - 50000
Mouse - 1000
Keyboard - 2000
Total: 53000
After 10% discount: 47700
```

##### Calculation

| Operation | Amount |
|---|---:|
| Laptop | 50000 |
| Mouse | 1000 |
| Keyboard | 2000 |
| Total | 53000 |
| Discount 10% | 5300 |
| Final amount | 47700 |

The example rounds fractional discounts down to whole rupees.

##### Additional practice

- Add product quantities.
- Apply coupon codes.
- Implement product stock validation.
- Calculate delivery charges.
- Implement different payment methods using interfaces.

---

### Practice Program 7 — Vehicle Rental System

#### Problem statement

Create a vehicle rental application that supports:

- Multiple vehicle types
- Vehicle availability
- Rent calculation
- Renting vehicles
- Returning vehicles
- Different pricing policies

##### Concepts covered

- Abstract classes
- Inheritance
- Encapsulation
- Method overriding
- Runtime polymorphism
- Constructors
- `super` keyword

##### Complete Java code

```java
abstract class Vehicle {

    private final String vehicleNumber;

    private final String brand;

    protected final long rentPerDay;

    private boolean available;

    Vehicle(String vehicleNumber,
            String brand,
            long rentPerDay) {

        if (rentPerDay < 0) {

            throw new IllegalArgumentException();
        }

        this.vehicleNumber = vehicleNumber;
        this.brand = brand;
        this.rentPerDay = rentPerDay;
        this.available = true;
    }

    // Different pricing for each vehicle
    protected abstract long calculateRent(int days);

    public final void rentVehicle(int days) {

        if (days <= 0) {

            System.out.println("Invalid rental days");
            return;
        }

        if (!available) {

            System.out.println("Vehicle unavailable");
            return;
        }

        long total = calculateRent(days);

        available = false;

        System.out.println("Vehicle: " + brand);

        System.out.println("Rent: " + total);
    }

    public void returnVehicle() {

        if (available) {

            System.out.println("Vehicle already available");

        } else {

            available = true;

            System.out.println("Vehicle returned");
        }
    }

    public void display() {

        System.out.println(
            vehicleNumber + " - " + brand + " - " +
            (available ? "Available" : "Rented")
        );
    }
}

class Car extends Vehicle {

    Car(String number, String brand, long rent) {

        super(number, brand, rent);
    }

    @Override
    protected long calculateRent(int days) {

        return Math.multiplyExact(rentPerDay, days);
    }
}

class Bike extends Vehicle {

    Bike(String number, String brand, long rent) {

        super(number, brand, rent);
    }

    @Override
    protected long calculateRent(int days) {

        long total =
            Math.multiplyExact(rentPerDay, days);

        // 10% discount for 5 or more days
        if (days >= 5) {

            return total - total / 10;
        }

        return total;
    }
}

public class Main {

    public static void main(String[] args) {

        Vehicle car =
            new Car("CAR101", "Toyota", 2000);

        Vehicle bike =
            new Bike("BIKE101", "Honda", 500);

        car.display();

        car.rentVehicle(3);

        car.rentVehicle(2);

        car.returnVehicle();

        bike.rentVehicle(5);

        bike.display();
    }
}
```

##### Output

```text
CAR101 - Toyota - Available
Vehicle: Toyota
Rent: 6000
Vehicle unavailable
Vehicle returned
Vehicle: Honda
Rent: 2250
BIKE101 - Honda - Rented
```

##### Dry run

| Vehicle | Daily rent | Days | Discount | Final rent |
|---|---:|---:|---:|---:|
| Toyota | 2000 | 3 | 0 | 6000 |
| Honda | 500 | 5 | 250 | 2250 |

##### Additional practice

- Add customer registration.
- Add rental start and end dates.
- Add security deposits.
- Add late return charges.
- Implement vehicle search.
- Generate rental invoices.
- Store rental history.
