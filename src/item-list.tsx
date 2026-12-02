import { getPreferenceValues } from "@raycast/api";

import { Items as ItemsV7 } from "./v7/components/Items";
import { AuthProvider } from "./v8/components/AuthContext";
import { Items as ItemsV8 } from "./v8/components/Items";

export default function Command() {
  const preferences = getPreferenceValues<ExtensionPreferences>();
  const vaultName = preferences.vaultName?.trim();

  return preferences.version == "v8" ? (
    <AuthProvider>
      <ItemsV8 flags={vaultName ? ["--vault", vaultName] : undefined} />
    </AuthProvider>
  ) : (
    <ItemsV7 />
  );
}
