import { AppProviders } from "./providers";
import Routes from "./routes";

export default function App() {
  return (
    <AppProviders>
      <Routes />
    </AppProviders>
  );
}
