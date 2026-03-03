import ReactDOM from "react-dom/client";
import Submissions from "./components/Submissions";

const container = document.getElementById("feedback-admin-root");
if (container) {
  ReactDOM.createRoot(container).render(<Submissions />);
}
