import React from 'react';
import { Badge as ChakraBadge, BadgeProps } from '@chakra-ui/react';

interface CustomBadgeProps extends BadgeProps {
  variant?: 'solid' | 'subtle' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

export const Badge: React.FC<CustomBadgeProps> = ({ 
  children,
  variant = 'solid',
  size = 'md',
  colorScheme = 'primary',
  ...props 
}) => {
  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return { fontSize: 'xs', px: 1, py: 0.5 };
      case 'lg':
        return { fontSize: 'sm', px: 3, py: 1 };
      case 'md':
      default:
        return { fontSize: 'xs', px: 2, py: 1 };
    }
  };

  return (
    <ChakraBadge
      variant={variant}
      colorScheme={colorScheme}
      borderRadius="md"
      fontFamily="Roboto, sans-serif"
      {...getSizeStyles()}
      {...props}
    >
      {children}
    </ChakraBadge>
  );
};

// Usage examples:
// <Badge>Default</Badge>
// <Badge variant="outline" colorScheme="green">Success</Badge>
// <Badge variant="subtle" size="lg">Large Badge</Badge>

export default Badge; 