
import { useEffect, useState } from "react";

import StockComponent from "../components/StockComponent";

import {
  StockService,
  type IStock
} from "../services/stock.service";

interface StockContainerProps {
  token: string;
}

export default function StockContainer({
  token
}: StockContainerProps) {

  const [stock, setStock] = useState<IStock[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;

    const loadStock = async () => {
      setLoading(true);
      setError(null);

      try {
        if (!token) {
          throw new Error(
            "Necesitás iniciar sesión para consultar el stock"
          );
        }

        const data = await StockService.getAll(token);

        if (active) {
          setStock(data);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Error al cargar el stock"
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void loadStock();

    return () => {
      active = false;
    };
  }, [token, reloadKey]);

  const handleReload = () => {
    setReloadKey((previous) => previous + 1);
  };

  return (
    <StockComponent
      stock={stock}
      loading={loading}
      error={error}
      onReload={handleReload}
    />
  );
}
