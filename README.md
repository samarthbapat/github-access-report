## Architecture

```
Client (Browser / Postman)
        │
        ▼
   Express API
   /api/access-report
        │
        ▼
   Report Controller
        │
        ▼
   Report Service
        │
        ▼
   GitHub Service
        │
        ▼
   GitHub REST API
```

The service fetches repositories from GitHub and aggregates contributor data to generate a user-to-repository access report.
