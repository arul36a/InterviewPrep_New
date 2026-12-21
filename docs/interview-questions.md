# Interview questions (collated)

Questions only. Answers: [PwC](interview-prep/01-pwc-qa.md), [Barclays](interview-prep/02-barclays-qa.md), [Dassault](interview-prep/03-dassault-qa.md), [Intela talk track](03-interview-talk-track.md).

Source playlist: [Tech Interview Experiences | .NET Full Stack](https://www.youtube.com/playlist?list=PLuJfxVbOQwAgXfdUbOdyLtCUUWMomUNom).

---

## Repeat across companies (memorize first)

1. Clustered vs non-clustered index
2. `IEnumerable` vs `IQueryable`
3. Top 2 salaries per department
4. Second / Nth highest salary
5. Duplicate emails or names (`GroupBy` + count > 1)
6. How does async/await work internally?
7. How does the middleware pipeline work?
8. SOLID + DIP / DI
9. React `useMemo` vs `useCallback`

---

## PwC — .NET Full Stack

### SQL

1. Clustered vs non-clustered index? When do you use each?
2. What is a CTE vs a temp table? When do you use each? Where is a temp table stored?
3. Write SQL for the top two salary holders per department
4. Find the Nth highest salary
5. How do you improve stored-procedure performance?

### .NET / ASP.NET Core

6. Implement custom middleware, step by step
7. What is `RequestDelegate`?
8. Explain JWT in detail
9. Service lifetimes — which did you use?
10. How does async/await work behind the scenes? Why is it faster?
11. How do you redirect HTTP to HTTPS?
12. Task vs Thread vs ValueTask
13. How do you do global exception handling?

### C#

14. Count occurrences of each character
15. Remove duplicate characters from an array
16. SOLID — real project examples (not banking)
17. Call a third-party API. Why not `new HttpClient()`?
18. Why inject an interface in DI instead of a concrete class?
19. Implicit vs explicit cast
20. Extension methods — including an extra parameter
21. Design patterns — types, and which two have you used?

### LINQ / EF Core

22. `IEnumerable` vs `IQueryable` — which is faster?
23. What are the EF migration commands?
24. How does SQL know a migration ran?
25. Immediate vs deferred execution. Return type without `ToList`?
26. LINQ: top two salaries per department

### React / JavaScript

27. What are React hooks? Explain them.
28. How does `useState` work with an empty vs filled array?
29. `useMemo` vs `useCallback` — real use cases
30. Write a counter with increment and decrement
31. `let a = 10; let b = "20";` log `a+b`, `a-b`, `a*b`

---

## Barclays — Senior Software Engineer (5+)

1. What is the output? (method hiding with `new`)
2. What is the output? (`virtual` + `override`)
3. Different ways to version an API
4. Why SOLID if we already have dependency injection?
5. Which SOLID principle does Bird / Ostrich violate?
6. How do you register multiple implementations of the same interface in DI?
7. LINQ and SQL: find duplicate email IDs
8. Compress consecutive characters (`aaabbccccd` → `a3b2c4d1`)
9. `ToList()` vs `AsNoTracking()`
10. `Dictionary` vs `ConcurrentDictionary`
11. `class` vs `record` (C# 9+)
12. Which design pattern is ASP.NET Core middleware?
13. How does middleware work internally?
14. What is the recommended middleware order?
15. Why authentication before authorization?
16. What is the iterator pattern?

---

## Dassault Systèmes — Lead Software Engineer (5–10 yrs)

### C# / ASP.NET Core

1. `IEnumerable` vs `IQueryable` vs `ICollection` vs `List` — when to use each?
2. `ref` vs `out` vs `in`
3. Explain async/await internally
4. Why must you not inject a scoped service into a singleton?
5. Middleware vs filters vs attributes — and request order
6. API rate limiting — threshold and status code

### LINQ

7. `First` / `FirstOrDefault` / `Single` / `SingleOrDefault`
8. Second-highest salary (LINQ)
9. Duplicate names (LINQ)

### React

10. `useState`, `useEffect`, `useMemo`, `useCallback`, `useRef`
11. What happens when React state changes?
12. Form validation in React (enterprise)

### SQL

13. Clustered vs non-clustered index
14. Second-highest salary (SQL) — two ways
15. `ROW_NUMBER` vs `RANK` vs `DENSE_RANK`
16. What does `PARTITION BY` do?
17. Top two highest-paid employees per department

### Azure

18. Azure App Service vs Azure Functions
19. Azure Service Bus — why messaging instead of a synchronous API call?
20. What is Azure Front Door?

### Architecture

21. Repository pattern (including generic)
22. Why a repository if EF Core already exists?
23. Microservices and how they talk
24. System design: employee task management

---

## Intela / Calc2 architecture

From [03-interview-talk-track.md](03-interview-talk-track.md).

1. Explain the HLD
2. Why microservices, not one calc API?
3. Why MediatR?
4. Why Mongo?
5. Sync vs async?
6. How do you not leak tenant data?
7. What fails in production that this demo hides?
8. What are the NFRs? (mechanisms vs quantified SLAs)
