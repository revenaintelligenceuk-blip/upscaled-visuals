import { createRoot, hydrateRoot } from "react-dom/client";
import ContentPage from "./components/ContentPage";
import { contentByKey } from "./content/pages";
import "./analytics";
import "./fonts";
import "./index.css";

const data = contentByKey[document.body.dataset.page || ""];
const root = document.getElementById("root")!;
if (data) {
  if (root.firstElementChild) hydrateRoot(root, <ContentPage data={data} />);
  else createRoot(root).render(<ContentPage data={data} />);
}
document.documentElement.classList.add("ready");
