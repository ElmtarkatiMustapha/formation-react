import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { render, renderHook } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import store from "../business/store";

const createQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

export const customRender = (ui, options) => {
  const queryClient = createQueryClient();

  return render(
    <MemoryRouter>
      <Provider store={store}>
        <QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>
      </Provider>
    </MemoryRouter>,
    options,
  );
};

export const customRenderHook = (useHook, options) => {
  const queryClient = createQueryClient();

  return renderHook(useHook, {
    wrapper: ({ children }) => (
      <MemoryRouter>
        <Provider store={store}>
          <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
        </Provider>
      </MemoryRouter>
    ),
    ...options,
  });
};
