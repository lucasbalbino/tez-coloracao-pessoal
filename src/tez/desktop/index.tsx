// Tez desktop - a casca larga. Mesma máquina de estados do mobile (useTez),
// outro layout: telas divididas na entrada e navegação no topo dentro do app.
import React from "react";
import { isGuest, profileOf, type Tez } from "../useTez";
import { Welcome } from "./Splash";
import { Intro } from "../Intro";
import { PickSeason } from "../PickSeason";
import { useWide } from "./wide";
import { Nav } from "./Nav";
import { Home } from "./Home";
import { Search } from "./Search";
import { Curation } from "./Curation";
import { ProductDetail } from "./ProductDetail";
import { CartelaView } from "./CartelaView";
import { Account } from "./Account";
import { Gate, SeasonSaveError } from "../AccountParts";
import { Privacy } from "../Privacy";
import { Terms } from "../Terms";
import { NotFound } from "../Notice";
import { OpenFooter } from "../LegalPage";
import { NAV_SIDE } from "./parts";

export function Desktop(tez: Tez) {
  const { st, T, fd, fm, ct, resAcc, seasonLabel, logoSeason, actions } = tez;
  const wide = useWide();
  const root: React.CSSProperties = { minHeight: "100vh", background: T.bg, color: T.ink, fontFamily: fm, fontOpticalSizing: "none", fontVariationSettings: "'opsz' 28" };

  if (st.screen === "welcome") {
    return (
      <div style={root}>
        <Welcome st={st} T={T} actions={actions} />
      </div>
    );
  }

  if (st.screen === "intro") {
    return (
      <div style={root}>
        <Intro {...tez} layout={wide ? "desktop" : "tablet"} />
      </div>
    );
  }

  if (st.screen === "pick") {
    return (
      <div style={root}>
        <PickSeason {...tez} layout={wide ? "desktop" : "tablet"} />
      </div>
    );
  }

  if (st.screen === "gate") {
    return (
      <div style={{ ...root, display: "flex" }}>
        <Gate st={st} T={T} />
      </div>
    );
  }

  if (st.screen === "privacy") {
    return (
      <div style={root}>
        <Privacy T={T} fd={fd} />
      </div>
    );
  }

  if (st.screen === "terms") {
    return (
      <div style={root}>
        <Terms T={T} fd={fd} />
      </div>
    );
  }

  if (st.screen === "notfound") {
    return (
      <div style={root}>
        <NotFound T={T} fd={fd} />
      </div>
    );
  }

  return (
    <div style={{ ...root, display: "flex", flexDirection: "column" }}>
      <Nav
        tab={st.tab}
        season={st.season}
        seasonLabel={seasonLabel}
        logoSeason={logoSeason}
        photo={profileOf(st).photo}
        T={T}
        fd={fd}
        onGoToPick={actions.goToPick}
        onLogin={isGuest(st) ? actions.openLogin : undefined}
      />
      <SeasonSaveError st={st} T={T} actions={actions} />
      <main style={{ flex: 1, minWidth: 0 }}>
        <Content {...tez} />
      </main>
      {isGuest(st) && <OpenFooter T={T} side={NAV_SIDE} wide />}
    </div>
  );
}

function Content({ st, T, fd, ct, resAcc, seasonLabel, actions }: Tez) {
  if (st.openProduct) {
    return (
      <ProductDetail
        st={st}
        T={T}
        fd={fd}
        ct={ct}
        resAcc={resAcc}
        seasonLabel={seasonLabel}
        onBack={actions.closeProduct}
        onGoToPick={actions.goToPick}
        onOpenProduct={actions.openProductFn}
      />
    );
  }

  if (st.openCartela && st.season) {
    return (
      <CartelaView
        st={st}
        T={T}
        fd={fd}
        ct={ct}
        seasonLabel={seasonLabel}
        onBack={actions.closeCartela}
        onSwap={actions.goToPick}
        onProducts={actions.goSearchTab}
        onOpenProduct={actions.openProductFn}
      />
    );
  }

  switch (st.tab) {
    case "search":
      return (
        <Search
          st={st}
          T={T}
          fd={fd}
          ct={ct}
          onGoToPick={actions.goToPick}
          onQuery={actions.onQuery}
          onSearch={actions.doSearch}
          onLogin={isGuest(st) ? actions.openLogin : undefined}
          onOpenProduct={actions.openProductFn}
        />
      );
    case "curation":
      return (
        <Curation
          st={st}
          T={T}
          fd={fd}
          ct={ct}
          actions={actions}
        />
      );
    case "account":
      return (
        <Account
          st={st}
          T={T}
          fd={fd}
          seasonLabel={seasonLabel}
          onCartelaTap={() => (st.season ? actions.openCartelaFn() : actions.goToPick())}
          onToggleNotif={actions.toggleNotif}
          actions={actions}
          onOpenEdit={actions.openEdit}
          onChangeEdit={actions.setEdit}
          onCancelEdit={actions.cancelEdit}
          onSaveEdit={actions.saveEdit}
          onDismissSaved={actions.dismissSaved}
        />
      );
    default:
      return (
        <Home st={st} T={T} fd={fd} ct={ct} actions={actions} />
      );
  }
}
