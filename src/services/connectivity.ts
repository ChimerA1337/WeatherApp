import NetInfo, { NetInfoState } from "@react-native-community/netinfo";

function isReachable(state: NetInfoState): boolean {
  return state.isConnected === true && state.isInternetReachable !== false;
}

export async function isOnline(): Promise<boolean> {
  const state = await NetInfo.fetch();
  return isReachable(state);
}

export function subscribeToConnectivity(onChange: (online: boolean) => void): () => void {
  return NetInfo.addEventListener((state) => onChange(isReachable(state)));
}
