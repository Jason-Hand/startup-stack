import React from 'react';
import { Input as ChakraInput, InputProps } from '@chakra-ui/react';

interface CustomInputProps extends InputProps {
  variant?: 'outline' | 'filled' | 'flushed' | 'unstyled';
  size?: 'xs' | 'sm' | 'md' | 'lg';
}

export const Input: React.FC<CustomInputProps> = ({ 
  variant = 'outline',
  size = 'md',
  ...props 
}) => {
  return (
    <ChakraInput
      variant={variant}
      size={size}
      borderRadius="md"
      fontFamily="Roboto, sans-serif"
      focusBorderColor="primary.500"
      errorBorderColor="red.500"
      transition="all 0.2s ease"
      {...props}
    />
  );
};

// Usage examples:
// <Input placeholder="Enter your name" />
// <Input variant="filled" size="lg" placeholder="Large filled input" />
// <Input variant="flushed" placeholder="Flushed input" />

export default Input; 