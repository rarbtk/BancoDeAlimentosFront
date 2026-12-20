import { useState, useEffect } from "react";
import OrganizationsComponent from "../components/OrganizationsComponent";
import { OrganizationsService } from "../services/organizations.service.ts";
import type {IOrganization,CreateOrganization} from "../services/organizations.service.ts";
import { AuthService } from "../services/auth.service";
import { Alert, CircularProgress } from "@mui/material";

function OrganizationsContainer() {

const [organizations, setOrganizations] = useState<IOrganization[]>([]);
const [loading, setLoading] = useState<boolean>(false);
const [error, setError] = useState<string | null>(null);


const [open, setOpen] = useState(false);
const [editingId, setEditingId] = useState<string | null>(null);
const [deleteId, setDeleteId] = useState<string | null>(null);

const [name, setName] = useState("");
const [address, setAddress] = useState("");
const [email, setEmail] = useState("");
const [phone, setPhone] = useState("");
const [peopleCount, setPeopleCount] = useState("");
const [active, setActive] = useState<boolean>(true);



  const loadOrganizations = async (): Promise<void> => {
  try {
    setLoading(true);
    setError(null);

    const token = AuthService.getToken();

    if (!token) {
      throw new Error("No se encontró el token de autenticación");
    }

    const data = await OrganizationsService.getAll(token);

    setOrganizations(data);

  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Error al obtener las organizaciones";

    setError(message);

  } finally {
    setLoading(false);
  }
};


useEffect(() => {
  void loadOrganizations();
}, []);
  
 const resetForm = () => {
  setName("");
  setAddress("");
  setEmail("");
  setPhone("");
  setPeopleCount("");
  setActive(true);
  setEditingId(null);
};


  const handleOpen = () => {
    resetForm();
    setOpen(true);
  };

  const handleClose = () => {
    resetForm();
    setOpen(false);
  };

  const handleEdit = (organization: IOrganization) => {
  setEditingId(organization._id);
  setName(organization.name);
  setAddress(organization.address);
  setEmail(organization.email);
  setPhone(organization.phone);
  setPeopleCount(organization.peopleCount.toString());
  setActive(organization.active);

  setOpen(true);
};

  const handleSave = async (): Promise<void> => {
  try {
    const token = AuthService.getToken();

    if (!token) {
      throw new Error("No se encontró el token de autenticación");
    }

    // Validar campos obligatorios
    if (
      !name.trim() ||
      !address.trim() ||
      !phone.trim() ||
      !email.trim() ||
      !peopleCount.trim()
    ) {
      alert("Completá todos los campos");
      return;
    }

    // Validar cantidad de personas
    const count = Number(peopleCount);

    if (!Number.isSafeInteger(count) || count <= 0) {
      alert("La cantidad de personas debe ser un entero mayor a cero");
      return;
    }

    // Construir el objeto que enviaremos al backend
    const organization: CreateOrganization = {
      name: name.trim(),
      address: address.trim(),
      phone: phone.trim(),
      email: email.trim(),
      peopleCount: count,
      active: editingId ? active : true
    };

    // Determinar si estamos editando o creando
    if (editingId) {
      await OrganizationsService.edit(
        editingId,
        organization,
        token
      );
    } else {
      await OrganizationsService.create(
        organization,
        token
      );
    }

    // Cerrar y limpiar el formulario
    handleClose();

    // Actualizar la tabla desde el backend
    await loadOrganizations();

  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Error al guardar la organización";

    alert(message);
  }
};
  const handleOpenDelete = (id: string) => {
    console.log("Delete organization with ID:", id);
    setDeleteId(id);
  };

  const handleCloseDelete = () => {
    setDeleteId(null);
  };

  const handleConfirmDelete = async (): Promise<void> => {
    if (!deleteId) return;

    setOrganizations((currentOrganizations) =>
      currentOrganizations.filter(
        (organization) => organization._id !== deleteId
      )
    );
    await OrganizationsService.delete(deleteId, AuthService.getToken() || "");
    setDeleteId(null);
  };

  return (
    <OrganizationsComponent

      organizations={organizations}
      open={open}
      isEditing={editingId !== null}
      deleteOpen={deleteId !== null}
      name={name}
      address={address}
      peopleCount={peopleCount}
      phone={phone}
      email={email}
      active={active}
      onOpen={handleOpen}
      onClose={handleClose}
      onSave={handleSave}
      onEdit={handleEdit}
      onOpenDelete={handleOpenDelete}
      onCloseDelete={handleCloseDelete}
      onConfirmDelete={handleConfirmDelete}
      setName={setName}
      setAddress={setAddress}
      setPeopleCount={setPeopleCount}
      setPhone={setPhone}
      setEmail={setEmail}
      setActive={setActive}
    />
  );
}

export default OrganizationsContainer;