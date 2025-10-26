import React, { useState, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import type { User, CartItem } from '../App';

interface CheckoutProps {
    user: User | null;
    cartItems: CartItem[];
    onUpdateProfile: (updatedData: Partial<User>) => void;
    onClearCart: () => void;
}

// Constantes
const CHILE_PHONE_PREFIX = '+56 ';
const PHONE_MAX_LENGTH = 15; 
const RUT_MAX_LENGTH = 12;
const CARD_NUMBER_MAX_LENGTH = 19;
const CARD_EXPIRY_MAX_LENGTH = 5;

const Checkout: React.FC<CheckoutProps> = ({ user, cartItems, onUpdateProfile, onClearCart }) => {
    const navigate = useNavigate();

    // 1. Estados para la información de envío
    const [name, setName] = useState(user?.name || '');
    const [email, setEmail] = useState(user?.email || '');
    const [address, setAddress] = useState(user?.address || '');
    const [rut, setRut] = useState(user?.rut || ''); 
    
    const initialPhone = user?.phone?.startsWith(CHILE_PHONE_PREFIX) ? user.phone : CHILE_PHONE_PREFIX;
    const [phone, setPhone] = useState(initialPhone);

    // 2. Estado para el método de pago
    const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card'>('cash');

    // 3. Estados para el formulario de tarjeta
    const [cardNumber, setCardNumber] = useState('');
    const [cardHolder, setCardHolder] = useState('');
    const [cardExpiry, setCardExpiry] = useState('');
    const [cardCvv, setCardCvv] = useState('');

    // 4. Estados para errores
    const [errorName, setErrorName] = useState('');
    const [errorEmail, setErrorEmail] = useState('');
    const [errorAddress, setErrorAddress] = useState('');
    const [errorPhone, setErrorPhone] = useState('');
    const [errorRut, setErrorRut] = useState('');
    const [errorCardNumber, setErrorCardNumber] = useState('');
    const [errorCardHolder, setErrorCardHolder] = useState('');
    const [errorCardExpiry, setErrorCardExpiry] = useState('');
    const [errorCardCvv, setErrorCardCvv] = useState('');

    // Lógica de cálculo 
    const subtotal = cartItems.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    const shipping = subtotal > 0 ? 3500 : 0;
    const total = subtotal + shipping;

    const formattedPrice = (price: number): string => price.toLocaleString('es-CL');


    const checkRutDv = (rutBody: string, dv: string): boolean => {
        let sum = 0;
        let multiplier = 2;
        
        for (let i = rutBody.length - 1; i >= 0; i--) {
            sum += parseInt(rutBody.charAt(i)) * multiplier;
            multiplier++;
            if (multiplier === 8) {
                multiplier = 2;
            }
        }

        const remainder = sum % 11;
        const calculatedDv = 11 - remainder;

        let expectedDv = '';
        if (calculatedDv === 11) {
            expectedDv = '0';
        } else if (calculatedDv === 10) {
            expectedDv = 'K';
        } else {
            expectedDv = calculatedDv.toString();
        }

        return expectedDv === dv.toUpperCase();
    };

    // Función para formatear el RUT: XX.XXX.XXX-X
    const formatRut = useCallback((value: string): string => {
        const cleaned = value.replace(/[^0-9kK]/g, '');
        
        if (cleaned.length === 0) return '';

        // Separar el dígito verificador
        let body = cleaned.substring(0, cleaned.length - 1);
        const dv = cleaned.substring(cleaned.length - 1).toUpperCase();

        // Formatear el cuerpo con puntos
        body = body.replace(/\B(?=(\d{3})+(?!\d))/g, '.');

        // Reconstruir el RUT
        if (dv) {
            return `${body}-${dv}`;
        }
        return body;
    }, []);

    // --- Funciones de Formateo y Validación de Teléfono ---

    // Función para limpiar y formatear el número de teléfono
    const formatPhoneNumber = useCallback((value: string): string => {
        const rawNumber = value.replace(CHILE_PHONE_PREFIX, '').replace(/\D/g, '');
        const limitedNumber = rawNumber.substring(0, 9);
        
        if (limitedNumber.length === 0) {
            return CHILE_PHONE_PREFIX;
        }

        // Aplicar el formato: X XXXX XXXX
        let formatted = CHILE_PHONE_PREFIX;
        if (limitedNumber.length > 0) {
            formatted += limitedNumber.substring(0, 1);
        }
        if (limitedNumber.length > 1) {
            formatted += ' ' + limitedNumber.substring(1, 5);
        }
        if (limitedNumber.length > 5) {
            formatted += ' ' + limitedNumber.substring(5, 9);
        }

        return formatted;
    }, []);

    // --- Funciones de Formateo de Tarjeta ---

    const formatCardNumber = (value: string): string => {
        const cleaned = value.replace(/\D/g, '').substring(0, 16);
        return cleaned.match(/.{1,4}/g)?.join(' ') || cleaned;
    };

    const formatCardExpiry = (value: string): string => {
        const cleaned = value.replace(/\D/g, '').substring(0, 4);
        if (cleaned.length > 2) {
            return `${cleaned.substring(0, 2)}/${cleaned.substring(2, 4)}`;
        }
        return cleaned;
    };

    // --- Funciones de Validación ---

    const validarName = (value: string): boolean => {
        const error = !value.trim() ? 'El nombre es obligatorio.' : '';
        setErrorName(error);
        return !error;
    };

    const validarEmail = (value: string): boolean => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        let error = '';
        if (!value.trim()) {
            error = 'El email es obligatorio.';
        } else if (!emailRegex.test(value)) {
            error = 'Formato de email no válido.';
        }
        setErrorEmail(error);
        return !error;
    };

    const validarAddress = (value: string): boolean => {
        const error = !value.trim() ? 'La dirección de envío es obligatoria.' : '';
        setErrorAddress(error);
        return !error;
    };

    const validarPhone = (value: string): boolean => {
        const rawNumber = value.replace(CHILE_PHONE_PREFIX, '').replace(/\D/g, '');
        let error = '';
        if (rawNumber.length !== 9) {
            error = `El número de teléfono debe tener exactamente 9 dígitos (actual: ${rawNumber.length}).`;
        }
        setErrorPhone(error);
        return !error;
    };

    const validarRut = (value: string): boolean => {
        const cleaned = value.replace(/[^0-9kK]/g, '');
        
        let error = '';
        
        if (!cleaned) {
            error = 'El RUT es obligatorio.';
        } else if (cleaned.length < 8) {
            error = 'El RUT es demasiado corto.';
        } else {
            const body = cleaned.substring(0, cleaned.length - 1);
            const dv = cleaned.substring(cleaned.length - 1);

            if (!checkRutDv(body, dv)) {
                error = 'RUT inválido. El dígito verificador no coincide.';
            }
        }
        
        setErrorRut(error);
        return !error;
    };

    const validarCardNumber = (value: string): boolean => {
        const cleaned = value.replace(/\D/g, '');
        let error = '';
        if (cleaned.length !== 16) {
            error = 'El número de tarjeta debe tener 16 dígitos.';
        }
        setErrorCardNumber(error);
        return !error;
    };

    const validarCardHolder = (value: string): boolean => {
        const error = !value.trim() ? 'El nombre del titular es obligatorio.' : '';
        setErrorCardHolder(error);
        return !error;
    };

    const validarCardExpiry = (value: string): boolean => {
        const [monthStr, yearStr] = value.split('/');
        let error = '';

        if (value.length !== 5 || !monthStr || !yearStr) {
            error = 'Formato inválido (MM/AA).';
        } else {
            const month = parseInt(monthStr, 10);
            const year = parseInt(yearStr, 10);
            const currentYear = new Date().getFullYear() % 100;
            const currentMonth = new Date().getMonth() + 1;

            if (month < 1 || month > 12) {
                error = 'Mes inválido.';
            } else if (year < currentYear || (year === currentYear && month < currentMonth)) {
                error = 'Tarjeta expirada.';
            }
        }
        setErrorCardExpiry(error);
        return !error;
    };

    const validarCardCvv = (value: string): boolean => {
        const cleaned = value.replace(/\D/g, '');
        let error = '';
        if (cleaned.length < 3 || cleaned.length > 4) {
            error = 'CVV debe tener 3 o 4 dígitos.';
        }
        setErrorCardCvv(error);
        return !error;
    };

    // --- Manejadores de Cambio ---

    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const input = e.target.value;
        if (!input.startsWith(CHILE_PHONE_PREFIX)) {
            setPhone(CHILE_PHONE_PREFIX);
            return;
        }

        const rawNumber = input.replace(CHILE_PHONE_PREFIX, '').replace(/\D/g, '');
        if (rawNumber.length > 9) {
            return;
        }
        
        const formatted = formatPhoneNumber(input);
        setPhone(formatted);
        validarPhone(formatted);
    };

    const handleRutChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const input = e.target.value;
        const formatted = formatRut(input);
        setRut(formatted);
        validarRut(formatted);
    };

    const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const formatted = formatCardNumber(e.target.value);
        setCardNumber(formatted);
        validarCardNumber(formatted);
    };

    const handleCardExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const formatted = formatCardExpiry(e.target.value);
        setCardExpiry(formatted);
        validarCardExpiry(formatted);
    };

    const handleCardCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const cleaned = e.target.value.replace(/\D/g, '').substring(0, 4);
        setCardCvv(cleaned);
        validarCardCvv(cleaned);
    };

    // --- Manejador de Submit ---

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        // Validaciones de Envío
        const isNameValid = validarName(name);
        const isEmailValid = validarEmail(email);
        const isAddressValid = validarAddress(address);
        const isPhoneValid = validarPhone(phone); 
        const isRutValid = validarRut(rut);

        let isCardValid = true;

        if (paymentMethod === 'card') {
            // Validaciones de Tarjeta
            const isNumValid = validarCardNumber(cardNumber);
            const isHolderValid = validarCardHolder(cardHolder);
            const isExpiryValid = validarCardExpiry(cardExpiry);
            const isCvvValid = validarCardCvv(cardCvv);
            isCardValid = isNumValid && isHolderValid && isExpiryValid && isCvvValid;
        }

        if (isNameValid && isEmailValid && isAddressValid && isPhoneValid && isRutValid && isCardValid) {
            // 1. Actualizar el perfil del usuario si está loggeado
            if (user) {
                onUpdateProfile({ name, email, address, phone, rut });
            }

            // 2. Simular el pago
            const confirmation = window.confirm(
                `Confirmas el pedido por un total de $${formattedPrice(total)} CLP. Método: ${paymentMethod === 'cash' ? 'Efectivo en Puerta' : 'Tarjeta'}`
            );

            if (confirmation) {
                onClearCart();
                alert('¡Pedido realizado con éxito! Gracias por tu compra. 😊');
                navigate('/');
            } else {
                alert('Pedido cancelado.');
            }
        } else {
            alert('Por favor, corrige los errores en el formulario de envío y/o pago.');
        }
    };

    // Determinar si el botón de pago debe estar deshabilitado
    const isFormInvalid = !name || !email || !address || !phone || !rut || !!errorName || !!errorEmail || !!errorAddress || !!errorPhone || !!errorRut;
    
    const isCardFormInvalid = paymentMethod === 'card' && (
        !cardNumber || !cardHolder || !cardExpiry || !cardCvv ||
        !!errorCardNumber || !!errorCardHolder || !!errorCardExpiry || !!errorCardCvv
    );

    const isButtonDisabled = isFormInvalid || isCardFormInvalid;


    if (cartItems.length === 0) {
        return (
            <main className="container py-5" style={{ minHeight: '80vh', marginTop: '70px', textAlign: 'center' }}>
                <h1 className="text-danger">Carrito Vacío</h1>
                <p className="lead">No puedes proceder al pago sin productos en el carrito.</p>
                <Link to="/" className="btn btn-primary mt-3">Volver a la Tienda</Link>
            </main>
        );
    }

    return (
        <main className="container py-5" style={{ minHeight: '80vh', marginTop: '70px' }}>
            <h1 className="mb-4" style={{ color: '#2E8B57' }}>Finalizar Compra</h1>
            <hr />

            <form onSubmit={handleSubmit}>
                <div className="row">
                    {/* COLUMNA 1: Información de Envío y Pago */}
                    <div className="col-lg-8">
                        <div className="card shadow-sm mb-4">
                            <div className="card-header bg-success text-white">
                                <h4 className="mb-0">1. Información de Envío</h4>
                            </div>
                            <div className="card-body">
                                <div className="row">
                                    {/* Nombre */}
                                    <div className="col-md-6 mb-3">
                                        <label htmlFor="checkout-name" className="form-label">Nombre Completo</label>
                                        <input
                                            type="text"
                                            id="checkout-name"
                                            className={`form-control ${errorName ? 'is-invalid' : ''}`}
                                            value={name}
                                            onChange={(e) => {
                                                setName(e.target.value);
                                                validarName(e.target.value);
                                            }}
                                            onBlur={() => validarName(name)}
                                        />
                                        {errorName && <div className="text-danger mt-1">{errorName}</div>}
                                    </div>
                                    {/* Email */}
                                    <div className="col-md-6 mb-3">
                                        <label htmlFor="checkout-email" className="form-label">Correo Electrónico</label>
                                        <input
                                            type="email"
                                            id="checkout-email"
                                            className={`form-control ${errorEmail ? 'is-invalid' : ''}`}
                                            value={email}
                                            onChange={(e) => {
                                                setEmail(e.target.value);
                                                validarEmail(e.target.value);
                                            }}
                                            onBlur={() => validarEmail(email)}
                                        />
                                        {errorEmail && <div className="text-danger mt-1">{errorEmail}</div>}
                                    </div>
                                </div>

                                {/* RUT y Teléfono */}
                                <div className="row">
                                    {/* RUT */}
                                    <div className="col-md-6 mb-3">
                                        <label htmlFor="checkout-rut" className="form-label">RUT (Ej: 12.345.678-9)</label>
                                        <input
                                            type="text"
                                            id="checkout-rut"
                                            className={`form-control ${errorRut ? 'is-invalid' : ''}`}
                                            value={rut}
                                            maxLength={RUT_MAX_LENGTH}
                                            onChange={handleRutChange}
                                            onBlur={() => validarRut(rut)}
                                        />
                                        {errorRut && <div className="text-danger mt-1">{errorRut}</div>}
                                    </div>
                                    {/* Teléfono */}
                                    <div className="col-md-6 mb-3">
                                        <label htmlFor="checkout-phone" className="form-label">Teléfono de Contacto (Ej: +56 X XXXX XXXX)</label>
                                        <input
                                            type="tel"
                                            id="checkout-phone"
                                            className={`form-control ${errorPhone ? 'is-invalid' : ''}`}
                                            value={phone}
                                            maxLength={PHONE_MAX_LENGTH}
                                            onChange={handlePhoneChange}
                                            onBlur={() => validarPhone(phone)}
                                        />
                                        {errorPhone && <div className="text-danger mt-1">{errorPhone}</div>}
                                    </div>
                                </div>
                                
                                {/* Dirección */}
                                <div className="mb-3">
                                    <label htmlFor="checkout-address" className="form-label">Dirección de Envío</label>
                                    <input
                                        type="text"
                                        id="checkout-address"
                                        className={`form-control ${errorAddress ? 'is-invalid' : ''}`}
                                        value={address}
                                        onChange={(e) => {
                                            setAddress(e.target.value);
                                            validarAddress(e.target.value);
                                        }}
                                        onBlur={() => validarAddress(address)}
                                    />
                                    {errorAddress && <div className="text-danger mt-1">{errorAddress}</div>}
                                </div>
                            </div>
                        </div>

                        {/* 2. Método de Pago */}
                        <div className="card shadow-sm mb-4">
                            <div className="card-header bg-success text-white">
                                <h4 className="mb-0">2. Método de Pago</h4>
                            </div>
                            <div className="card-body">
                                <div className="form-check mb-2">
                                    <input
                                        className="form-check-input"
                                        type="radio"
                                        name="paymentMethod"
                                        id="paymentCash"
                                        value="cash"
                                        checked={paymentMethod === 'cash'}
                                        onChange={() => setPaymentMethod('cash')}
                                    />
                                    <label className="form-check-label" htmlFor="paymentCash">
                                        Efectivo en Puerta / Transferencia
                                    </label>
                                </div>
                                <div className="form-check">
                                    <input
                                        className="form-check-input"
                                        type="radio"
                                        name="paymentMethod"
                                        id="paymentCard"
                                        value="card"
                                        checked={paymentMethod === 'card'}
                                        onChange={() => setPaymentMethod('card')}
                                    />
                                    <label className="form-check-label" htmlFor="paymentCard">
                                        Tarjeta de Crédito / Débito
                                    </label>
                                </div>

                                {paymentMethod === 'card' && (
                                    <div className="mt-4 p-3 border rounded">
                                        <h5 className="mb-3">Datos de la Tarjeta</h5>
                                        
                                        {/* Número de Tarjeta */}
                                        <div className="mb-3">
                                            <label htmlFor="card-number" className="form-label">Número de Tarjeta</label>
                                            <input
                                                type="text"
                                                id="card-number"
                                                className={`form-control ${errorCardNumber ? 'is-invalid' : ''}`}
                                                value={cardNumber}
                                                maxLength={CARD_NUMBER_MAX_LENGTH}
                                                onChange={handleCardNumberChange}
                                                onBlur={() => validarCardNumber(cardNumber)}
                                                placeholder="XXXX XXXX XXXX XXXX"
                                            />
                                            {errorCardNumber && <div className="text-danger mt-1">{errorCardNumber}</div>}
                                        </div>

                                        {/* Nombre del Titular */}
                                        <div className="mb-3">
                                            <label htmlFor="card-holder" className="form-label">Nombre del Titular</label>
                                            <input
                                                type="text"
                                                id="card-holder"
                                                className={`form-control ${errorCardHolder ? 'is-invalid' : ''}`}
                                                value={cardHolder}
                                                onChange={(e) => {
                                                    setCardHolder(e.target.value);
                                                    validarCardHolder(e.target.value);
                                                }}
                                                onBlur={() => validarCardHolder(cardHolder)}
                                                placeholder="Nombre como aparece en la tarjeta"
                                            />
                                            {errorCardHolder && <div className="text-danger mt-1">{errorCardHolder}</div>}
                                        </div>

                                        <div className="row">
                                            {/* Fecha de Vencimiento */}
                                            <div className="col-md-6 mb-3">
                                                <label htmlFor="card-expiry" className="form-label">Vencimiento (MM/AA)</label>
                                                <input
                                                    type="text"
                                                    id="card-expiry"
                                                    className={`form-control ${errorCardExpiry ? 'is-invalid' : ''}`}
                                                    value={cardExpiry}
                                                    maxLength={CARD_EXPIRY_MAX_LENGTH}
                                                    onChange={handleCardExpiryChange}
                                                    onBlur={() => validarCardExpiry(cardExpiry)}
                                                    placeholder="MM/AA"
                                                />
                                                {errorCardExpiry && <div className="text-danger mt-1">{errorCardExpiry}</div>}
                                            </div>

                                            {/* CCV/CVC */}
                                            <div className="col-md-6 mb-3">
                                                <label htmlFor="card-cvv" className="form-label">CCV/CVC</label>
                                                <input
                                                    type="text"
                                                    id="card-cvv"
                                                    className={`form-control ${errorCardCvv ? 'is-invalid' : ''}`}
                                                    value={cardCvv}
                                                    maxLength={4}
                                                    onChange={handleCardCvvChange}
                                                    onBlur={() => validarCardCvv(cardCvv)}
                                                    placeholder="123"
                                                />
                                                {errorCardCvv && <div className="text-danger mt-1">{errorCardCvv}</div>}
                                            </div>
                                        </div>

                                        <div className="alert alert-info mt-3">
                                            Al confirmar, el pedido se procesará.
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* COLUMNA 2: Resumen del Pedido */}
                    <div className="col-lg-4">
                        <div className="card bg-light shadow-sm">
                            <div className="card-header bg-warning text-dark">
                                <h4 className="mb-0">Resumen del Pedido</h4>
                            </div>
                            <div className="card-body">
                                <div className="d-flex justify-content-between mb-2">
                                    <span>Subtotal ({cartItems.length} items):</span>
                                    <span>${formattedPrice(subtotal)} CLP</span>
                                </div>
                                <div className="d-flex justify-content-between mb-2">
                                    <span>Envío:</span>
                                    <span>${formattedPrice(shipping)} CLP</span>
                                </div>
                                <hr />
                                <div className="d-flex justify-content-between fw-bold fs-5 text-success">
                                    <span>Total a Pagar:</span>
                                    <span>${formattedPrice(total)} CLP</span>
                                </div>
                                <hr />
                                <button
                                    type="submit"
                                    className="btn btn-lg w-100"
                                    style={{ backgroundColor: '#FFD700', color: '#000', fontWeight: 'bold' }}
                                    disabled={isButtonDisabled}
                                >
                                    Confirmar Pedido y Pagar
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </main>
    );
};

export default Checkout;
