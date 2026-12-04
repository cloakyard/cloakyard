import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { PrivacyPolicy } from "./components/PrivacyPolicy";
export function PrivacyDocument() {
  return (
    <div className="site-shell">
      <Header reading />
      <main className="site-frame" id="main" tabIndex={-1}>
        <PrivacyPolicy />
      </main>
      <Footer privacy />
    </div>
  );
}
