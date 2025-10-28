import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ProfileManager from "../pages/ProfileManager";

// 🔹 Simulación de useNavigate
const mockNavigate = vi.fn();
vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual<typeof import("react-router-dom")>("react-router-dom");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe("<ProfileManager />", () => {
  const mockOnUpdateProfile = vi.fn();
  const mockUser = {
    name: "Juan Pérez",
    email: "juan@correo.com",
    isLoggedIn: true,
    bio: "Hola, soy Juan.",
    address: "Calle Falsa 123",
  };

  it("debería renderizar correctamente los campos y el título", () => {
    render(
      <MemoryRouter>
        <ProfileManager user={mockUser} onUpdateProfile={mockOnUpdateProfile} />
      </MemoryRouter>
    );

    expect(screen.getByText(/Gestión de Perfil de Juan Pérez/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Nombre visible/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Biografía/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Dirección de Envío/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Guardar Cambios/i })).toBeInTheDocument();
  });

  it("debería mostrar error si el nombre está vacío", async () => {
    render(
      <MemoryRouter>
        <ProfileManager user={mockUser} onUpdateProfile={mockOnUpdateProfile} />
      </MemoryRouter>
    );

    const nameInput = screen.getByLabelText(/Nombre visible/i);
    const saveButton = screen.getByRole("button", { name: /Guardar Cambios/i });

    // Dejar el nombre vacío
    fireEvent.change(nameInput, { target: { value: "" } });
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(screen.getByText("El nombre visible es obligatorio.")).toBeInTheDocument();
    });
  });

  it("debería mostrar error si la biografía supera los 200 caracteres", async () => {
    render(
      <MemoryRouter>
        <ProfileManager user={mockUser} onUpdateProfile={mockOnUpdateProfile} />
      </MemoryRouter>
    );

    const bioInput = screen.getByLabelText(/Biografía/i);
    const textoLargo = "a".repeat(205);

    fireEvent.change(bioInput, { target: { value: textoLargo } });
    fireEvent.blur(bioInput);

    await waitFor(() => {
      expect(
        screen.getByText(/La biografía no puede superar los 200 caracteres/)
      ).toBeInTheDocument();
    });
  });

  it("debería llamar a onUpdateProfile y mostrar mensaje de éxito si todo es válido", async () => {
    render(
      <MemoryRouter>
        <ProfileManager user={mockUser} onUpdateProfile={mockOnUpdateProfile} />
      </MemoryRouter>
    );

    const nameInput = screen.getByLabelText(/Nombre visible/i);
    const bioInput = screen.getByLabelText(/Biografía/i);
    const addressInput = screen.getByLabelText(/Dirección/i);
    const saveButton = screen.getByRole("button", { name: /Guardar Cambios/i });

    fireEvent.change(nameInput, { target: { value: "Pedro" } });
    fireEvent.change(bioInput, { target: { value: "Nueva biografía válida" } });
    fireEvent.change(addressInput, { target: { value: "Av. Siempre Viva 742" } });

    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(mockOnUpdateProfile).toHaveBeenCalledWith({
        name: "Pedro",
        bio: "Nueva biografía válida",
        address: "Av. Siempre Viva 742",
      });

      expect(
        screen.getByText("Perfil actualizado con éxito. Redirigiendo...")
      ).toBeInTheDocument();
    });
  });
});
