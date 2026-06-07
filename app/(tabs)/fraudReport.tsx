import { Redirect } from "expo-router";

/**
 * Redirect: Tab "Betrug Melden" leitet jetzt zur eigenständigen
 * (fraud) Route-Gruppe weiter.
 *
 * Diese Datei muss hier bleiben, damit der Tab in _layout.tsx
 * funktioniert und die Route existiert. Der Redirect passiert
 * sofort beim Rendern.
 */
export default function FraudReportRedirect() {
    return <Redirect href="/(fraud)/fraudMap" />;
}