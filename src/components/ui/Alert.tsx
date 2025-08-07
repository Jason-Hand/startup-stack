import React from 'react';
import {
  Alert as ChakraAlert,
  AlertIcon,
  AlertTitle,
  AlertDescription,
  AlertProps
} from '@chakra-ui/react';

interface CustomAlertProps extends AlertProps {
  title?: string;
  description?: string;
  status?: 'error' | 'success' | 'warning' | 'info';
  variant?: 'subtle' | 'solid' | 'left-accent' | 'top-accent';
}

export const Alert: React.FC<CustomAlertProps> = ({ 
  title,
  description,
  children,
  status = 'info',
  variant = 'subtle',
  ...props 
}) => {
  return (
    <ChakraAlert 
      status={status} 
      variant={variant}
      borderRadius="md"
      fontFamily="Roboto, sans-serif"
      {...props}
    >
      <AlertIcon />
      {title && <AlertTitle>{title}</AlertTitle>}
      {description && <AlertDescription>{description}</AlertDescription>}
      {children}
    </ChakraAlert>
  );
};

// Usage examples:
// <Alert status="success" title="Success!" description="Data saved successfully" />
// <Alert status="error" variant="solid">
//   <AlertTitle>Error!</AlertTitle>
//   <AlertDescription>Something went wrong</AlertDescription>
// </Alert>
// <Alert status="warning">Custom warning content</Alert>

export default Alert; 