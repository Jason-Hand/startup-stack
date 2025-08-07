import React from 'react';
import {
  Modal as ChakraModal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  ModalProps,
  Button,
  useDisclosure
} from '@chakra-ui/react';

interface CustomModalProps extends Omit<ModalProps, 'children'> {
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
}

export const Modal: React.FC<CustomModalProps> = ({ 
  title,
  children,
  footer,
  size = 'md',
  onClose,
  isOpen,
  ...props 
}) => {
  return (
    <ChakraModal isOpen={isOpen} onClose={onClose} size={size} {...props}>
      <ModalOverlay />
      <ModalContent borderRadius="md">
        {title && (
          <ModalHeader fontFamily="Roboto, sans-serif">
            {title}
          </ModalHeader>
        )}
        <ModalCloseButton />
        <ModalBody fontFamily="Roboto, sans-serif">
          {children}
        </ModalBody>
        {footer && (
          <ModalFooter>
            {footer}
          </ModalFooter>
        )}
      </ModalContent>
    </ChakraModal>
  );
};

// Hook for modal state management
export const useModal = () => {
  return useDisclosure();
};

// Usage examples:
// const { isOpen, onOpen, onClose } = useModal();
// <Modal isOpen={isOpen} onClose={onClose} title="Example Modal">
//   <p>Modal content goes here</p>
// </Modal>

export default Modal; 