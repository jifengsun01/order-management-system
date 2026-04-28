# Order Management System

A simple order management app with a React frontend and ASP.NET Core backend.

## Prerequisites

- Node.js 20+
- .NET 8 SDK
- PostgreSQL (local install or Docker)

## Backend Setup

1. Update the connection string in `backend/OrderManagement.API/appsettings.json`:
   ```json
   "DefaultConnection": "Host=localhost;Database=omsdb;Username=postgres;Password=yourpassword"
   ```

2. Install the EF Core CLI tool (if not already installed):
   ```bash
   dotnet tool install --global dotnet-ef
   ```

3. Apply the database migration:
   ```bash
   cd backend/OrderManagement.API
   dotnet ef database update
   ```

4. Run the API:
   ```bash
   dotnet run
   ```
   The API runs on `http://localhost:5000`.

### Using Docker for PostgreSQL

```bash
docker run --name oms-postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=omsdb \
  -p 5432:5432 \
  -d postgres:16
```

## Frontend Setup

1. Install dependencies:
   ```bash
   cd frontend
   npm install
   ```

2. Start the dev server:
   ```bash
   npm run dev
   ```
   The app runs on `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/orders` | List all orders |
| GET | `/api/orders/{id}` | Get order with items |
| POST | `/api/orders` | Create order with items |
| PUT | `/api/orders/{id}` | Update customer name and status |
| DELETE | `/api/orders/{id}` | Delete order and its items |
