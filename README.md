# Employee Hierarchy Management System

This project is an Employee Hierarchy Management System built with .NET. It provides a RESTful API for managing employee positions, including creating, updating, retrieving, and deleting employee records, as well as managing their hierarchical relationships.

## Project Structure

The project is organized into three main layers:

- **API Layer**: Contains the controllers, models, and services for handling HTTP requests and business logic.
- **Core Layer**: Contains the core business logic and interfaces for the application.
- **Infrastructure Layer**: Contains the data access layer, including the database context and repositories.

## Technologies Used

- .NET 6 (or later)
- Entity Framework Core
- Swagger for API documentation
- Dependency Injection

## Setup Instructions

1. **Clone the repository**:
   ```
   git clone <repository-url>
   cd employee-hierarchy-backend
   ```

2. **Restore NuGet packages**:
   ```
   dotnet restore
   ```

3. **Update the database connection string** in `EmployeeHierarchy.API/appsettings.json` to match your local database setup.

4. **Run the migrations** to set up the database:
   ```
   dotnet ef database update --project EmployeeHierarchy.Infrastructure
   ```

5. **Run the application**:
   ```
   dotnet run --project EmployeeHierarchy.API
   ```

6. **Access the API documentation**:
   Open your browser and navigate to `http://localhost:5000/swagger` to view the Swagger UI.

## Usage

- Use the provided endpoints to manage employee positions.
- Refer to the Swagger documentation for detailed information on available endpoints and their usage.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.