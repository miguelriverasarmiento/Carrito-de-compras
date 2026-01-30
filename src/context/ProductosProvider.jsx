import { ProductosContext } from "./ProductosContext";
import { useState, useEffect } from "react";

export const ProductosProvider = ({ children }) => {
  const [productos, setProductos] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [productsPerPage] = useState(6);

  const fetchProductos = async () => {
    const response = await fetch("https://fakestoreapi.com/products");
    const data = await response.json();
    setProductos(data);
  };

  useEffect(() => {
    fetchProductos();
  }, []);

  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = productos.slice(
    indexOfFirstProduct,
    indexOfLastProduct,
  );
  const totalPages = Math.ceil(productos.length / productsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <ProductosContext.Provider
      value={{
        productos: currentProducts,
        currentPage,
        totalPages,
        productsPerPage,
        paginate,
      }}
    >
      {children}
    </ProductosContext.Provider>
  );
};
