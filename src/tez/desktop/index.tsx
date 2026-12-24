// Tez desktop — a casca larga. Mesma máquina de estados do mobile (useTez),
// outro layout: telas divididas na entrada e navegação no topo dentro do app.
import React from "react";
import type { Tez } from "../useTez";
import { Onboarding, Auth } from "./Splash";
import { Pick } from "./Pick";
import { Nav } from "./Nav";
import { Home } from "./Home";
import { Search } from "./Search";
import { Curation } from "./Curation";
import { ProductDetail } from "./ProductDetail";
import { CartelaView } from "./CartelaView";
import { Account } from "./Account";
import { Gate, SeasonSaveError } from "../AccountParts";
import { Privacy } from "../Privacy";
import { FooterNote, NotFound } from "../Notice";

export function Desktop(tez: Tez) {
  const { st, T, fd, fm, ct, resAcc, seasonLabel, logoSeason, actions } = tez;
  const root: React.CSSProperties = { minHeight: "100vh", background: T.bg, color: T.ink, fontFamily: fm };

  if (st.screen === "onboarding") {
    return (
      <div style={root}>
        <Onboarding T={T} fd={fd} onLogin={actions.goToLogin} />
      </div>
    );
  }

  if (st.screen === "auth") {
    return (
      <div style={root}>
        <Auth
          st={st}
          T={T}
          fd={fd}
          onBack={tez.backToOnboarding}
          actions={actions}
        />
      </div>
    );
  }

  if (st.screen === "pick") {
    return (
      <div style={root}>
        <Pick st={st} T={T} fd={fd} onPick={tez.pick} onSkip={tez.chooseSkip} onConfirm={tez.confirm} />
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
        T={T}
        fd={fd}
        onGoToPick={actions.goToPick}
      />
      <SeasonSaveError st={st} T={T} actions={actions} />
      <main style={{ flex: 1, minWidth: 0 }}>
        <Content {...tez} />
      </main>
      <FooterNote T={T} />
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
        seasonLabel={seasonLabel}
        onBack={actions.closeCartela}
        onSwap={actions.goToPick}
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
          onMode={actions.setMode}
          onQuery={actions.onQuery}
          onSearch={() => actions.doSearch()}
          onScan={actions.scan}
          onClear={actions.clearSearch}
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
          onOpenPost={actions.openPostFn}
          onClosePost={actions.closePost}
          onOpenProduct={actions.openProductFn}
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
        <Home
          st={st}
          T={T}
          fd={fd}
          onGoToPick={actions.goToPick}
          onGoSearch={actions.goSearchTab}
          onOpenLatest={actions.openLatest}
        />
      );
  }
}
