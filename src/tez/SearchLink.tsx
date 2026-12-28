// Tez - marca ou linha que leva à busca pelo próprio nome.
import React from "react";
import { linkTo, PATHS } from "./route";

export function SearchLink({ term }: { term: string }) {
  return (
    <a
      {...linkTo(PATHS.search(term), { toResult: true })}
      title={`Buscar ${term}`}
      style={{ color: "inherit", textDecoration: "underline", textDecorationThickness: 1, textUnderlineOffset: 3 }}
    >
      {term}
    </a>
  );
}
