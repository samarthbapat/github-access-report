## Design Decisions

### GitHub REST API
The service uses the GitHub REST API to retrieve repositories and contributor information. Authentication is handled using a GitHub Personal Access Token stored in environment variables.

### Pagination Handling
GitHub API responses are paginated. The implementation retrieves repositories across multiple pages to ensure organizations with 100+ repositories are supported.

### Parallel API Calls
To improve performance, contributor data for repositories is fetched in parallel using `Promise.all()`. This reduces response time when processing many repositories.

### Caching
Node Cache is used to temporarily store the generated access report. This avoids repeated GitHub API calls for the same request and helps prevent API rate limit issues.

### Error Handling
The system gracefully skips repositories where contributor data cannot be retrieved instead of failing the entire request.

### Security
Sensitive data such as GitHub tokens are stored in `.env` and excluded from version control using `.gitignore`.## Architecture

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
