import { useState,useEffect } from "react";
import DonorsComponent from "../components/DonorsComponent";
//import type { Donor } from "../types/Donor";
import {DonorsService } from "../services/donors.service";
import type {IDonor, CreateDonor } from "../services/donors.service";
import { AuthService } from "../services/auth.service";
import { Alert, CircularProgress } from "@mui/material";

function DonorsContainer() {

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);  
  const [donors, setDonors] = useState<IDonor[]>([]);
  const [open, setOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [type, setType] = useState<"company" | "individual">("individual");
  const [active, setActive] = useState<boolean>(true);

//El arreglo de dependencias vacío [] indica que queremos ejecutar la consulta cuando se monta el componente.
  const loadDonors = async (): Promise<void> => {
  try {
    setLoading(true);
    setError(null);

    const token = AuthService.getToken();

    if (!token) {
      throw new Error("No se encontró el token de autenticación");
    }

    const data = await DonorsService.getAll(token);

    setDonors(data);

  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Error al obtener los donantes";

    setError(message);

  } finally {
    setLoading(false);
  }
};

useEffect(() => {
  void loadDonors();
}, []);

  const resetForm = () => {
  setName("");
  setEmail("");
  setPhone("");
  setAddress("");
  setType("individual");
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

const handleAddDonor = async (): Promise<void> => {
   try {
    const token = AuthService.getToken();

    if (!token) {
      throw new Error("No se encontró el token de autenticación");
    }

    if (!name.trim() || !email.trim() || !phone.trim()) {
      alert("Completá los campos obligatorios");
      return;
    }

    const newDonor: CreateDonor = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      address: address.trim(),
      type,
      active: true
    };

    await DonorsService.create(newDonor, token);

    handleClose();

    await loadDonors();

  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Error al crear el donante";

    alert(message);
  }
  };

 const handleEdit = (donor: IDonor) => {

  setEditingId(donor._id);
  setName(donor.name);
  setEmail(donor.email);
  setPhone(donor.phone);
  setAddress(donor.address ?? "");
  setType(donor.type );
  setActive(donor.active);
  setOpen(true);
};

const handleUpdateDonor = async (): Promise<void> => {
  try {
    if (!editingId) return;

    const token = AuthService.getToken();

    if (!token) {
      throw new Error("No se encontró el token de autenticación");
    }

    if (!name.trim() || !email.trim() || !phone.trim()) {
      alert("Completá los campos obligatorios");
      return;
    }

    const updatedDonor: Partial<CreateDonor> = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      address: address.trim(),
      type,
      active
    };

    await DonorsService.edit(
      editingId,
      updatedDonor,
      token
    );

    handleClose();

    await loadDonors();

  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Error al actualizar el donante";

    alert(message);
  }
};

const handleOpenDelete = (id: string) => {
  setDeleteId(id);
};

const handleCloseDelete = () => {
  setDeleteId(null);
};

const handleConfirmDelete = async (): Promise<void> => {
  try {
    if (!deleteId) return;

    const token = AuthService.getToken();

    if (!token) {
      throw new Error("No se encontró el token de autenticación");
    }

    await DonorsService.delete(deleteId, token);

    handleCloseDelete();

    await loadDonors();

  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Error al eliminar el donante";

    alert(message);
  }
};

  if (loading) {
  return <CircularProgress />;
  }

  if (error) {
  return <Alert severity="error">{error}</Alert>;
  }

  return (
    <DonorsComponent
      donors={donors}
      open={open}
      isEditing={editingId !== null}
      deleteOpen={deleteId !== null}
      name={name}
      email={email}
      phone={phone}
      address={address}
      type={type}
      active={active}
      onOpen={handleOpen}
      onClose={handleClose}
      onSave={editingId ? handleUpdateDonor : handleAddDonor}
      onEdit={handleEdit}
      onOpenDelete={handleOpenDelete}
      onCloseDelete={handleCloseDelete}
      onConfirmDelete={handleConfirmDelete}
      setName={setName}
      setEmail={setEmail}
      setPhone={setPhone}
      setAddress={setAddress}
      setType={setType}
      setActive={setActive}
    />
  );
}

export default DonorsContainer;