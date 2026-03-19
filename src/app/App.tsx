import { Suspense } from "react";
import { AppProviders } from "./providers/app-providers";
import { AppRouter } from "./router";

function App() {
  return <AppProviders>
    <Suspense fallback={<div>Loading...</div>}>
      <AppRouter />
    </Suspense>
  </AppProviders>;
}

export default App;
