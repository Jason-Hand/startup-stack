import React from 'react';
import { Button as ChakraButton, ButtonProps } from '@chakra-ui/react';
import { ChevronRight, Plus, Download } from 'lucide-react';

interface CustomButtonProps extends ButtonProps {
  variant?: 'solid' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  leftIcon?: React.ReactElement;
  rightIcon?: React.ReactElement;
}

export const Button: React.FC<CustomButtonProps> = ({ 
  children, 
  variant = 'solid',
  size = 'md',
  leftIcon,
  rightIcon,
  ...props 
}) => {
  return (
    <ChakraButton
      variant={variant}
      size={size}
      colorScheme="primary"
      borderRadius="md"
      boxShadow="md"
      fontFamily="Roboto, sans-serif"
      leftIcon={leftIcon}
      rightIcon={rightIcon}
      transition="all 0.2s ease"
      {...props}
    >
      {children}
    </ChakraButton>
  );
};

// Usage examples with lucide icons:
// <Button leftIcon={<Plus size={16} />}>Add Item</Button>
// <Button rightIcon={<ChevronRight size={16} />}>Continue</Button>
// <Button leftIcon={<Download size={16} />} variant="outline">Download</Button>

export default Button; 