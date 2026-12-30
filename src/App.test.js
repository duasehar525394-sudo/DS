import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App";

test("hero shop now link navigates to the products section", () => {
  render(<App />);

  expect(screen.getByRole("link", { name: "Shop now" })).toHaveAttribute(
    "href",
    "#shop",
  );
});

test("filters products and displays an empty-search message", () => {
  render(<App />);

  fireEvent.click(screen.getByRole("button", { name: "Search products" }));
  const search = screen.getByRole("searchbox", { name: "Search products" });
  fireEvent.change(search, { target: { value: "pendant" } });

  expect(
    screen.getByRole("heading", {
      name: "Chocolate Quatrefoil Pendant Necklace",
    }),
  ).toBeInTheDocument();
  expect(
    screen.queryByRole("heading", { name: "Classic Beige Shirt" }),
  ).not.toBeInTheDocument();

  fireEvent.change(search, { target: { value: "no matching products" } });
  expect(screen.getByText("No products found.")).toBeInTheDocument();
});

test("quick view adds a product and the drawer reflects its quantity", () => {
  render(<App />);

  fireEvent.click(screen.getAllByRole("button", { name: "Quick view" })[0]);
  const productDialog = screen.getByRole("dialog", {
    name: "Classic Beige Shirt",
  });
  fireEvent.click(
    within(productDialog).getByRole("button", { name: "Add to Cart" }),
  );

  fireEvent.click(
    screen.getByRole("button", { name: "Shopping bag, 1 items" }),
  );
  const cartDialog = screen.getByRole("dialog", { name: "Your bag" });
  expect(within(cartDialog).getByText("Classic Beige Shirt")).toBeInTheDocument();

  fireEvent.click(
    within(cartDialog).getByRole("button", {
      name: "Increase Classic Beige Shirt quantity",
    }),
  );
  expect(
    screen.getByRole("button", { name: "Shopping bag, 2 items" }),
  ).toBeInTheDocument();
});

test("product card and quick view quantity controls add the selected quantity", () => {
  render(<App />);

  fireEvent.click(
    screen.getAllByRole("button", {
      name: "Increase Classic Beige Shirt quantity",
    })[0],
  );
  fireEvent.click(screen.getAllByRole("button", { name: "Quick view" })[0]);
  const productDialog = screen.getByRole("dialog", {
    name: "Classic Beige Shirt",
  });
  expect(
    within(productDialog).getByRole("button", {
      name: "Decrease Classic Beige Shirt quantity",
    }),
  ).toBeEnabled();
  fireEvent.click(
    within(productDialog).getByRole("button", {
      name: "Increase Classic Beige Shirt quantity",
    }),
  );
  fireEvent.click(
    within(productDialog).getByRole("button", { name: "Add to Cart" }),
  );

  expect(
    screen.getByRole("button", { name: "Shopping bag, 3 items" }),
  ).toBeInTheDocument();
});

test("empty cart drawer does not allow checkout", () => {
  render(<App />);

  fireEvent.click(
    screen.getByRole("button", { name: "Shopping bag, 0 items" }),
  );
  expect(
    screen.getByText("Your bag is waiting for something timeless."),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: "Continue to checkout" }),
  ).toBeDisabled();
});
