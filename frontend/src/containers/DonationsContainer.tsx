import { useEffect, useState } from "react";
import DonationsComponent from "../components/DonationsComponent";
import { DonorsService, type IDonor } from "../services/donors.service";
import { AuthService } from "../services/auth.service";
import { donationsService, type CreateDonation, type IDonations } from "../services/donations.service";

function DonationsContainer() {
  const [donations, setDonations] = useState<IDonations[]>([]);
  const [donors,setDonors] =useState<IDonor[]>([]);


  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [status, setStatus] = useState<IDonations["status"]>("available");
  const [donorId, setDonorId] = useState("");
  const [product, setProduct] = useState("");
  const [quantity, setQuantity] = useState("");
  const [expirationDate, setExpirationDate] = useState("");

  const loadDonorsAndDonations = async (): Promise<void> => {
      try {
        setLoading(true);
        setError(null);

        const token = AuthService.getToken();

        if (!token) {
          throw new Error("No se encontró el token de autenticación");
        }

      const [donorsData, donationsData] = await Promise.all([
            DonorsService.getAll(token),
            donationsService.getAll(token),
          ]);

          setDonors(donorsData);
          setDonations(donationsData);


}catch (error) {
        if (error instanceof Error) {
          setError(error.message);
        } else {
          alert(error);
          setError("Ocurrió un error desconocido");
        }
  
  
  };
 }

  useEffect(() => {
          void loadDonorsAndDonations();
  }, []);

  const resetForm = () => {
    setDonorId("");
    setProduct("");
    setQuantity("");
    setExpirationDate("");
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

  const handleEdit = (donation: IDonations) => {
    setEditingId(donation._id);
    setDonorId(donation.donorId);
    setProduct(donation.product);
    setQuantity(donation.quantity.toString());
    setExpirationDate(donation.expirationDate.slice(0, 10));
    setOpen(true);
  };

  const handleAddDonation = async(): Promise<void> => {

try{ 
  if (!donorId || !product || !quantity || !expirationDate) {
      alert("Complete todos los campos");
      return;
    }

    const selectedDonor = donors.find(
      (donor) => donor._id === donorId
    );  

    if (!selectedDonor) return;

    const newDonation: CreateDonation = {
      donorId,
      product,
      quantity: Number(quantity),
      status: "available",
      expirationDate,
    };

    try {
      const token = AuthService.getToken();
      if (!token) {
        throw new Error("No se encontró el token de autenticación");
      }
      await donationsService.create(newDonation, token);

      handleClose();
      await loadDonorsAndDonations();

    } catch (error) {
      alert(error);
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Ocurrió un error desconocido");
      }
    }}catch (error) {
        alert(error);

}

   
  };


  const handleUpdateDonation =async (): Promise<void> => {

    try{
if (!donorId || !product || !quantity || !expirationDate) {
      alert("Complete todos los campos");
      return;
    }

    const selectedDonor = donors.find(
      (donor) => donor._id === donorId
    );

    if (!selectedDonor) return;
  
    const token = AuthService.getToken();
    if (!token) {
      throw new Error("No se encontró el token de autenticación");
    }

  await donationsService.update(editingId!, {
      donorId,
      status,
      product,
      quantity: Number(quantity),
      expirationDate,
    }, token);


    resetForm();
    setOpen(false);
    handleClose();

   void loadDonorsAndDonations();
    }catch (error) {
      alert(error);
    }

    

  };


  

  const handleSave = () => {
    if (editingId) {
      handleUpdateDonation();
    } else {
      handleAddDonation();
    }
  };

  const handleOpenDelete = (id: string) => {
    setDeleteId(id);
  };

  const handleCloseDelete = () => {
    setDeleteId(null);
  };

  const handleConfirmDelete = async():Promise<void>=> {
    if (!deleteId) return;

  
    await donationsService.delete(deleteId, AuthService.getToken() || "");
    setDonations((currentDonations) =>
      currentDonations.filter(
        (donation) => donation._id !== deleteId
      )
    );
    setDeleteId(deleteId);
    handleCloseDelete();

  };

  return (
    <DonationsComponent
      donations={donations}
      donors={donors}
      open={open}
      isEditing={editingId !== null}
      deleteOpen={deleteId !== null}
      donorId={donorId}
      product={product}
      quantity={quantity}
      expirationDate={expirationDate}
      status={status}
      onOpen={handleOpen}
      onClose={handleClose}
      onSave={handleSave}
      onEdit={handleEdit}
      onOpenDelete={handleOpenDelete}
      onCloseDelete={handleCloseDelete}
      onConfirmDelete={handleConfirmDelete}
      setDonorId={setDonorId}
      setProduct={setProduct}
      setQuantity={setQuantity}
      setExpirationDate={setExpirationDate}
      setStatus={setStatus}
    />
  );
}
  
export default DonationsContainer;