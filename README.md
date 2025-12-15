# Retool Dashboard Components

Custom React components for Retool dashboard with authentication-based CRUD operations and public view functionality.

## Features

- **Authentication System**: Login/logout with user session management
- **CRUD Operations**: Create, Read, Update, Delete dashboard items (for authenticated users)
- **Public View**: Read-only dashboard view for non-authenticated users
- **TypeScript Support**: Fully typed components for better development experience
- **Retool Integration**: Built specifically for Retool's custom component framework

## Project Structure

```
src/
├── components/
│   ├── Dashboard.tsx          # Main dashboard component
│   ├── AuthComponent.tsx      # Login/logout component
│   └── CrudComponent.tsx      # CRUD operations component
├── context/
│   └── AuthContext.tsx        # Authentication state management
├── types/
│   └── index.ts              # TypeScript type definitions
├── styles.css                # Component styling
└── index.ts                  # Main export file
```

## Usage

### In Retool

1. Build the project: `npm run build:retool`
2. Upload the generated files to your Retool custom component
3. Use the `Dashboard` component with these props:

```javascript
// For public view (read-only)
<Dashboard isPublicView={true} />

// For authenticated view (full CRUD)
<Dashboard isPublicView={false} />
```

### Component Props

#### Dashboard Component
- `isPublicView?: boolean` - Whether to show public (read-only) or authenticated view

#### RetoolComponentProps (for advanced integration)
- `model?: any` - Retool model data
- `updateModel?: (newModel: any) => void` - Function to update Retool model
- `height?: number` - Component height
- `width?: number` - Component width

## Development

### Setup
```bash
npm install
```

### Development Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Build for Retool
```bash
npm run build:retool
```

### Type Checking
```bash
npm run type-check
```

### Linting
```bash
npm run lint
```

## Authentication

The current implementation uses mock authentication for demonstration. In a production environment, you should:

1. Replace the mock authentication in `AuthContext.tsx` with your actual authentication service
2. Implement proper session management
3. Add proper error handling and validation
4. Consider implementing token-based authentication for security

## Customization

### Styling
Modify `src/styles.css` to customize the appearance of the components.

### Data Management
Replace the mock data in `CrudComponent.tsx` with your actual data source (API calls, database connections, etc.).

### Authentication Logic
Update the authentication logic in `AuthContext.tsx` to integrate with your authentication provider.

## Deployment to Retool

1. Run `npm run build:retool`
2. Locate the built files in the `dist/` directory
3. In Retool, create a new Custom Component
4. Upload the JavaScript file and any CSS files
5. Configure your component props as needed

## Browser Support

This component supports all modern browsers that support ES2015+ features.

## License

MIT