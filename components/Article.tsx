import ReactMarkdown from "react-markdown";
import { SignUp } from "./Forms";

export const Words = ({ children }: { children?: string }) => (children ? <ReactMarkdown>{children}</ReactMarkdown> : null);

export const JoinBelow = () => (
  <div className="cta">
    <h2>Jungle Gold arrives in small drops</h2>
    <p>Join the list and be the first to know when it lands.</p>
    <SignUp />
  </div>
);
