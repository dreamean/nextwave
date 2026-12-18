/**
 * NextwaveClientContext (DIP: injects INextwaveClient abstraction into React presentation components).
 * Depends on: React, api/client.ts.
 * Excludes: concrete fetch calls.
 */

import { createContext, useContext } from 'react';
import { defaultNextwaveClient, type INextwaveClient } from './client.js';

const ClientContext = createContext<INextwaveClient>(defaultNextwaveClient);

export const NextwaveClientProvider = ClientContext.Provider;

export function useNextwaveClient(): INextwaveClient {
  return useContext(ClientContext);
}
