import { useState } from "react";
import { WorkspaceIcon } from "./Icon";

export function FloatingComposer() {
  const [value, setValue] = useState("");

  return (
    <form className="floating-composer" onSubmit={(event) => event.preventDefault()}>
      <button type="button" aria-label="Add asset">
        <WorkspaceIcon name="plus" />
      </button>
      <label className="sr-only" htmlFor="floating-prompt">
        Enter your idea to generate
      </label>
      <input
        id="floating-prompt"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Enter your idea to generate"
      />
      <button className={value ? "is-ready" : ""} type="submit">
        Generate
      </button>
    </form>
  );
}
