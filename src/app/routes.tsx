import { createBrowserRouter } from "react-router";
import { Root } from "./Root";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Reviews } from "./pages/Reviews";
import { BulkOrder } from "./pages/BulkOrder";
import { ProductDetails } from "./pages/ProductDetails";
import { Checkout } from "./pages/Checkout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "reviews", Component: Reviews },
      { path: "bulk-order", Component: BulkOrder },
      { path: "product/:id", Component: ProductDetails },
      { path: "checkout", Component: Checkout },
    ],
  },
]);
