'use client';

import { ChakraProvider, ColorModeScript } from '@chakra-ui/react';
import theme from '../theme';

interface UIProviderProps {
  children: React.ReactNode;
}

export function UIProvider({ children }: UIProviderProps) {
  return (
    <>
      <ColorModeScript initialColorMode={theme.config.initialColorMode} />
      <ChakraProvider theme={theme}>
        {children}
      </ChakraProvider>
    </>
  );
}

export default UIProvider; 