import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Notification from '../components/Notification';

describe('Notification Component', () => {

    const message = 'Producto añadido al carrito.';
    const className = 'cart-notification';

    // --- TEST 1: Renderiza cuando está visible ---
    it('debe renderizar el mensaje cuando está visible', () => {
        render(<Notification message={message} visible={true} />);
        
        expect(screen.getByText(message)).toBeInTheDocument();
        
        expect(screen.getByText(message)).toHaveClass(className);
    });

});