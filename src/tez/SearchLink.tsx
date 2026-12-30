// Tez - marca ou linha que leva à busca pelo próprio nome, ou por `term` quando o texto é outro.
import React from "react";
import { linkTo, PATHS } from "./route";

export function SearchLink({ term, children = term }: { term: string; children?: React.ReactNode }) {
  return (
    <a
      {...linkTo(PATHS.search(term), { toResult: true })}
      title={`Buscar ${term}`}
      style={{ color: "inherit", textDecoration: "underline", textDecorationThickness: 1, textUnderlineOffset: 3 }}
    >
      {children}
    </a>
  );
}
