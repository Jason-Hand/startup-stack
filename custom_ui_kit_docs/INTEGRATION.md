# Chakra UI Kit Integration Guide

## Quick Setup

### 1. Install Dependencies
```bash
npm install @chakra-ui/react @emotion/react @emotion/styled framer-motion
```

### 2. Setup Provider
Wrap your app with the ChakraProvider and import the custom theme:

```tsx
// app/layout.tsx or pages/_app.tsx
import { ChakraProvider } from '@chakra-ui/react';
import theme from './src/theme';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ChakraProvider theme={theme}>
          {children}
        </ChakraProvider>
      </body>
    </html>
  );
}
```

### 3. Use Components
```tsx
import { Button } from '@chakra-ui/react';

export default function HomePage() {
  return (
    <div>
      <Button colorScheme="primary" size="lg">
        Get Started
      </Button>
    </div>
  );
}
```

## Migration Steps

1. Install dependencies using npm install
2. Copy theme files to src/theme/
3. Copy components to src/components/ui/
4. Update your main app file to import the theme
5. Replace existing components with generated ones

## Compatibility Notes

- Compatible with React 18+
- TypeScript support included
- Responsive design built-in
- Customizable via theme configuration

## Customization

Your theme includes:
- **Primary Color**: #30b4cf
- **Typography**: Roboto font family
- **Button Style**: Rounded border radius
- **Shadow**: Medium elevation
- **Icons**: Lucide icon library

## Advanced Usage

### Custom Color Schemes
Your primary color is automatically available as a color scheme:

```tsx
<Button colorScheme="primary">Primary Button</Button>
<Badge colorScheme="primary">Primary Badge</Badge>
```

### Dark Mode Support
The theme includes automatic dark mode support:

```tsx
import { useColorMode } from '@chakra-ui/react';

function ThemeToggle() {
  const { colorMode, toggleColorMode } = useColorMode();
  return (
    <Button onClick={toggleColorMode}>
      Toggle {colorMode === 'light' ? 'Dark' : 'Light'}
    </Button>
  );
}
```

## Documentation

- [Chakra UI Documentation](https://chakra-ui.com/docs)
- [Theme Customization](https://chakra-ui.com/docs/styled-system/customize-theme)
- [Component Library](https://chakra-ui.com/docs/components) 