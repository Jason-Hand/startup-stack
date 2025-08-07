import React from 'react';
import { Icon as ChakraIcon, IconProps } from '@chakra-ui/react';
import * as LucideIcons from 'lucide-react';

interface CustomIconProps extends Omit<IconProps, 'as'> {
  name: keyof typeof LucideIcons;
  size?: number;
}

export const Icon: React.FC<CustomIconProps> = ({ 
  name, 
  size = 20,
  color = "currentColor",
  ...props 
}) => {
  const IconComponent = LucideIcons[name] as React.ComponentType<any>;
  
  if (!IconComponent) {
    console.warn(`Icon "${name}" not found in Lucide React`);
    return null;
  }

  return (
    <ChakraIcon 
      as={IconComponent} 
      w={`${size}px`} 
      h={`${size}px`} 
      color={color}
      {...props} 
    />
  );
};

// Usage examples:
// <Icon name="Home" size={24} />
// <Icon name="User" color="blue.500" />
// <Icon name="Settings" size={16} />

// Available icons: Home, User, Settings, Search, Plus, Minus, ChevronRight, ChevronLeft, etc.
// Full list: https://lucide.dev/icons/


export default Icon; 