import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";

import LayoutComponent from "./LayoutComponent";
import type { IDonor } from "../services/donors.service";


type DonorsComponentProps = {
  donors: IDonor[];

  open: boolean;
  isEditing: boolean;
  deleteOpen: boolean;
  address: string; 
  name: string;
  email: string;
  phone: string;
  type: "company" | "individual";
  active: boolean;

  onOpen: () => void;
  onClose: () => void;
  onSave: () => void;

  onEdit: (donor: IDonor) => void;

  onOpenDelete: (id: string) => void;
  onCloseDelete: () => void;
  onConfirmDelete: () => void;

  setName: (value: string) => void;
  setEmail: (value: string) => void;
  setPhone: (value: string) => void;
  setAddress: (value: string) => void;
  setType: (value: "company" | "individual") => void;
  setActive: (value: boolean) => void;
};

function DonorsComponent({
  donors,
  open,
  isEditing,
  name,
  email,
  phone,
  address,
  type,
  active,
  onOpen,
  onClose,
  onSave,
  onEdit,
  deleteOpen,
  onOpenDelete,
  onCloseDelete,
  onConfirmDelete,
  setName,
  setEmail,
  setPhone,
  setAddress,
  setType,
  setActive
}: DonorsComponentProps) {
  return (
    <LayoutComponent>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Typography variant="h4">
          Donantes
        </Typography>

        <Button variant="contained" onClick={onOpen}>
          Nuevo donante
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Nombre</TableCell>
              <TableCell>Tipo</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Dirección</TableCell>
              <TableCell>Telefono</TableCell>
              <TableCell>Estado</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {donors.map((donor) => (
              <TableRow key={donor._id}>
                <TableCell>{donor.name}</TableCell>
                <TableCell>{donor.type === "company" ? "Empresa" : "Particular"}</TableCell>
                <TableCell>{donor.email}</TableCell>
                <TableCell>{donor.address}</TableCell>
                <TableCell>{donor.phone} </TableCell>
                <TableCell>{donor.active ? "Activo" : "Inactivo"}</TableCell>

                <TableCell>
                  <Button
                    variant="outlined"
                    size="small"
                    sx={{ mr: 1 }}
                    onClick={() => onEdit(donor)}
                  >
                    Editar
                  </Button>

                  <Button
                    variant="outlined"
                    color="error"
                    size="small"
                    onClick={() => onOpenDelete(donor._id)}
                  >
                    Eliminar
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog
        open={open}
        onClose={onClose}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>
          {isEditing ? "Editar donante" : "Nuevo donante"}
        </DialogTitle>

        <DialogContent>
          <Box  sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
              mt: 1,
            }}
          >
            <TextField
              label="Nombre"
              value={name}
              onChange={(e) => setName(e.target.value)}
              fullWidth
            />

            <TextField
              label="Correo electrónico"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              fullWidth
            />

            <TextField
              label="Teléfono"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              fullWidth
            />

             <TextField
              label="Dirección"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              fullWidth
            />

            <FormControl fullWidth>
              <InputLabel>Tipo</InputLabel>

              <Select
                value={type}
                label="Tipo"
                onChange={(e) =>
                  setType(
                    e.target.value as "company" | "individual"
                  )
                }
              >
                <MenuItem value="individual">
                  Individuo
                </MenuItem>

                <MenuItem value="company">
                  Empresa
                </MenuItem>
              </Select>


            </FormControl>
            <FormControl fullWidth>
              <InputLabel>Estado</InputLabel>
               <Select
                value={active ? "true" : "false"}
                label="Estado"
                onChange={(e) =>
                setActive(e.target.value === "true")}
                >
                <MenuItem value={"true"}>
                  Activo
                </MenuItem>

                <MenuItem value={"false"}>
                  Inactivo
                </MenuItem>
              </Select>
            </FormControl>
          </Box>
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose}>
            Cancelar
          </Button>

          <Button
            variant="contained"
            onClick={onSave}
          >
            {isEditing ? "Actualizar" : "Guardar"}
          </Button>
        </DialogActions>

      </Dialog>

      <Dialog
  open={deleteOpen}
  onClose={onCloseDelete}
>
  <DialogTitle>
    Confirmar eliminación
  </DialogTitle>

  <DialogContent>
    <Typography>
      ¿Está seguro que desea eliminar este donante?
    </Typography>
  </DialogContent>

  <DialogActions>
    <Button onClick={onCloseDelete}>
      Cancelar
    </Button>

    <Button
      color="error"
      variant="contained"
      onClick={onConfirmDelete}
    >
      Eliminar
    </Button>
  </DialogActions>
</Dialog>
    </LayoutComponent>
  );
}

export default DonorsComponent;