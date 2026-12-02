import { report } from "./report";

/**
 * @description Fixtures solo de tipos: tsc debe rechazar metadata o nivel incorrectos.
 */
export function loggerReportTypeFixtures(): void {
  // @ts-expect-error falta uid
  report.event("auth.session.created", {});

  // @ts-expect-error un event no es anomaly
  report.anomaly("auth.session.created", { uid: "uid-1" });
}
