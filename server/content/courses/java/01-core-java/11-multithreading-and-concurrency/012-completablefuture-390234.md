---
{
  "schemaVersion": 1,
  "id": "java-core-java-multithreading-and-concurrency-completablefuture-3902348d5d",
  "slug": "completablefuture",
  "title": "CompletableFuture",
  "order": 12,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 3496,
  "sourceEndLine": 3551,
  "sourceHeading": "CompletableFuture"
}
---
### 11.13 CompletableFuture

CompletableFuture supports asynchronous programming and chaining of dependent operations.

```java
import java.util.concurrent.CompletableFuture;

public class Main {

    public static void main(String[] args) {

        CompletableFuture<Integer> future =
            CompletableFuture.supplyAsync(() -> 10)

                .thenApply(n -> n * 2)

                .thenApply(n -> n + 5);

        System.out.println(future.join());
    }
}
```


### Output:

25
Important methods

| Method | Purpose |
| --- | --- |
| runAsync() | Start task without result |
| supplyAsync() | Start task with result |
| thenApply() | Transform result |
| thenAccept() | Consume result |
| thenCompose() | Chain another asynchronous operation |
| thenCombine() | Combine results of two stages |
| allOf() | Complete when all stages complete |
| anyOf() | Complete when any stage completes |
| exceptionally() | Recover from failure |
| handle() | Process success or failure |

Combining independent tasks
CompletableFuture&lt;Integer&gt; price =

```java
    CompletableFuture.supplyAsync(() -> 500);

CompletableFuture<Integer> tax =
    CompletableFuture.supplyAsync(() -> 50);

CompletableFuture<Integer> total =
    price.thenCombine(tax, Integer::sum);

System.out.println(total.join());
```

Output: 550
Exception handling
CompletableFuture&lt;Integer&gt; future =

```java
    CompletableFuture.supplyAsync(() -> {

        throw new RuntimeException("Failed");

    }).thenApply(value -> 100)

      .exceptionally(e -> 0);
```

thenApply vs thenCompose
- thenApply() transforms a result into another value.
- thenCompose() chains a function returning another completion stage and flattens the resulting structure.
