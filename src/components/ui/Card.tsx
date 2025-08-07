import React from 'react';
import { Box, BoxProps } from '@chakra-ui/react';

interface CustomCardProps extends BoxProps {
  variant?: 'outline' | 'filled' | 'elevated';
  size?: 'sm' | 'md' | 'lg';
}

export const Card: React.FC<CustomCardProps> = ({ 
  children, 
  variant = 'elevated',
  size = 'md',
  ...props 
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'outline':
        return {
          border: '1px solid',
          borderColor: 'gray.200',
          bg: 'white'
        };
      case 'filled':
        return {
          bg: 'gray.50',
          border: 'none'
        };
      case 'elevated':
      default:
        return {
          bg: 'white',
          boxShadow: 'md',
          border: 'none'
        };
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return { p: 3 };
      case 'lg':
        return { p: 6 };
      case 'md':
      default:
        return { p: 4 };
    }
  };

  return (
    <Box
      borderRadius="md"
      {...getVariantStyles()}
      {...getSizeStyles()}
      {...props}
    >
      {children}
    </Box>
  );
};

// Usage examples:
// <Card>Basic card content</Card>
// <Card variant="outline" size="lg">Outlined card</Card>
// <Card variant="filled">Filled background card</Card>

export default Card; 