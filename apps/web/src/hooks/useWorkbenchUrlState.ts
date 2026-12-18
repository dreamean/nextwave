/**
 * URL-synchronized workbench state hook (SRP + DRY: reuses shared parse/serialize query helpers).
 * Depends on: React, @nextwave/shared.
 * Excludes: data fetching and UI markup.
 */

import { useCallback, useEffect, useState } from 'react';
import {
  parseOccupationQueryParams,
  serializeOccupationQueryParams,
  type OccupationQueryParams
} from '@nextwave/shared';

export type WorkspaceTab = 'explorer' | 'submit' | 'subscribe' | 'api' | 'sources';
export type ExplorerDisplayMode = 'ledger' | 'matrix';

export interface WorkbenchState {
  tab: WorkspaceTab;
  displayMode: ExplorerDisplayMode;
  selectedSlug: string | null;
  query: OccupationQueryParams;
}

function defaultState(): WorkbenchState {
  return {
    tab: 'explorer',
    displayMode: 'ledger',
    selectedSlug: null,
    query: parseOccupationQueryParams({})
  };
}

function readInitialStateFromUrl(): WorkbenchState {
  if (typeof window === 'undefined') {
    return defaultState();
  }
  const sp = new URLSearchParams(window.location.search);
  const rawTab = sp.get('tab') as WorkspaceTab | null;
  const tab: WorkspaceTab =
    rawTab && ['explorer', 'submit', 'subscribe', 'api', 'sources'].includes(rawTab)
      ? rawTab
      : 'explorer';
  const displayMode: ExplorerDisplayMode = sp.get('view') === 'matrix' ? 'matrix' : 'ledger';

  return {
    tab,
    displayMode,
    selectedSlug: sp.get('occupation') || null,
    query: parseOccupationQueryParams(sp)
  };
}

export function useWorkbenchUrlState() {
  const [state, setState] = useState<WorkbenchState>(readInitialStateFromUrl);

  useEffect(() => {
    const sp = serializeOccupationQueryParams(state.query);
    if (state.tab !== 'explorer') sp.set('tab', state.tab);
    if (state.displayMode === 'matrix') sp.set('view', 'matrix');
    if (state.selectedSlug) sp.set('occupation', state.selectedSlug);

    const next = `${window.location.pathname}${sp.toString() ? `?${sp.toString()}` : ''}`;
    window.history.replaceState(null, '', next);
  }, [state]);

  const setTab = useCallback((tab: WorkspaceTab) => {
    setState((prev) => ({ ...prev, tab }));
  }, []);

  const setDisplayMode = useCallback((displayMode: ExplorerDisplayMode) => {
    setState((prev) => ({ ...prev, displayMode }));
  }, []);

  const setSelectedSlug = useCallback((selectedSlug: string | null) => {
    setState((prev) => ({ ...prev, selectedSlug }));
  }, []);

  const patchQuery = useCallback((patch: Partial<OccupationQueryParams>) => {
    setState((prev) => ({
      ...prev,
      query: {
        ...prev.query,
        ...patch,
        page: patch.page !== undefined ? patch.page : 1
      }
    }));
  }, []);

  const resetFilters = useCallback(() => {
    setState((prev) => ({
      ...prev,
      query: defaultState().query
    }));
  }, []);

  return {
    state,
    setTab,
    setDisplayMode,
    setSelectedSlug,
    patchQuery,
    resetFilters
  };
}
