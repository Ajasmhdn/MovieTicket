# Movie Booking Admin

This project is an Angular application designed for managing a movie booking system. It provides an admin interface for handling various entities such as movies, theaters, screens, and showtimes.

## Project Structure

The project is organized as follows:

```
movie-booking-admin/
├── angular.json          # Angular CLI configuration
├── package.json          # Project dependencies and scripts
├── src/
│   ├── app/              # Main application code
│   │   ├── admin-home/   # Admin home layout components
│   │   ├── navbar/       # Navigation bar components
│   │   ├── sidebar/      # Sidebar components for CRUD operations
│   │   ├── movie/        # Movie management components (add, view, update, delete)
│   │   ├── theater/      # Theater management components (add, view, update, delete)
│   │   ├── screen/       # Screen management components (add, view, update, delete)
│   │   ├── showtime/     # Showtime management components (add, view, update, delete)
│   │   ├── services/     # Services for data management
│   │   ├── app-routing.module.ts  # Routing configuration
│   │   ├── app.component.ts        # Root component
│   │   ├── app.module.ts           # Root module
│   ├── tsconfig.json      # TypeScript configuration
└── README.md              # Project documentation
```

## Features

- **Admin Home**: A central dashboard for managing entities.
- **CRUD Operations**: Create, Read, Update, and Delete functionalities for movies, theaters, screens, and showtimes.
- **Responsive Design**: The layout is built using Flexbox for a responsive user experience.

## Getting Started

To run the project locally, follow these steps:

1. **Clone the repository**:
   ```
   git clone <repository-url>
   cd movie-booking-admin
   ```

2. **Install dependencies**:
   ```
   npm install
   ```

3. **Run the application**:
   ```
   ng serve
   ```

4. **Open your browser** and navigate to `http://localhost:4200`.

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.