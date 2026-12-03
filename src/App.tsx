import Index from "@/pages/Index";
import NotFound from "@/pages/NotFound";

// One-page site: the home page lives at "/", anything else is a 404.
// No router library needed for that.
const isHome = window.location.pathname === "/" || window.location.pathname === "/index.html";

const App = () => (isHome ? <Index /> : <NotFound />);

export default App;
