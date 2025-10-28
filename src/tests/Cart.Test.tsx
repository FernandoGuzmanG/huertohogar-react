import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Cart from "../pages/Cart";

const mockNavigate = vi.fn();
vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual<typeof import("react-router-dom")>("react-router-dom");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

const mockConfirm = vi.fn();
vi.stubGlobal("confirm", mockConfirm);

describe("<Cart />", () => {
  const mockOnUpdateItem = vi.fn();
  const mockOnClearCart = vi.fn();

  const sampleItem = {
    id: "FR001",
    nombre: "Manzanas Fuji",
    precio: 1200,
    stock: 150,
    descripcion:
      "Manzanas Fuji crujientes y dulces, cultivadas en el Valle del Maule Perfectas para meriendas saludables o como ingrediente en postres. Estas manzanas son conocidas por su textura firme y su sabor equilibrado entre dulce y ácido.",
    categoria: "frutas",
    categoriaNombre: "Frutas Frescas",
    unidad: "kilo",
    origen: "Valle del Maule",
    imagen:
      "https://freshmate.cl/cdn/shop/files/manzanas_fuji_en_bowl_de_madera_21_11zon.webp?v=1724716431",
    cantidad: 2,
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("debería mostrar mensaje de carrito vacío cuando no hay productos", () => {
    render(
      <MemoryRouter>
        <Cart cartItems={[]} onUpdateItem={mockOnUpdateItem} onClearCart={mockOnClearCart} />
      </MemoryRouter>
    );

    expect(
      screen.getByText("Tu carrito está vacío. ¡Es hora de llenarlo con productos frescos!")
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Ir a la tienda/i })).toBeInTheDocument();
  });

  it("debería renderizar correctamente el producto y sus datos", () => {
    render(
      <MemoryRouter>
        <Cart cartItems={[sampleItem]} onUpdateItem={mockOnUpdateItem} onClearCart={mockOnClearCart} />
      </MemoryRouter>
    );

    expect(screen.getByText("Manzanas Fuji")).toBeInTheDocument();
    expect(screen.getByText(/Precio x kilo/i)).toBeInTheDocument();
    expect(screen.getByText(/\$2\.400 CLP/i)).toBeInTheDocument(); // 1200 * 2
  });

  it("debería incrementar la cantidad al presionar el botón +", () => {
    render(
      <MemoryRouter>
        <Cart cartItems={[sampleItem]} onUpdateItem={mockOnUpdateItem} onClearCart={mockOnClearCart} />
      </MemoryRouter>
    );

    const addButton = screen.getByRole("button", { name: "+" });
    fireEvent.click(addButton);

    expect(mockOnUpdateItem).toHaveBeenCalledWith("FR001", 3); // 2 + 1
  });

  it("debería decrementar la cantidad al presionar el botón -", () => {
    render(
      <MemoryRouter>
        <Cart cartItems={[sampleItem]} onUpdateItem={mockOnUpdateItem} onClearCart={mockOnClearCart} />
      </MemoryRouter>
    );

    const minusButton = screen.getByRole("button", { name: "-" });
    fireEvent.click(minusButton);

    expect(mockOnUpdateItem).toHaveBeenCalledWith("FR001", 1); // 2 - 1
  });

  it("debería confirmar y eliminar producto al presionar 'Eliminar'", () => {
    mockConfirm.mockReturnValueOnce(true);

    render(
      <MemoryRouter>
        <Cart cartItems={[sampleItem]} onUpdateItem={mockOnUpdateItem} onClearCart={mockOnClearCart} />
      </MemoryRouter>
    );

    const deleteButton = screen.getByRole("button", { name: "Eliminar" });
    fireEvent.click(deleteButton);

    expect(mockConfirm).toHaveBeenCalled();
    expect(mockOnUpdateItem).toHaveBeenCalledWith("FR001", 0);
  });

  it("no debería eliminar si el usuario cancela la confirmación", () => {
    mockConfirm.mockReturnValueOnce(false);

    render(
      <MemoryRouter>
        <Cart cartItems={[sampleItem]} onUpdateItem={mockOnUpdateItem} onClearCart={mockOnClearCart} />
      </MemoryRouter>
    );

    const deleteButton = screen.getByRole("button", { name: "Eliminar" });
    fireEvent.click(deleteButton);

    expect(mockOnUpdateItem).not.toHaveBeenCalled();
  });

  it("debería vaciar el carrito cuando se confirma 'Vaciar Carrito'", () => {
    mockConfirm.mockReturnValueOnce(true);

    render(
      <MemoryRouter>
        <Cart cartItems={[sampleItem]} onUpdateItem={mockOnUpdateItem} onClearCart={mockOnClearCart} />
      </MemoryRouter>
    );

    const clearButton = screen.getByRole("button", { name: /Vaciar Carrito/i });
    fireEvent.click(clearButton);

    expect(mockConfirm).toHaveBeenCalled();
    expect(mockOnClearCart).toHaveBeenCalled();
  });

  it("debería navegar a /checkout al hacer clic en 'Proceder al Pago'", () => {
    render(
      <MemoryRouter>
        <Cart cartItems={[sampleItem]} onUpdateItem={mockOnUpdateItem} onClearCart={mockOnClearCart} />
      </MemoryRouter>
    );

    const checkoutButton = screen.getByRole("button", { name: /Proceder al Pago/i });
    fireEvent.click(checkoutButton);

    expect(mockNavigate).toHaveBeenCalledWith("/checkout");
  });
});
