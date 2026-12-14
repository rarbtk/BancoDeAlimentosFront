
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography
} from "@mui/material";

import type { IStock } from "../services/stock.service";
import LayoutComponent from "./LayoutComponent";

interface StockComponentProps {
  stock: IStock[];
  loading: boolean;
  error: string | null;
  onReload: () => void;
}

export default function StockComponent({
  stock,
  loading,
  error,
  onReload
}: StockComponentProps) {

  return (
        <LayoutComponent>

    <Box sx={{ p: 3 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3
        }}
      >
        <Typography variant="h5">
          Inventario de alimentos
        </Typography>

        <Button
          variant="contained"
          onClick={onReload}
          disabled={loading}
        >
          Actualizar
        </Button>
      </Box>

      {loading && <CircularProgress />}

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {!loading && !error && (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Producto</TableCell>
                <TableCell>Cantidad recibida</TableCell>
                <TableCell>Disponible</TableCell>
                <TableCell>Vencimiento</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {stock.map((item) => (
                <TableRow key={item._id}>
                  <TableCell>{item.product}</TableCell>

                  <TableCell>
                    {item.quantityReceived}
                  </TableCell>

                  <TableCell>
                    {item.quantityAvailable}
                  </TableCell>

                  <TableCell>
                    {new Date(
                      item.expirationDate
                    ).toLocaleDateString("es-AR", {
                      timeZone: "UTC"
                    })}
                  </TableCell>
                </TableRow>
              ))}

              {stock.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} align="center">
                    No hay alimentos en el inventario.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
</LayoutComponent>

  );
}
